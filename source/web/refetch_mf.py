"""Refetch mutual-fund records that were written as empty skeletons, add scheme and stock records that are live but missing from the sitemap.
Run: python3 refetch_mf.py [--skeletons] [--new] [--stocks] [--limit N]   (no flag = all three)
Polite by design: max 4 workers, 0.3 s pause after each request, 3 retries with backoff, 60 s timeout. Public pages only.
Records with data are never overwritten: only skeletons (empty nav) are rewritten, and only with data that really came from the live page."""
import concurrent.futures, glob, json, os, re, sys, time, urllib.error
import fetch_live, fetch_records

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
REC = os.path.join(ROOT, 'source', 'raw', 'records')
PAGES = os.path.join(ROOT, 'web-pages')
WORKERS = 4; PAUSE = 0.3; RETRIES = 3
NOT_SCHEMES = {'nfo', 'scheme-comparison', 'screener'}   # tools pages that live under /mutual-fund/
EXTRA_MF = '''bandhan-us-specific-equity-active-fof hsbc-asia-pacific-ex-japan-dividend-yield-fund hsbc-global-emerging-markets-fund dsp-world-gold-mining-overseas-equity-omni-fof dsp-gold-etf dsp-gold-etf-fof axis-silver-etf axis-gold-fund icici-prudential-strategic-metal-and-energy-equity-fof icici-prudential-silver-etf hdfc-defence-fund hdfc-silver-etf sbi-gold-fund aditya-birla-sun-life-silver-etf aditya-birla-sun-life-gold-fund sbi-children-s-fund-investment-plan nippon-india-taiwan-equity-fund nippon-india-silver-etf kotak-silver-etf kotak-gold-fund invesco-india-gold-etf-fof invesco-india-invesco-eqqq-nasdaq-100-etf-fof franklin-asian-equity-fund franklin-u-s-opportunities-equity-active-fof mirae-asset-nyse-fang-etf-fof mirae-asset-s-p-500-top-50-etf-fof mirae-asset-global-x-artificial-intelligence-technology-etf-fof'''.split()
EXTRA_STOCKS = 'heg-ltd vertoz-advertising-ltd united-lean sanco-industries-ltd poonam-corpo softtech-engineer-limited'.split()

class NotFound(Exception): pass

def retry(fn, *a):
    """Runs fn with 3 retries and backoff on network errors; 404 raises NotFound at once; parser errors are not retried."""
    last = None
    for n in range(RETRIES):
        try:
            r = fn(*a); time.sleep(PAUSE); return r
        except urllib.error.HTTPError as e:
            if e.code == 404: time.sleep(PAUSE); raise NotFound('404')
            last = e
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as e:
            last = e
        time.sleep(PAUSE + 2 ** (n + 1))
    raise last

def has_data(d):
    return bool(d.get('nav')) or any(r.get('ret') is not None for r in d.get('returns', []))

def placeholder_returns(d):
    """Early versions of the parser kept the API's 0.0 / rank 0 placeholder for a period the page shows as '--'."""
    return any(x.get('ret') == 0 and str(x.get('rank')) == '0' for x in d.get('returns', []))

def skeletons():
    out = []
    for p in sorted(glob.glob(os.path.join(REC, 'mf-*.json'))):
        try: d = json.load(open(p, encoding='utf-8'))
        except Exception: continue
        if not d.get('nav') or placeholder_returns(d): out.append(d.get('slug') or os.path.basename(p)[3:-5])
    return out

def missing_mf():
    """Scheme links in the generated pages with no record, plus the listed live-only slugs."""
    have = {os.path.basename(p)[3:-5] for p in glob.glob(os.path.join(REC, 'mf-*.json'))}
    found = set()
    rx = re.compile(r'href="https://www\.indiabullssecurities\.com/mutual-fund/([a-z0-9-]+)"')
    for p in glob.glob(os.path.join(PAGES, '*.html')):
        found.update(rx.findall(open(p, encoding='utf-8', errors='replace').read()))
    return sorted(((found | set(EXTRA_MF)) - have) - NOT_SCHEMES)

def mf_job(arg):
    slug, mode = arg; path = os.path.join(REC, 'mf-' + slug + '.json')
    try: d = retry(fetch_live.mf, slug)
    except NotFound: return slug, mode, 'missing', 'page not found (404)'
    except Exception as e: return slug, mode, 'error', '%s: %s' % (type(e).__name__, str(e)[:120])
    d['slug'] = slug
    if has_data(d):
        json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); return slug, mode, 'fixed', ''
    if mode == 'skeleton' and (d.get('objective') or d['details'].get('ISIN') or d.get('faq')):
        # page exists but publishes no NAV or returns (NFO, matured or closed scheme): keep what is real, leave the rest empty
        json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        return slug, mode, 'empty', 'live page publishes no NAV or returns (NFO, closed or matured scheme)'
    return slug, mode, 'empty', 'live page has no scheme data'

def stock_job(slug):
    path = os.path.join(REC, 'stock-' + slug + '.json')
    if os.path.exists(path): return slug, 'stock', 'exists', ''
    try: h = retry(lambda: fetch_live.get('/stock/' + slug))
    except NotFound: return slug, 'stock', 'missing', 'page not found (404)'
    except Exception as e: return slug, 'stock', 'error', '%s: %s' % (type(e).__name__, str(e)[:120])
    t = re.search(r'<title[^>]*>(.*?)</title>', h, re.I | re.S)
    title = re.sub(r'<[^>]+>', '', t.group(1)).strip() if t else slug.replace('-', ' ').title()
    title = re.sub(r'\s*[|\-].*$', '', title).strip()
    meta = fetch_records.meta
    d = {'slug': slug, 'name': title, 'ticker': meta(h, 'og:title') or title, 'description': meta(h, 'og:description') or meta(h, 'description'), 'og_image': meta(h, 'og:image'), 'logo': ''}
    ims = re.findall(r'https://[^"\']*(?:company-logos|logo)[^"\']*', h, re.I)
    d['logo'] = next((x for x in ims if x.lower().endswith(('.webp', '.png', '.jpg', '.svg'))), '')
    json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    return slug, 'stock', 'fixed', ''

def run(jobs, fn):
    res = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=WORKERS) as ex:
        for i, r in enumerate(ex.map(fn, jobs), 1):
            res.append(r)
            if i % 50 == 0: print('  %d / %d' % (i, len(jobs)), flush=True)
    return res

def main(argv):
    flags = {a for a in argv if a.startswith('--') and a != '--limit'}
    lim = int(argv[argv.index('--limit') + 1]) if '--limit' in argv else None
    do_all = not (flags & {'--skeletons', '--new', '--stocks'})
    results = []
    if do_all or '--skeletons' in flags:
        sk = skeletons()[:lim]; print('skeleton mf records:', len(sk), flush=True)
        results += run([(s, 'skeleton') for s in sk], mf_job)
    if do_all or '--new' in flags:
        nw = missing_mf()[:lim]; print('scheme pages with no record:', len(nw), flush=True)
        results += run([(s, 'new') for s in nw], mf_job)
    if do_all or '--stocks' in flags:
        print('stock slugs:', len(EXTRA_STOCKS), flush=True)
        results += run(EXTRA_STOCKS, stock_job)
    for mode in ('skeleton', 'new', 'stock'):
        rs = [r for r in results if r[1] == mode]
        if not rs: continue
        c = {}
        for r in rs: c[r[2]] = c.get(r[2], 0) + 1
        print('\n%s: %s' % (mode, ', '.join('%s=%d' % kv for kv in sorted(c.items()))))
        reasons = {}
        for r in rs:
            if r[2] in ('empty', 'missing', 'error'): reasons.setdefault(r[3], []).append(r[0])
        for why, ss in reasons.items(): print('  %d not filled: %s\n    %s' % (len(ss), why, ', '.join(ss[:40])))

if __name__ == '__main__': main(sys.argv[1:])
