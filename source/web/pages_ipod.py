"""IPO dashboard (/ipo/dashboard): open, upcoming, allotment-out and listed IPOs with subscription by category, a detail drawer,
an allotment-status helper, lot and listing-gain calculators, a 7-day calendar, a listing tracker and an investor guide.
Built from the draft "IPO 2026" page (grey market premium and kostak are deliberately left out: Indiabulls Securities does not offer them).
The IPOs, subscription, broker views, news and listing prices are SAMPLE data and say so on the page;
dates follow the T+3 listing timeline from a fixed sample date (Wed 16 Dec 2026, 4:13 pm IST)."""
import datetime as dt
import json
from shell import *

ASOF = dt.date(2026, 12, 16)
ASOF_LABEL = '16 Dec 2026, 4:13 pm IST'
HOLIDAYS = {dt.date(2026, 12, 25)}


def bd(d, n):
    """d plus n business days (weekends and exchange holidays skipped)."""
    while n > 0:
        d += dt.timedelta(days=1)
        if d.weekday() < 5 and d not in HOLIDAYS: n -= 1
    return d


def D(day): return dt.date(2026, 12, day)


# id, name, sector, segment, status, open, close, band low, band high, lot, issue size (Cr), fresh %, P/E, peer P/E, subscription (total, QIB, NII, RII), broker views (apply, neutral, avoid), registrar
RAW = [
    ('nexagrid', 'NexaGrid Energy Ltd', 'Renewable power', 'Mainboard', 'open', D(14), D(16), 404, 425, 35, 2450, 72, 24.8, 29.5, (18.42, 34.20, 21.85, 9.64), (11, 2, 0), 'kfin'),
    ('bharatcloud', 'BharatCloud AI Systems', 'Enterprise software', 'Mainboard', 'open', D(15), D(17), 560, 590, 25, 1620, 85, 38.2, 44.0, (11.75, 14.10, 16.40, 8.12), (9, 1, 1), 'mufg'),
    ('indusmed', 'IndusMed Devices Ltd', 'Healthcare technology', 'Mainboard', 'open', D(15), D(17), 295, 310, 48, 840, 40, 31.5, 28.0, (2.34, 1.45, 3.12, 2.88), (3, 5, 3), 'kfin'),
    ('apexaero', 'ApexAero Components', 'Defence and aerospace', 'SME', 'open', D(14), D(16), 172, 180, 800, 68, 100, 19.4, 26.2, (64.90, 42.10, 89.40, 61.20), (6, 1, 0), 'bigshare'),
    ('vedabio', 'VedaBio Pharma Ltd', 'Specialty pharma', 'Mainboard', 'allotment', D(11), D(15), 460, 485, 30, 1180, 65, 27.1, 30.4, (29.60, 52.40, 31.10, 14.80), (10, 2, 0), 'kfin'),
    ('suryasolar', 'SuryaSolar EPC Ltd', 'Solar infrastructure', 'Mainboard', 'upcoming', D(17), D(21), 215, 228, 65, 950, 90, 21.6, 25.0, (0, 0, 0, 0), (7, 1, 0), 'mufg'),
    ('metromed', 'MetroMed Diagnostics', 'Diagnostics', 'SME', 'upcoming', D(21), D(23), 118, 124, 1000, 44, 100, 16.8, 22.1, (0, 0, 0, 0), (1, 2, 3), 'skyline'),
    ('kisandrone', 'KisanDrone Tech Ltd', 'Agri drones', 'SME', 'listed', D(9), D(11), 266, 280, 400, 52, 100, 22.0, 28.5, (88.40, 61.00, 112.5, 84.10), (8, 0, 0), 'bigshare'),
]
REGISTRARS = {
    'kfin': {'name': 'KFin Technologies', 'url': 'https://ipostatus.kfintech.com/'},
    'mufg': {'name': 'MUFG Intime India', 'url': 'https://in.mpms.mufg.com/Initial_Offer/public-issues.html'},
    'bigshare': {'name': 'Bigshare Services', 'url': 'https://ipo.bigshareonline.com/IPO_Status.html'},
    'skyline': {'name': 'Skyline Financial Services', 'url': 'https://www.skylinerta.com/ipo.php'},
}
# name, segment, listing date, issue price, listing price, current price
PERF = [
    ('KisanDrone Tech', 'SME', D(16), 280, 412, 428),
    ('FinPulse Payments', 'Mainboard', D(11), 540, 685, 710),
    ('Deccan Precision Forge', 'Mainboard', D(9), 315, 304, 329),
    ('Arogya Retail Labs', 'Mainboard', D(4), 620, 744, 792),
    ('Meridian Logistics', 'Mainboard', D(2), 410, 389, 372),
    ('PrimeFab Industries', 'SME', D(1), 96, 124, 118),
]
NEWS = [
    ('28 mins ago', 'Subscription', 'NexaGrid Energy IPO subscribed 18.4x on the last day; QIB portion at 34.2x after 2 pm', 'nexagrid'),
    ('2 hours ago', 'Allotment', 'VedaBio Pharma IPO basis of allotment is out on the registrar site. Check your status with your PAN', 'vedabio'),
    ('4 hours ago', 'Filing', 'Zenith EV Mobility files ₹1,850 Cr draft offer document with SEBI; ₹1,200 Cr is a fresh issue', None),
    ('Today, 10:05 am', 'Listing', 'KisanDrone Tech lists at ₹412 on NSE Emerge, up 47.1% on the ₹280 issue price', 'kisandrone'),
]


def dataset():
    ipos = []
    for (i, name, sec, seg, st, op, cl, lo, hi, lot, size, fresh, pe, peer, sub, cons, reg_) in RAW:
        ipos.append(dict(id=i, name=name, sector=sec, seg=seg, status=st, open=op.isoformat(), close=cl.isoformat(), allot=bd(cl, 1).isoformat(), credit=bd(cl, 2).isoformat(), list=bd(cl, 3).isoformat(),
                         lo=lo, hi=hi, lot=lot, size=size, fresh=fresh, pe=pe, peer=peer, sub=dict(tot=sub[0], qib=sub[1], nii=sub[2], rii=sub[3]),
                         cons=dict(apply=cons[0], neutral=cons[1], avoid=cons[2]), reg=reg_, listPrice=412 if i == 'kisandrone' else None))
    perf = [dict(name=n, seg=s, date=d.isoformat(), issue=a, list=b, cmp=c) for n, s, d, a, b, c in PERF]
    news = [dict(when=w, kind=k, title=t, id=i) for w, k, t, i in NEWS]
    return dict(asof=ASOF.isoformat(), asofLabel=ASOF_LABEL, ipos=ipos, perf=perf, news=news, registrars=REGISTRARS, login=LOGIN, onboard=ONBOARD,
                sebi='https://www.sebi.gov.in/filings/public-issues.html')


def ipo_dashboard():
    faqs = [
        ('How can I check my IPO allotment status?', 'Use your PAN, application number or DP and client ID on the registrar’s website for that IPO (KFin Technologies, MUFG Intime, Bigshare or Skyline), or on the NSE and BSE bid status pages. If you applied through Indiabulls Securities, the result also shows in your account.'),
        ('What are the price band and the cut-off price?', 'The price band is the range, set by the company, inside which investors can bid. The final issue price is fixed within the band after bidding closes. A retail investor can tick the cut-off option, which means the bid is valid at whatever final price is set in the band.'),
        ('What is the minimum amount to invest in an IPO?', 'For most mainboard IPOs one retail lot costs between ₹14,000 and ₹15,000. SME IPOs have bigger lots, so the minimum is usually ₹1,00,000 or more. Lot size and price band are in the offer document.'),
        ('Can I apply for an IPO with more than one Demat account?', 'You can make one application per PAN in the retail category. More than one application with the same PAN is rejected. Family members with their own PAN and Demat account can each apply once.'),
        ('What happens to my money if I do not get an allotment?', 'With ASBA or UPI your money is only blocked in your bank account, not debited. If you are not allotted shares, the amount is unblocked after allotment, usually by the next working day.'),
        ('What is the difference between a DRHP and an RHP?', 'The DRHP (draft red herring prospectus) is the first draft filed with SEBI, without the price band or dates. The RHP is the final offer document with the dates, price band, updated financials and risk factors.'),
        ('Why do some investors wait for the last day to apply?', 'Subscription numbers by category (QIB, NII and retail) are public through the day, so some investors watch them before they bid. Subscription is one input, not a promise of listing gains, and UPI requests are time-limited, so do not leave it to the last hour.'),
        ('Are IPO listing gains taxable in India?', 'Yes. If you sell allotted shares within 12 months of buying them, the gain is a short-term capital gain taxed at 20%. After 12 months, long-term gains above ₹1.25 lakh in a financial year are taxed at 12.5%. Tax rules change, so check with your tax adviser.'),
    ]
    gloss = [('Price band', 'The range inside which you can bid. The final issue price is set within it after bidding closes.'),
             ('Cut-off price', 'A retail bid option that accepts whatever final price is set inside the band, so your bid stays valid.'),
             ('ASBA', 'Application Supported by Blocked Amount. Your money stays in your bank, blocked, until allotment.'),
             ('DRHP and RHP', 'The draft and the final red herring prospectus. They hold the business, financials and risk factors.'),
             ('Anchor investors', 'Large institutions that are allotted shares a day before the issue opens, subject to a lock-in.'),
             ('QIB, NII and RII', 'The three bidder groups: qualified institutional buyers, non-institutional investors (HNIs) and retail individual investors.'),
             ('Fresh issue and OFS', 'A fresh issue raises money for the company. An offer for sale (OFS) lets existing holders sell, and the company gets nothing from it.'),
             ('Basis of allotment', 'How the registrar shares out shares when the issue is oversubscribed. Retail allotment is by lottery.')]
    cmp_rows = [
        ['Where it lists', 'NSE and BSE main boards', 'NSE Emerge or BSE SME'],
        ['Minimum retail investment', 'About ₹14,000 to ₹15,000 for one lot', 'Usually ₹1,00,000 or more (larger lots)'],
        ['Company size', 'Larger, established companies', 'Smaller companies; post-issue paid-up capital up to ₹25 crore'],
        ['Who vets the offer document', 'SEBI', 'The stock exchange'],
        ['Liquidity and price swings', 'Deeper trading, usually calmer', 'Thinner trading, bigger swings both ways']]
    data = json.dumps(dataset(), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

    def sel(id_, label):
        return f'<div class="ds-fld"><div class="ds-fh"><label for="{id_}">{label}</label></div><select class="ds-sel" id="{id_}"></select></div>'

    asof = (f'<p class="ds-ipd-asof"><span class="ds-tag">Sample</span> Snapshot as of {ASOF_LABEL}. IPOs, subscription, broker views and news are illustrative until the live feed is connected. '
            'Real IPOs are on the <a class="ds-a" href="' + E(L('/ipo')) + '">IPO list</a>.</p>')
    kp = lambda k, lab: f'<button type="button" class="ds-ipd-kp" data-kpi="{k}" aria-pressed="false"><b data-k="{k}">–</b><span>{lab}</span></button>'
    kpis = ('<div class="ds-ipd-kps" role="group" aria-label="IPO summary. Select one to filter the list.">' + kp('open', 'Open now') + kp('upcoming', 'Upcoming') + kp('closing', 'Closing today') + kp('high', 'Subscribed 10x or more') + '</div>')
    tabs_html = ('<div class="ds-ipd-bar"><div class="ds-tabs ds-ipd-tabs" role="tablist" aria-label="IPO status">' +
                 ''.join(f'<button type="button" role="tab" id="ipd-t-{k}" aria-selected="{"true" if k == "open" else "false"}" tabindex="{0 if k == "open" else -1}" aria-controls="ipd-panel" data-status="{k}">{lab} <span class="ds-ipd-n" data-count="{k}">0</span></button>'
                         for k, lab in [('open', 'Open now'), ('upcoming', 'Upcoming'), ('allotment', 'Allotment out'), ('listed', 'Recently listed'), ('all', 'All IPOs')]) + '</div></div>')
    filters = ('<div class="ds-ipd-tb"><div class="ds-search ds-ipd-q">' + ico('search') + '<input id="ipd-q" type="search" placeholder="Search IPO or sector" aria-label="Search IPOs" autocomplete="off"></div>'
               '<div class="ds-ipd-fl"><div class="ds-chips ds-filter" role="group" aria-label="Segment" data-chips="ipd-seg"><button type="button" data-v="all" aria-pressed="true" class="on">All</button><button type="button" data-v="Mainboard" aria-pressed="false">Mainboard</button><button type="button" data-v="SME" aria-pressed="false">SME</button></div>'
               '<button type="button" class="ds-scr-pill" data-chip="high" aria-pressed="false">Subscribed 10x or more</button><button type="button" class="ds-scr-pill" data-chip="closing" aria-pressed="false">Closing today</button></div></div>')
    status = ('<div class="ds-ipd-st"><p class="ds-ipd-count" role="status" aria-live="polite"></p><button type="button" class="ds-scr-clr" id="ipd-clear" hidden>Clear filters</button><span class="ds-ipd-sp"></span>'
              '<label class="ds-ipd-sort"><span>Sort by</span><select class="ds-sel" id="ipd-sort"></select></label>'
              '<div class="ds-chips ds-filter ds-ipd-vw" role="group" aria-label="View" data-chips="ipd-view"><button type="button" data-v="table" aria-pressed="true" class="on">Table</button><button type="button" data-v="cards" aria-pressed="false">Cards</button></div></div>')
    dash = (f'<div class="ds-ipd" id="ipd" data-onboard="{ONBOARD}" data-login="{LOGIN}">{tabs_html}{filters}{status}'
            '<div class="ds-ipd-res" id="ipd-panel" role="tabpanel" aria-labelledby="ipd-t-open"><div class="ds-ipd-h" role="row"></div><div class="ds-ipd-body" role="rowgroup"></div></div>'
            '<div class="ds-scr-empty" id="ipd-empty" hidden><h3>No IPOs match these filters</h3><p>Try another status tab or clear a filter.</p><button type="button" class="ds-btn ds-btn-s" id="ipd-empty-clear">Clear filters</button></div>'
            '<p class="ds-note">Select an IPO for subscription by category, valuation against listed peers and key dates. Subscription is the number of times the shares on offer have been bid for. QIB: institutions. NII: HNIs. Retail: individuals bidding up to ₹2 lakh.</p></div>')
    calc = ('<div class="ds-card ds-ipd-calc" id="ipd-calc"><div class="ds-tabs" role="tablist" aria-label="Calculator" id="ipd-ctabs"><button type="button" role="tab" id="ipd-ct-lot" aria-selected="true" aria-controls="ipd-cp-lot" tabindex="0">Lots and amount</button>'
            '<button type="button" role="tab" id="ipd-ct-gain" aria-selected="false" aria-controls="ipd-cp-gain" tabindex="-1">Listing gain and tax</button></div>'
            '<div id="ipd-cp-lot" role="tabpanel" aria-labelledby="ipd-ct-lot" class="ds-ipd-cp">' + sel('ipd-lot-ipo', 'IPO') +
            fld('ipd-lots', 'Number of lots', 1, mn=1, mx=100, step=1, lo='1', hi='100') +
            '<div class="ds-res"><div class="ds-kv"><div><span>Shares</span><b data-o="shares">–</b></div><div><span>Amount blocked</span><b data-o="amount">–</b></div><div><span>Investor category</span><b data-o="cat">–</b></div></div>'
            '<p class="ds-note" data-o="limit"></p></div></div>'
            '<div id="ipd-cp-gain" role="tabpanel" aria-labelledby="ipd-ct-gain" class="ds-ipd-cp" hidden>' + sel('ipd-gain-ipo', 'IPO') +
            '<div class="ds-fld"><div class="ds-fh"><label for="ipd-pct">If it lists this much above the price band</label><div class="ds-in"><input id="ipd-pct" type="text" inputmode="decimal" autocomplete="off" value="20"><b>%</b></div></div>'
            '<input class="ds-range" id="ipd-pct-r" type="range" min="-50" max="100" step="1" value="20" aria-label="Listing gain slider"><div class="ds-rl"><span>-50%</span><span>+100%</span></div></div>' +
            '<div class="ds-res"><div class="ds-kv"><div><span>Listing price</span><b data-o="lp">–</b></div><div><span>Gain on one lot</span><b data-o="gross">–</b></div><div><span>After 20% short-term tax</span><b data-o="net">–</b></div></div>'
            '<p class="ds-note">What-if estimate with your own assumption, not a forecast. The tax shown is 20% on a positive gain. Your tax depends on your income and holding period, and the figures leave out brokerage and charges.</p></div></div></div>')
    news = ('<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">IPO news and filings <span class="ds-tag">Sample</span></h3><ul class="ds-ipd-news" id="ipd-news"></ul>'
            f'<p style="margin:12px 0 0"><a class="ds-link ds-arrow" href="{SITE}/blog?category=Ipo%2CIPO%2Cipo">More IPO articles</a></p></div>')
    body = hero('ipo-dashboard', 'IPO dashboard', 'Open, upcoming and recently listed IPOs in one place: price band, lot size, subscription by category, key dates and an allotment helper. Apply from your Indiabulls account.',
                None, lead=False, actions=False, crumbs=[('Home', '/'), ('IPO', '/ipo'), ('Dashboard', None)])
    body += '<section class="ds-section ds-ipd-top">' + asof + kpis + '</section>'
    body += '<section class="ds-section ds-ipd-first" id="dashboard"><h2 class="ds-sr">IPO list</h2>' + dash + '</section>'
    body += ('<section class="ds-section"><div class="ds-band ds-ipd-alert"><div><h2>Never miss an IPO you care about</h2><p>Get a message when an IPO opens, when it closes and when allotment is out.</p></div>'
             '<form class="ds-ipd-af" id="ipd-alert" novalidate><label class="ds-sr" for="ipd-alert-in">Mobile number or email</label><div class="ds-in"><input id="ipd-alert-in" name="contact" type="text" inputmode="email" placeholder="Mobile number or email" autocomplete="email" required></div>'
             '<button class="ds-btn ds-btn-i" type="submit" data-cta="ipo-alert">Get free alerts</button></form><p class="ds-ipd-am" id="ipd-alert-msg" role="status" aria-live="polite"></p></div></section>')
    body += section('Plan your application', '<div class="ds-ipd-two">' + calc + news + '</div>', id='calculator')
    body += section('IPO calendar, next 7 days', '<div class="ds-ipd-cal" id="ipd-cal" role="list"></div><p class="ds-note">Dates follow the standard timeline: allotment the day after the issue closes, listing on the third working day.</p>', id='calendar')
    body += section('Recently listed IPOs <span class="ds-tag">Sample</span>', '<div class="ds-tw"><table><caption class="ds-sr">Recently listed IPOs: issue price, listing price and current price</caption><thead><tr><th scope="col">Company</th><th scope="col" class="hm">Listed on</th><th scope="col">Issue price</th><th scope="col" class="hm">Listing price</th><th scope="col">Current price</th><th scope="col">Listing gain</th><th scope="col" class="hm">Overall gain</th></tr></thead><tbody id="ipd-perf"></tbody></table></div><p class="ds-note" id="ipd-perf-note"></p>', id='performance')
    def tool(ic, t, d, href, lab, attr=''):
        ext = ' rel="noopener" target="_blank"' if href.startswith('http') else ''
        return f'<a class="ds-card ds-feat" href="{E(href)}"{ext} {attr}>{icobox(ic)}<h3>{t}</h3><p>{d}</p><span class="ds-go">{lab}</span></a>'
    body += section('IPO tools and quick links', '<div class="ds-grid ds-grid-4">' +
                    tool('trend', 'IPOs getting the most bids', 'See the open IPOs sorted by how many times they are subscribed.', '#dashboard', 'Show open IPOs', 'data-preset') +
                    tool('doc', 'Check IPO allotment status', 'Find the registrar for your IPO and check with your PAN.', '#dashboard', 'Open the helper', 'data-allot') +
                    tool('layers', 'SME IPO dashboard', 'NSE Emerge and BSE SME issues with lot sizes and subscription.', '#dashboard', 'Show SME IPOs', 'data-seg="SME"') +
                    tool('book', 'Offer documents (RHP)', 'Read the prospectus on the SEBI public issues page before you apply.', 'https://www.sebi.gov.in/filings/public-issues.html', 'Open SEBI filings') + '</div>')
    body += section('IPO basics: Mainboard and SME', '<p class="ds-p" style="margin-bottom:16px">An initial public offering (IPO) is when a private company offers its shares to the public for the first time and lists on the <strong>NSE</strong> and <strong>BSE</strong>. Companies launch IPOs to raise money for growth (a fresh issue), to repay debt, or to let existing investors sell part of their holding (an offer for sale, or OFS).</p>' +
                    table('Mainboard IPO compared with SME IPO', ['Feature', ('Mainboard IPO', True), ('SME IPO', True)], cmp_rows), id='guide')
    body += section('How to apply for an IPO in 4 steps', steps([
        ('Log in', 'Open the IPO section in the Indiabulls Securities app or web platform.'),
        ('Pick the IPO and your category', 'Retail is up to ₹2 lakh. sNII is above ₹2 lakh to ₹10 lakh. bNII is above ₹10 lakh.'),
        ('Bid at cut-off', 'Choose the cut-off price (retail) so your bid stays valid at whatever final price is set in the band.'),
        ('Approve the UPI request', 'Approve the block request in your UPI app before 5 pm on the last day. The money stays in your account until allotment.')]) +
        f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{LOGIN}" rel="noopener" data-cta="ipo-dashboard-apply">Log in to apply</a><a class="ds-btn ds-btn-s" href="{ONBOARD}" data-cta="ipo-dashboard-open2">Open account</a></div>', id='apply')
    body += section('The IPO listing timeline (T+3)', '<div class="ds-card"><ul class="ds-lines"><li><span>T (issue closes)</span><b>Bidding ends at 5 pm</b></li><li><span>T+1</span><b>Registrar finalises the basis of allotment</b></li>'
                    '<li><span>T+2</span><b>Unused money unblocked; shares credited to Demat</b></li><li><span>T+3</span><b>Shares list on NSE and BSE, around 10 am</b></li></ul></div><p class="ds-note">Weekends and exchange holidays are not counted.</p>')
    body += section('A 5-point check before you invest', checks([
        '<strong>Fresh issue or offer for sale:</strong> a big fresh issue funds the business. A 100% OFS means holders are selling.',
        '<strong>Valuation against listed peers:</strong> compare the P/E and return on net worth with similar listed companies in the offer document.',
        '<strong>Subscription by category:</strong> see how institutions (QIB), HNIs (NII) and retail are bidding, and read it with the fundamentals.',
        '<strong>Three years of financials:</strong> look for steady revenue growth, healthy margins and manageable debt.',
        '<strong>Read the prospectus:</strong> the business model, the risk factors and how the money will be used matter more than any short-term chatter.']))
    body += section('Key IPO terms', '<div class="ds-faq">' + ''.join(f'<details class="ds-acc"><summary>{t}</summary><div class="ds-body"><p>{d}</p></div></details>' for t, d in gloss) + '</div>')
    body += section('Frequently asked questions', faq(faqs), id='faqs')
    body += band('Be ready before the next IPO opens', 'Open a free Demat account today, so you can apply as soon as an issue opens.', ('Open free account', ONBOARD), ('Download app', APP))
    body += ('<p class="ds-fine" style="margin-top:24px"><strong>Risk disclosure.</strong> Investments in the securities market are subject to market risks. Read all related documents, including the red herring prospectus, carefully before investing. '
             'Subscription, broker views and listing prices shown here do not guarantee listing gains. '
             'The IPOs and figures on this page are sample data. This page is for information and is not investment advice.</p>')
    # modals and drawer (filled by ipod.js)
    body += ('<div class="ds-ipd-ov" id="ipd-drawer-ov" hidden><aside class="ds-ipd-dr" id="ipd-drawer" role="dialog" aria-modal="true" aria-labelledby="ipd-dr-t" tabindex="-1"></aside></div>'
             '<div class="ds-ipd-ov ds-ipd-ovm" id="ipd-modal-ov" hidden><div class="ds-ipd-md" id="ipd-modal" role="dialog" aria-modal="true" aria-labelledby="ipd-md-t" tabindex="-1">'
             '<div class="ds-ipd-mh"><h2 id="ipd-md-t" class="ds-h3" style="margin:0">Check IPO allotment status</h2><button type="button" class="ds-icon-btn" data-close aria-label="Close">' + ico('x') + '</button></div>'
             '<p class="ds-p">Pick the IPO and enter your PAN to see which registrar to use. The PAN stays in your browser and is not sent anywhere.</p>' + sel('ipd-al-ipo', 'IPO') +
             '<div class="ds-fld"><label class="ds-ipd-lb" for="ipd-pan">PAN</label><div class="ds-in"><input id="ipd-pan" type="text" maxlength="10" autocomplete="off" placeholder="ABCDE1234F" aria-describedby="ipd-pan-h" style="text-transform:uppercase"></div><p class="ds-note" id="ipd-pan-h" style="margin:6px 0 0">10 characters: 5 letters, 4 digits, 1 letter.</p></div>'
             '<button type="button" class="ds-btn ds-btn-p ds-btn-block" id="ipd-al-go">Check status</button><div class="ds-ipd-ar" id="ipd-al-out" role="status" aria-live="polite"></div></div></div>'
             '<div class="ds-scr-tt" id="ipd-toast" aria-hidden="true"></div><div class="ds-sr" id="ipd-live" role="status" aria-live="polite"></div>')
    body += f'<script type="application/json" id="ipod-data">{data}</script>'
    return page('ipo-dashboard', 'IPO Dashboard: Open and Upcoming IPOs, Subscription and Allotment | Indiabulls Securities',
                'Track open, upcoming and listed IPOs in India: price band, lot size, subscription by category, key dates, allotment helper and lot and listing-gain calculators. Apply from your Indiabulls account.',
                body, '/ipo', [faq_ld(faqs), {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'IPO', 'item': SITE + '/ipo'},
                    {'@type': 'ListItem', 'position': 3, 'name': 'IPO dashboard', 'item': SITE + '/ipo/dashboard'}]}],
                scripts=('assets/ipod.js',), mob=('Apply for IPOs', 'Open account'))


reg('/ipo/dashboard', 'ipo-dashboard.html', ipo_dashboard, label='IPO dashboard', desc='Open IPOs, subscription and allotment', group='Tools', k='ipo subscription allotment open upcoming sme mainboard dashboard live')
