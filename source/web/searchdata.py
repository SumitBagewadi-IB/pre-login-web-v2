"""Header search: category tags and the lazy-loaded datasets.

The search box has filter chips: All, Stocks, F&O, Mutual funds, Commodity, Currency.
- tag_items() adds `c` (space-separated categories) to every item of the small base index (assets/search-index.js).
- extra_items() adds commodity contracts, currency pairs and a few popular stocks to the base index.
- write_datasets() writes the two big sets that site.js loads on demand: assets/search-stocks.js (every stock, F&O stocks and
  option-chain pages) and assets/search-funds.js (every mutual fund scheme). Rows are arrays to keep the files small."""
import glob, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
RECORDS = os.path.join(HERE, '..', 'raw', 'records')
MF_CALCS = {'sip-calculator', 'step-up-sip-calculator', 'lumpsum-calculator', 'swp-calculator', 'goal-planning-calculator'}
ALL_SEGMENTS = {'brokerage-calculator', 'margin-calculator'}


def _js(name):
    s = open(os.path.join(HERE, 'js', name), encoding='utf-8').read()
    return json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))


FNO_SYMBOLS = {r[1] for r in _js('tools-ss-data.js')['rows'] if r[-2]} if os.path.exists(os.path.join(HERE, 'js', 'tools-ss-data.js')) else set()
POPULAR_STOCKS = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'SBIN', 'BHARTIARTL', 'ITC']


def cats(path):
    """Chip categories for a live-site path."""
    p = path.split('#')[0].split('?')[0]
    c = []
    def add(*x):
        for i in x:
            if i not in c: c.append(i)
    if p.startswith('/stock/') and p.endswith('-nse-option-chain'): add('fno')
    elif p.startswith('/stock/') and not p.startswith(('/stock/market-movers', '/stock/screener', '/stock/corporate-actions', '/stock/stocks-list')): add('stocks')
    if p in ('/stock', '/equity-trading', '/stock-sip', '/margin-trading-facility', '/ipo', '/etf', '/stock/market-movers', '/stock/screener', '/stock/corporate-actions') \
            or p.startswith(('/ipo/', '/stock/stocks-list', '/etf/')): add('stocks')
    if p == '/etf' or p.startswith('/etf/'): add('mf')
    if p.startswith('/indices'): add('stocks', 'fno')
    if p in ('/derivative-trading', '/f&o', '/ib-algo', '/option-chain', '/option-analytics', '/f&o-analytics'): add('fno')
    if p.startswith('/mutual-fund'): add('mf')
    if p.startswith('/calculators/'):
        s = p.split('/')[-1]
        if s in MF_CALCS or s.endswith('-sip-calculator'): add('mf')
        if s in ALL_SEGMENTS: add('stocks', 'fno', 'commodity', 'currency')
        if s == 'greeks-calculator': add('fno')
        if s == 'stock-average-calculator': add('stocks')
    if p.startswith('/commodity'): add('commodity')
    if p.startswith('/currency'): add('currency')
    return ' '.join(c)


def _path_when(u, LOCAL, SITE):
    if u.startswith(SITE): return u[len(SITE):] or '/'
    base = u.split('#')[0]
    for k, v in LOCAL.items():
        if v == base: return k
    return ''


def tag_items(idx, LOCAL, SITE):
    for it in idx:
        if it.get('c') is None:
            c = cats(_path_when(it['u'], LOCAL, SITE))
            if c: it['c'] = c
        k = it.get('k') or ''
        if it['g'] == 'Stocks' and k.upper() in FNO_SYMBOLS and 'fno' not in (it.get('c') or ''): it['c'] = ((it.get('c') or '') + ' fno').strip()
        if it['g'] in ('Stocks', 'Indices') and k and ' ' not in k: it['x'] = k.lower()   # symbol: an exact symbol match ranks first
    return idx


def extra_items(idx, L, shell):
    """Commodity contracts, currency pairs and popular stocks (so the first view of each chip is useful before the datasets load)."""
    import pages_prod as P
    have = {i['u'] for i in idx}
    out = []
    for n, kind, size in P.CONTRACTS:
        out.append(dict(t=f'{n} (MCX)', s=f'{kind} · lot {size} · indicative', u=L('/commodity-trading') + '#contracts', g='Commodity', k=f'mcx {kind.lower()} commodity futures options', c='commodity'))
    for pair, sym, name, size, *_ in P.PAIRS:
        out.append(dict(t=pair, s=f'{name} · {sym} · lot {size}', u=L('/currency-trading') + '#pairs', g='Currency', k=f'{sym.lower()} forex currency futures options inr', c='currency'))
    ss = _js('tools-ss-data.js')['rows']
    by = {r[1]: r for r in ss}
    for tk in POPULAR_STOCKS:
        r = by.get(tk)
        if not r: continue
        u = L('/stock/' + r[2])
        if u in have: continue
        out.append(dict(t=r[0], s=f'{tk} · NSE · {r[3]}', u=u, g='Stocks', k=tk.lower(), x=tk.lower(), c='stocks fno' if r[-2] else 'stocks'))
    return idx + out


ACRONYMS = {'sbi', 'etf', 'hdfc', 'icici', 'lic', 'uti', 'ongc', 'ntpc', 'nhpc', 'bhel', 'sail', 'tcs', 'itc', 'idfc', 'pnb', 'rec', 'pfc', 'irfc', 'ircon', 'nmdc', 'gail',
            'cpse', 'psu', 'ipo', 'fof', 'amc', 'nfo', 'ev', 'ai', 'it', 'usa', 'uk', 'nse', 'bse', 'mcx', 'sr', 'ii', 'iii', 'iv', 'vi', 'vii', 'viii', 'ix', 'bees', 'mf'}
SMALL = {'of', 'and', 'the', 'in', 'for'}


def _title(slug):
    """Readable name from a slug when no real name is available."""
    out = []
    for w in slug.replace('_', '-').split('-'):
        if not w: continue
        out.append(w.upper() if w in ACRONYMS else w if w in SMALL and out else w.capitalize())
    return ' '.join(out)


def write_datasets(out_dir, LOCAL, SITE):
    """assets/search-stocks.js and assets/search-funds.js. Returns (stock rows, fund rows)."""
    def norm(s):   # same company under two slugs ("X Ltd" and "X Limited"): one key
        w = s.lower().replace('&', ' and ').split()
        while len(w) > 1 and w[-1] in ('ltd', 'limited', 'lim', 'lt', 'l', 'ltd.', 'ltd'): w.pop()
        return re.sub(r'[^a-z0-9]', '', ''.join(w))
    az = _js('tools-az-stocks.js')['items']; ss = _js('tools-ss-data.js')['rows']
    not_stocks = {'market-movers', 'screener', 'corporate-actions'}   # pages under /stock/ that are not a company
    local_stock = {p[len('/stock/'):]: f for p, f in LOCAL.items() if p.startswith('/stock/') and '/' not in p[len('/stock/'):]
                   and p[len('/stock/'):] not in not_stocks and not re.fullmatch(r'\d+nsetest', p[len('/stock/'):])}
    rows, seen_name, seen_slug = [], set(), set()
    def file_of(slug):
        f = local_stock.get(slug)
        return None if f is None else ('' if f == f'stock-{slug}.html' else f)   # '' = the default file name
    for r in ss:   # screener set: has ticker, sector and the F&O flag
        name, tk, slug, sector = r[0], r[1], r[2], r[3]
        f = file_of(slug)
        if f is None or slug in seen_slug: continue
        rows.append([name, slug, tk, sector, 1 if r[-2] else 0] + ([f] if f else [])); seen_slug.add(slug); seen_name.add(norm(name))
    for name, slug in az:
        f = file_of(slug)
        if f is None or slug in seen_slug: continue
        seen_slug.add(slug)
        if norm(name) in seen_name: continue   # the same company under a second slug
        rows.append([name, slug, '', '', 0] + ([f] if f else [])); seen_name.add(norm(name))
    for slug in sorted(local_stock):   # stock pages that are in neither list: name from the slug
        if slug in seen_slug or slug.endswith('-nse-option-chain') or slug.startswith('stocks-list'): continue
        f = file_of(slug); seen_slug.add(slug)
        if norm(_title(slug)) in seen_name: continue
        rows.append([_title(slug), slug, '', '', 0] + ([f] if f else [])); seen_name.add(norm(_title(slug)))
    rows.sort(key=lambda r: r[0].lower())
    names = {}
    for r in rows: names[re.sub(r'-(ltd|limited|l|lt)$', '', r[1])] = r[0]
    oc = []
    for p, f in sorted(LOCAL.items()):
        if p.startswith('/stock/') and p.endswith('-nse-option-chain'):
            base = p[len('/stock/'):-len('-nse-option-chain')]
            nm = names.get(re.sub(r'-(ltd|limited|l|lt)$', '', base)) or _title(base)
            oc.append([nm, f])
    oc.sort(key=lambda r: r[0].lower())
    asof = _js('tools-az-stocks.js').get('asof', '')
    open(os.path.join(out_dir, 'search-stocks.js'), 'w', encoding='utf-8').write(
        'window.IB_SX=' + json.dumps({'asof': asof, 'rows': rows, 'oc': oc}, ensure_ascii=False, separators=(',', ':')) + ';')

    mf = _js('tools-mf-data.js'); keys = mf['keys']
    amc = {d['sl']: d['amc'] for d in (dict(zip(keys, r)) for r in mf['rows'])}   # the screener set knows the fund house
    funds, seen = [], set()
    for f in sorted(glob.glob(os.path.join(RECORDS, 'mf-*.json'))):
        try: d = json.load(open(f, encoding='utf-8'))
        except Exception: continue
        slug = d.get('slug')
        if not slug or slug in seen or '/mutual-fund/' + slug not in LOCAL: continue
        seen.add(slug)
        fl = LOCAL['/mutual-fund/' + slug]
        funds.append([d.get('name') or _title(slug), slug, d.get('category') or 'Mutual fund', amc.get(slug, '')] + ([fl] if fl != f'mf-{slug}.html' else []))
    funds.sort(key=lambda r: r[0].lower())
    open(os.path.join(out_dir, 'search-funds.js'), 'w', encoding='utf-8').write(
        'window.IB_MFX=' + json.dumps({'asof': mf.get('asof', ''), 'rows': funds}, ensure_ascii=False, separators=(',', ':')) + ';')
    return len(rows), len(funds)
