"""Tools: stock screener, corporate actions, mutual fund screener, scheme comparison, NFO list and the A to Z stock and ETF lists.
Data comes from data_tools/*.json (read from the live site on 10 Dec 2026, see each page's note). The big datasets are written to
js/tools-*.js at import time (the build copies js/ to assets/), so the markup stays small and the page JS (js/tools.js) does the filtering."""
import json, os, re, string
from shell import *
from data import inr, SNAP

HERE = os.path.dirname(os.path.abspath(__file__))
JS_DIR = os.path.join(HERE, 'js')
TOOLS_SNAP = '10 Dec 2026'
LIVE = SITE
def _load(f):
    with open(os.path.join(HERE, 'data_tools', f), encoding='utf-8') as fh: return json.load(fh)
def _dump_js(name, var, obj):
    os.makedirs(JS_DIR, exist_ok=True)
    with open(os.path.join(JS_DIR, name), 'w', encoding='utf-8') as fh:
        fh.write(f'window.{var}=' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';')

AZ = _load('az.json')
STK_NAME = {s: n for v in AZ['stock'].values() for n, s, _ in v['items']}

def _smart(n):
    """Fallback display name for upper-case exchange names: HDFC BANK LTD -> HDFC Bank Ltd."""
    out = []
    for w in re.split(r'(\s+)', n.strip()):
        if not w.strip(): out.append(w); continue
        core = re.sub(r'[^A-Za-z]', '', w)
        if w.upper() in ('LTD', 'LTD.', 'LIMITED'): out.append('Ltd' if w.upper().startswith('LTD') else 'Limited')
        elif len(core) <= 4 and not re.search(r'[AEIOUaeiou]', core): out.append(w.upper())
        elif w.isupper() or w.islower(): out.append(w.capitalize() if len(w) > 3 else w.upper() if len(core) <= 3 else w.capitalize())
        else: out.append(w)
    return ''.join(out)

def _local_map():
    """Registered local pages for stock and fund slugs, so list links go to a local page when one exists."""
    return {p.rsplit('/', 1)[1]: f for p, f in LOCAL.items() if p.startswith(('/stock/', '/mutual-fund/')) and p.count('/') == 2}

# ---------------------------------------------------------------- datasets -> js assets
def _stock_rows():
    rows = []
    for x in _load('screener.json'):
        if x['d'] != x['s'] or 'NCD' in x['n'] or not x['o'] or not x['c']: continue
        rows.append([STK_NAME.get(x['sl']) or _smart(x['n']), x['s'], x['sl'], x['sec'] or 'Others', ['Large Cap', 'Mid Cap', 'Small Cap'].index(x['mc']),
                     x['c'], x['o'], x['h'], x['l'], round(x['m'], 2), 1 if x['f'] else 0, 1 if x['mtf'] else 0])
    return rows
SS_ROWS = _stock_rows()

MF_KEYS = ['sl', 'n', 'amc', 'cat', 'sub', 'r1', 'r3', 'r5', 'rt', 'rk', 'aum', 'sip', 'nav', 'nd', 'er', 'el', 'ms', 'ml', 'pl', 'op', 'inc', 'etf', 'lock', 'r6', 'rl', 'c1', 'c3', 'c5', 'fm', 'obj']
MF = _load('mf.json')
MF_ROWS = []
for _x in MF:
    r = [_x.get(k) for k in MF_KEYS]
    r[2] = (r[2] or '').replace(' Mutual Fund', '')
    MF_ROWS.append(r)

CA_RAW = _load('corp_actions.json')
CA_ROWS = []
for _x in CA_RAW:
    d = _x['ds'] if len(_x['ds']) <= 520 else _x['ds'][:517].rstrip() + '...'
    types = {'Dividend': ['Dividend'], 'Bonus': ['Bonus'], 'Rights': ['Rights'], 'BoardMeetings': ['Board meeting']}[_x['ev']]
    if _x['ev'] == 'BoardMeetings':
        if re.search(r'buy[- ]?back', _x['ds'], re.I): types.append('Buyback')
        if re.search(r'stock split|sub-?division|split of', _x['ds'], re.I): types.append('Split')
    CA_ROWS.append([_x['sl'], _x['n'], _x['sy'], types, _x['dt'], _x['pr'], _x['rd'], _x['cd'], _x['an'], d, _x['mc'] or '', _x['lg']])

_dump_js('tools-ss-data.js', 'IB_SS', {'asof': TOOLS_SNAP, 'rows': SS_ROWS})
_dump_js('tools-mf-data.js', 'IB_MF', {'asof': TOOLS_SNAP, 'keys': MF_KEYS, 'rows': MF_ROWS})
_dump_js('tools-ca-data.js', 'IB_CA', {'asof': TOOLS_SNAP, 'rows': CA_ROWS})

def _az_items(kind):
    d = AZ[kind]
    return {l: [(n, s) for n, s, _ in v['items']] for l, v in d.items()}
STK = _az_items('stock'); ETF = _az_items('etf')
_all = sorted({(n, s) for v in STK.values() for n, s in v}, key=lambda t: t[0].lower())
_dump_js('tools-az-stocks.js', 'IB_AZ', {'asof': TOOLS_SNAP, 'items': [[n, s] for n, s in _all]})

# ---------------------------------------------------------------- shared markup
def ldjson(name, crumbs):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': t, 'item': SITE + (h or '')} for i, (t, h) in enumerate(crumbs)]}

def sicon(n): return ico(n)
SCRIPT = ('assets/tools.js',)

def related(items):
    return section('Related tools', feat_grid(items, 3))

def search_box(id_, label, ph, extra=''):
    return (f'<div class="ds-search ds-tl-q">{ico("search")}<input id="{id_}" type="search" placeholder="{E(ph)}" aria-label="{E(label)}" autocomplete="off" {extra}></div>')

def fgroup(title, body, id_=None, hint=''):
    h = f' <span class="ds-tl-hint">{hint}</span>' if hint else ''
    return f'<fieldset class="ds-tl-fs"{(" id=" + chr(34) + id_ + chr(34)) if id_ else ""}><legend>{title}{h}</legend>{body}</fieldset>'

def chk(name, val, label, count=None, checked=False):
    c = f'<em>{count}</em>' if count is not None else ''
    return f'<label class="ds-tl-chk"><input type="checkbox" name="{name}" value="{E(str(val))}"{" checked" if checked else ""}><span>{label}</span>{c}</label>'

def rng_inputs(id_, label, unit_pre='', unit_post='', ph=('Min', 'Max')):
    return (f'<div class="ds-tl-rng"><div class="ds-in">{f"<span>{unit_pre}</span>" if unit_pre else ""}<input id="{id_}-min" type="text" inputmode="decimal" placeholder="{ph[0]}" aria-label="{E(label)} minimum" data-num autocomplete="off">{f"<b>{unit_post}</b>" if unit_post else ""}</div>'
            f'<span aria-hidden="true">to</span>'
            f'<div class="ds-in">{f"<span>{unit_pre}</span>" if unit_pre else ""}<input id="{id_}-max" type="text" inputmode="decimal" placeholder="{ph[1]}" aria-label="{E(label)} maximum" data-num autocomplete="off">{f"<b>{unit_post}</b>" if unit_post else ""}</div></div>')

def sel(id_, label, opts):
    o = ''.join(f'<option value="{v}">{t}</option>' for v, t in opts)
    return f'<div class="ds-tl-sel"><label class="ds-sr" for="{id_}">{label}</label><select class="ds-sel" id="{id_}">{o}</select></div>'

def filters_shell(id_, title, body, unit):
    """The filter panel. On wide screens it is a sticky side card; below 1025px it is a bottom sheet."""
    x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
    return (f'<aside class="ds-tl-filters" id="{id_}-filters" aria-labelledby="{id_}-ft" tabindex="-1">'
            f'<div class="ds-tl-fh"><h3 id="{id_}-ft">{title}</h3><button type="button" class="ds-icon-btn ds-tl-x" data-act="close" aria-label="Close filters">{x}</button></div>'
            f'<div class="ds-tl-fb">{body}</div>'
            f'<div class="ds-tl-ff"><button type="button" class="ds-btn ds-btn-s" data-act="reset">Reset</button>'
            f'<button type="button" class="ds-btn ds-btn-p" data-act="apply">Show <span data-n>0</span> {unit}</button></div></aside><div class="ds-tl-scrim" data-scrim hidden></div>')

FILTER_BTN = ('<button type="button" class="ds-btn ds-btn-s ds-tl-fbtn" data-act="open" aria-haspopup="dialog" aria-controls="{id}-filters">'
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>Filters<span class="ds-tl-badge" data-badge hidden>0</span></button>')

def tl_note(txt): return f'<p class="ds-note">{txt}</p>'

# ================================================================= 1. STOCK SCREENER
def screener():
    from collections import Counter
    secs = Counter(r[3] for r in SS_ROWS)
    caps = Counter(r[4] for r in SS_ROWS)
    faqs = [
        ('What is a stock screener?', 'A stock screener narrows thousands of listed stocks to the few that match your rules, such as market cap, price, sector or how the stock moved today. Use it to build a shortlist, then read the stock page before you decide.'),
        ('Where does the data come from?', f'The list is a snapshot of the live Indiabulls stock screener taken on {TOOLS_SNAP}: NSE stocks with their last close, open, high, low and market cap. Change is the close against the same day’s open, not against the previous close. Prices are not live on this page.'),
        ('What do large cap, mid cap and small cap mean?', 'Companies are ranked by market value. By the AMFI convention, the top 100 are large caps, the next 150 are mid caps and the rest are small caps. Smaller companies tend to move more, both up and down.'),
        ('What does MTF eligible mean?', 'These stocks are approved for the Margin Trading Facility. You pay part of the value upfront and the rest is funded, at a flat 14% interest at Indiabulls Securities. Margin magnifies gains and losses, so read the risk disclosure first.'),
        ('Why is there no P/E or ROE filter?', 'The live screener does not publish these fields yet, and this page does not make numbers up. When the data is available, the filter panel will list them.'),
        ('Is the screener investment advice?', 'No. A screen shows what matches your rules, not what is a good buy. Check the company, the risks and your own goals before you invest.'),
    ]
    summ = (f'<div class="ds-card"><h2 class="ds-h3" style="margin-top:0">What is in this screener</h2><ul class="ds-list">'
            f'<li><strong>{inr(len(SS_ROWS))} NSE stocks:</strong> {caps[0]} large caps, {caps[1]} mid caps and the {inr(caps[2])} largest small caps.</li>'
            f'<li><strong>{len(secs)} sectors,</strong> with price, market cap, F&amp;O and MTF filters.</li>'
            f'<li>Sort any column, pick your columns and save your own presets.</li></ul>'
            f'<p class="ds-note">Snapshot of the live screener, {TOOLS_SNAP}. Last close, NSE.</p></div>')
    sector_html = ''.join(chk('sec', s, E(s), c) for s, c in sorted(secs.items(), key=lambda t: t[0].lower()))
    capnames = ['Large cap', 'Mid cap', 'Small cap']
    fb = (fgroup('Market cap type', ''.join(chk('cap', i, capnames[i], caps[i]) for i in range(3)))
          + fgroup('Price (₹)', rng_inputs('ss-price', 'Price', '₹'))
          + fgroup('Market cap (₹ Cr)', rng_inputs('ss-mcap', 'Market cap', '₹', 'Cr'))
          + fgroup('Change from open', sel('ss-chg', 'Change from open', [('', 'Any'), ('>0', 'Up today'), ('>2', 'Up more than 2%'), ('>5', 'Up more than 5%'), ('<0', 'Down today'), ('<-2', 'Down more than 2%'), ('<-5', 'Down more than 5%')]))
          + fgroup('Trading', chk('fno', 1, 'F&amp;O available') + chk('mtf', 1, 'MTF eligible'))
          + fgroup(f'Sector <span class="ds-tl-hint">({len(secs)})</span>',
                   f'<div class="ds-search ds-tl-q">{ico("search")}<input id="ss-secq" type="search" placeholder="Search sectors" aria-label="Search sectors" autocomplete="off"></div>'
                   f'<div class="ds-tl-list" id="ss-seclist" tabindex="0" role="group" aria-label="Sectors">{sector_html}<p class="ds-tl-none" hidden>No sector matches.</p></div>'))
    lm = E(json.dumps(_local_map()), quote=True)
    tool = (f'<div class="ds-tl" data-tl="ss" data-lm="{lm}" id="ss-root">{filters_shell("ss", "Filters", fb, "stocks")}'
            f'<div class="ds-tl-main">'
            f'<div class="ds-tl-pre"><div class="ds-chips ds-filter" role="group" aria-label="Presets" id="ss-presets"></div>'
            f'<button type="button" class="ds-btn ds-btn-s ds-tl-sm" id="ss-save" aria-expanded="false">Save preset</button></div>'
            f'<form class="ds-tl-savef" id="ss-saveform" hidden><label class="ds-sr" for="ss-savename">Preset name</label>'
            f'<div class="ds-in"><input id="ss-savename" type="text" maxlength="24" placeholder="Name this preset" autocomplete="off"></div>'
            f'<button class="ds-btn ds-btn-p" type="submit">Save</button><button class="ds-btn ds-btn-s" type="button" id="ss-savex">Cancel</button><p class="ds-msg" id="ss-savemsg" role="status"></p></form>'
            f'<div class="ds-toolbar ds-tl-tb">{search_box("ss-q", "Search by company name or symbol", "Search company or symbol")}'
            f'<div class="ds-tl-tbr">{FILTER_BTN.format(id="ss")}'
            f'{sel("ss-sort", "Sort by", [("m:-1", "Market cap: high to low"), ("m:1", "Market cap: low to high"), ("c:-1", "Price: high to low"), ("c:1", "Price: low to high"), ("ch:-1", "Change: high to low"), ("ch:1", "Change: low to high"), ("n:1", "Name: A to Z"), ("n:-1", "Name: Z to A")])}'
            f'<details class="ds-tl-menu" id="ss-cols"><summary class="ds-btn ds-btn-s">Columns</summary><div class="ds-tl-pop" role="group" aria-label="Choose columns"></div></details></div></div>'
            f'<div class="ds-tl-info"><p class="ds-tl-count" id="ss-count" role="status" aria-live="polite"></p><button type="button" class="ds-link" id="ss-reset" hidden>Reset all</button></div>'
            f'<div class="ds-tl-active" id="ss-active" aria-label="Applied filters"></div>'
            f'<div class="ds-tw ds-sticky1 ds-tl-tw" id="ss-tw"><table id="ss-table"><caption class="ds-sr">Stock screener results</caption><thead></thead><tbody></tbody></table>'
            f'<div class="ds-empty" id="ss-empty" hidden><p>No stocks match these filters.</p><button type="button" class="ds-btn ds-btn-s" data-act="reset">Reset filters</button></div></div>'
            f'<nav class="ds-tl-pager" id="ss-pager" aria-label="Pagination"></nav>'
            f'{tl_note(f"Snapshot of the live Indiabulls screener, {TOOLS_SNAP}: {inr(len(SS_ROWS))} NSE stocks (all large and mid caps and the largest small caps), last close in ₹, market cap in ₹ crore. Change is close against open. Not a recommendation.")}'
            f'</div></div>')
    body = hero('stock-screener', 'Stock screener', 'Filter NSE stocks by market cap, price, sector, F&amp;O and MTF eligibility. Sort, pick your columns, save your presets, then trade the ones you like at ₹11 flat*.',
                None, lead=False, actions=False, extra=summ, crumbs=[('Home', '/'), ('Stocks', '/stock'), ('Stock screener', None)])
    body += section(f'Screen stocks (<span id="ss-total">{inr(len(SS_ROWS))}</span>)', tool, id='screener')
    body += band('Found a stock to watch? Trade it at ₹11 flat.', 'Open a free Demat account in minutes. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('How to use the screener', steps([
        ('Start with a preset', 'Pick Large caps, F&amp;O stocks or MTF eligible, or save your own after you set the filters.'),
        ('Narrow it down', 'Add price, market cap, change and sector filters. The count updates as you go.'),
        ('Sort and compare', 'Sort any column and pick the columns you need. Open a stock page to read more.'),
        ('Trade it', 'Open a free Demat account and place the order at ₹11 flat per executed order*.')]))
    body += related([('chart', 'Market movers', 'Top gainers and losers on NSE today.', '/stock/market-movers', None),
                     ('bell', 'Corporate actions', 'Dividends, bonus, splits and rights by date.', '/stock/corporate-actions', None),
                     ('layers', 'Stocks A to Z', 'Browse every listed stock by its first letter.', '/stock/stocks-list', None)])
    body += section('Frequently asked questions', faq(faqs))
    body += f'<p class="ds-fine" style="margin-top:24px">Investments in the securities market are subject to market risks. Read all related documents carefully before investing. This screen is for information and is not investment advice.</p>'
    return page('stock-screener', 'Stock Screener: Filter NSE Stocks by Market Cap, Price and Sector | Indiabulls Securities',
                'Filter NSE stocks by market cap, price, sector, F&O and MTF eligibility. Sort, choose columns and save presets, then trade at ₹11 flat per executed order.',
                body, '/stock/screener', [faq_ld(faqs), ldjson('Stock screener', [('Home', ''), ('Stocks', '/stock'), ('Stock screener', '/stock/screener')])], scripts=('assets/tools-ss-data.js',) + SCRIPT)

# ================================================================= 2. CORPORATE ACTIONS
# Rebuilt page. Data: assets/ca-data.js (window.IB_CAD), written by build_assets() below once every page module has registered,
# so the stock links can be resolved with L(). Page script: js/ca.js. Classes: ds-ca-* (css/tools2.css).
import functools
import html as _hl

REC_DIR = os.path.normpath(os.path.join(HERE, '..', 'raw', 'records'))
_MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
def _dfmt(iso):
    y, m, d = iso.split('-')
    return f'{d} {_MON3[int(m) - 1]} {y}'

@functools.lru_cache(maxsize=None)
def _rec_symbol(slug):
    """Trading symbol of a stock, read from the record's own page description ('Check X Ltd (SYMBOL) Share Price Today ...'). '' when unknown."""
    try:
        with open(os.path.join(REC_DIR, f'stock-{slug}.json'), encoding='utf-8') as fh: d = json.load(fh)
    except Exception:
        return ''
    m = re.search(r'\(([^()\s]{1,20})\)\s+Share Price', _hl.unescape(d.get('description') or ''))
    return m.group(1) if m else ''

def _clean_desc(s):
    """The exchange text arrives with words run together ('Ltdhas', 'SharesTrading', 'eUect'). Fix the common cases, nothing else."""
    s = re.sub(r'\b(Ltd|Limited|Ltd\.)[- ]?(?=has informed)', r'\1 ', s)
    s = s.replace('eUect', 'effect')
    s = re.sub(r'(?<=[a-z]{3})(?=[A-Z][a-z])', ' ', s)
    return re.sub(r'\s{2,}', ' ', s).strip()

CA_KEY = {'Dividend': 'dividend', 'Bonus': 'bonus', 'Rights': 'rights', 'Board meeting': 'board', 'Buyback': 'buyback', 'Split': 'split'}
CA_TYPES = [('all', 'All'), ('dividend', 'Dividends'), ('split', 'Splits'), ('bonus', 'Bonus'), ('rights', 'Rights'), ('buyback', 'Buybacks'), ('board', 'Board meetings')]

def _ca_kind(text):
    """interim, final or special when the notice names exactly one of them; '' otherwise."""
    kinds = [k for k in ('interim', 'final', 'special') if re.search(r'\b' + k + r'\b', text, re.I)]
    return kinds[0] if len(kinds) == 1 else ''

def _ca_payload():
    """Rows for the page script. Index: 0 name, 1 symbol, 2 stock page href, 3 slug, 4 logo file, 5 market cap class, 6 types (primary first),
    7 amount or ratio, 8 rights premium, 9 record date, 10 ex-date (board meetings: meeting date), 11 announced, 12 text, 13 dividend kind, 14 per share or per unit."""
    rows = []
    for x, r in zip(CA_RAW, CA_ROWS):
        slug = x['sl'] or ''
        sym = x['sy'] or (_rec_symbol(slug) if slug else '')
        txt = x['ds']
        unit = 'unit' if re.search(r'per unit', txt, re.I) and not re.search(r'per (equity )?share', txt, re.I) else 'share'
        rows.append([x['n'], sym, L('/stock/' + slug) if slug else '', slug, x['lg'] or (sym.lower() + '.webp' if sym else ''), (x['mc'] or '').capitalize(),
                     [CA_KEY[t] for t in r[3]], x['dt'], x['pr'], x['rd'], x['cd'], x['an'], _clean_desc(r[9]),
                     _ca_kind(txt) if x['ev'] == 'Dividend' else '', unit])
    return {'asof': TOOLS_SNAP, 'site': SITE, 'rows': rows}

def _write_asset(out, name, var, obj):
    with open(os.path.join(out, name), 'w', encoding='utf-8') as fh:
        fh.write(f'window.{var}=' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';')

def _t2_search(id_, label, ph):
    return f'<div class="ds-search">{ico("search")}<input id="{id_}" type="search" placeholder="{E(ph)}" aria-label="{E(label)}" autocomplete="off" enterkeyhint="search"></div>'

def _t2_chip(v, label, on=False, count=False):
    c = ' <span class="ds-ca-n" data-n></span>' if count else ''   # the space keeps "Open now 5" readable for screen readers
    return f'<button type="button" data-v="{E(v)}" aria-pressed="{"true" if on else "false"}"{" class=on" if on else ""}>{label}{c}</button>'

def _ca_window():
    drb = sorted(x['cd'] for x in CA_RAW if x['ev'] != 'BoardMeetings')
    bm = sorted(x['cd'] for x in CA_RAW if x['ev'] == 'BoardMeetings')
    return drb[0], drb[-1], bm[0], bm[-1]

def corp_actions():
    d0, d1, b0, b1 = _ca_window()
    faqs = [
        ('What are corporate actions?', 'A corporate action is a decision by a listed company that changes its shares or what shareholders receive, such as a dividend, bonus issue, stock split, rights issue or buyback.'),
        ('What is the record date and the ex-date?', 'The record date is the day the company checks who owns the shares. To get a dividend or bonus you must buy before the ex-date. Under the current T+1 settlement the ex-date and the record date usually fall on the same day.'),
        ('What does a bonus ratio like 2:5 mean?', 'It means 2 new shares for every 5 shares you hold. Your holding grows and the price adjusts, so the total value stays the same on the day.'),
        ('What is a rights issue?', 'A rights issue gives existing shareholders the right, not the obligation, to buy new shares at a set price. A ratio of 3:8 means 3 new shares for every 8 held.'),
        ('Why do the split and buyback filters show board meetings?', 'A split or buyback is only final after the board and sometimes shareholders approve it. These filters list the board meetings that will consider one. The terms come after the meeting.'),
        ('Can I add a record date to my calendar?', 'Yes. Open any card and choose Add to calendar. You get a calendar file (.ics) for that date with a reminder the day before. To add everything on screen at once, use Add all to calendar above the list.'),
        ('Where does this data come from?', f'It is a snapshot of the live Indiabulls corporate actions page taken on {TOOLS_SNAP}, from BSE and NSE announcements. Ex-dates for dividends, bonus and rights run from {_dfmt(d0)} to {_dfmt(d1)}, and board meetings from {_dfmt(b0)} to {_dfmt(b1)}. After the last date the list has no newer entries until the live feed is connected.'),
    ]
    when = ''.join(_t2_chip(v, l, v == 'up') for v, l in [('up', 'Upcoming'), ('past', 'Past'), ('all', 'All dates')])
    rng = ''.join(_t2_chip(v, l, v == 'any') for v, l in [('any', 'Any'), ('7', '7 days'), ('15', '15 days'), ('30', '30 days'), ('custom', 'Custom')])
    typ = ''.join(_t2_chip(v, l, v == 'all', True) for v, l in CA_TYPES)
    skel = '<div class="ds-card ds-flush ds-ca-sk" aria-hidden="true"><div class="ds-sk"></div></div>' * 3
    tool = (f'<div class="ds-ca" id="ca-root" data-site="{SITE}" data-asof="{E(TOOLS_SNAP)}">'
            f'<div class="ds-card ds-ca-sum" id="ca-sum" aria-label="Summary"><div class="ds-sk ds-ca-sumsk"></div></div>'
            f'<div class="ds-ca-ctl">'
            f'<div class="ds-ca-row"><div class="ds-ca-g"><span class="ds-ca-lab" id="ca-lw">Show</span><div class="ds-chips ds-filter" role="group" aria-labelledby="ca-lw" id="ca-when">{when}</div></div>'
            f'<div class="ds-ca-g"><span class="ds-ca-lab" id="ca-lr">Within</span><div class="ds-chips ds-filter" role="group" aria-labelledby="ca-lr" id="ca-range">{rng}</div></div></div>'
            f'<div class="ds-ca-dates" id="ca-dates" hidden><div><label for="ca-from">From</label><div class="ds-in"><input id="ca-from" type="date" autocomplete="off"></div></div>'
            f'<div><label for="ca-to">To</label><div class="ds-in"><input id="ca-to" type="date" autocomplete="off"></div></div><p class="ds-ca-hint" id="ca-hint"></p></div>'
            f'<div class="ds-ca-row ds-ca-row2"><div class="ds-chips ds-filter" role="group" aria-label="Type of corporate action" id="ca-type">{typ}</div>'
            f'{_t2_search("ca-q", "Search by company name or symbol", "Search company or symbol")}</div></div>'
            f'<div class="ds-ca-bar"><p class="ds-ca-count" id="ca-count" role="status" aria-live="polite"></p>'
            f'<div class="ds-ca-acts"><button type="button" class="ds-link" id="ca-reset" hidden>Reset filters</button>'
            f'<button type="button" class="ds-link" id="ca-ics" hidden>Add all to calendar</button></div></div>'
            f'<p class="ds-note ds-ca-tnote" id="ca-tnote" hidden></p>'
            f'<div id="ca-list" class="ds-ca-days" aria-label="Corporate actions by date">{skel}</div>'
            f'<div class="ds-card ds-empty ds-ca-empty" id="ca-empty" hidden></div>'
            f'<div class="ds-ca-moreb"><button type="button" class="ds-btn ds-btn-s" id="ca-more" hidden>Load more</button></div>'
            f'<p class="ds-sr" id="ca-live" role="status" aria-live="polite"></p>'
            f'<noscript><p class="ds-note">Turn on JavaScript to filter the list. The key dates are explained below.</p></noscript>'
            f'<p class="ds-note">Snapshot of the live Indiabulls corporate actions page, {TOOLS_SNAP}. Source: BSE and NSE announcements. Ex-dates for dividends, bonus and rights run from {_dfmt(d0)} to {_dfmt(d1)}, board meetings from {_dfmt(b0)} to {_dfmt(b1)}. '
            f'Dividend amounts are per share (per unit for trusts). Today is worked out in IST from your device clock. Not a recommendation.</p></div>')
    legend = ('<div class="ds-card"><ul class="ds-list">'
              '<li><strong>Dividend:</strong> cash per share, in ₹. Interim, final or special where the notice says so.</li>'
              '<li><strong>Bonus 2:5:</strong> 2 new shares for every 5 held.</li>'
              '<li><strong>Rights 3:8:</strong> the right to buy 3 new shares for every 8 held, at the premium shown.</li>'
              '<li><strong>Splits and buybacks</strong> appear as board meetings until the company announces the terms.</li></ul></div>')
    body = hero('stock-corporate-actions', 'Corporate actions',
                'Dividends, bonus issues, stock splits, rights issues, buybacks and board meetings by date. Search a company, pick a range and never miss a record date.',
                ['Every ex-date and record date in one dated list', 'Filter by type, date range or company', 'Add any date to your calendar in one tap'],
                lead=False, actions=False, crumbs=[('Home', '/'), ('Stocks', '/stock'), ('Corporate actions', None)])
    body += section(f'Corporate actions list {tag("Snapshot, " + TOOLS_SNAP)}', tool, id='actions')
    body += band('Own the stock before the record date.', 'Open a free Demat account and buy at ₹11 flat per executed order*.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('Key dates to know', feat_grid([
        ('clock', 'Announcement date', 'The day the company tells the exchange. Terms such as the amount or ratio are set here.', None, None),
        ('target', 'Record date', 'The day the company checks the shareholder list to decide who gets the benefit.', None, None),
        ('gift', 'Ex-date', 'Buy before this date to be eligible. From the ex-date the price adjusts for the benefit.', None, None)], 3))
    body += section('How to read the list', legend)
    body += related([('search', 'Stock screener', 'Filter stocks by market cap, price and sector.', '/stock/screener', None),
                     ('bell', 'News and events', 'Results calendar and market news.', '/news-and-events', None),
                     ('chart', 'Market movers', 'Top gainers and losers on NSE today.', '/stock/market-movers', None)])
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Corporate action details come from exchange filings and can change. Check the company announcement before you act. Investments in the securities market are subject to market risks.</p>'
    return page('stock-corporate-actions', 'Corporate Actions: Dividends, Bonus, Splits, Rights and Buybacks | Indiabulls Securities',
                'Latest and upcoming corporate actions: dividends, bonus issues, stock splits, rights issues, buybacks and board meetings with record dates. Search by company and add dates to your calendar.',
                body, '/stock/corporate-actions', [faq_ld(faqs), ldjson('Corporate actions', [('Home', ''), ('Stocks', '/stock'), ('Corporate actions', '/stock/corporate-actions')])],
                scripts=('assets/ca-data.js', 'assets/ca.js'))

# ================================================================= 3. MF SCREENER
def mf_filters():
    from collections import Counter, OrderedDict
    cat = OrderedDict()
    for r in MF_ROWS: cat.setdefault(r[3], Counter())[r[4]] += 1
    order = ['Equity', 'Debt', 'Hybrid', 'Commodities']
    cats = ''
    for c in order:
        if c not in cat: continue
        subs = ''.join(chk('sub', f'{c}|{s}', E(s), n) for s, n in sorted(cat[c].items()))
        cats += (f'<details class="ds-tl-cat"><summary>{c} <em>{sum(cat[c].values())}</em></summary><div class="ds-tl-list ds-tl-nested">{subs}</div></details>')
    amcs = Counter(r[2] for r in MF_ROWS)
    amc_html = ''.join(chk('amc', a, E(a), n) for a, n in sorted(amcs.items()))
    risks = Counter(r[9] for r in MF_ROWS)
    risk_html = ''.join(chk('risk', k, k.replace(' To ', ' to ').capitalize() if k != 'Very High' else 'Very high', risks.get(k, 0)) for k in ['Low', 'Low To Moderate', 'Moderate', 'Moderately High', 'High', 'Very High'])
    rate = Counter(r[8] for r in MF_ROWS)
    rate_html = ''.join(chk('rt', k, f'{k} star' + ('s' if k > 1 else ''), rate.get(k, 0)) for k in (5, 4, 3, 2, 1))
    body = (fgroup('Category', cats)
            + fgroup('Risk', risk_html) + fgroup('Rating', rate_html)
            + fgroup('Minimum return', sel('mf-r1', 'Minimum 1-year return', [('', '1-year: any'), ('0', '1-year: above 0%'), ('10', '1-year: above 10%'), ('20', '1-year: above 20%')])
                     + sel('mf-r3', 'Minimum 3-year return', [('', '3-year: any'), ('0', '3-year: above 0%'), ('8', '3-year: above 8%'), ('12', '3-year: above 12%'), ('15', '3-year: above 15%'), ('20', '3-year: above 20%')])
                     + sel('mf-r5', 'Minimum 5-year return', [('', '5-year: any'), ('0', '5-year: above 0%'), ('10', '5-year: above 10%'), ('15', '5-year: above 15%'), ('20', '5-year: above 20%')]))
            + fgroup('Fund size (AUM)', sel('mf-aum', 'Minimum fund size', [('', 'Any size'), ('100', 'Above ₹100 Cr'), ('500', 'Above ₹500 Cr'), ('1000', 'Above ₹1,000 Cr'), ('5000', 'Above ₹5,000 Cr'), ('10000', 'Above ₹10,000 Cr')]))
            + fgroup('Expense ratio', sel('mf-er', 'Maximum expense ratio', [('', 'Any'), ('0.5', 'Up to 0.5%'), ('1', 'Up to 1%'), ('1.5', 'Up to 1.5%'), ('2', 'Up to 2%'), ('2.5', 'Up to 2.5%')]))
            + fgroup('Minimum SIP', sel('mf-ms', 'Maximum minimum SIP amount', [('', 'Any'), ('100', 'Up to ₹100'), ('500', 'Up to ₹500'), ('1000', 'Up to ₹1,000')]) + chk('sip', 1, 'SIP available') + chk('idx', 1, 'Index funds only'))
            + fgroup(f'Fund house <span class="ds-tl-hint">({len(amcs)})</span>',
                     f'<div class="ds-tl-list" id="mf-amclist" tabindex="0" role="group" aria-label="Fund houses">{amc_html}</div>'))
    return body

def mf_screener():
    faqs = [
        ('How do I choose a mutual fund?', 'Start with your goal and time frame, then pick a category that fits. Compare funds in that category on long-term returns, risk, cost and fund size. Past returns do not guarantee future returns.'),
        ('What do the risk levels mean?', 'Risk runs from Low to Very high. It is the scheme’s own risk-o-meter label, which shows how much the value can swing. Equity schemes usually carry higher risk than debt schemes.'),
        ('What is the expense ratio?', 'It is the yearly fee the fund charges, as a percentage of your money. A lower ratio leaves more of the return with you. Direct plans cost less than regular plans.'),
        ('What do the star ratings mean?', 'Ratings are an independent score of how a fund did against similar funds. They look at the past and can change. Use them with the other columns, not on their own.'),
        ('How do I compare funds side by side?', 'Tick up to 4 funds in the list and open Compare. You will see NAV, returns, risk, fund size, cost and portfolio overlap next to each other.'),
        ('How many funds are listed here?', f'This page holds a snapshot of {inr(len(MF_ROWS))} schemes from the live Indiabulls mutual fund screener, taken on {TOOLS_SNAP}. The live service shows more; this list is the part that its search returned.'),
        ('Can I start a SIP from here?', 'Yes. Open a free Demat and mutual fund account, pick a scheme and start a SIP from as little as ₹100 where the scheme allows it.'),
    ]
    summ = (f'<div class="ds-card"><h2 class="ds-h3" style="margin-top:0">What is in this screener</h2><ul class="ds-list">'
            f'<li><strong>{inr(len(MF_ROWS))} schemes</strong> from {len(set(r[2] for r in MF_ROWS))} fund houses.</li>'
            f'<li>Filter by category, risk, rating, returns, size, cost and minimum SIP.</li><li>Tick up to 4 funds and compare them side by side.</li></ul>'
            f'<p class="ds-note">Snapshot of the live screener, {TOOLS_SNAP}. NAV and returns as of 08 Dec 2026.</p></div>')
    lm = E(json.dumps(_local_map()), quote=True)
    cmpurl = L('/mutual-fund/scheme-comparison')
    tool = (f'<div class="ds-tl" data-tl="mfs" data-lm="{lm}" data-cmp="{E(cmpurl)}" id="mf-root">{filters_shell("mf", "Filters", mf_filters(), "funds")}'
            f'<div class="ds-tl-main">'
            f'<div class="ds-tl-pre"><div class="ds-chips ds-filter" role="group" aria-label="Presets" id="mf-presets"></div></div>'
            f'<div class="ds-toolbar ds-tl-tb">{search_box("mf-q", "Search fund name or fund house", "Search fund or fund house")}'
            f'<div class="ds-tl-tbr">{FILTER_BTN.format(id="mf")}'
            f'{sel("mf-sort", "Sort by", [("pop:1", "Popularity"), ("rt:-1", "Rating: high to low"), ("r1:-1", "1-year return"), ("r3:-1", "3-year return"), ("r5:-1", "5-year return"), ("aum:-1", "Fund size: high to low"), ("er:1", "Expense ratio: low to high"), ("n:1", "Name: A to Z")])}</div></div>'
            f'<div class="ds-tl-info"><p class="ds-tl-count" id="mf-count" role="status" aria-live="polite"></p><button type="button" class="ds-link" id="mf-reset" hidden>Reset all</button></div>'
            f'<div class="ds-tl-active" id="mf-active" aria-label="Applied filters"></div>'
            f'<div class="ds-tw ds-sticky1 ds-tl-tw" id="mf-tw"><table id="mf-table"><caption class="ds-sr">Mutual fund screener results</caption><thead></thead><tbody></tbody></table>'
            f'<div class="ds-empty" id="mf-empty" hidden><p>No funds match these filters.</p><button type="button" class="ds-btn ds-btn-s" data-act="reset">Reset filters</button></div></div>'
            f'<nav class="ds-tl-pager" id="mf-pager" aria-label="Pagination"></nav>'
            f'{tl_note(f"Snapshot of the live Indiabulls mutual fund screener, {TOOLS_SNAP}: {inr(len(MF_ROWS))} schemes, regular plans (growth). Returns are annualised for 3 and 5 years, as published by the fund data provider. Fund size in ₹ crore. Mutual fund investments are subject to market risks; past performance is not a guide to future returns.")}'
            f'</div></div>'
            f'<div class="ds-tl-cmpbar" id="mf-cmpbar" role="region" aria-label="Funds to compare" hidden><div class="ds-wrap"><div class="ds-tl-cmpin"><div class="ds-tl-cmplist" id="mf-cmplist"></div>'
            f'<div class="ds-tl-cmpact"><button type="button" class="ds-link" id="mf-cmpclear">Clear</button><a class="ds-btn ds-btn-p" id="mf-cmpgo" href="{E(cmpurl)}">Compare (<span data-n>0</span>)</a></div></div></div></div>')
    body = hero('mf-screener', 'Mutual fund screener', 'Filter mutual funds by category, fund house, risk, rating, returns, size, cost and minimum SIP. Tick funds to compare them side by side, then start a SIP from ₹100.',
                None, lead=False, actions=False, extra=summ, crumbs=[('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Screener', None)])
    body += section(f'All mutual funds (<span id="mf-total">{inr(len(MF_ROWS))}</span>)', tool, id='funds')
    body += band('Start a SIP in the fund you picked.', 'Open a free account and invest from ₹100 a month. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('How to shortlist a fund', steps([
        ('Pick a category', 'Choose Equity, Debt or Hybrid and the sub-category that fits your goal.'),
        ('Check risk and cost', 'Match the risk label to what you can bear and prefer a lower expense ratio.'),
        ('Compare 2 to 4 funds', 'Tick the funds and open Compare for returns, size and overlap side by side.'),
        ('Start a SIP', 'Open a free account and set a monthly amount from ₹100.')]))
    body += related([('swap', 'Compare mutual funds', 'Put up to 4 schemes side by side.', '/mutual-fund/scheme-comparison', None),
                     ('rocket', 'New fund offers', 'Open, upcoming and closed NFOs with dates.', '/mutual-fund/nfo', None),
                     ('calc', 'SIP calculator', 'See what a monthly SIP can grow to.', '/calculators/sip-calculator', None)])
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past performance is not a guide to future returns. Indiabulls Securities distributes mutual funds (AMFI ARN-160411).</p>'
    return page('mf-screener', 'Mutual Fund Screener: Filter by Category, Risk, Rating and Returns | Indiabulls Securities',
                'Filter mutual funds by category, AMC, risk, rating, returns, fund size, expense ratio and minimum SIP. Compare funds side by side and start a SIP from ₹100.',
                body, '/mutual-fund/screener', [faq_ld(faqs), ldjson('Mutual fund screener', [('Home', ''), ('Mutual funds', '/mutual-fund'), ('Screener', '/mutual-fund/screener')])], scripts=('assets/tools-mf-data.js',) + SCRIPT)

# ================================================================= 4. SCHEME COMPARISON
def mf_compare():
    faqs = [
        ('How do I compare mutual funds?', 'Pick 2 to 4 funds of the same kind, for example large cap with large cap. Then compare returns over the same periods, the expense ratio, fund size and risk. Avoid comparing an equity fund with a debt fund.'),
        ('Which return period matters most?', 'For equity funds, look at 3 and 5 years. One year can be luck. A fund that beats its category average over several periods is more convincing.'),
        ('What does portfolio overlap tell me?', 'It shows how much two funds hold the same stocks. High overlap means you own the same thing twice, so owning both adds little diversification.'),
        ('Why is the expense ratio important?', 'It is deducted every year from the fund’s value. A 1% difference compounds into a large gap over 10 years or more.'),
        ('Is the overlap data real?', 'Not yet. The portfolio overlap bars are an illustrative sample until a holdings feed is connected, and they are tagged on the page. All other numbers are from the live fund data.'),
        ('Can I share my comparison?', 'Yes. Use Copy link. The link holds the funds you picked, so anyone who opens it sees the same comparison.'),
    ]
    lm = E(json.dumps(_local_map()), quote=True)
    scr = L('/mutual-fund/screener')
    tool = (f'<div class="ds-tl-cmp" data-tl="cmp" data-lm="{lm}" data-scr="{E(scr)}" data-onboard="{ONBOARD}" id="cmp-root">'
            f'<div class="ds-tl-add"><label class="ds-tl-lbl" for="cmp-q">Add a scheme (up to 4)</label>'
            f'<div class="ds-search ds-tl-q">{ico("search")}<input id="cmp-q" type="text" placeholder="Search a fund or fund house" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="cmp-list" aria-autocomplete="list"></div>'
            f'<div class="ds-tl-lb" id="cmp-list" role="listbox" aria-label="Matching schemes" hidden></div>'
            f'<p class="ds-msg" id="cmp-msg" role="status" aria-live="polite"></p></div>'
            f'<div class="ds-tl-sugg" id="cmp-sugg"><span class="ds-tl-lbl">Popular schemes</span><div class="ds-tl-tags" id="cmp-sugglist"></div></div>'
            f'<div class="ds-tl-slots" id="cmp-slots" aria-live="polite"></div>'
            f'<div id="cmp-out" hidden>'
            f'<div class="ds-tl-cmptb"><label class="ds-tl-chk ds-tl-diff"><input type="checkbox" id="cmp-diff"><span>Show only differences</span></label>'
            f'<div class="ds-tl-cmpbtn"><button type="button" class="ds-btn ds-btn-s" id="cmp-copy">Copy link</button><button type="button" class="ds-btn ds-btn-s" id="cmp-clear">Clear all</button></div></div>'
            f'<p class="ds-msg" id="cmp-copymsg" role="status" aria-live="polite"></p>'
            f'<div class="ds-tw ds-sticky1 ds-tl-ctw" id="cmp-tw"><table id="cmp-table"><caption class="ds-sr">Mutual fund comparison</caption><thead></thead><tbody></tbody></table></div>'
            f'<h3 class="ds-h3">Portfolio overlap {tag("Sample")}</h3><p class="ds-sub" style="margin:-6px 0 12px">Share of holdings two funds have in common. Illustrative until a holdings feed is connected.</p>'
            f'<div class="ds-tl-ov" id="cmp-ov"></div></div>'
            f'<div class="ds-empty ds-tl-ecard" id="cmp-empty"><p>Pick at least 2 schemes to compare.</p><a class="ds-btn ds-btn-s" href="{E(scr)}">Browse the mutual fund screener</a></div>'
            f'{tl_note(f"Fund data is a snapshot of the live Indiabulls mutual fund pages, {TOOLS_SNAP}. NAV as of 08 Dec 2026. Regular plans, growth option. Returns above 1 year are annualised. Portfolio overlap is a sample.")}'
            f'</div>')
    summ = ('<div class="ds-card"><h2 class="ds-h3" style="margin-top:0">Compare in three steps</h2><ul class="ds-list">'
            '<li>Search and add up to 4 schemes, or arrive from the screener.</li><li>Read NAV, returns, risk, size and cost side by side.</li>'
            '<li>Best value in each row is marked. Share the link when you are done.</li></ul></div>')
    body = hero('mf-scheme-comparison', 'Compare mutual funds', 'Search and add up to 4 mutual fund schemes side by side. Compare NAV, returns, risk, rating, fund size, expense ratio and portfolio overlap in one table.',
                None, lead=False, actions=False, extra=summ, crumbs=[('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Compare funds', None)])
    body += section('Scheme comparison', tool, id='compare')
    body += band('Ready to invest?', 'Open a free account and start a SIP from ₹100. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('What to compare', feat_grid([
        ('trend', 'Returns', 'Compare 1, 3 and 5 years against the category average. Consistency beats one good year.', None, None),
        ('shield', 'Risk and rating', 'Match the risk label to what you can bear. Use the rating as a hint, not a verdict.', None, None),
        ('percent', 'Cost and size', 'A lower expense ratio helps over time. Very small funds can be harder to run well.', None, None)], 3))
    body += related([('search', 'Mutual fund screener', 'Filter schemes by category, risk, rating and returns.', '/mutual-fund/screener', None),
                     ('rocket', 'New fund offers', 'Open, upcoming and closed NFOs.', '/mutual-fund/nfo', None),
                     ('calc', 'SIP calculator', 'Plan your monthly SIP.', '/calculators/sip-calculator', None)])
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past performance is not a guide to future returns.</p>'
    return page('mf-scheme-comparison', 'Compare Mutual Funds Side by Side: NAV, Returns, Risk and Cost | Indiabulls Securities',
                'Compare up to 4 mutual fund schemes side by side on NAV, returns, risk, rating, fund size, expense ratio and portfolio overlap. Start a SIP from ₹100.',
                body, '/mutual-fund/scheme-comparison', [faq_ld(faqs), ldjson('Compare funds', [('Home', ''), ('Mutual funds', '/mutual-fund'), ('Compare funds', '/mutual-fund/scheme-comparison')])], scripts=('assets/tools-mf-data.js',) + SCRIPT)

# ================================================================= 5. NFO
# Rebuilt page. The 22 offers are inlined as JSON (small), status and countdown are worked out in the browser from today's date. Script: js/nfo.js. Classes: ds-nfo-*.
NFO_YEAR = 2026   # the live list prints "20th November" without a year; the snapshot is from 10 Dec 2026
_MONTHS = {m: i + 1 for i, m in enumerate(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'])}
_NFO_AMC = {'bajaj': 'Bajaj Finserv', 'dsp': 'DSP', 'barodabnp': 'Baroda BNP Paribas', 'quant': 'Quant', 'nippon': 'Nippon India', 'mirae': 'Mirae Asset', 'kotak': 'Kotak Mahindra',
            'invesco': 'Invesco India', 'sbi': 'SBI', 'abcmf': 'Aditya Birla Sun Life', 'axis': 'Axis', 'whiteoak': 'WhiteOak Capital', 'bandhan': 'Bandhan', 'canara': 'Canara Robeco'}

def _nfo_date(s, year):
    m = re.match(r'\s*(\d+)\w*\s+([A-Za-z]+)', s)
    return f'{year}-{_MONTHS[m.group(2).lower()]:02d}-{int(m.group(1)):02d}'

def _nfo_items():
    out = []
    for x in _load('nfo.json'):
        o = _nfo_date(x['openDate'], NFO_YEAR)
        c = _nfo_date(x['closeDate'], NFO_YEAR)
        if c < o: c = _nfo_date(x['closeDate'], NFO_YEAR + 1)   # an offer that runs over New Year
        m = re.search(r'/([a-z0-9]+)B\.png$', x.get('logoUrl') or '')
        amc = _NFO_AMC.get(m.group(1), '') if m else ''
        out.append(dict(n=x['schName'], href=L('/mutual-fund/' + x['slug']), cat=x['category'], sub=x['subCategory'], min=x['minInitialInv'], o=o, c=c,
                        amc=(amc + ' Mutual Fund') if amc else '', lg=x.get('logoUrl') or ''))
    return out

def nfo():
    items = _nfo_items()
    order = ['Equity', 'Debt', 'Hybrid']
    cats = sorted({i['cat'] for i in items}, key=lambda c: (order.index(c) if c in order else 99, c))
    faqs = [
        ('What is an NFO?', 'A new fund offer (NFO) is the first time a new mutual fund scheme is open for subscription. During the offer period you can buy units at the initial offer price, which is usually ₹10 a unit.'),
        ('Is an NFO cheaper because the unit price is ₹10?', 'No. A low unit price does not mean a cheaper fund. Your returns depend on what the fund buys and how it is managed, not on the NAV number.'),
        ('Should I invest in every NFO?', 'Not necessarily. A new scheme has no track record. Check what it adds that existing funds do not, its cost and its risk. If a similar fund already exists, compare the two.'),
        ('How do I apply for an NFO with Indiabulls?', 'Open a free account, choose the NFO, enter the amount (at least the minimum) and pay by UPI or net banking before the offer closes.'),
        ('What happens after the NFO closes?', 'Units are allotted and the scheme opens for regular buying and selling at its daily NAV. You can then also start a SIP.'),
        ('How is the status worked out?', 'It is calculated from the open and close dates in the list and today’s date, in IST. Open means today falls between the open and close dates, including both. Upcoming means it opens later. Closed means the close date has passed.'),
        ('What is the minimum amount?', 'The minimum is the smallest first investment the scheme accepts. It differs by scheme, so check it on the card before you apply.'),
    ]
    sj = E(json.dumps(items, ensure_ascii=False, separators=(',', ':')), quote=False).replace('</', '<\\/')
    stat = ''.join(_t2_chip(v, l, v == 'open', True) for v, l in [('open', 'Open now'), ('upcoming', 'Upcoming'), ('closed', 'Closed'), ('all', 'All')])
    catc = ''.join(_t2_chip(v, l, v == 'all', True) for v, l in [('all', 'All categories')] + [(c, c) for c in cats])
    srt = ''.join(f'<option value="{v}">{t}</option>' for v, t in [('closing', 'Closing soonest'), ('newest', 'Newest first'), ('min', 'Minimum amount: low to high')])
    skel = '<div class="ds-card ds-flush ds-nfo-sk" aria-hidden="true"><div class="ds-sk"></div></div>' * 3
    tool = (f'<div class="ds-nfo" id="nfo-root" data-onboard="{ONBOARD}" data-asof="{E(TOOLS_SNAP)}"><script type="application/json" id="nfo-data">{sj}</script>'
            f'<div class="ds-nfo-ctl"><div class="ds-nfo-row"><div class="ds-chips ds-filter" role="group" aria-label="NFO status" id="nfo-status">{stat}</div>'
            f'<div class="ds-nfo-tools">{_t2_search("nfo-q", "Search NFOs by fund name or fund house", "Search NFO or fund house")}'
            f'<div class="ds-nfo-sort"><label class="ds-sr" for="nfo-sort">Sort by</label><select class="ds-sel" id="nfo-sort">{srt}</select></div></div></div>'
            f'<div class="ds-chips ds-filter" role="group" aria-label="NFO category" id="nfo-cat">{catc}</div></div>'
            f'<div class="ds-nfo-bar"><p class="ds-nfo-count" id="nfo-count" role="status" aria-live="polite"></p><button type="button" class="ds-link" id="nfo-reset" hidden>Reset filters</button></div>'
            f'<div class="ds-nfo-grid" id="nfo-grid" aria-label="New fund offers">{skel}</div>'
            f'<div class="ds-card ds-empty ds-nfo-empty" id="nfo-empty" hidden></div>'
            f'<noscript><p class="ds-note">Turn on JavaScript to see which offers are open today.</p></noscript>'
            f'<p class="ds-note">Snapshot of the live Indiabulls NFO list, {TOOLS_SNAP}: {len(items)} offers. The live list gives dates without a year, so the year is taken as {NFO_YEAR}. '
            f'Status and countdown are worked out from today’s date in IST. Minimum amount is the first investment. Check the scheme documents for the offer price and exit load.</p></div>')
    body = hero('mf-nfo', 'New fund offerings (NFO)',
                'NFO is the first subscription offering for a new fund. It is the period during which you can subscribe to the new fund at its initial offer price. See which NFOs are open, upcoming or closed.',
                ['An NFO is a new fund’s first subscription window', 'Units are usually offered at ₹10 each', 'A new fund has no track record, so read the scheme documents first'],
                lead=False, actions=False, crumbs=[('Home', '/'), ('Mutual funds', '/mutual-fund'), ('NFO list', None)])
    body += section(f'NFO list {tag("Snapshot, " + TOOLS_SNAP)}', tool, id='nfos')
    body += band('Apply for an NFO in minutes.', 'Open a free account, pick the offer and pay by UPI before it closes.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('How to apply', steps([
        ('Open your account', 'Open a free Demat and mutual fund account. Keep your PAN and bank details ready.'),
        ('Pick the NFO', 'Choose an offer that is open now and check its category and minimum amount.'),
        ('Pay before it closes', 'Enter the amount and pay by UPI or net banking. Late payments are not accepted.'),
        ('Get your units', 'Units are allotted after the offer closes. Track them in your portfolio.')]))
    body += related([('search', 'Mutual fund screener', 'Filter existing schemes by category, risk and returns.', '/mutual-fund/screener', None),
                     ('swap', 'Compare mutual funds', 'Compare an NFO’s peers side by side.', '/mutual-fund/scheme-comparison', None),
                     ('calc', 'SIP calculator', 'Plan a monthly SIP.', '/calculators/sip-calculator', None)])
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Mutual fund investments are subject to market risks. Read all scheme related documents carefully before investing. Past performance is not a guide to future returns.</p>'
    return page('mf-nfo', 'NFO List: Open, Upcoming and Closed New Fund Offers | Indiabulls Securities',
                'New fund offers (NFO) open, upcoming and closed, with open and close dates, category and minimum investment. See how many days are left and apply with a free account.',
                body, '/mutual-fund/nfo', [faq_ld(faqs), ldjson('NFO list', [('Home', ''), ('Mutual funds', '/mutual-fund'), ('NFO list', '/mutual-fund/nfo')])], scripts=('assets/nfo.js',))

# ================================================================= 6. A TO Z LISTS
# Rebuilt pages. Letter pages and the ETF root carry the whole list in the markup (crawlable). The stocks root carries the first AZ_SSR names and
# the script adds the rest in chunks from assets/az-data.js (window.IB_AZS, written by build_assets). Script: js/az.js. Classes: ds-az-*.
LETTERS = list(string.ascii_lowercase) + ['others']
def lab(l): return 'Others' if l == 'others' else l.upper()
AZ_SSR = 120      # names in the markup of the stocks root
AZ_CHUNK = 300    # names the script adds per click

KINDS = {
    'stock': dict(root='/stock/stocks-list', pre='stocks-list', noun='stocks', Noun='Stocks', one='stock', all='All stocks', group='Stocks', other='etf', other_lab='ETFs A to Z'),
    'etf': dict(root='/etf/etf-list', pre='etf-list', noun='ETFs', Noun='ETFs', one='ETF', all='All ETFs', group='Stocks', other='stock', other_lab='Stocks A to Z'),
}

@functools.lru_cache(maxsize=None)
def _az_rows(kind):
    """letter -> [(name, slug, symbol)], each letter sorted by name (symbol '' when the stock's own page does not give one)."""
    return {l: sorted(((n, s, _rec_symbol(s)) for n, s, _ in v['items']), key=lambda t: t[0].lower()) for l, v in AZ[kind].items()}

def _slug_file(slug):
    return 'stock-' + re.sub(r'[^a-z0-9]+', '-', slug.lower()).strip('-') + '.html'

def _az_payload():
    """Stocks in root order (letters a to z, then others; by name inside a letter). Item: [name, slug, symbol] plus a 4th value only when the page is
    not the usual local file: 1 = live site page, or the explicit href."""
    d = _az_rows('stock'); items = []
    for l in LETTERS:
        for n, s, sy in d.get(l, []):
            h = L('/stock/' + s)
            x = [n, s, sy]
            if h.startswith('http'): x.append(1)
            elif h != _slug_file(s): x.append(h)
            items.append(x)
    return {'asof': TOOLS_SNAP, 'site': SITE, 'letters': LETTERS, 'counts': [len(d.get(l, [])) for l in LETTERS], 'items': items}

def build_assets(out):
    """Called by build.py after every page module has registered: data files that need the full page registry (L())."""
    _write_asset(out, 'ca-data.js', 'IB_CAD', _ca_payload())
    _write_asset(out, 'az-data.js', 'IB_AZS', _az_payload())

def _az_li(n, s, sy):
    h = L('/stock/' + s)
    sym = f'<span class="s">{E(sy)}</span>' if sy else ''
    return f'<li><a class="ds-az-i" href="{E(h)}"{" rel=noopener" if h.startswith("http") else ""}><span class="n">{E(n)}</span>{sym}</a></li>'

def _az_group(l, rows, noun, one, n):
    """One letter heading and its names. n = how many names the letter has in all (rows can be the first part only)."""
    return (f'<section class="ds-az-g" data-l="{l}"><h3 class="ds-az-lh" id="az-g-{l}"><span>{lab(l)}</span> <small>{inr(n)} {noun if n != 1 else one}</small></h3>'
            f'<ul class="ds-az-grid">{"".join(_az_li(*t) for t in rows)}</ul></section>')

def az_page(kind, letter):
    """One template for every A to Z page. letter = '' for the root list."""
    K = KINDS[kind]; O = KINDS[K['other']]
    data = _az_rows(kind); odata = _az_rows(K['other'])
    counts = {l: len(data.get(l, [])) for l in LETTERS}
    total = sum(counts.values())
    noun, one = K['noun'], K['one']
    if letter:
        rows = data.get(letter, [])
        cnt = len(rows)
        shown_letter = lab(letter)
        h1 = f"{K['Noun']} starting with ‘{shown_letter}’" if letter != 'others' else f"{K['Noun']} starting with numbers and symbols"
        slug = f"{K['pre']}-{letter}"
    else:
        cnt = total; h1 = K['all']; slug = K['pre']
    # ---- directory switcher (links between the two directories, keeps the letter when the other one has it)
    def sw(k, text, n):
        KK = KINDS[k]; dd = odata if k != kind else data
        href = L(KK['root'] + (f'/{letter}' if letter and dd.get(letter) else ''))
        return f'<a href="{E(href)}"{" aria-current=page" if k == kind else ""}>{text} <span class="ds-az-c">{inr(n)}</span></a>'
    switch = (f'<nav class="ds-tabs ds-az-sw" aria-label="Directory">{sw("stock", "Stocks", sum(len(v) for v in _az_rows("stock").values()))}'
              f'{sw("etf", "ETFs", sum(len(v) for v in _az_rows("etf").values()))}</nav>')
    # ---- letter strip: real links to the letter pages, sticky, empty letters disabled
    cells = (f'<li><a class="ds-az-l" href="{E(L(K["root"]))}"{" aria-current=page" if not letter else ""} aria-label="All {noun}, {inr(total)}"><b>All</b><small>{inr(total)}</small></a></li>')
    for l in LETTERS:
        n = counts[l]
        name = lab(l) if l != 'others' else 'Numbers and symbols'
        if n:
            href = E(L(K['root'] + '/' + l))
            cur = ' aria-current=page' if l == letter else ''
            cells += (f'<li><a class="ds-az-l" href="{href}"{cur} data-l="{l}" aria-label="{name}, {inr(n)} {noun if n != 1 else one}"><b>{lab(l)}</b><small>{inr(n)}</small></a></li>')
        else:
            what = lab(l) if l != 'others' else 'a number or symbol'
            cells += f'<li><span class="ds-az-l" aria-disabled="true" aria-label="{name}, none" title="No {noun} start with {what}"><b>{lab(l)}</b><small>0</small></span></li>'
    strip = f'<nav class="ds-az-strip" id="az-strip" aria-label="Browse {noun} by first letter"><ul>{cells}</ul></nav>'
    # ---- the list
    grouped = not letter
    if letter:
        lst = f'<ul class="ds-az-grid">{"".join(_az_li(*t) for t in rows)}</ul>'
        have = cnt
    elif kind == 'stock':
        flat = [(l, t) for l in LETTERS for t in data.get(l, [])][:AZ_SSR]
        lst = ''.join(_az_group(l, [t for ll, t in flat if ll == l], noun, one, counts[l]) for l in LETTERS if any(ll == l for ll, _ in flat))
        have = len(flat)
    else:
        lst = ''.join(_az_group(l, data[l], noun, one, counts[l]) for l in LETTERS if data.get(l))
        have = cnt
    mode = 'chunk' if (kind == 'stock' and not letter) else 'dom'
    root_href = L(KINDS[kind]['root'])
    tool = (f'<div class="ds-az" id="az-root" data-kind="{kind}" data-mode="{mode}" data-grouped="{1 if grouped else 0}" data-letter="{letter}" data-total="{cnt}" data-have="{have}" '
            f'data-chunk="{AZ_CHUNK}" data-noun="{noun}" data-one="{one}" data-root="{E(root_href)}" data-site="{SITE}">'
            f'{switch}{strip}'
            f'<div class="ds-az-tb">{_t2_search("az-q", "Search in the " + noun + " list", "Search " + noun + " by name or symbol")}'
            f'<p class="ds-az-count" id="az-count" role="status" aria-live="polite">{inr(cnt)} {noun if cnt != 1 else one}</p></div>'
            f'<div id="az-list" class="ds-az-list" aria-label="{E(h1)}">{lst}</div>'
            f'<div class="ds-card ds-empty ds-az-empty" id="az-empty" hidden></div>'
            f'<div class="ds-az-moreb"><button type="button" class="ds-btn ds-btn-s" id="az-more" hidden>Show more</button></div>'
            f'<noscript><p class="ds-note">Turn on JavaScript to search the list. Every letter above opens its own page.</p></noscript>'
            f'<p class="ds-note">List from the live Indiabulls {noun} directory, {TOOLS_SNAP}. Symbols come from each stock page where it gives one. Each link opens the stock page to see the price and trade.</p>'
            f'<p class="ds-az-btt"><a class="ds-link" href="#top" id="az-btt">Back to top</a></p>'
            f'<button type="button" class="ds-icon-btn ds-az-top" id="az-top" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg></button></div>')
    faqs = [
        (f'How do I find {"a stock" if kind == "stock" else "an ETF"} on this list?', f'Pick the first letter of the name from the strip, or type part of the name or its symbol in the search box. Search works inside the list you are viewing, so on the All page it searches every name.'),
        ('Why is a company listed under a different letter?', 'Names follow the way the exchange lists them. If you cannot find a company under its brand name, try its registered name or check the Others list for names that start with a number.'),
        ('Can I trade these ' + noun + ' with Indiabulls?', 'Yes. Open a free Demat account and trade any listed ' + ('stock' if kind == 'stock' else 'ETF') + ' on NSE or BSE at ₹11 flat per executed order*.'),
    ]
    if kind == 'stock':
        faqs.insert(2, ('Are ETFs included in the stocks list?', 'Yes. ETFs trade on the exchange like stocks, so some appear here too. The ETFs A to Z list shows them on their own.'))
    crumbs = [('Home', '/'), (K['Noun'] if kind == 'stock' else 'ETFs', '/stock' if kind == 'stock' else '/etf'), (K['all'], K['root'] if letter else None)]
    if letter: crumbs.append((lab(letter), None))
    sub = (f'{inr(cnt)} {noun if cnt != 1 else one} found. Browse by first letter, search by name, then open a page to see the price and trade.' if letter
           else f'Browse {inr(total)} {noun} by first letter or search the full list by name or symbol.')
    body = hero(slug, h1, sub, None, lead=False, actions=False, extra=None, crumbs=crumbs)
    body += section(f'Browse {noun} by letter', tool, id='list')
    body += band(f'Trade any of these {noun} at ₹11 flat.', 'Open a free Demat account in minutes. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += related([('search', 'Stock screener', 'Filter stocks by market cap, price and sector.', '/stock/screener', None),
                     ('chart', 'Market movers', 'Top gainers and losers on NSE today.', '/stock/market-movers', None),
                     ('layers', K['other_lab'], 'Switch to the other directory.', O['root'], None)])
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Investments in the securities market are subject to market risks. Read all related documents carefully before investing. A listing here is not a recommendation.</p>'
    crumb_ld = [('Home', '')] + [(t, h) for t, h in crumbs if h is not None]
    if letter: crumb_ld.append((lab(letter), f"{K['root']}/{letter}"))
    else: crumb_ld.append((K['all'], K['root']))
    title = (f"{h1} | {K['Noun']} A to Z | Indiabulls Securities" if letter else f"{K['all']} A to Z: Complete List of {K['Noun']} | Indiabulls Securities")
    desc = (f'{inr(cnt)} {noun} that start with {shown_letter if letter != "others" else "a number or symbol"}. Search the list and open a {one} page to see the price and trade at ₹11 flat.' if letter
            else f'Complete A to Z list of {inr(total)} {noun} on NSE and BSE. Browse by letter, search by name and trade at ₹11 flat per executed order.')
    path = f"{K['root']}/{letter}" if letter else K['root']
    return page(slug, title, desc, body, '/stock', [faq_ld(faqs), ldjson(h1, crumb_ld)],
                scripts=(('assets/az-data.js',) if mode == 'chunk' else ()) + ('assets/az.js',), path=path)

# ================================================================= registration
# moved to pages_screeners.py (rebuilt): reg('/stock/screener', 'stock-screener.html', screener, label='Stock screener', desc='Filter stocks by market cap, price, sector', group='Tools', k='screener filter stocks scan')
reg('/stock/corporate-actions', 'stock-corporate-actions.html', corp_actions, label='Corporate actions', desc='Dividends, bonus, splits, rights, buybacks', group='Tools', k='dividend bonus split rights buyback record date')
# moved to pages_screeners.py (rebuilt): reg('/mutual-fund/screener', 'mf-screener.html', mf_screener, label='Mutual fund screener', desc='Filter funds by category, risk, rating', group='Mutual funds', k='fund screener filter amc')
# moved to pages_screeners.py (rebuilt): reg('/mutual-fund/scheme-comparison', 'mf-scheme-comparison.html', mf_compare, label='Compare mutual funds', desc='Scheme comparison side by side', group='Mutual funds', k='compare scheme comparison')
reg('/mutual-fund/nfo', 'mf-nfo.html', nfo, label='NFO list', desc='Open, upcoming and closed new fund offers', group='Mutual funds', k='nfo new fund offer')
reg('/stock/stocks-list', 'stocks-list.html', lambda: az_page('stock', ''), label='Stocks A to Z', desc='Every listed stock by name', group='Stocks', k='stocks list a to z directory')
reg('/etf/etf-list', 'etf-list.html', lambda: az_page('etf', ''), label='ETFs A to Z', desc='Every ETF by name', group='Stocks', k='etf list a to z directory')
for _l in LETTERS:
    reg(f'/stock/stocks-list/{_l}', f'stocks-list-{_l}.html', (lambda l=_l: az_page('stock', l)))
for _l in LETTERS:
    if ETF.get(_l): reg(f'/etf/etf-list/{_l}', f'etf-list-{_l}.html', (lambda l=_l: az_page('etf', l)))
