"""Mutual fund screener, stock screener and scheme comparison.
The behaviour lives in js/screener.js (shared engine), js/mfs.js, js/sts.js and js/mfc.js. Data: tools-mf-data.js (749 schemes) and
tools-ss-data.js (912 stocks, last-session prices) plus sample figures from js/sample.js, which every page labels as sample."""
import json
from shell import *
from searchdata import _js
from pages_c import dl
from data import inr

SNAP = '10 Dec 2026'
MF = _js('tools-mf-data.js'); SS = _js('tools-ss-data.js')


def build_assets(out):
    """assets/scr-local.js: which fund and stock pages exist in this build (the rest link to the live site)."""
    def local(prefix, slugs, stem):
        miss, over = [], {}
        for s in slugs:
            f = LOCAL.get(prefix + s)
            if f is None: miss.append(s)
            elif f != f'{stem}-{s}.html': over[s] = f
        return {'missing': miss, 'over': over}
    keys = MF['keys']; si = keys.index('sl')
    data = {'mf': local('/mutual-fund/', [r[si] for r in MF['rows']], 'mf'), 'st': local('/stock/', [r[2] for r in SS['rows']], 'stock')}
    open(f'{out}/scr-local.js', 'w', encoding='utf-8').write('window.IB_LOCAL=' + json.dumps(data, separators=(',', ':')) + ';')


def ldjson(name, crumbs):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': SITE + p} for i, (n, p) in enumerate(crumbs)]}


def cards(items): return feat_grid(items, 3)


# ===================================================================== MUTUAL FUND SCREENER
def mf_screener():
    n = len(MF['rows']); amcs = len({r[MF['keys'].index('amc')] for r in MF['rows']})
    faqs = [
        ('How do I choose a mutual fund?', 'Start with your goal and time frame, then pick a category that fits. Compare funds in that category on long-term returns, risk, cost and fund size. Past returns do not guarantee future returns.'),
        ('What do the risk levels mean?', 'Risk runs from Low to Very high. It is the scheme’s own riskometer label and shows how much the value can swing. Equity schemes usually carry higher risk than debt schemes.'),
        ('What is the expense ratio?', 'It is the yearly fee the fund charges, as a percentage of your money. A lower ratio leaves more of the return with you. Direct plans cost less than regular plans. The figures here are for regular plans.'),
        ('What do the star ratings mean?', 'Ratings score how a fund did against similar funds. They look at the past and can change. Use them with returns, risk and cost, not on their own.'),
        ('How do I compare funds side by side?', 'Tick up to 4 funds in the list, then open Compare from the bar at the bottom. You see NAV, returns, risk, size, cost and manager next to each other.'),
        ('What does “Category” under a return mean?', 'It is the average return of all funds in the same category over the same period, so you can see whether a fund beat its peers.'),
        ('How many funds are listed here?', f'This page holds a snapshot of {inr(n)} schemes from {amcs} fund houses, taken on {SNAP}. NAV and returns are as of 08 Dec 2026.'),
        ('Can I start a SIP from here?', 'Yes. Open a free Demat and mutual fund account, pick a scheme and start a SIP from as little as ₹100 where the scheme allows it.'),
    ]
    note = (f'Snapshot of the Indiabulls Securities mutual fund screener, {SNAP}: {inr(n)} schemes, regular plans, growth option. NAV and returns as of 08 Dec 2026. '
            'Returns over 1 year are annualised. The line under each return is the category average. Fund size in ₹ crore. Mutual fund investments are subject to market risks. Past performance is not a guide to future returns.')
    tool = (f'<div class="ds-scr ds-scr--mfs" id="mfs" data-onboard="{ONBOARD}" data-cmp="{E(L("/mutual-fund/scheme-comparison"))}" data-note="{E(note)}">'
            '<noscript><p class="ds-p">Turn on JavaScript to filter and compare funds.</p></noscript></div>')
    body = hero('mf-screener', 'Mutual fund screener', f'Filter {inr(n)} schemes by category, fund house, risk, rating, returns, size and cost. Tick up to 4 to compare, then start a SIP from ₹100.',
                None, lead=False, actions=False, crumbs=[('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Screener', None)])
    body += f'<section class="ds-section ds-scr-sec" id="funds" aria-labelledby="mfs-h"><h2 class="ds-sr" id="mfs-h">Find a mutual fund</h2>{tool}</section>'
    body += band('Start a SIP in the fund you picked.', 'Open a free account and invest from ₹100 a month. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('What the columns mean', cards([
        ('trend', 'Returns', 'Annualised for 3 and 5 years. The line under each return is the category average, so you can see if the fund beat its peers.', None, None),
        ('shield', 'Risk and rating', 'Risk is the scheme’s riskometer label. The star rating compares the fund with similar funds. Both can change.', None, None),
        ('percent', 'Expense ratio', 'The yearly fee, taken from the fund’s value. A lower ratio leaves more of the return with you.', None, None),
        ('wallet', 'Fund size', 'Assets managed, in ₹ crore. Very small funds can be harder to run well. Very large ones can be harder to move.', None, None),
        ('repeat', 'Minimum SIP', 'The smallest monthly SIP the scheme accepts. Many schemes start at ₹100 or ₹500.', None, None),
        ('swap', 'Compare', 'Tick up to 4 funds and open Compare to see everything side by side, including the fund manager.', None, None)]))
    body += section('How to shortlist a fund', steps([
        ('Pick a category', 'Choose Equity, Debt or Hybrid, then the sub-category that fits your goal.'),
        ('Check risk and cost', 'Match the risk label to what you can bear. Prefer a lower expense ratio.'),
        ('Compare 2 to 4 funds', 'Tick the funds and open Compare for returns, size and cost side by side.'),
        ('Start a SIP', 'Open a free account and set a monthly amount from ₹100.')]))
    body += section('More ways to find a fund', cards([
        ('swap', 'Compare mutual funds', 'Put up to 4 schemes side by side.', '/mutual-fund/scheme-comparison', 'Compare funds'),
        ('rocket', 'New fund offers', 'Open, upcoming and closed NFOs with dates.', '/mutual-fund/nfo', 'See NFOs'),
        ('calc', 'SIP calculator', 'See what a monthly SIP can grow to.', '/calculators/sip-calculator', 'Open the calculator')]))
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past performance is not a guide to future returns. Indiabulls Securities distributes mutual funds as an AMFI-registered distributor.</p>'
    return page('mf-screener', 'Mutual Fund Screener: Filter by Category, Risk, Rating and Returns | Indiabulls Securities',
                'Filter mutual funds by category, fund house, risk, rating, returns, fund size, expense ratio and minimum SIP. Compare funds side by side and start a SIP from ₹100.',
                body, '/mutual-fund/screener', [faq_ld(faqs), ldjson('Mutual fund screener', [('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Screener', '/mutual-fund/screener')])],
                scripts=('assets/tools-mf-data.js', 'assets/scr-local.js', 'assets/screener.js', 'assets/mfs.js'))


reg('/mutual-fund/screener', 'mf-screener.html', mf_screener, label='Mutual fund screener', desc='Filter funds by category, risk, rating', group='Mutual funds', k='fund screener filter amc')

# ===================================================================== SCHEME COMPARISON
def mf_compare():
    faqs = [
        ('How do I compare mutual funds?', 'Pick 2 to 4 funds of the same kind, for example large cap with large cap. Then compare returns over the same periods, the expense ratio, fund size and risk. Avoid comparing an equity fund with a debt fund.'),
        ('Which return period matters most?', 'For equity funds, look at 3 and 5 years. One year can be luck. A fund that beats its category average over several periods is more convincing.'),
        ('What does portfolio overlap tell me?', 'It shows how much two funds hold the same stocks. High overlap means you own the same thing twice, so owning both adds little diversification. The overlap shown here is a sample until a holdings feed is connected.'),
        ('Why is the expense ratio important?', 'It is deducted every year from the fund’s value. A 1% difference compounds into a large gap over 10 years or more.'),
        ('What does the “Best” tag mean?', 'It marks the highest return, the lowest cost or the largest fund in that row. It is a pointer, not a recommendation.'),
        ('Can I share my comparison?', 'Yes. Use Copy link. The link holds the funds you picked, so anyone who opens it sees the same comparison.'),
    ]
    tool = (f'<div class="ds-cmp" id="mfc" data-onboard="{ONBOARD}" data-scr="{E(L("/mutual-fund/screener"))}"><noscript><p class="ds-p">Turn on JavaScript to compare funds.</p></noscript></div>')
    body = hero('mf-scheme-comparison', 'Compare mutual funds', 'Add up to 4 schemes and see NAV, returns against the category, risk, rating, fund size, cost and fund manager side by side.',
                None, lead=False, actions=False, crumbs=[('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Compare funds', None)])
    body += f'<section class="ds-section ds-scr-sec" id="compare" aria-labelledby="mfc-h"><h2 class="ds-sr" id="mfc-h">Compare funds</h2>{tool}</section>'
    body += band('Ready to invest?', 'Open a free account and start a SIP from ₹100. No account opening charges.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('What to compare', cards([
        ('trend', 'Returns', 'Compare 1, 3 and 5 years against the category average. Consistency beats one good year.', None, None),
        ('shield', 'Risk and rating', 'Match the risk label to what you can bear. Use the rating as a hint, not a verdict.', None, None),
        ('percent', 'Cost and size', 'A lower expense ratio helps over time. Very small funds can be harder to run well.', None, None)]))
    body += section('More ways to find a fund', cards([
        ('search', 'Mutual fund screener', 'Filter schemes by category, risk, rating and returns.', '/mutual-fund/screener', 'Open the screener'),
        ('rocket', 'New fund offers', 'Open, upcoming and closed NFOs.', '/mutual-fund/nfo', 'See NFOs'),
        ('calc', 'SIP calculator', 'Plan your monthly SIP.', '/calculators/sip-calculator', 'Open the calculator')]))
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past performance is not a guide to future returns.</p>'
    return page('mf-scheme-comparison', 'Compare Mutual Funds Side by Side: NAV, Returns, Risk and Cost | Indiabulls Securities',
                'Compare up to 4 mutual fund schemes side by side on NAV, returns, risk, rating, fund size, expense ratio and fund manager. Start a SIP from ₹100.',
                body, '/mutual-fund/scheme-comparison', [faq_ld(faqs), ldjson('Compare funds', [('Home', '/'), ('Mutual funds', '/mutual-fund'), ('Compare funds', '/mutual-fund/scheme-comparison')])],
                scripts=('assets/tools-mf-data.js', 'assets/scr-local.js', 'assets/sample.js', 'assets/mfc.js'))


reg('/mutual-fund/scheme-comparison', 'mf-scheme-comparison.html', mf_compare, label='Compare mutual funds', desc='Scheme comparison side by side', group='Mutual funds', k='compare scheme comparison funds')

# ===================================================================== STOCK SCREENER
def stock_screener():
    n = len(SS['rows']); secs = len({r[3] for r in SS['rows']})
    faqs = [
        ('How do I use the stock screener?', 'Pick a market cap class, sector or trading option on the left, or tap a quick filter. Set a price or market cap range, then sort. The list updates as you go and the count shows how many stocks match.'),
        ('Which numbers are real and which are sample?', f'Close, open, market cap, sector, F&O and MTF eligibility are from the market snapshot of {SNAP}. The 1-year return, P/E, dividend yield and ROE columns are sample values until the fundamentals feed is connected. They are tagged Sample everywhere.'),
        ('What does “vs open” mean?', 'It is the close compared with the day’s open, as a percentage. It shows how the stock moved during the session. It is not the change from the previous close.'),
        ('What does market cap class mean?', 'Large, mid and small cap follow the standard classification by company size. Large caps are the biggest listed companies, small caps the smallest.'),
        ('What is MTF?', 'Margin Trading Facility lets you buy more than your cash balance by funding part of the purchase, at a flat 14% interest. Only stocks on the exchange-approved list are eligible.'),
        ('How many stocks are in the screener?', f'The screener holds {inr(n)} stocks across {secs} sectors from the snapshot of {SNAP}.'),
        ('How do I trade a stock I found?', 'Open a free Demat account, then buy or sell at ₹11 flat per executed order. Tap a stock name to read its details first.'),
    ]
    note = (f'Last-session figures from the market snapshot of {SNAP} (NSE). Close, open and market cap are real. The 1-year return, P/E, dividend yield and ROE columns are sample values until the fundamentals feed is connected. '
            'Market cap in ₹ crore. Investments in the securities market are subject to market risks.')
    tool = (f'<div class="ds-scr ds-scr--sts" id="sts" data-onboard="{ONBOARD}" data-note="{E(note)}"><noscript><p class="ds-p">Turn on JavaScript to filter stocks.</p></noscript></div>')
    body = hero('stock-screener', 'Stock screener', f'Filter {inr(n)} NSE stocks by market cap class, sector, price, market cap, F&amp;O and MTF eligibility. Sort the list, then trade at ₹11 flat per executed order*.',
                None, lead=False, actions=False, crumbs=[('Home', '/'), ('Stocks', '/stock'), ('Stock screener', None)])
    body += f'<section class="ds-section ds-scr-sec" id="stocks" aria-labelledby="sts-h"><h2 class="ds-sr" id="sts-h">Find a stock</h2>{tool}</section>'
    body += band('Found a stock you like?', 'Open a free Demat account in minutes and trade at ₹11 flat per executed order*.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('How to use the screener', steps([
        ('Start broad', 'Pick a market cap class or a sector, or tap a quick filter such as Large cap or F&O stocks.'),
        ('Narrow it down', 'Add a price or market cap range. Sample columns such as P/E show how the filters will work with live data.'),
        ('Sort and read', 'Sort by market cap, day move or any sample column. Open a stock to read its page.'),
        ('Trade', 'Open a free account and buy or sell at ₹11 flat per executed order*.')]))
    body += section('More ways to find a stock', cards([
        ('chart', 'Market movers', 'Top gainers and losers on NSE today.', '/stock/market-movers', 'See movers'),
        ('bell', 'Corporate actions', 'Dividends, bonus issues, splits and rights.', '/stock/corporate-actions', 'See actions'),
        ('layers', 'Stocks A to Z', 'Every listed stock by name.', '/stock/stocks-list', 'Browse A to Z')]))
    body += section('Frequently asked questions', faq(faqs))
    body += '<p class="ds-fine" style="margin-top:24px">Investments in the securities market are subject to market risks. This page is for information and is not investment advice. *Applicable in all segments of NSE (CM, FO, CD), BSE (CM, FO) and MCX.</p>'
    return page('stock-screener', 'Stock Screener: Filter NSE Stocks by Market Cap, Sector and Price | Indiabulls Securities',
                'Filter NSE stocks by market cap class, sector, price, market cap, F&O and MTF eligibility. Sort the list and trade at ₹11 flat per executed order.',
                body, '/stock/screener', [faq_ld(faqs), ldjson('Stock screener', [('Home', '/'), ('Stocks', '/stock'), ('Stock screener', '/stock/screener')])],
                scripts=('assets/tools-ss-data.js', 'assets/scr-local.js', 'assets/sample.js', 'assets/screener.js', 'assets/sts.js'))


reg('/stock/screener', 'stock-screener.html', stock_screener, label='Stock screener', desc='Filter stocks by market cap, price, sector', group='Tools', k='screener filter stocks scan')
