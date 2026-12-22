"""Stock details page for every stock slug, and the option-chain variant.

Reliance Industries has the full five-tab page (source/build.py -> exported into web-pages by source/export_site.py).
Every other stock uses this template.

REAL data (server-rendered, never labelled as sample): name, symbol, sector, market-cap class, last-session open/high/low/close,
market cap, F&O and MTF eligibility, sector peers. For stocks with no snapshot row only the name (and the symbol, where the live
site's own page description gives it) is real.

SAMPLE data (drawn in the browser by js/stockpage.js from js/sample.js, every block labelled "Sample"): price history and chart,
key statistics, performance against Nifty 50, financials, shareholding, F&O lot size and expiry, news and events, the peers' P/E,
the option chain. The pages only carry small data-* attributes for it, so the ~9,000 files stay light. No sample number is put
into the JSON-LD or the meta description."""
import html, json, os, re
from shell import *
from data import inr
from pages_a import chg
from pages_c import kv, rng, detail, mobile_lead
from searchdata import _js, _title

SS_DATA = _js('tools-ss-data.js')
SS_ASOF = SS_DATA['asof']
SS = {r[2]: r for r in SS_DATA['rows']}               # slug -> [name, symbol, slug, sector, capclass, close, open, high, low, mcap, fno, mtf]
BY_SECTOR = {}
for _r in SS_DATA['rows']: BY_SECTOR.setdefault(_r[3], []).append(_r)
for _v in BY_SECTOR.values(): _v.sort(key=lambda r: -r[9])
AZ = {slug: name for name, slug in _js('tools-az-stocks.js')['items']}


def _key(name):
    w = name.lower().replace('&', ' and ').split()
    while len(w) > 1 and w[-1] in ('ltd', 'limited', 'lim', 'lt', 'l', 'ltd.'): w.pop()
    return re.sub(r'[^a-z0-9]', '', ''.join(w))


SS_BY_NAME = {_key(r[0]): r for r in SS_DATA['rows']}


def row_of(slug):
    """Snapshot row for a slug. The live site lists some companies under two slugs ("X Ltd" and "X Limited"); both show the same data."""
    return SS.get(slug) or SS_BY_NAME.get(_key(AZ.get(slug) or _title(slug)))

CAP = ['Large cap', 'Mid cap', 'Small cap']
LOGO = 'https://image.ibullssecurities.com/company-logos/80/%s.webp'


def _norm_slug(s): return re.sub(r'-(ltd|limited|l|lt)$', '', s)


_OC = None
_OC_NAME = None
def _oc_map():
    """normalised stock slug -> local option-chain file (built once, after every page is registered)"""
    global _OC
    if _OC is None:
        _OC = {}
        for p, f in LOCAL.items():
            if p.startswith('/stock/') and p.endswith('-nse-option-chain'):
                _OC[_norm_slug(p[len('/stock/'):-len('-nse-option-chain')])] = f
    return _OC


def oc_file(slug, name):
    """Option-chain page of a stock: by normalised slug first, then by company name (the stock page and the option-chain page
    sometimes use different abbreviations of the same name, e.g. ...-serv-lt and ...-services-ltd)."""
    global _OC_NAME
    hit = _oc_map().get(_norm_slug(slug))
    if hit: return hit
    if _OC_NAME is None:
        _OC_NAME = {}
        for p in LOCAL:
            if p.startswith('/stock/') and p.endswith('-nse-option-chain'):
                b = p[len('/stock/'):-len('-nse-option-chain')]
                _OC_NAME.setdefault(_key(AZ.get(b) or _title(b)), LOCAL[p])
    return _OC_NAME.get(_key(name))


_NORM = None
def stock_slug_for(norm_slug):
    """Stock page slug for a normalised slug (built once from the registered pages; the screener and A to Z slugs win)."""
    global _NORM
    if _NORM is None:
        _NORM = {}
        for p in LOCAL:
            if p.startswith('/stock/') and p.count('/') == 2 and not p.endswith('-nse-option-chain'):
                _NORM.setdefault(_norm_slug(p[len('/stock/'):]), p[len('/stock/'):])
        for s in list(AZ) + list(SS): _NORM[_norm_slug(s)] = s
    return _NORM.get(norm_slug)


def name_of(slug):
    r = row_of(slug)
    return (r[0] if r else AZ.get(slug)) or _title(slug)


def mcap(m):
    if m >= 1e5: return f'₹{m / 1e5:.2f} lakh Cr'
    return f'₹{inr(round(m))} Cr'


def px(x): return '₹' + inr(x, 2)


def _logo(name, tk):
    ini = re.sub(r'[^A-Za-z0-9]', '', name)[:2].upper() or '–'
    if not tk: return f'<span class="lg" aria-hidden="true">{ini}</span>'
    return f'<img src="{LOGO % tk.lower()}" alt="" width="40" height="40" loading="lazy" data-ini="{E(ini)}">'


def _symbol(d):
    """Symbol from the live site's own page description ("Check Name (SYMBOL) Share Price Today ..."), for stocks with no snapshot row."""
    m = re.match(r'^Check .+? \(([^()]{1,24})\) Share Price Today', html.unescape(d.get('description') or ''))
    return m.group(1).strip() if m else ''


_FUND = re.compile(r'\b(etf|bees|exchange traded|mutual fund|index fund|liquid fund)\b', re.I)
_DEBT = re.compile(r'\b(ncd|bonds?|debentures?|tax ?free|sgb|goldbonds?|gold bonds?)\b|\b20[2-4]\d\b|\bsr\b|\bseries\b', re.I)
def _kind(slug, name, sym):
    """equity, fund (ETF and other funds) or debt (NCDs, bonds), worked out from the name. Only used for stocks with no snapshot row,
    to leave out company-only sections (financials, shareholding, P/E) on pages that are clearly not a company share."""
    t = name + ' ' + slug.replace('-', ' ')
    if _FUND.search(t): return 'fund'
    if _DEBT.search(t) or (not sym and re.search(r'\d', slug)): return 'debt'
    return 'equity'


BUY = ('How can I buy shares of this company?', 'You can buy shares by opening a Demat and trading account with Indiabulls Securities, completing your KYC, and placing a delivery or intraday order through our platform.')
CHARGES = ('What are the charges for trading this stock?', 'We charge a flat brokerage of ₹11 per executed order across all segments. Statutory charges like STT, exchange transaction charges and GST are applicable as per SEBI guidelines.')
HOURS = ('What are the market hours for the Indian stock exchanges?', 'The Indian equity markets (NSE and BSE) are open from 9:15 AM to 3:30 PM, Monday to Friday, excluding exchange-declared holidays.')

PERIODS = [('1d', '1D'), ('1w', '1W'), ('1m', '1M'), ('3m', '3M'), ('6m', '6M'), ('1y', '1Y'), ('3y', '3Y'), ('5y', '5Y'), ('all', 'All')]


def _attrs(**kw):
    """data-* attributes for the page root (read by js/stockpage.js). None values are left out."""
    return ''.join(f' data-{k}="{E(str(v))}"' for k, v in kw.items() if v is not None)


def _sp(blk, extra=''):
    """placeholder the browser fills with a sample block (js/stockpage.js); a skeleton shows until then"""
    return f'<div class="ds-sp-ph ds-sk" data-sp-blk="{blk}"{extra}></div>'


def _sq(q):
    """question of a sample-data FAQ: carries the Sample tag"""
    return f'<span>{q} {tag()}</span>'


def _chart(note):
    per = ''.join(f'<button type="button" data-p="{k}" aria-pressed="{"true" if k == "1d" else "false"}"{" class=on" if k == "1d" else ""}>{t}</button>' for k, t in PERIODS)
    body = ('<div class="ds-sp-chart" id="sx-chart"><div class="ds-sp-hd"><div class="ds-sp-ret" aria-live="polite"><span class="ds-chg nt" id="sx-chip">0.00%</span><small id="sx-rettx"></small></div>'
            '<div class="ds-chips" role="group" aria-label="Chart type" id="sx-mode"><button type="button" data-m="line" aria-pressed="true" class="on">Line</button><button type="button" data-m="candle" aria-pressed="false">Candles</button></div></div>'
            '<div class="ds-sp-plot ds-sk" id="sx-plot"><svg class="ds-sp-svg" id="sx-svg" role="img" aria-label="Sample price chart"></svg>'
            '<div class="ds-sp-hit" id="sx-hit" tabindex="0" role="slider" aria-label="Chart cursor. Use the left and right arrow keys to move along the chart." aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"></div>'
            '<div class="ds-sp-tip" id="sx-tip" aria-hidden="true" hidden></div></div>'
            f'<div class="ds-chips ds-filter ds-sp-per" role="group" aria-label="Chart period" id="sx-per">{per}</div></div>'
            f'<noscript><p class="ds-note">Turn on JavaScript to see the sample chart and figures.</p></noscript><p class="ds-note">{note}</p>')
    return body


def stock_detail(d):
    slug = d['slug']; r = row_of(slug)
    name = name_of(slug)
    tk = r[1] if r else _symbol(d)
    kind = 'equity' if r else _kind(slug, name, tk)
    oc = oc_file(slug, name)
    seed = r[2] if r else slug                      # the sample series is seeded by the snapshot slug, so both slugs of one company agree
    crumbs = (f'<ol class="ds-crumb" aria-label="Breadcrumb"><li><a href="{L("/")}">Home</a></li><li><a href="{L("/stock")}">Stocks</a></li><li aria-current="page">{E(name)}</li></ol>')
    tags = ''
    if r:
        tags = f'<div class="ds-tags"><span class="ds-tag">{tk} · NSE</span><span class="ds-tag">{E(r[3])}</span><span class="ds-tag">{CAP[r[4]]}</span>' + ('<span class="ds-tag on">F&amp;O</span>' if r[10] else '') + ('<span class="ds-tag on">MTF</span>' if r[11] else '') + '</div>'
    elif tk:
        tags = f'<div class="ds-tags"><span class="ds-tag">{E(tk)}</span></div>'
    if r:
        close, op = r[5], r[6]
        pc = (close / op - 1) * 100 if op else 0
        sgn = '+' if close >= op else '-'
        quote = (f'<div class="ds-quote"><span class="ds-big">{px(close)}</span>{chg(pc)}'
                 f'<small>{sgn}{px(abs(close - op))} vs open {px(op)} · Close · NSE · {SS_ASOF}</small></div>')
        lead = f'Close, open, high, low and market cap are from the market snapshot of {SS_ASOF} (NSE). '
    else:
        quote = ('<div class="ds-sp-quote"><span class="ds-big ds-sk" id="sx-price">₹0,000.00</span><span class="ds-chg nt ds-sk" id="sx-pchg">▲ 0.00%</span>'
                 f'<small>{tag("Sample price")} Not a market quote. The change is from the previous close in the sample data.</small></div>')
        lead = 'Last-session prices for this stock are not on this page yet. '
    banner = (f'<p class="ds-note ds-sp-banner">{lead}The price history, statistics, financials, shareholding and news below are sample data, '
              f'illustrative until the market data feed is connected, and each block is marked {tag()}.</p>')
    h1 = f'{E(name)} share price' if kind == 'equity' else f'{E(name)} price'
    head = (f'<header class="ds-hero">{crumbs}<div style="margin-top:16px"><div class="ds-hd2">{_logo(name, tk)}<h1 class="ds-h1">{h1}</h1></div>{tags}{quote}{banner}</div></header>')

    nav = [('Overview', 'chart'), ('Statistics', 'stats')]
    if kind != 'debt': nav.append(('Performance', 'perf'))
    if kind == 'equity': nav += [('Financials', 'fin'), ('Shareholding', 'hold')]
    nav.append(('About', 'about'))
    if r and r[10]: nav.append(('F&amp;O', 'fno'))
    peers = [p for p in BY_SECTOR.get(r[3], []) if p[2] != r[2]][:6] if r else []
    if peers: nav.append(('Peers', 'peers'))
    nav.append(('News', 'news'))
    navh = ('<nav class="ds-tabs ds-sp-nav" aria-label="On this page">' + ''.join(f'<a href="#{i}"{" aria-current=location" if n == "Overview" else ""}>{n}</a>' for n, i in nav) + '</nav>')

    main = ''
    faqs = []      # real or neutral questions: these (only) go into the FAQPage JSON-LD
    sfaqs = []     # sample-data questions: shown on the page with a Sample tag, never in JSON-LD
    note = (f'The line is a sample series. Its last point is the real close of {SS_ASOF}, and on 1D the open, high and low are the real session figures too.' if r
            else 'The line is a sample series made up for this page. It is not a price history.')
    main += section(f'Price chart {tag("Sample chart")}', _chart(note + ' Move over the chart, or use the arrow keys, to read a date and price.') + navh, id='chart')

    if r:
        _, _, _, sector, cap, close, op, hi, lo, m, fno, mtf = r
        keys = kv([('Open', px(op)), ('High', px(hi)), ('Low', px(lo)), ('Close', px(close)), ('Market cap', mcap(m)), ('Sector', E(sector))])
        bar = f'<div class="ds-rows" style="margin-top:24px"><div><div class="t"><span>Day range</span><b>{px(lo)} – {px(hi)}</b></div>{rng(lo, hi, close, px(lo), px(hi), "Day range")}</div></div>' if hi > lo else ''
        main += section('Price snapshot', f'<div class="ds-card">{keys}{bar}</div><p class="ds-note">Last-session figures from the market snapshot of {SS_ASOF} (NSE). Live price ticks need the market data feed.</p>', id='snapshot')
        faqs.append((f'What is the share price of {name} today?', f'{name} ({tk}) last closed at {px(close)} on NSE in the snapshot of {SS_ASOF}. It opened at {px(op)}, with a high of {px(hi)} and a low of {px(lo)}. Log in to the Indiabulls Securities app or web platform for live prices.'))
        faqs.append((f'What is the market capitalisation of {name}?', f'In the snapshot of {SS_ASOF}, {name} has a market capitalisation of {mcap(m)} and is classed as a {CAP[cap].lower()} company in the {sector} sector.'))
        faqs.append((f'What is the NSE symbol of {name}?', f'{name} trades on NSE under the symbol {tk}.'))
    else:
        main += section('Price snapshot', '<div class="ds-card"><p class="ds-p"><strong>Last-session open, high, low and close for this stock are not on this page yet.</strong> The price, chart and figures on this page are sample data until the market data feed is connected.</p><div class="ds-actions"><a class="ds-btn ds-btn-p" href="' + ONBOARD + '" data-cta="stock-snapshot">Open account to trade</a></div></div><p class="ds-note">This page shows a labelled sample price rather than a real one. Nothing here is a market quote.</p>', id='snapshot')
        if tk: faqs.append((f'What is the symbol of {name}?', f'The exchange symbol of {name} is {tk}, as shown on the Indiabulls Securities stock page.'))

    stats_note = 'Sample figures, illustrative only. The 52-week range comes from the sample price history' + (', widened to include the real day range.' if r else '.')
    main += section(f'Key statistics {tag()}', _sp('stats') + f'<p class="ds-note">{stats_note}</p>', id='stats')
    main += mobile_lead('stock-detail')

    if kind != 'debt':
        main += section(f'Performance against Nifty 50 {tag()}', _sp('perf') + '<p class="ds-note">Sample returns for the stock and for a sample Nifty 50 series. Each row has its own bar scale. Past performance is not a guide to future returns.</p>', id='perf')
    if kind == 'equity':
        fin = tabs('fin', ['Annual', 'Quarterly'], ['<div data-sp-fin="a"></div>', '<div data-sp-fin="q"></div>'], 'Financial statements').replace('class="ds-tabs"', 'class="ds-tabs ds-tabs-in"', 1)
        main += section(f'Financials {tag()}', fin + '<p class="ds-note">Sample figures in ₹ crore, built from the sample market cap and P/E. Select a bar to see that period. Growth is against the same period a year earlier. Net margin is profit divided by revenue.</p>', id='fin')
        main += section(f'Shareholding pattern {tag()}', _sp('hold') + '<p class="ds-note">Sample shareholding for the last four quarters. FII means foreign institutional investors and DII means domestic institutional investors.</p>', id='hold')

    # about: real facts and a plainly generic description
    if r:
        gen = (f'{E(name)} ({tk}) is a {CAP[r[4]].lower().replace(" ", "-")} company in the {E(r[3])} sector, listed on NSE. In the market snapshot of {SS_ASOF} its market capitalisation is {mcap(r[9])}. '
               'This is a generic summary built from the sector and the market-cap class. It is not the company’s own profile.')
        facts = kv([('Symbol', tk), ('Exchange', 'NSE'), ('Sector', E(r[3])), ('Market-cap class', CAP[r[4]]), ('F&amp;O segment', 'Eligible' if r[10] else 'Not eligible'), ('MTF', 'Eligible' if r[11] else 'Not eligible')])
        about = f'<div class="ds-card"><p class="ds-p">{gen}</p><div style="margin-top:20px">{facts}</div></div>'
    elif kind == 'fund':
        about = f'<div class="ds-card"><p class="ds-p">{E(name)} looks like an exchange traded fund (ETF) or a fund unit listed on the exchange. An ETF holds a basket of securities, often tracking an index, and trades on the exchange like a share. Check the fund factsheet for what it holds, its expense ratio and its tracking error. This is a generic description.</p></div>'
    elif kind == 'debt':
        about = f'<div class="ds-card"><p class="ds-p">{E(name)} looks like a bond or debenture listing. Debt securities pay interest and return the principal on maturity, and their prices move with interest rates and the issuer’s credit quality. Read the issue details and the credit rating before you invest. This is a generic description.</p></div>'
    else:
        about = f'<div class="ds-card"><p class="ds-p">{E(name)} is listed on the Indian stock exchanges' + (f' under the symbol {E(tk)}' if tk else '') + '. Its sector and market-cap class are not in the market snapshot used for this page, so this description is generic and the figures on this page are sample data.</p></div>'
    main += section(f'About {E(name)}', about + '<p class="ds-note">Generic description. It is not taken from the issuer’s own documents.</p>', id='about')

    if r and peers:
        rows = ''.join(f'<tr><th scope="row"><div class="ds-co">{_logo(p[0], p[1])}<div><a href="{L("/stock/" + p[2])}">{E(p[0])}</a><small>{p[1]} · NSE</small></div></div></th><td>{px(p[5])}</td><td data-pe="{p[2]}|{p[5]}|{p[4]}">–</td><td class="hm">{mcap(p[9])}</td></tr>' for p in peers)
        main += section(f'Other {E(r[3])} stocks', f'<div class="ds-tw"><table><caption class="ds-sr">Largest {E(r[3])} stocks by market cap</caption><thead><tr><th scope="col">Company</th><th scope="col">Close</th><th scope="col">P/E {tag()}</th><th scope="col" class="hm">Market cap</th></tr></thead><tbody>{rows}</tbody></table></div><p class="ds-note">Close and market cap are the largest stocks in the same sector from the snapshot of {SS_ASOF}. The P/E column is sample data.</p>', id='peers')

    if r and r[10]:
        link = f'<a class="ds-btn ds-btn-s" href="{oc}">View option chain</a>' if oc else f'<a class="ds-btn ds-btn-s" href="{L("/derivative-trading")}">Explore F&amp;O</a>'
        fno = (f'<div class="ds-card"><p class="ds-p">{E(name)} is in the F&amp;O segment, so futures and options contracts are available. The lot size and expiry below are sample values until the derivatives feed is connected.</p>'
               '<div class="ds-kv" style="margin-top:20px"><div><span>Lot size</span><b data-f="lot">–</b></div><div><span>Nearest expiry</span><b data-f="exp">–</b></div><div><span>Contract value (lot × close)</span><b data-f="cv">–</b></div></div>'
               f'<div class="ds-actions">{link}</div></div>')
        main += section(f'Futures and options {tag()}', fno + '<p class="ds-note">Monthly stock contracts expire on the last Tuesday of the month in this sample. Futures and options are leveraged products and can lose more than you put in.</p>', id='fno')

    main += section(f'News and events {tag()}', _sp('news') + '<p class="ds-note">Sample headlines and events made up to show the layout. They are not real news, results dates or dividends.</p>', id='news')

    # trade it: segments the stock is open to
    cards = [('wallet', 'Delivery and intraday', 'Buy and sell at ₹11 flat per executed order*. Delivery is held in your Demat account.', None, None)]
    if r and r[10]:
        cards.append(('chart', 'Futures and options', f'{E(name)} is in the F&amp;O segment. Trade futures and options at ₹11 flat per executed order*.', oc or '/derivative-trading', 'View option chain' if oc else 'Explore F&O'))
    elif oc:
        cards.append(('chart', 'Option chain', 'See the option chain page for this stock.', oc, 'View option chain'))
    if r and r[11]:
        cards.append(('percent', 'Margin trading (MTF)', f'{E(name)} is eligible for MTF at a flat 14% interest.', '/margin-trading-facility', 'Explore MTF'))
    if len(cards) < 3: cards.append(('target', 'Alerts and tools', 'Set price alerts, use the stock screener and track corporate actions from your account.', '/stock/screener', 'Open the screener'))
    main += section(f'Trade {E(name)}', feat_grid(cards[:3], min(3, len(cards[:3]))), id='trade')
    if r:
        faqs.append((f'Is {name} available for F&O trading?', f'{name} is in the F&O segment, so futures and options contracts are available.' if r[10] else f'{name} is not in the F&O segment in this snapshot, so you can trade it in the cash segment only.'))
        faqs.append((f'Can I buy {name} using MTF?', f'{name} is eligible for Margin Trading Facility (MTF) with Indiabulls Securities. MTF interest is a flat 14%.' if r[11] else f'{name} is not on the MTF eligible list in this snapshot.'))
    faqs += [BUY, CHARGES, HOURS]

    # sample-data questions: the numbers are filled in by js/stockpage.js from the same sample data as the blocks above
    nm = E(name)
    if kind == 'equity':
        sfaqs.append((_sq(f'What is the P/E ratio of {nm}?'), f'In the sample data on this page, {nm} has a P/E ratio of <b data-f="pe">–</b> and earnings per share of <b data-f="eps">–</b>. These are illustrative, not market figures.'))
    sfaqs.append((_sq(f'What are the 52-week high and low of {nm}?'), f'In the sample data, the 52-week high is <b data-f="w52h">–</b> and the 52-week low is <b data-f="w52l">–</b>. The real figures need the market data feed.'))
    if kind != 'debt':
        sfaqs.append((_sq(f'How has {nm} performed over the past year?'), f'In the sample data, {nm} is <b data-f="r1y">–</b> over 1 year and <b data-f="r5y">–</b> over 5 years, against <b data-f="n1y">–</b> for the sample Nifty 50 series over 1 year. Past performance is not a guide to future returns.'))
    if kind == 'equity':
        sfaqs.append((_sq(f'Does {nm} pay a dividend?'), f'In the sample data, the dividend yield is <b data-f="dy">–</b>. Real dividends are announced by the company. Check corporate actions for the actual record dates and amounts.'))
        sfaqs.append((_sq(f'Who owns {nm}?'), f'In the sample data, promoters hold <b data-f="hp">–</b>, foreign institutions (FII) <b data-f="hf">–</b>, domestic institutions (DII) <b data-f="hd">–</b> and the public <b data-f="hpub">–</b> in the latest quarter.'))

    main += band(f'Trade {E(name)} at ₹11 flat', 'Open a free Demat account in minutes. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    main += section('Frequently asked questions', faq(faqs + sfaqs) + ('<p class="ds-note">Questions marked Sample are answered from the sample data on this page.</p>' if sfaqs else ''), id='faq')
    main += section('Learn more', f'<p class="ds-links"><a href="{L("/stock/screener")}">Stock screener</a><a href="{L("/stock/market-movers")}">Market movers</a><a href="{L("/stock/corporate-actions")}">Corporate actions</a><a href="{L("/calculators/stock-average-calculator")}">Stock average calculator</a></p><p class="ds-fine" style="margin-top:12px">Investments in the securities market are subject to market risks. This page is for information and is not investment advice. Blocks marked Sample show illustrative figures, not market data. *Applicable in all segments of NSE (CM, FO, CD), BSE (CM, FO) and MCX.</p>')

    cfg = _attrs(page='stock', slug=seed, name=name, kind=kind, cap=(r[4] if r else (0 if kind != 'equity' else 2)), sector=(r[3] if r else ''), mcap=(r[9] if r else None),
                 close=(r[5] if r else None), open=(r[6] if r else None), high=(r[7] if r else None), low=(r[8] if r else None), fno=(1 if r and r[10] else None), mtf=(1 if r and r[11] else None))
    body = head + detail(f'<div class="ds-sp" id="sx"{cfg}>{main}</div>', 'stock-detail')
    ld = [faq_ld(faqs), {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Stocks', 'item': SITE + '/stock'},
        {'@type': 'ListItem', 'position': 3, 'name': name, 'item': f'{SITE}/stock/{slug}'}]}]
    desc = (f'{name} ({tk}) share price, market cap, day range and F&O and MTF eligibility. Trade at ₹11 flat per executed order with Indiabulls Securities.' if r
            else f'{name} stock details: how to trade it, charges and FAQs. Open a free Demat account with Indiabulls Securities.')
    title = f'{name} Share Price Today' + (f', {tk} Stock Price' if tk else '') + ' | Indiabulls Securities'
    return page('stock-' + slug, title, desc, body, '/stock', ld, path='/stock/' + slug, mob=(f'Trade {name}'[:34], 'Open account'), scripts=('assets/sample.js', 'assets/stockpage.js'))


def option_chain_page(d):
    slug = d['slug']; base = slug[:-len('-nse-option-chain')]
    nb = _norm_slug(base)
    stock_slug = stock_slug_for(nb)
    name = name_of(stock_slug) if stock_slug else _title(base)
    stock_link = L('/stock/' + stock_slug) if stock_slug else None
    r = row_of(stock_slug) if stock_slug else None
    seed = r[2] if r else (stock_slug or base)       # same seed as the stock page, so the sample price agrees between the two pages
    crumbs = (f'<ol class="ds-crumb" aria-label="Breadcrumb"><li><a href="{L("/")}">Home</a></li><li><a href="{L("/stock")}">Stocks</a></li>'
              + (f'<li><a href="{stock_link}">{E(name)}</a></li>' if stock_link else '') + '<li aria-current="page">Option chain</li></ol>')
    tags = '<div class="ds-tags"><span class="ds-tag">NSE</span><span class="ds-tag on">F&amp;O</span>' + (f'<span class="ds-tag">{r[1]}</span>' if r else '') + '</div>'
    if r:
        quote = f'<div class="ds-quote"><span class="ds-big">{px(r[5])}</span><small>Spot price (last close) · NSE · {SS_ASOF}</small></div>'
    else:
        quote = f'<div class="ds-sp-quote"><span class="ds-big ds-sk" id="sx-price">₹0,000.00</span><small>{tag("Sample price")} Not a market quote.</small></div>'
    head = (f'<header class="ds-hero">{crumbs}<div style="margin-top:16px"><div class="ds-hd2">{_logo(name, r[1] if r else "")}<h1 class="ds-h1">{E(name)} option chain</h1></div>{tags}{quote}</div></header>')
    go = [f'<a class="ds-btn ds-btn-p" href="{ONBOARD}" data-cta="oc-open">Open account to trade options</a>']
    if stock_link: go.append(f'<a class="ds-btn ds-btn-s" href="{stock_link}">View {E(name)} share price</a>')
    if stock_slug == 'reliance-industries-ltd': go.insert(0, '<a class="ds-btn ds-btn-p" href="stock-reliance-industries-ltd-fno.html">View the F&amp;O page with option chain</a>'); go[1] = go[1].replace('ds-btn-p', 'ds-btn-s')
    chain_note = ('The strikes, premiums, open interest and implied volatility are sample data generated from the ' + ('last close' if r else 'sample price') +
                  ' to show the layout. They are not market quotes. PCR and max pain are worked out from the strikes shown. The option chain lists every strike for an expiry with its call and put premium, open interest (OI) and change in OI.')
    main = section(f'Option chain {tag()}', _sp('chain') + '<noscript><p class="ds-note">Turn on JavaScript to see the sample option chain.</p></noscript>' + f'<div class="ds-actions">{"".join(go)}</div><p class="ds-note">{chain_note}</p>', id='chain')
    main += mobile_lead('option-chain')
    how = [('Pick the expiry.', 'Weekly or monthly contracts. Premiums fall as expiry gets closer.'), ('Find the at-the-money strike.', 'The strike closest to the current price. Calls below it and puts above it are in the money.'),
           ('Compare open interest.', 'High call OI at a strike points to resistance. High put OI points to support.'), ('Check the put-call ratio.', 'Put OI divided by call OI. It is an indicator of positioning, not advice.'),
           ('Note max pain.', 'The strike where option buyers as a group would lose the most at expiry.')]
    main += section('How to read an option chain', '<div class="ds-card"><ol class="ds-list" style="padding-left:20px;list-style:decimal">' + ''.join(f'<li><strong>{a}</strong> {b}</li>' for a, b in how) + '</ol></div>', id='read')
    faqs = [('What is an option chain?', f'An option chain is a table of all call and put options for {name}, by strike price and expiry, with premium, volume and open interest for each.'),
            ('What is the put-call ratio?', 'The put-call ratio is total put open interest divided by total call open interest. A high ratio can show more put positions than call positions. It is an indicator and not advice.'),
            ('What is max pain?', 'Max pain is the strike at which option buyers as a group would lose the most money at expiry. It is a reference level and not a prediction.'),
            CHARGES, HOURS]
    main += band('Trade options at ₹11 flat', 'Open a free Demat account in minutes. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    main += section('Frequently asked questions', faq(faqs))
    main += section('Risk', '<p class="ds-fine">Futures and options are leveraged products and can lose more than the amount you put in. Read the risk disclosure document before you trade. *Applicable in all segments of NSE (CM, FO, CD), BSE (CM, FO) and MCX.</p>')
    cfg = _attrs(page='oc', slug=seed, name=name, kind='equity', cap=(r[4] if r else 2), sector=(r[3] if r else ''), mcap=(r[9] if r else None),
                 close=(r[5] if r else None), open=(r[6] if r else None), high=(r[7] if r else None), low=(r[8] if r else None))
    body = head + detail(f'<div class="ds-sp" id="sx"{cfg}>{main}</div>', 'option-chain')
    ld = [faq_ld(faqs)]
    return page('stock-' + slug, f'{name} Option Chain, Futures and Options | Indiabulls Securities', f'{name} option chain: how to read strikes, open interest and the put-call ratio, and trade options at ₹11 flat per executed order.', body, '/derivative-trading', ld, path='/stock/' + slug, scripts=('assets/sample.js', 'assets/stockpage.js'))


def page_for(d):
    return option_chain_page(d) if d['slug'].endswith('-nse-option-chain') else stock_detail(d)
