"""Fetches one live example of each detail-page type from indiabullssecurities.com and saves the data as JSON in ../raw/web/.
Run: python3 fetch_live.py [mf-slug ipo-slug index-slug]. Public pages only. The same extractors scale to every scheme, IPO and index in the sitemaps."""
import json, os, re, sys, urllib.request, html as H
from html.parser import HTMLParser
RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'raw', 'web')
SITE = 'https://www.indiabullssecurities.com'

def get(path):
    rq = urllib.request.Request(SITE + path, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(rq, timeout=60).read().decode('utf-8', 'replace')

class _T(HTMLParser):
    def __init__(s): super().__init__(); s.o = []; s.skip = 0
    def handle_starttag(s, t, a):
        if t in ('script', 'style', 'svg', 'noscript'): s.skip += 1
        if t in ('p', 'div', 'li', 'tr', 'h1', 'h2', 'h3', 'h4', 'section', 'br', 'td', 'th'): s.o.append('\n')
    def handle_endtag(s, t):
        if t in ('script', 'style', 'svg', 'noscript'): s.skip -= 1
    def handle_data(s, d):
        if not s.skip and d.strip(): s.o.append(d.strip() + ' ')

def lines(h):
    p = _T(); p.feed(h)
    return [l.strip() for l in re.sub(r'\n\s*\n+', '\n', ''.join(p.o)).split('\n') if l.strip()]

def flight(h):
    ch = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', h, flags=re.S)
    return ''.join(ch).encode().decode('unicode_escape', errors='ignore')

def jsonld_faq(h):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', h, flags=re.S):
        try: j = json.loads(m.group(1))
        except Exception: continue
        for x in (j if isinstance(j, list) else [j]):
            if x.get('@type') == 'FAQPage':
                out += [(q['name'], q['acceptedAnswer']['text']) for q in x['mainEntity']]
    return out

def after(L, label, n=1):
    i = L.index(label); return L[i + n]

def flight_text(h):
    """Next.js flight payload with proper JSON-string decoding (keeps rupee signs and other non-ASCII intact)."""
    out = []
    for c in re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', h, flags=re.S):
        try: out.append(json.loads('"' + c + '"'))
        except Exception: out.append(c)
    return ''.join(out)

def _balanced(s, key, open_ch='{', close_ch='}', start=0):
    """Returns the parsed JSON value (object or array) that follows '"key":' in s, or None."""
    i = s.find('"' + key + '":', start)
    if i < 0: return None
    k = s.find(open_ch, i)
    if k < 0: return None
    depth = 0; ins = False; esc = False
    for n in range(k, len(s)):
        c = s[n]
        if ins:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == '"': ins = False
        elif c == '"': ins = True
        elif c == open_ch: depth += 1
        elif c == close_ch:
            depth -= 1
            if depth == 0:
                try: return json.loads(s[k:n + 1])
                except Exception: return None
    return None

_MF_HEADS = ['Returns & Performance', 'Fund vs Category Average', 'Pros & Cons', 'Fund Details', 'INVESTMENT OBJECTIVE', 'Exit Load & Tax', 'Fund Manager', 'Top Holdings', 'Similar Funds', 'Frequently Asked Questions']
_MF_DETAIL_KEYS = ['ISIN', 'NAV Date', 'NAV', 'AUM', 'Expense Ratio', 'Risk', 'Rating', 'Min SIP Amount', 'Max SIP Amount', 'Min Additional Inv.', 'SIP Allowed', 'Plan Type', 'Plan Option', 'Is NFO', 'Fund House Incorp.']
_RS = '₹'

def _num(x):
    try:
        if x is None or isinstance(x, bool): return None
        return float(x)
    except Exception: return None

def _sections(L):
    """Maps each known heading to its (start, end) line range; headings are optional."""
    pos = {}; last = 0
    for hd in _MF_HEADS:
        for i in range(last, len(L)):
            if L[i] == hd: pos[hd] = i; last = i; break
    order = sorted(pos.items(), key=lambda kv: kv[1])
    sec = {}
    for n, (hd, i) in enumerate(order):
        sec[hd] = L[i + 1:(order[n + 1][1] if n + 1 < len(order) else len(L))]
    return sec

def mf(slug):
    """One mutual-fund / ETF scheme page. Every section is optional: missing data stays '' or [] (never invented, never raises on layout)."""
    h = get('/mutual-fund/' + slug); L = lines(h)
    fl = flight_text(h)
    sd = _balanced(fl, 'schemeData') or {}
    sec = _sections(L)
    d = {'slug': slug}

    # header block: name, category, rank, rating, nav date, nav, aum, expense, risk
    ni = next((i for i, l in enumerate(L) if re.match(r'NAV \(\d{4}-\d{2}-\d{2}\)', l)), None)
    name = ''; head = ''
    if ni is not None:
        # name is repeated (breadcrumb + h1); the header text sits between the h1 and the NAV line
        j = ni - 1
        blk = []
        while j > 0 and L[j] not in ('Mutual Funds', 'ETFs') and len(blk) < 4:
            blk.insert(0, L[j]); j -= 1
        if len(blk) >= 2 and blk[0] == blk[1]: name = blk[0]; head = ' '.join(blk[2:])
        elif len(blk) >= 1: name = blk[0]; head = ' '.join(blk[1:])
    d['name'] = name or sd.get('schName') or slug.replace('-', ' ').title()
    m = re.search(r'Rank\s*#\s*(\d+)', head)
    rank = m.group(1) if m else (str(sd['rank']) if sd.get('rank') not in (None, '') else '')
    rt = re.search(r'(Not Rated|\d(?:\.\d+)?\s*/\s*5)\s*$', head)
    if rt: rating = re.sub(r'\s+', '', rt.group(1)) if rt.group(1) != 'Not Rated' else 'Not Rated'
    elif sd.get('rating') not in (None, ''):
        r_ = str(sd['rating']); rating = 'Not Rated' if r_.lower().startswith('not') else r_ + '/5'
    else: rating = ''
    cat = re.sub(r'\s*Rank\s*#\s*\d+', '', head); cat = re.sub(r'(Not Rated|\d(?:\.\d+)?\s*/\s*5)\s*$', '', cat).strip()
    d['category'] = cat or sd.get('subCategory') or ''
    d['rank'] = rank; d['rating'] = rating
    m = re.match(r'NAV \((\d{4}-\d{2}-\d{2})\)', L[ni]) if ni is not None else None
    d['nav_date'] = m.group(1) if m else (sd.get('navDate') if re.match(r'\d{4}-\d{2}-\d{2}$', str(sd.get('navDate') or '')) else '')
    nav = ''
    if ni is not None and ni + 1 < len(L) and re.search(r'\d', L[ni + 1]) and 'AUM' not in L[ni + 1]:
        nav = L[ni + 1].replace(_RS, '').replace(',', '').strip()
    if not nav and _num(sd.get('nav')) is not None: nav = str(sd['nav'])
    d['nav'] = nav
    aum = ''; expense = ''
    if 'AUM' in L:
        ai = L.index('AUM'); t = L[ai + 1] if ai + 1 < len(L) else ''
        if re.search(r'\d', t.split('Exp.')[0]): aum = t.split('Exp.')[0].replace(_RS, '').strip()
        m = re.search(r'Exp\. Ratio:\s*([\d.]+)', t)
        if m: expense = m.group(1)
    if not aum and _num(sd.get('aum')) is not None: aum = '%s Cr' % format(sd['aum'], ',')
    d['aum'] = aum
    # details table
    det = {}
    for l in sec.get('Fund Details', []):
        for k in sorted(_MF_DETAIL_KEYS, key=len, reverse=True):
            if l.startswith(k + ' '): det[k] = l[len(k) + 1:].strip(); break
    if not expense:
        m = re.match(r'([\d.]+)', det.get('Expense Ratio', ''))
        expense = m.group(1) if m else (str(sd['expenseRatio']) if _num(sd.get('expenseRatio')) is not None else '')
    d['expense'] = expense
    risk = ''
    if 'RISK LEVEL' in L and L.index('RISK LEVEL') + 1 < len(L): risk = L[L.index('RISK LEVEL') + 1]
    if risk in _MF_HEADS: risk = ''
    d['risk'] = risk or det.get('Risk') or sd.get('risk') or ''

    # returns: text for the list, flight for exact signed gaps and ranks
    rr = (sd.get('returnAndRanking') or [{}])[0] if isinstance(sd.get('returnAndRanking'), list) and sd.get('returnAndRanking') else {}
    fr = rr.get('fundReturn') or {}; ca = rr.get('categoryAvg') or {}; rk = rr.get('rankingCategory') or {}
    keys = {'1 Year': 'last1YearReturn', '3 Year': 'last3YearReturn', '5 Year': 'last5YearReturn', 'Since Launch': 'returnSinceLaunched'}
    txt = {}
    for l in sec.get('Returns & Performance', []):
        m = re.match(r'(1 Year|3 Year|5 Year|Since Launch)\s+(-?[\d.]+)%\s+(-?[\d.]+)\s*%\s*vs cat avg(?:\s+Rank\s*#\s*(\d+))?', l)
        if m: txt[m.group(1)] = (float(m.group(2)), float(m.group(3)), m.group(4))
    # signs from the chart block (e.g. "-5.63% -1.54 %"), used only when flight has no category average
    chart = {}
    cb = sec.get('Fund vs Category Average', [])
    for a_, b_ in zip(cb, cb[1:]):
        if a_ in ('1Y', '3Y', '5Y'):
            nums = re.findall(r'[+-]?\s*[\d.]+', b_.replace('%', ''))
            if len(nums) >= 2:
                try: chart[a_] = float(nums[1].replace(' ', ''))
                except Exception: pass
    pros_txt = ' '.join(sec.get('Pros & Cons', [])).lower()
    txt_present = bool(txt)
    rets = []
    for p in ('1 Year', '3 Year', '5 Year', 'Since Launch'):
        k = keys[p]; ret = _num(fr.get(k)); vs = None; rnk = rk.get(k)
        if txt_present and p not in txt: continue   # the page shows '--' (flight carries a 0.0 placeholder): no data, so no row
        if ret is None and p in txt: ret = txt[p][0]
        if ret is None: continue
        c = _num(ca.get(k))
        if c is not None: vs = round(ret - c, 2)
        elif p in txt:
            vs = txt[p][1]
            if p in chart: vs = chart[p]
            elif p == 'Since Launch': vs = vs if 'outperforms category avg since launch' in pros_txt else -vs
            else: vs = None
        if rnk in (None, '') and p in txt: rnk = txt[p][2]
        rets.append(dict(period=p, ret=ret, vs=vs if vs is not None else 0, rank=str(rnk) if rnk not in (None, '') else None))
    d['returns'] = rets

    # pros / cons
    pros = []; cons = []; mode = None
    for l in sec.get('Pros & Cons', []):
        if l == 'Pros': mode = pros; continue
        if l == 'Cons': mode = cons; continue
        if l.startswith('✔'): pros.append(l.replace('✔', '').strip())
        elif l.startswith('✖'): cons.append(l.replace('✖', '').strip())
    d['pros'] = pros; d['cons'] = cons
    if not det:
        # fall back to the structured payload
        if sd.get('isin'): det['ISIN'] = sd['isin']
        for k, v in (('Min SIP Amount', sd.get('minSipAmt')), ('Max SIP Amount', sd.get('maxSipAmt')), ('Min Additional Inv.', sd.get('minAdditionalInvestment'))):
            if v not in (None, ''): det[k] = _RS + str(v)
        if sd.get('isSIPAllowed') is not None: det['SIP Allowed'] = 'Yes' if sd['isSIPAllowed'] else 'No'
        if sd.get('planType'): det['Plan Type'] = sd['planType']
        if sd.get('planOption'): det['Plan Option'] = sd['planOption']
        if sd.get('isNFO') is not None: det['Is NFO'] = 'Yes' if sd['isNFO'] else 'No'
        if sd.get('fundHouseIncorpDt'): det['Fund House Incorp.'] = sd['fundHouseIncorpDt']
    d['details'] = det
    ob = sec.get('INVESTMENT OBJECTIVE', [])
    d['objective'] = (ob[0] if ob else '') or (sd.get('investmentObjective') or '')

    # exit load and tax
    ex = {}
    for l in sec.get('Exit Load & Tax', []):
        for k in ('Exit Load', 'Stamp duty on investment', 'Tax implications'):
            if l.startswith(k + ' '): ex[k] = l[len(k) + 1:].strip()
    if not ex:
        for x in sd.get('exitLoadAndTax') or []:
            if x.get('title') and x.get('value'): ex[x['title']] = x['value']
    d['exit'] = ex

    # manager (flight carries education and profile as separate fields; text joins them the same way)
    mg = sd.get('fundManagerDetails') or []
    if mg:
        d['manager'] = dict(name=', '.join(x.get('fundManager', '') for x in mg if x.get('fundManager')),
                            bio=' '.join(t for x in mg for t in (x.get('education'), x.get('profile')) if t))
    else:
        ms = sec.get('Fund Manager', [])
        d['manager'] = dict(name=ms[0] if ms else '', bio=' '.join(ms[1:]))

    # holdings: flight rows are exact (text rows shift when a sector is blank)
    hl = _balanced(fl, 'holdings', '[', ']') or []
    hold = []
    for x in hl:
        v = _num(x.get('assetValue')); p = _num(x.get('assetPercentage'))
        hold.append(dict(company=x.get('companyName') or '', sector=x.get('sectorName') or '', value=('%.2f' % (v / 1e7)) if v is not None else '', pct=('%.2f' % p) if p is not None else ''))
    if not hold:
        rows = [r for r in sec.get('Top Holdings', []) if not r.startswith('Holdings data')]
        if rows[:4] == ['Company', 'Sector', 'Asset Value (Cr)', 'Asset %']: rows = rows[4:]
        hold = [dict(company=rows[k], sector=rows[k + 1], value=rows[k + 2].replace(_RS, ''), pct=rows[k + 3]) for k in range(0, len(rows) - 3, 4)] if len(rows) % 4 == 0 else []
    d['holdings'] = hold

    # similar funds
    sim = []
    for x in _balanced(fl, 'similarSchemes', '[', ']') or []:
        r3 = _num(x.get('last3YReturn')); rt_ = str(x.get('rating') or '')
        sim.append(dict(name=x.get('schName') or '', cat=' '.join(t for t in (x.get('category'), x.get('subCategory')) if t),
                        r3=('%s%%' % r3) if r3 is not None else '', rating=('Not Rated' if not rt_ or rt_.lower().startswith('not') else rt_ + ' /5')))
    d['similar'] = [s for s in sim if s['name'] and s['name'] != 'Based on Industry & Market Cap']
    try: d['faq'] = jsonld_faq(h)
    except Exception: d['faq'] = []
    return d

def ipo(slug):
    h = get('/ipo/' + slug); fl = flight(h)
    i = fl.index('"ipoDetailsData"'); j = fl.index('"compDetails"', i)
    # balanced-brace extraction
    k = fl.index('{', i); depth = 0
    for n in range(k, len(fl)):
        depth += (fl[n] == '{') - (fl[n] == '}')
        if depth == 0: blob = fl[k:n + 1]; break
    d = json.loads(blob)
    L = lines(h)
    # d['about'] is already in the blob (the on-page 'Highlights' text is copied from another issue, so the page text is not used)
    d['slug'] = slug
    return d

def index(slug):
    h = get('/indices/' + slug); L = lines(h); d = {'slug': slug}
    n = next(i for i, l in enumerate(L) if l.startswith('Home Indices'))
    d['name'] = L[n + 1]; d['symbol'] = L[n + 2].replace('Symbol:', '').strip()
    num = lambda t: float(re.sub(r'[^\d.\-]', '', t))
    d['ltp'] = num(L[n + 3])
    m = re.match(r'([+-]?[\d.,]+)\s*\(\s*([+-]?[\d.]+)%\s*\)', L[n + 4]); d['chg'] = num(m.group(1)); d['chg_pct'] = num(m.group(2))
    ps = L.index('Price Summary'); seq = L[ps + 1:ps + 20]
    def val(lbl):
        for x, l in enumerate(seq):
            if l.startswith(lbl):
                v = l[len(lbl):].strip() or seq[x + 1]
                return num(v) if re.search(r'\d', v) else None
    d['open'] = val('Open'); d['prev_close'] = val('Prev Close'); d['high'] = val("Today's High"); d['low'] = val("Today's Low"); d['w52_high'] = val('52W High'); d['w52_low'] = val('52W Low')
    d['as_of'] = (re.search(r'As of ([^,]+, [\d:]+ [ap]m)', ' '.join(L)) or [0, None])[1]
    d['faq'] = jsonld_faq(h)
    return d

if __name__ == '__main__':
    a = sys.argv[1:] or ['hdfc-aggressive-hybrid-fund', 'lalbaba-engineering-ltd', 'nifty-50']
    os.makedirs(RAW, exist_ok=True)
    for name, fn, s in (('mf', mf, a[0]), ('ipo', ipo, a[1]), ('index', index, a[2])):
        data = fn(s); json.dump(data, open(os.path.join(RAW, f'{name}.json'), 'w'), ensure_ascii=False, indent=1); print(name, s, 'ok')
