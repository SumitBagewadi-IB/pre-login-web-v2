"""Remaining live-site pages that are not in the sitemap (9 pages).
Awards and recognition, contact us, account deletion, order types, and the five research analyst disclosure pages
(complaint data, minimum mandatory terms, investor charter, escalation matrix, company information).
Text, numbers, names and contact details come from indiabullssecurities.com, read on 17 Dec 2026. Forms and tools work in the browser only.
JS: js/misc.js. CSS: css/misc.css (classes prefixed ds-msc-)."""
import re, json, html
from urllib.parse import quote
import shell
from shell import *

JS = ('assets/misc.js',)
IMG = 'https://image.indiabullssecurities.com/prelogin/assets'
SNAPD = '17 Dec 2026'
PH = '022-61446300'
PH_TEL = 'tel:02261446300'
MAIL = 'helpdesk@indiabulls.com'
SCORES = 'https://scores.sebi.gov.in'
ODR = 'https://smartodr.in'
RISK = 'Investments in securities market are subject to market risks, read all the related documents carefully before investing.'
RA_DISC = ('Registration granted by SEBI, membership of BASL and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. '
           'None of the research recommendations promise or guarantee any assured, minimum or risk free return to the investors.')

# ------------------------------------------------------------------ helpers
def _svg(p): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'
COPY = _svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>')
PIN = _svg('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')
MAILI = _svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')
PRINT = _svg('<path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v7H7z"/>')
EXT = _svg('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
TEL = _svg('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>')

def tel(n, show=None): return f'<a class="ds-a" href="tel:{re.sub(r"[^0-9+]", "", n)}">{show or n}</a>'
def mail(a): return f'<a class="ds-a" href="mailto:{a}">{a}</a>'

def crumbs(items):
    return '<ol class="ds-crumb" aria-label="Breadcrumb">' + ''.join(
        (f'<li><a href="{E(L(h))}">{t}</a></li>' if h else f'<li aria-current="page">{t}</li>') for t, h in items) + '</ol>'

def bc_ld(items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': re.sub(r'<[^>]+>', '', t), 'item': SITE + (h or '')} for i, (t, h) in enumerate(items)]}

def head(h1, sub, cr, tags=(), actions='', cls=''):
    tg = ('<div class="ds-tags">' + ''.join('<span class="ds-tag">' + t + '</span>' for t in tags) + '</div>') if tags else ''
    return (f'<header class="ds-hero ds-msc-hero {cls}">{crumbs(cr)}<div class="ds-msc-hd"><h1 class="ds-h1">{h1}</h1>'
            f'<p class="ds-p">{sub}</p>{tg}{actions}</div></header>')

def quick(*btns):
    return '<div class="ds-msc-quick">' + ''.join(btns) + '</div>'

def btn(label, href, kind='p', extra=''):
    return f'<a class="ds-btn ds-btn-{kind}" href="{E(href)}"{extra}>{label}</a>'

def cbtn(val, what, label='Copy', cls='ds-btn ds-btn-s'):
    return (f'<button type="button" class="{cls}" data-copy="{E(val)}" aria-label="Copy {E(what)}">{COPY}<span class="ds-msc-cl">{label}</span></button>')

def toast(): return '<div class="ds-msc-toast" id="msc-live" role="status" aria-live="polite"></div>'

def cta(title='Open a free Demat account', text='Trade stocks, F&amp;O, IPOs and mutual funds from one account. No account opening charges.', sec=('Talk to support', '/support')):
    return band(title, text, ('Open free account', ONBOARD), sec)

def lede(t): return f'<p class="ds-p ds-msc-lede">{t}</p>'

def note_src(txt='Source: indiabullssecurities.com'): return f'<p class="ds-note">{txt}. Read on {SNAPD}.</p>'

def vstep(items):
    out = '<ol class="ds-msc-vs">'
    for t, b in items:
        out += f'<li><div class="ds-card"><h3>{t}</h3>{b}</div></li>'
    return out + '</ol>'

def plist(items, cls='ds-list'): return f'<ul class="{cls}">' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

def card(inner, cls=''): return f'<div class="ds-card {cls}">{inner}</div>'

def related_links(items, label='Also see'):
    return '<p class="ds-links"><span>' + label + ':</span>' + ''.join(f'<a href="{E(L(p))}">{t}</a>' for t, p in items) + '</p>'

def live_a(path, label, cls='ds-link ds-arrow'):
    """Link to the original page on the live site. Single-quoted href so the build does not rewrite it to the local copy."""
    return f"<a class='{cls}' href='{SITE}{path}' rel='noopener' target='_blank'>{label}</a>"

def tw(caption, heads, rows, cls='', first_th=True, sticky=False):
    """Text table. Every cell wraps and is left aligned. heads: list of str; rows: list of lists of html."""
    t = f'<div class="ds-tw ds-msc-tw {cls}{" ds-sticky1" if sticky else ""}"><table><caption class="ds-sr">{caption}</caption><thead><tr>'
    t += ''.join(f'<th scope="col">{h}</th>' for h in heads) + '</tr></thead><tbody>'
    for r in rows:
        t += '<tr>' + (f'<th scope="row">{r[0]}</th>' if first_th else f'<td>{r[0]}</td>') + ''.join(f'<td>{c}</td>' for c in r[1:]) + '</tr>'
    return t + '</tbody></table></div>'

def mdate(iso):
    y, m, d = iso.split('-')
    return f'{int(d)} {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][int(m) - 1]} {y}'

# ================================================================== AWARDS AND RECOGNITION
# Read from the live /api/awards on 17 Dec 2026 (one recognition so far). The page groups by year and has room for more.
AWARDS = [
    dict(id='best-retail-web-trading-platform-2026', year=2026, date='2026-05-20',
         title='Best Retail Web Trading Platform of the Year 2026',
         desc='Indiabulls Securities was honored with the “Best Retail Web Trading Platform of the Year” at the 3rd Edition Bharat NBFC & Fintech Summit and Awards 2026, presented by ViH Metaverse. '
              'The award recognizes excellence in delivering a seamless, reliable, and user-friendly retail trading experience for investors across India.',
         img='https://storage.googleapis.com/indiabullssecurities/uploads/awards/images/1786714665801-Award.jpg'),
]
AW_FAQ = [
    ('Which recognition has Indiabulls Securities received most recently?',
     'Indiabulls Securities was honored with the “Best Retail Web Trading Platform of the Year” at the 3rd Edition Bharat NBFC & Fintech Summit and Awards 2026, presented by ViH Metaverse, on 20 May 2026.'),
    ('What does the Best Retail Web Trading Platform award recognize?',
     'It recognizes excellence in delivering a seamless, reliable, and user-friendly retail trading experience for investors across India.'),
    ('How are recognitions listed on this page?',
     'By year, newest first. Pick a year to see its recognitions, and open one to read the full citation and see the trophy.'),
    ('Does an award mean guaranteed returns?',
     'No. Awards recognise service and platform quality. They are not a promise of returns. Investments in the securities market are subject to market risks.'),
]

def aw_card(a, first=False):
    d = mdate(a['date'])
    return (f'<article class="ds-card ds-msc-aw" data-year="{a["year"]}" data-id="{a["id"]}">'
            f'<img class="ds-msc-awimg" src="{E(a["img"])}" alt="Trophy: {E(a["title"])}" width="600" height="800" loading="{"eager" if first else "lazy"}" decoding="async">'
            f'<div class="ds-msc-awb"><p class="ds-msc-awd"><span class="ds-tag on">{a["year"]}</span><time datetime="{a["date"]}">{d}</time></p>'
            f'<h3>{E(a["title"])}</h3><p class="ds-p ds-msc-awt">{E(a["desc"])}</p>'
            f'<div class="ds-msc-awa"><button type="button" class="ds-btn ds-btn-s" data-aw-open="{a["id"]}" aria-haspopup="dialog">View award</button></div></div></article>')

def awards():
    cr = [('Home', '/'), ('Awards and recognition', None)]
    years = sorted({a['year'] for a in AWARDS}, reverse=True)
    b = head('Awards and recognition', 'Celebrating excellence, every step of the way. We honor our legacy of distinction with the awards and recognitions that reflect our commitment to trust, innovation, and investor-first service.', cr,
             tags=['Best broker', 'Top rated platform'],
             actions=quick(btn('See recognitions', '#recognitions'), btn('Open free account', ONBOARD, 's', ' data-cta="hero"')))
    n0 = sum(1 for a in AWARDS if a['year'] == years[0])
    chips_ = chips('aw-year', [(str(y), str(y)) for y in years], 'Recognitions by year')
    grid = f'<div class="ds-msc-awg" id="aw-grid" data-n="{n0}">' + ''.join(aw_card(a, i == 0) for i, a in enumerate(AWARDS)) + '</div>'
    empty = '<div class="ds-card ds-empty" id="aw-empty" role="status" hidden><p>No recognitions to show for this year yet. Check back soon.</p></div>'
    b += section('Recognitions and achievements',
                 f'<div class="ds-toolbar ds-msc-tb">{chips_}<p class="ds-note ds-msc-cnt" id="aw-count" role="status" aria-live="polite" style="margin:0">{n0} recognition in {years[0]}</p></div>{grid}{empty}',
                 sub='Honoring our legacy of distinction and achievements throughout the years.', id='recognitions')
    b += section('What the recognition stands for', feat_grid([
        ('shield', 'Trust', 'Regulated and transparent. We are a SEBI-registered stock broker and depository participant.', '/about-us/overview', 'About us'),
        ('bolt', 'Innovation', 'Web, app and desktop trading built for speed and clarity.', '/mobile-app', 'See the app'),
        ('users', 'Investor-first service', 'Support by phone, email and ticket, and a clear grievance route.', '/support', 'Talk to support'),
    ], 3), id='values', lede='The live page says these awards reflect our commitment to trust, innovation and investor-first service.')
    b += trust()
    b += section('Frequently asked questions', faq([(E(q), E(a)) for q, a in AW_FAQ]), id='faq')
    b += cta('Try the platform behind the award', 'Open a free Demat account in minutes. ₹0 account opening charges.', ('See pricing', '/pricing'))
    b += f'<p class="ds-note">{RISK} Recognitions listed here are as published on indiabullssecurities.com and do not indicate future performance. Read {SNAPD}.</p>'
    dlg = ('<dialog class="ds-msc-dlg" id="aw-dlg" aria-labelledby="aw-dlg-t"><div class="ds-msc-dlgi"><button type="button" class="ds-icon-btn ds-msc-dlgx" data-aw-close aria-label="Close">'
           + _svg('<path d="M6 6l12 12M18 6 6 18"/>') + '</button><img id="aw-dlg-img" src="" alt="" width="600" height="800">'
           '<div><p class="ds-msc-awd"><span class="ds-tag on" id="aw-dlg-y"></span><span id="aw-dlg-d"></span></p><h2 class="ds-h2" id="aw-dlg-t" style="margin:8px 0 12px"></h2>'
           '<p class="ds-p" id="aw-dlg-p"></p></div></div></dialog>')
    ld = [bc_ld([('Home', ''), ('Awards and recognition', '/awards-and-recognition')]), faq_ld(AW_FAQ)]
    return page('awards-and-recognition', 'Awards and Recognition | Indiabulls Securities',
                'See the awards and recognitions earned by Indiabulls Securities for trust, innovation and investor-first service.', b + dlg + toast(), '/awards-and-recognition', ld, scripts=JS)

# ================================================================== CONTACT US
OFFICES = [
    ('Registered office', 'Indiabulls Securities Limited', ['A-2, First Floor, Kirti Nagar, New Delhi - 110015.'], [('Tel.', '011-41052775'), ('Fax', '011-42137986')]),
    ('Correspondence office', 'Indiabulls Securities Limited', ['Plot no. 108, 5th Floor, IT Park, Udyog Vihar, Phase - I, Gurugram - 122016, Haryana.'], []),
]
BRANCHES = [  # key, city, address lines (as on the live page)
    ('ahmedabad', 'Ahmedabad', ['407, Sarthik-2, S G Highway,', 'Above ICICI Bank, Opp Rajpath Rangoli Road,', 'Bodakdev, Ahmedabad,', 'Gujarat - 380054']),
    ('bengaluru', 'Bengaluru', ['119/1, 1st Floor, Srinidhi Complex,', '11th Cross, Malleshwaram,', 'Bengaluru - 560003, Karnataka']),
    ('chennai', 'Chennai', ['9B, 9th Floor, No 103, Navins Presidium,', 'Nelson Manickam Road,', 'Chennai - 600029, Tamil Nadu']),
    ('gurugram', 'Gurugram', ['5th Floor, IT Park, Plot no. 108,', 'Phase-1, Udyog Vihar,', 'Gurugram - 122016, Haryana']),
    ('hyderabad', 'Hyderabad', ['2/A, 2nd Floor, Queens Plaza,', 'Sardar Patel Road, Patigadda, Begumpet,', 'Hyderabad - 500003, Telangana']),
    ('jaipur', 'Jaipur', ['Above Union Bank of India, 3rd Floor,', 'D - 244, Amrapali Road, Hanuman Nagar,', 'Vaishali Nagar, Jaipur - 302021,', 'Rajasthan']),
    ('kolkata', 'Kolkata', ['2nd Floor, 26 Lee Road, Lee Commerce,', 'Kolkata - 700020, West Bengal']),
    ('lucknow', 'Lucknow', ['Sky Hi Chambers, Ground Floor,', '5 Park Road, Hazratganj,', 'Lucknow - 226001, Uttar Pradesh']),
    ('mumbai', 'Mumbai', ['One International Center, Tower 1, 4th Floor,', 'Senapati Bapat Marg, Prabhadevi (W),', 'Mumbai - 400013, Maharashtra']),
    ('new-delhi', 'New Delhi', ['A-2, First Floor, Kirti Nagar,', 'New Delhi - 110015']),
    ('pune', 'Pune', ['Unit no. 2, Plot no. 95, Zenith Complex,', 'SS no. 1717 & 1718,', 'Pune - 411005, Maharashtra']),
    ('mumbai-borivali', 'Mumbai (Borivali)', ['Office no. 601, Ganjawala Residency,', 'Ganjawala Lane, Near Bharat Petroleum,', 'Borivali West, Mumbai - 400092,', 'Maharashtra']),
]
CT_FAQ = [
    ('What are the customer care hours?', f'Customer care is available Monday to Friday (except trading holidays), 9:00 AM to 6:00 PM. Call {PH} or email {MAIL}.'),
    ('Which email should I use for support?', f'Write to {MAIL} for customer support.'),
    ('Where is the registered office of Indiabulls Securities Limited?', 'A-2, First Floor, Kirti Nagar, New Delhi - 110015. Tel.: 011-41052775, Fax: 011-42137986.'),
    ('Where is the correspondence office?', 'Plot no. 108, 5th Floor, IT Park, Udyog Vihar, Phase - I, Gurugram - 122016, Haryana.'),
    ('What can I do at a branch?', 'Branches help with account opening and documentation, trading and platform assistance, product and service guidance, and customer service. Availability of services may vary by location.'),
    ('Should I share my password or OTP with a caller?', 'No. Do not share your login credentials, passwords, or OTPs. Trade only through authorised platforms and communication channels, and beware of unauthorised calls, messages, or investment assurances.'),
]

def maps_url(lines, city=''):
    return 'https://www.google.com/maps/search/?api=1&query=' + quote('Indiabulls Securities ' + ' '.join(lines))

def addr_html(lines): return '<br>'.join(E(l) for l in lines)

def branch_card(k, city, lines):
    full = ', '.join(l.rstrip(',') for l in lines)
    q = ' '.join([city] + lines).lower()
    return (f'<article class="ds-card ds-msc-br" data-city="{k}" data-q="{E(q)}"><span class="ds-ico">{ico("target")}</span><h3>{E(city)} office</h3>'
            f'<address class="ds-p">{addr_html(lines)}</address><div class="ds-msc-bra">'
            f"<a class='ds-btn ds-btn-s' href='{E(maps_url(lines))}' target='_blank' rel='noopener' aria-label='Directions to the {E(city)} office, opens Google Maps'>{PIN}Directions</a>"
            f'{cbtn(full, city + " office address")}</div></article>')

def contact():
    cr = [('Home', '/'), ('Contact us', None)]
    b = head('Get in touch with Indiabulls Securities Ltd',
             'Get in touch with Indiabulls Securities Ltd through our official support channels or locate a nearby branch for service assistance.', cr,
             tags=['Mon to Fri, 9:00 AM to 6:00 PM'],
             actions=quick(btn(f'{TEL}Call {PH}', PH_TEL), btn(f'{MAILI}Email support', 'mailto:' + MAIL, 's'), btn(f'{PIN}Find a branch', '#branches', 's')))
    ch = (f'<div class="ds-grid ds-grid-3">'
          f'<div class="ds-card ds-msc-chan"><span class="ds-ico">{ico("doc")}</span><h3>Email support</h3><p class="ds-p">{mail(MAIL)}</p>'
          f'<div class="ds-msc-bra">{btn("Email us", "mailto:" + MAIL, "s")}{cbtn(MAIL, "email address")}</div></div>'
          f'<div class="ds-card ds-msc-chan"><span class="ds-ico">{ico("phone")}</span><h3>Customer care number</h3><p class="ds-p">Phone: {tel(PH)}</p>'
          f'<div class="ds-msc-bra">{btn("Call now", PH_TEL, "s")}{cbtn(PH, "phone number")}</div></div>'
          f'<div class="ds-card ds-msc-chan"><span class="ds-ico">{ico("clock")}</span><h3>Working hours</h3><p class="ds-p">Monday to Friday (except trading holidays)</p>'
          f'<p class="ds-msc-hrs">9:00 AM – 6:00 PM</p></div></div>'
          f'<p class="ds-note">Need a ticket, FAQs or video guides? Open the <a class="ds-a" href="{E(L("/support"))}">support centre</a>. For escalations, see the <a class="ds-a" href="{E(L("/grievance-redressal"))}">grievance redressal matrix</a>.</p>')
    b += section('Customer support', ch, id='support')
    off = ''
    for t, nm, lines, extra in OFFICES:
        ex = ''.join(f'<p class="ds-p">{k} {tel(v) if k == "Tel." else E(v)}</p>' for k, v in extra)
        full = nm + ', ' + ' '.join(lines) + (' ' + ' '.join(f'{k} {v}' for k, v in extra) if extra else '')
        off += (f'<div class="ds-card ds-msc-off"><span class="ds-ico">{ico("layers")}</span><h3>{t}</h3><p class="ds-p"><b>{nm}</b></p>'
                f'<address class="ds-p">{addr_html(lines)}</address>{ex}'
                f"<div class='ds-msc-bra'><a class='ds-btn ds-btn-s' href='{E(maps_url(lines))}' target='_blank' rel='noopener' aria-label='Directions to the {t.lower()}, opens Google Maps'>{PIN}Directions</a>{cbtn(full, t.lower() + ' address')}</div></div>")
    b += section('Registered and correspondence office', f'<div class="ds-grid ds-grid-2">{off}</div>', id='offices')
    cities = [('all', f'All ({len(BRANCHES)})')] + [(k, c) for k, c, _ in BRANCHES]
    tools = (f'<div class="ds-toolbar ds-msc-tb"><div class="ds-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'
             f'<input id="br-q" type="search" placeholder="Search city, area or pincode" aria-label="Search branches by city, area or pincode" autocomplete="off"></div>'
             f'<p class="ds-note ds-msc-cnt" id="br-count" role="status" aria-live="polite" style="margin:0">Showing {len(BRANCHES)} of {len(BRANCHES)} offices</p></div>'
             f'{chips("br-city", cities, "Filter branches by city")}')
    cards = ''.join(branch_card(*x) for x in BRANCHES)
    svc = plist(['Account opening and documentation support', 'Trading and platform assistance', 'Product and service guidance', 'Customer service support'], 'ds-checks')
    intro = (f'<div class="ds-msc-bwrap"><div><p class="ds-p">Indiabulls Securities Ltd operates through a network of branches and authorised persons across India to provide service and support to clients.</p>'
             f'<h3 class="ds-h3">Services available at branches</h3>{svc}<p class="ds-note">Availability of services may vary by location.</p></div>'
             f'<img class="ds-msc-map" src="{IMG}/contact-us/india-branches-map.png" alt="Map of India with a marker for each branch city" width="300" height="306" loading="lazy" decoding="async"></div>')
    empty = '<div class="ds-card ds-empty" id="br-empty" role="status" hidden><p>No office matches your search.</p><p><button type="button" class="ds-btn ds-btn-s" id="br-clear">Clear search</button></p></div>'
    b += section('Our branches across India', intro + f'<h3 class="ds-h3">Locate our branch</h3>{tools}<div class="ds-grid ds-grid-3 ds-msc-brg" id="br-grid">{cards}</div>{empty}', id='branches')
    tips = feat_grid([('lock', 'Do not share your login credentials, passwords, or OTPs', 'No one from Indiabulls Securities will ask for them.', None, None),
                      ('shield', 'Trade only through authorised platforms and communication channels', 'Use our official web, app and desktop platforms.', None, None),
                      ('bell', 'Beware of unauthorised calls, messages, or investment assurances', 'Nobody can promise assured returns.', None, None)], 3)
    b += section('Investors awareness', '<div class="ds-card ds-msc-imp"><h3>Important information</h3>'
                 '<p class="ds-p">Indiabulls Securities Ltd (ISL / The Company) is a SEBI-registered stockbroker, Depository Participant. The Company is in the business of stock broking, commodities trading, depository service, distribution of Mutual Funds/IPOs and other investment and tax planning products.</p>'
                 f'<p class="ds-p"><b>{RISK}</b></p></div><div style="margin-top:12px">{tips}</div>', id='awareness')
    b += section('Frequently asked questions', faq([(E(q), E(a)) for q, a in CT_FAQ]), id='faq')
    b += cta('Ready to start trading?', 'Open a free Demat account online. No branch visit needed.', ('Talk to support', '/support'))
    b += f'<p class="ds-note">{RISK} Details copied from indiabullssecurities.com/contact-us on {SNAPD}.</p>'
    ld = [bc_ld([('Home', ''), ('Contact us', '/contact-us')]), faq_ld(CT_FAQ),
          {'@context': 'https://schema.org', '@type': 'ContactPage', 'name': 'Contact Indiabulls Securities Limited', 'url': SITE + '/contact-us',
           'about': {'@type': 'Organization', 'name': 'Indiabulls Securities Limited', 'url': SITE,
                     'address': {'@type': 'PostalAddress', 'streetAddress': 'A-2, First Floor, Kirti Nagar, New Delhi - 110015', 'addressLocality': 'New Delhi', 'addressRegion': 'Delhi', 'postalCode': '110015', 'addressCountry': 'IN'},
                     'contactPoint': {'@type': 'ContactPoint', 'telephone': '022-61446300', 'email': MAIL, 'contactType': 'customer support', 'areaServed': 'IN', 'availableLanguage': ['English', 'Hindi']}}}]
    return page('contact-us', 'Contact Us | Indiabulls Securities', 'Contact Indiabulls Securities: customer care number, email support, working hours, registered and correspondence office, and branch addresses across India.',
                b + toast(), '/contact-us', ld, scripts=JS)

# ================================================================== ACCOUNT DELETION
AD_SHOT = IMG + '/account-deletion/ss%d.png'
AD_FAQ = [
    ('Where do I find the Close Account option?', 'As per SEBI guidelines, the Close Account option is available in the mobile app under Profile, then Account Details.'),
    ('Which documents do I need to upload?', 'You need to enter your 16-digit Demat Account Number and upload a Client Master Report (CMR) copy and signature proof.'),
    ('How do I sign the request?', 'After you click Continue, you are taken to the E-sign section, where you complete Aadhaar authentication. After a successful E-sign, a confirmation page for the request is shown.'),
    ('How long does account closure take?', 'The request is reviewed by the concerned team and validated against all applicable internal policies and SEBI guidelines. If every check passes, the accounts are closed. This may take approximately 24-72 hours.'),
    ('Why would my request be rejected?', 'The request is rejected if there is a debit balance in the account, open positions, or holdings available in the Demat account.'),
    ('What happens to my accounts?', 'The trading account and all linked Demat accounts are permanently closed. To trade with Indiabulls Securities again, you will need to complete a fresh KYC and open new trading and Demat accounts.'),
    ('Can I submit a second request while the first is being reviewed?', 'No. During the review period, if you try to submit another account closure request, an error message is shown.'),
]

def account_deletion():
    cr = [('Home', '/'), ('Account deletion', None)]
    b = head('Account closure and deletion in the Indiabulls Securities app',
             'Close or delete your trading and Demat account from the mobile app. As per SEBI guidelines, the Close Account option is under Profile, Account Details.', cr,
             tags=['Review takes about 24-72 hours', 'Aadhaar e-sign'],
             actions=quick(btn('See the steps', '#steps'), btn('Check before you apply', '#ready', 's'), btn('Download forms', '/download-forms', 's')))
    kvs = ('<div class="ds-card"><div class="ds-kv ds-msc-kv4">'
           '<div class="ds-val"><span>Where</span><b>Mobile app</b><small>Profile, then Account Details</small></div>'
           '<div class="ds-val"><span>You provide</span><b>16-digit Demat number</b><small>CMR copy and signature proof</small></div>'
           '<div class="ds-val"><span>You sign with</span><b>Aadhaar E-sign</b><small>Completed in the app</small></div>'
           '<div class="ds-val"><span>Review time</span><b>24-72 hours</b><small>Approximately</small></div></div></div>')
    b += section('At a glance', kvs, id='glance')
    def shot(n, alt): return f'<img class="ds-msc-shot" src="{AD_SHOT % n}" alt="{E(alt)}" width="300" height="589" loading="lazy" decoding="async">'
    stp = vstep([
        ('Open Close Account in the app', '<p class="ds-p">As per SEBI guidelines, the Close Account option is available in the Mobile App under Profile &gt; Account Details.</p>'
         + '<div class="ds-msc-shots">' + shot(1, 'App screen: Account Details with the Close Account option') + shot(2, 'App screen: the Close Account confirmation prompt') + '</div>'),
        ('Review the accounts to be closed', '<p class="ds-p">Upon selecting the Close Account option, a confirmation page is displayed showing the list of all Demat Accounts that will be closed. You can also provide a reason for account closure.</p>'
         + '<div class="ds-msc-shots">' + shot(3, 'App screen: select the account to close and choose a reason') + '</div>'),
        ('Enter your Demat number and upload documents', '<p class="ds-p">After entering the required details, you must provide the 16-digit Demat Account Number and upload the following documents:</p>'
         + plist(['Client Master Report (CMR) Copy', 'Signature Proof']) + '<div class="ds-msc-shots">' + shot(4, 'App screen: enter the Demat account number and upload the CMR and signature proof') + '</div>'),
        ('Complete the E-sign', '<p class="ds-p">Once you click Continue, the account closure request process is initiated. You are then redirected to the E-sign section, where Aadhaar authentication needs to be completed.</p>'
         + '<div class="ds-msc-shots">' + shot(5, 'App screen: review the closure form and continue with E-sign') + '</div>'),
        ('Get the confirmation, then wait for the review', '<p class="ds-p">After a successful E-sign, a confirmation page for the account closure or deletion request is displayed. The request is reviewed by the concerned team and validated against all applicable internal policies and SEBI guidelines. If all checks are successfully completed, the Trading Account and all linked Demat Accounts are permanently closed. This process may take approximately <b>24-72 hours</b>.</p>'
         '<p class="ds-p">During the review period, if you try to submit another account closure request, an appropriate error message is displayed.</p>'
         + '<div class="ds-msc-shots">' + shot(6, 'App screen: closure request submitted') + '</div>'),
    ])
    b += section('How to close your account', stp, id='steps', lede='Five steps in the Indiabulls Securities mobile app. The screens are from the live page.')
    items = ['I have no debit balance in my account', 'I have no open positions', 'I have no holdings in my Demat account',
             'I have my 16-digit Demat Account Number, a CMR copy and signature proof ready', 'I understand my trading account and all linked Demat accounts will be permanently closed',
             'I understand I need a fresh KYC to trade with Indiabulls Securities again']
    chk = ''.join(f'<li><label class="ds-msc-chk"><input type="checkbox" data-msc-chk="ad"><span class="ds-msc-box" aria-hidden="true"></span><span>{t}</span></label></li>' for t in items)
    ready = (f'<div class="ds-split2"><div class="ds-card"><h3 class="ds-msc-h3">Check before you apply</h3><ul class="ds-msc-cl">{chk}</ul>'
             f'<p class="ds-msc-prog" id="ad-prog" role="status" aria-live="polite">0 of {len(items)} confirmed</p><div class="ds-bar" aria-hidden="true"><i id="ad-bar" style="width:0"></i></div>'
             f'<p class="ds-msg ds-msc-verdict" id="ad-verdict" role="status" aria-live="polite"></p><p class="ds-note">This list is a self-check for you. It is not saved or sent.</p></div>'
             '<div class="ds-card"><h3 class="ds-msc-h3">Guidelines for account closure</h3>'
             + plist(['When you opt for account closure, the Trading Account and all linked Demat Accounts will be permanently closed.',
                      'If you wish to resume trading with Indiabulls Securities in the future, a fresh KYC process will be required, and new Trading and Demat Accounts will need to be opened.'])
             + '<h3 class="ds-msc-h3" style="margin-top:20px">Your request will be rejected if there is</h3>'
             + plist(['A debit balance in the account', 'Open positions', 'Holdings available in the Demat account'], 'ds-msc-no') + '</div></div>')
    b += section('Before you apply', ready, id='ready', lede='Clear these three items first, or the request is rejected.')
    b += section('Related help', feat_grid([
        ('doc', 'Account closure', 'The account closure page, with the confirm-and-close screens.', '/account-closure', 'Open account closure'),
        ('book', 'Download forms', 'KYC, closure and other account forms from the forms library.', '/download-forms', 'Open forms library'),
        ('headset', 'Support', 'Ask a question about closing your account.', '/support', 'Contact support'),
    ], 3), id='related')
    b += section('Frequently asked questions', faq([(E(q), E(a)) for q, a in AD_FAQ]), id='faq')
    b += band('Not ready to close?', 'Pause trading, review your charges, or ask support first. Plans start at ₹0 account opening.', ('See pricing', '/pricing'), ('Talk to support', '/support'))
    b += f'<p class="ds-note">Source: indiabullssecurities.com/account-deletion, read {SNAPD}. The closure steps can change with app updates, so follow the screens in your app.</p>'
    ld = [bc_ld([('Home', ''), ('Account deletion', '/account-deletion')]), faq_ld(AD_FAQ)]
    return page('account-deletion', 'Account Deletion - Close Your Indiabulls Account', 'How to close or delete your Indiabulls Securities trading and Demat account in the app: documents, Aadhaar E-sign, review time and rejection reasons.',
                b + toast(), '/account-deletion', ld, scripts=JS)

# ================================================================== RESEARCH ANALYST DISCLOSURES (5 pages)
RA_NO = 'INH000022358'
SEBI_RA_LIST = 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=14'
RS = [  # key, live path, file, h1, nav label, date, meta description, page sub
    ('data', '/research/research-analyst-investor-complaint-data', 'research-analyst-investor-complaint-data.html',
     'Research analyst investor complaint data', 'Investor complaint data', '2026-12-03',
     'Monthly and yearly investor complaint data for the research analyst services of Indiabulls Securities Limited: received, resolved, pending and average resolution time.',
     'Complaints received against our research analyst services, for the month ending November 2026, with the monthly and yearly trend.'),
    ('terms', '/research/research-analyst-minimum-mandatory-terms-%26-conditions-for-research-services', 'research-analyst-minimum-mandatory-terms.html',
     'Research analyst: minimum mandatory terms and conditions for research services', 'Minimum mandatory terms', '2026-03-06',
     'Mandatory terms and conditions and the Most Important Terms and Conditions (MITC) for research services of Indiabulls Securities Limited, a SEBI registered research analyst.',
     'The mandatory terms and conditions and the Most Important Terms and Conditions (MITC) that every SEBI registered research analyst must share with clients.'),
    ('charter', '/research/research-analyst-investor-charter', 'research-analyst-investor-charter.html',
     'Research analyst investor charter', 'Investor charter', '2026-03-06',
     'Investor charter for research analyst services of Indiabulls Securities Limited: vision and mission, services, grievance redressal, investor rights and responsibilities.',
     'Our vision and mission, the services you can expect, how to complain, your rights, and what we expect from investors.'),
    ('matrix', '/research/investor-grievances-escalation-matrix-for-research-analyst', 'research-investor-grievances-escalation-matrix.html',
     'Investor grievances escalation matrix for research analyst', 'Grievance escalation matrix', '2026-03-06',
     'Escalation matrix for investor grievances about research analyst services of Indiabulls Securities Limited: customer care, compliance officer, principal officer and whole time director.',
     'Who to contact about research services, level by level, with phone numbers and email addresses.'),
    ('company', '/research/company-information-%26-regulatory-disclosures', 'research-company-information-regulatory-disclosures.html',
     'Company information and regulatory disclosures', 'Company information', '2026-03-06',
     'Company information and regulatory disclosures for the research analyst services of Indiabulls Securities Limited: CIN, SEBI registration, BSE enlistment and compliance officer.',
     'Registration numbers, office addresses and compliance officer details for our research analyst services.'),
]
RSK = {r[0]: r for r in RS}
def rs_path(k): return RSK[k][1].replace('%26', '&')   # local registry key
def rs_live(k): return RSK[k][1]                        # live URL path (percent encoded)

def rs_side(active):
    out = '<nav class="ds-msc-side" aria-label="Research disclosures"><p class="ds-dh">Research disclosures</p><ul>'
    opts = '<option value="">Choose a page</option>'
    for k, p, f, h1, nav, d, md, sb in RS:
        cur = ' aria-current="page"' if k == active else ''
        out += f'<li><a href="{E(L(rs_path(k)))}"{cur}>{nav}</a></li>'
        opts += f'<option value="{E(L(rs_path(k)))}"{" selected" if k == active else ""}>{nav}</option>'
    out += f'</ul><p class="ds-dh">More</p><ul><li><a href="{E(L("/research"))}">Research hub</a></li><li><a href="{E(L("/grievance-redressal"))}">Grievance redressal</a></li><li><a href="{E(L("/investors"))}">Investor information</a></li></ul></nav>'
    jump = f'<div class="ds-msc-jump"><label for="rs-jump">Research disclosures</label><select class="ds-sel" id="rs-jump" data-msc-jump>{opts}</select></div>'
    return out, jump

def rs_toc(items):
    return '<nav class="ds-msc-toc" aria-label="On this page"><span>On this page</span>' + ''.join(f'<a href="#{i}">{t}</a>' for i, t in items) + '</nav>'

def rs_page(key, main, faqs, toc=None, extra_related=()):
    k, p, f, h1, nav, d, md, sub = RSK[key]
    stem = f[:-5]
    cr = [('Home', '/'), ('Research', '/research'), (nav, None)]
    others = [(RSK[x][4], rs_path(x)) for x in RSK if x != key]
    act = quick(f"<a class='ds-btn ds-btn-s' href='{SITE}{rs_live(key)}' rel='noopener' target='_blank'>{EXT}View original page</a>",
                f'<button type="button" class="ds-btn ds-btn-s" data-msc-print>{PRINT}Print or save as PDF</button>')
    hd = head(h1, sub, cr, tags=[f'Updated {mdate(d)}', f'SEBI research analyst {RA_NO}'], actions=act)
    body = ''
    if toc: body += rs_toc(toc)
    body += main
    if faqs: body += section('Frequently asked questions', faq([(E(q), a if a.startswith('<') else E(a)) for q, a in faqs]), id='faq')
    body += section('Other research disclosures', related_links(others, 'Also see') + f'<p style="margin:8px 0 0"><a class="ds-link ds-arrow" href="{E(L("/research"))}">Back to research</a></p>', id='more')
    body += cta('Open a free Demat account', 'Trade stocks, F&amp;O, IPOs and mutual funds from one account. No account opening charges.', ('Talk to support', '/support'))
    body += (f'<div class="ds-card ds-msc-disc" role="note"><h2 class="ds-h3" style="margin:0 0 8px">Disclaimer</h2><p class="ds-p">{RA_DISC}</p>'
             f'<p class="ds-note">{RISK} Text copied from indiabullssecurities.com on {SNAPD}. The live page is the official version.</p></div>')
    side, jump = rs_side(key)
    full = hd + f'<div class="ds-msc-lay">{jump}{side}<div class="ds-msc-main">{body}</div></div>' + toast()
    ld = [bc_ld([('Home', ''), ('Research', '/research'), (nav, rs_live(key))])]
    if faqs: ld.append(faq_ld([(q, re.sub(r'<[^>]+>', '', a)) for q, a in faqs]))
    return page(stem, f'{h1} | Indiabulls Securities', md, full, '/research', ld, scripts=JS, path=rs_live(key))

# ---------------------------------------------------------------- 1. complaint data
NIL = 'NIL'
def nil_row(label, n=6): return [label] + [NIL] * n

def rs_data():
    mo = [(f'{m} 2026') for m in ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November']]
    tiles = ''.join(f'<div class="ds-tile"><span>{a}</span><b class="ds-big">{NIL}</b></div>' for a in ['Received in November 2026', 'Resolved', 'Pending at month end', 'Pending over 3 months'])
    t1 = tw('Investor complaints against the research analyst, month ending November 2026, by source',
            ['Received from', 'Pending at the end of last month', 'Received', 'Resolved', 'Total Pending#', 'Pending complaints &gt; 3 months', 'Average resolution time^ (in days)'],
            [nil_row('1. Directly from Investors'), nil_row('2. SEBI (SCORES)'), nil_row('3. Other Sources (if any)'), nil_row('<b>Grand Total</b>')], 'ds-msc-nums', sticky=True)
    notes = ('<ul class="ds-msc-notes"><li>^ Average Resolution time is the sum total of time taken to resolve each complaint in days, in the current month divided by total number of complaints resolved in the current month.</li>'
             '<li>Number of complaints received during month against the RA due to impersonation by some other entity.</li>'
             '<li><b>Note:</b> In case of any complaints received against the RA due to impersonation of the RA by some other entity, the RA may adjust the number of such complaints from total number of received/resolved complaints while preparing the above table. Further, RA must close such impersonation related complaints after following the due process as specified by SEBI/ RAASB.</li>'
             '<li>*Inclusive of complaints of previous months resolved in the current month.</li><li>#Inclusive of complaints pending as on the last day of the month.</li></ul>')
    m1 = f'<div class="ds-tiles ds-tiles-4">{tiles}</div><div style="margin-top:16px">{t1}</div>{notes}'
    b = section('Data for month ending November 2026', m1, sub='Published 3 December 2026. NIL means no complaints in that category.', id='month')
    t2 = tw('Trend of monthly disposal of complaints', ['Month', 'Carried forward from previous month', 'Received', 'Resolved*', 'Pending#'], [nil_row(m, 4) for m in mo], 'ds-msc-nums', sticky=True)
    b += section('Trend of monthly disposal of complaints', t2 + '<ul class="ds-msc-notes"><li>*Inclusive of complaints of previous months resolved in the current month.</li><li>#Inclusive of complaints pending as on the last day of the month.</li>'
                 '<li>The live page leaves the November 2026 row blank. It is shown as NIL here, to match the month-end table above.</li></ul>', sub='April 2026 to November 2026.', id='monthly')
    t3 = tw('Trend of annual disposal of complaints', ['Year', 'Carried forward from previous year', 'Received', 'Resolved*', 'Pending#'], [nil_row('2025-26', 4)], 'ds-msc-nums')
    b += section('Trend of annual disposal of complaints', t3 + '<ul class="ds-msc-notes"><li>*Inclusive of complaints of previous years resolved in the current year.</li><li># Inclusive of complaints pending as on the last day of the year.</li></ul>', id='annual')
    b += section('Where to complain', '<div class="ds-msc-cts">'
                 f'<a class="ds-card" href="mailto:grievances_research@indiabulls.com"><span>Email for grievances</span><b>grievances_research@indiabulls.com</b></a>'
                 f'<a class="ds-card" href="tel:02261446300"><span>Customer care</span><b>022-61446300</b></a>'
                 f'<a class="ds-card" href="{SCORES}/" target="_blank" rel="noopener"><span>SEBI SCORES</span><b>scores.sebi.gov.in</b></a>'
                 f'<a class="ds-card" href="{ODR}/" target="_blank" rel="noopener"><span>SMARTODR</span><b>smartodr.in</b></a></div>'
                 f'<p class="ds-note">See the <a class="ds-a" href="{E(L(rs_path("matrix")))}">escalation matrix</a> for every contact, and the <a class="ds-a" href="{E(L(rs_path("charter")))}">investor charter</a> for timelines.</p>', id='complain')
    faqs = [('What does this data show?', 'The investor complaints received against the research analyst services of Indiabulls Securities Limited, how many were resolved, how many are pending, and the average time to resolve them.'),
            ('What does NIL mean?', 'NIL means there were no complaints in that category for the period shown.'),
            ('Which period does the table cover?', 'The main table is for the month ending November 2026. The trend tables show April 2026 to November 2026 by month, and the year 2025-26.'),
            ('How do I raise a complaint about research services?', 'Write to grievances_research@indiabulls.com or call 022-61446300. If you are not satisfied, you can lodge a complaint on SEBI SCORES or on the SMARTODR dispute website.')]
    return rs_page('data', b, faqs, toc=[('month', 'Month ending November 2026'), ('monthly', 'Monthly trend'), ('annual', 'Annual trend'), ('complain', 'Where to complain')])

# ---------------------------------------------------------------- 2. minimum mandatory terms
def ol_(items, t='1'): return f'<ol type="{t}">' + ''.join(f'<li>{i}</li>' for i in items) + '</ol>'
def p_(t): return f'<p>{t}</p>'

TERMS = [  # (id, title, html body)
    ('t1', 'Availing the research services', p_('By accepting delivery of the research service, the client confirms that he/she has elected to subscribe the research service of the RA at his/her sole discretion. RA confirms that research services shall be rendered in accordance with the applicable provisions of the RA Regulations.')),
    ('t2', 'Obligations of Indiabulls Securities Limited (ISL / RA)', p_('ISL and client shall be bound by SEBI Act and all the applicable rules and regulations of SEBI, including the RA Regulations and relevant notifications of Government, as may be in force, from time to time.')),
    ('t3', 'Client Information and KYC', p_('You shall furnish all such details in full as may be required by ISL in its standard form with supporting details, if required, as may be made mandatory by BSE /SEBI from time to time. RA shall collect, store, upload and check KYC records of the clients with KYC Registration Agency (KRA) as specified by SEBI from time to time.')),
    ('t4', 'Standard Terms of Service',
     p_('Client hereby consents the following:') + '<blockquote class="ds-msc-q">'
     + p_('“I / We have read and understood the terms and conditions applicable to a research analyst as defined under regulation 2(1)(u) of the SEBI (Research Analyst) Regulations, 2014, including the fee structure.')
     + p_('I/We are subscribing to the research services for our own benefits and consumption, and any reliance placed on the research report provided by research analyst shall be as per our own judgement and assessment of the conclusions contained in the research report.')
     + p_('I/We understand that –')
     + ol_(['Any investment made based on the recommendations in the research report are subject to market risk.', 'Recommendations in the research report do not provide any assurance of returns.',
            'There is no recourse to claim any losses incurred on the investments made based on the recommendations in the research report.”'], 'i') + '</blockquote>'
     + p_('<b>Declaration:</b> Indiabulls Securities Limited hereby declares that –')
     + ol_(['It is duly registered with SEBI as an RA pursuant to the SEBI (Research Analysts) Regulations, 2014 and its registration details are:' + ol_([f'SEBI Registration Number: {RA_NO}', 'SEBI Registration Date: 4th August 2025'], 'i'),
            'It has registration and qualifications required to render the services contemplated under the RA Regulations, and the same are valid and subsisting',
            'Research analyst services provided by it do not conflict with or violate any provision of law, rule or regulation, contract, or other instrument to which it is a party or to which any of its property is or may be subject.',
            'The maximum fee that may be charged by RA is ₹1.51 lakhs per annum per family of client',
            'The recommendations provided by RA do not provide any assurance of returns.'], 'i')),
    ('t5', 'Consideration and mode of payment', p_('The client shall pay to Indiabulls Securities Limited, RA, the agreed fees for the services that RA renders to the client and statutory charges, as applicable. Such fees and statutory charges shall be payable through the specified manner and mode(s)/ mechanism(s).')),
    ('t6', 'Risk factors', p_('Investment in securities market are subject to market risk. Read all the related documents carefully before investing. Past performance is not necessarily a guide to future performance.')),
    ('t7', 'Conflict of interest', p_('The RA shall adhere to the applicable regulations/ circulars/ directions specified by SEBI from time to time in relation to disclosure and mitigation of any actual or potential conflict of interest. Further, the RA shall promptly disclose if there is any actual or potential conflict of interest to the Client accordingly. Detailed conflict of interest has been disclosed in the Research Report.')),
    ('t8', 'Termination of service and refund of fees',
     ol_(['The services may be terminated by either party may terminate this agreement by giving advance notice of 30 days in writing to the client. Indiabulls Securities Limited may suspend or terminate rendering of research services to client on account of suspension/ cancellation of registration of RA by SEBI and shall refund the residual amount to the client.',
          'In case of suspension of certificate of registration of Indiabulls Securities Limited (i.e. the RA) for more than 60 (sixty) days or cancellation of the RA registration, RA shall refund the fees, on a pro rata basis for the period from the effective date of cancellation/ suspension to end of the subscription period.'], 'i')),
    ('t9', 'Grievance redressal and dispute resolution',
     p_('Any grievance related to -') + ol_(['non-receipt of research report or', 'missing pages or inability to download the entire report, or', 'Any other deficiency in the research services provided by RA,'], 'i')
     + p_('shall be escalated promptly by the client to Ms. Sangeeta Dahiya (Email ID: ' + mail('complianceofficer_research@indiabulls.com') + '); Contact Number: ' + tel('022-61446310') + '.')
     + p_('The RA shall be responsible to resolve grievances within 7 (seven) business working days or such timelines as may be specified by SEBI under the RA Regulations. RA shall redress grievances of the client in a timely and transparent manner. Any dispute between the RA and his client may be resolved through arbitration or through any other modes or mechanism as specified by SEBI from time to time.')),
    ('t10', 'Additional clauses', p_('All additional voluntary clauses added by the RA should not be in contravention with rules/ regulations/ circulars of SEBI. Any changes in such voluntary clauses/document(s) shall be preceded by a notice of 15 days.')),
    ('t11', 'Mandatory notice', p_('Clients shall be requested to go through Do’s and Don’ts while dealing with RA as specified in SEBI master circular no. SEBI/HO/MIRSD-POD-1/P/CIR/2024/49 dated May 21, 2024 or as may be specified by SEBI from time to time.')),
    ('t12', 'Most Important Terms and Conditions (MITC)', p_('The client shall take a note of the MITC as annexed hereto as <a class="ds-a" href="#mitc">Annexure-1</a>.')),
    ('t13', 'Optional Centralised Fee Collection Mechanism', p_('RA Shall provide the guidance to their clients on an optional ‘Centralised Fee Collection Mechanism for IA and RA’ (CeFCoM) available to them for payment of fees to RA.')),
]
MITC = [  # (id, title or None, html)
    ('m1', 'No trades on your behalf', p_('These terms and conditions, and consent thereon are for the research services provided by the Research Analyst (RA) i.e. Indiabulls Securities Limited (ISL) and RA cannot execute/carry out any trade (purchase/sell transaction) on behalf of, the client. Thus, the clients are advised not to permit RA to execute any trade on their behalf.')),
    ('m2', 'Fee limit', p_('The fee charged by RA to the client will be subject to the maximum of amount prescribed by SEBI/ Research Analyst Administration and Supervisory Body (RAASB) from time to time (applicable only for Individual and HUF Clients) –')
     + ol_(['The current fee limit is Rs. 1,51,000/- per annum per family of client for all research services of the RA.', 'The fee limit does not include statutory charges.', 'The fee limits do not apply to a non-individual client / accredited investor'], 'a')),
    ('m3', 'Advance fees and refunds', p_('RA may charge fees in advance if agreed by the client. Such advance shall not exceed the period stipulated by SEBI; presently it is one quarter. In case of premature termination of the RA services by either the client or the RA, the client shall be entitled to seek refund of proportionate fees only for unexpired period.')),
    ('m4', 'Mode of payment', p_('Fees to RA may be paid by the client through any of the specified modes like cheque, online bank transfer, UPI, etc. Cash payment is not allowed. Optionally the client can make payments through Centralized Fee Collection Mechanism (CeFCoM) managed by BSE Limited (i.e. currently recognized RAASB).')),
    ('m5', 'Conflict of interest', p_('The RA is required to abide by the applicable regulations/ circulars/ directions specified by SEBI and RAASB from time to time in relation to disclosure and mitigation of any actual or potential conflict of interest. The RA will endeavor to promptly inform the client of any conflict of interest that may affect the services being rendered to the client.')),
    ('m6', 'No assured returns', p_('Any assured/guaranteed/fixed returns schemes or any other schemes of similar nature are prohibited by law. No scheme of this nature shall be offered to the client by the RA.')),
    ('m7', 'No guarantee of profits', p_('The RA cannot guarantee returns, profits, accuracy, or risk-free investments from the use of the RA’s research services. All opinions, projections, estimates of the RA are based on the analysis of available data under certain assumptions as of the date of preparation/publication of research report.')),
    ('m8', 'Market risk and your own judgement', p_('Any investment made based on recommendations in research reports are subject to market risks, and recommendations do not provide any assurance of returns. There is no recourse to claim any losses incurred on the investments made based on the recommendations in the research report. Any reliance placed on the research report provided by the RA shall be as per the client’s own judgement and assessment of the conclusions contained in the research report.')),
    ('m9', 'Registration does not guarantee performance', p_('The SEBI registration, Enlistment with RAASB, and NISM certification do not guarantee the performance of the RA or assure any returns to the client.')),
    ('m10', 'Grievances',
     p_('For any grievances,') + '<ol class="ds-msc-st"><li><b>Step 1:</b> the client should first contact the RA using the details on its website</li>'
     f'<li><b>Step 2:</b> If the resolution is unsatisfactory, the client can also lodge grievance through SEBI’s SCORES platform at <a class="ds-a" href="https://www.scores.sebi.gov.in" target="_blank" rel="noopener">www.scores.sebi.gov.in</a></li>'
     f'<li><b>Step 3:</b> The client may also consider the Online Dispute Resolution (ODR) through the Smart ODR portal at <a class="ds-a" href="{ODR}" target="_blank" rel="noopener">https://smartodr.in</a></li></ol>'),
    ('m11', 'Keep your contact details updated', p_('Clients are required to keep contact details, including email id and mobile number/s updated with the RA at all times.')),
    ('m12', 'Never share credentials or OTPs', p_('The RA shall never ask for the client’s login credentials and OTPs for the client’s Trading Account Demat Account and Bank Account. Never share such information with anyone including RA.')),
    ('m13', 'Optional Centralised Fee Collection Mechanism', p_('RA Shall provide the guidance to their clients on an optional ‘Centralised Fee Collection Mechanism for IA and RA’ (CeFCoM) available to them for payment of fees to RA.')),
]
def clause_list(items, anchor_prefix=''):
    out = '<ol class="ds-msc-cls">'
    for i, t, body in items:
        plain = re.sub(r'<[^>]+>', ' ', t + ' ' + body).lower()
        out += f'<li id="{i}" data-msc-item data-q="{E(re.sub(chr(10), " ", plain))}"><h3>{t}</h3><div class="ds-msc-cb">{body}</div></li>'
    return out + '</ol>'

def rs_terms():
    kv_ = ('<div class="ds-card"><div class="ds-kv ds-msc-kv4">'
           f'<div class="ds-val"><span>SEBI registration number</span><b>{RA_NO}</b><small>Registered 4th August 2025</small></div>'
           '<div class="ds-val"><span>Maximum fee</span><b>₹1,51,000 a year</b><small>Per family of client. Excludes statutory charges.</small></div>'
           '<div class="ds-val"><span>Grievance resolution</span><b>7 business working days</b><small>Or timelines set by SEBI</small></div>'
           '<div class="ds-val"><span>Notice to end service</span><b>30 days</b><small>In writing</small></div></div></div>')
    b = section('Key points', kv_ + '<p class="ds-note">The fee limit applies to individual and HUF clients only. These are the headline terms. Read the full clauses below.</p>', id='key')
    sr = (f'<div class="ds-toolbar ds-msc-tb"><div class="ds-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'
          f'<input id="tm-q" type="search" placeholder="Search these terms, for example fee or refund" aria-label="Search the terms and conditions" autocomplete="off"></div>'
          f'<p class="ds-note ds-msc-cnt" id="tm-count" role="status" aria-live="polite" style="margin:0">Showing all {len(TERMS) + len(MITC)} clauses</p></div>')
    intro = ('<p class="ds-p">As per the SEBI circulars, all SEBI registered Research Analyst (RA) are required to communicate “Mandatory terms and conditions” and “Most Important Terms and Conditions (MITC)” to clients. '
             'In light of the aforesaid disclosure requirement, please find below “Mandatory terms and conditions” and “MITC”:</p>')
    empty = '<div class="ds-card ds-empty" id="tm-empty" role="status" hidden><p>No clause matches your search.</p><p><button type="button" class="ds-btn ds-btn-s" id="tm-clear">Clear search</button></p></div>'
    b += section('Mandatory terms and conditions', f'{intro}<div data-msc-filter="tm" style="margin-top:16px">{sr}{clause_list(TERMS)}</div>', id='mandatory')
    b += section('Annexure 1: Most Important Terms and Conditions (MITC)', f'<div data-msc-filter="tm2">{clause_list(MITC)}</div>{empty}', id='mitc')
    faqs = [('Can the research analyst trade on my behalf?', 'No. The research analyst cannot execute or carry out any trade (purchase or sell transaction) on behalf of the client. Clients are advised not to permit the research analyst to execute any trade on their behalf.'),
            ('What is the maximum fee a research analyst can charge?', 'For individual and HUF clients, the current fee limit is Rs. 1,51,000 per annum per family of client for all research services of the RA. The limit does not include statutory charges and does not apply to a non-individual client or accredited investor.'),
            ('Can I pay the research analyst in cash?', 'No. Cash payment is not allowed. Fees may be paid by cheque, online bank transfer, UPI and similar modes, or optionally through the Centralized Fee Collection Mechanism (CeFCoM) managed by BSE Limited.'),
            ('Do the recommendations guarantee returns?', 'No. Recommendations do not provide any assurance of returns, and any investment based on them is subject to market risk. SEBI registration, enlistment with RAASB and NISM certification do not guarantee performance.'),
            ('How do I raise a grievance?', 'First contact the research analyst using the details on its website. If the resolution is unsatisfactory, lodge a grievance on SEBI SCORES, or consider Online Dispute Resolution through the Smart ODR portal.')]
    return rs_page('terms', b, faqs, toc=[('key', 'Key points'), ('mandatory', 'Mandatory terms'), ('mitc', 'MITC annexure')])

# ---------------------------------------------------------------- 3. investor charter
def rs_charter():
    b = section('A. Vision and mission', '<div class="ds-msc-cols"><div class="ds-card"><h3 class="ds-msc-h3">Vision</h3><p class="ds-p">Invest with knowledge &amp; safety.</p></div>'
                '<div class="ds-card"><h3 class="ds-msc-h3">Mission</h3><p class="ds-p">Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.</p></div></div>',
                sub='Vision and mission statements for investors.', id='a')
    b += section('B. Business transacted with investors', card(plist([
        'To publish research report based on the research activities of the RA.', 'To provide an independent unbiased view on securities.',
        'To offer unbiased recommendation, disclosing the financial interests in recommended securities.',
        'To provide research recommendation, based on analysis of publicly available information and known observations.', 'To conduct audit annually.',
        'To ensure that all advertisements are in adherence to the provisions of the Advertisement Code for Research Analysts.',
        'To maintain records of interactions, with all clients including prospective clients (prior to onboarding), where any conversation related to the research services has taken place.'], 'ds-checks')),
        sub='Details of business transacted by the Research Analyst with respect to the investors.', id='b')
    svc = ('<ol class="ds-msc-pts">'
           '<li><b>Onboarding of clients</b>' + plist(['Sharing of terms and conditions of research services', 'Completing KYC of fee paying clients']) + '</li>'
           '<li><b>Disclosure to clients</b>' + plist([
               'To disclose, information that is material for the client to make an informed decision, including details of its business activity, disciplinary history, the terms and conditions of research services, details of associates, risks and conflicts of interest, if any',
               'To disclose the extent of use of Artificial Intelligence tools in providing research services',
               'To disclose, while distributing a third party research report, any material conflict of interest of such third party research provider or provide web address that directs a recipient to the relevant disclosures']) + '</li>'
           '<li><b>To disclose any conflict of interest of the activities of providing research services with other activities of the research analyst</b></li>'
           '<li><b>To maintain confidentiality w.r.t publication of the research report until made available in the public domain</b></li>'
           '<li><b>To respect data privacy rights of clients and take measures to protect unauthorized use of their confidential information</b></li>'
           '<li><b>To disclose the timelines for the services provided by the research analyst to clients and ensure adherence to the said timelines</b></li>'
           '<li><b>To provide clear guidance and adequate caution notice to clients when providing recommendations for dealing in complex and high-risk financial products/services</b></li>'
           '<li><b>To treat all clients with honesty and integrity</b></li>'
           '<li><b>To ensure confidentiality of information shared by clients unless such information is required to be provided in furtherance of discharging legal obligations or a client has provided specific consent to share such information</b></li></ol>')
    b += section('C. Services provided to investors', f'<div class="ds-card ds-flush">{svc}</div>', sub='Details of services provided to investors (no indicative timelines).', id='c')
    gr = vstep([
        ('Approach the research analyst', '<p class="ds-p">In case of any grievance / complaint, an investor may approach the concerned Research Analyst who shall strive to redress the grievance immediately, but not later than 21 days of the receipt of the grievance.</p>'),
        ('File on SCORES or with RAASB', f'<p class="ds-p"><b>Mode of filing the complaint on SCORES or with Research Analyst Administration and Supervisory Body (RAASB).</b></p>'
         f'<p class="ds-p">i. SCORES 2.0 (a web based centralized grievance redressal system of SEBI for facilitating effective grievance redressal in time-bound manner) (<a class="ds-a" href="{SCORES}" target="_blank" rel="noopener">https://scores.sebi.gov.in</a>)</p>'
         '<p class="ds-p">Two level review for complaint/grievance against Research Analyst:</p>' + plist(['First review done by designated body (RAASB)', 'Second review done by SEBI'])
         + '<p class="ds-p">ii. Email to designated email ID of RAASB</p>'),
        ('Use the SMARTODR platform', '<p class="ds-p">If the investor is not satisfied with the resolution provided by the Market Participants, then the investor has the option to file the complaint/ grievance on SMARTODR platform for its resolution through online conciliation or arbitration.</p>'),
        ('Write to SEBI for physical complaints', '<p class="ds-p">With regard to physical complaints, investors may send their complaints to:</p><address class="ds-p">Office of Investor Assistance and Education,<br>Securities and Exchange Board of India,<br>SEBI Bhavan, Plot No. C4-A, ‘G’ Block,<br>Bandra-Kurla Complex, Bandra (E),<br>Mumbai - 400 051</address>'),
    ])
    b += section('D. Grievance redressal', gr + f'<p class="ds-note">Investors can lodge a complaint or grievance against a Research Analyst in the ways above. For contacts at Indiabulls Securities, see the <a class="ds-a" href="{E(L(rs_path("matrix")))}">escalation matrix</a>.</p>',
                 sub='Details of grievance redressal mechanism and how to access it.', id='d')
    rights = ['Right to Privacy and Confidentiality', 'Right to Transparent Practices', 'Right to fair and Equitable Treatment', 'Right to Adequate Information',
              'Right to Initial and Continuing Disclosure - Right to receive information about all the statutory and regulatory disclosures', 'Right to Fair & True Advertisement',
              'Right to Awareness about Service Parameters and Turnaround Times', 'Right to be informed of the timelines for each service', 'Right to be Heard and Satisfactory Grievance Redressal',
              'Right to have timely redressal', 'Right to Exit from Financial product or service in accordance with the terms and conditions agreed with the research analyst',
              'Right to receive clear guidance and caution notice when dealing in Complex and High-Risk Financial Products and Services',
              'Additional Rights to vulnerable consumers - Right to get access to services in a suitable manner even if differently abled', 'Right to provide feedback on the financial products and services used',
              'Right against coercive, unfair, and one-sided clauses in financial agreements']
    b += section(f'E. Rights of investors ({len(rights)})', card(plist(rights, 'ds-checks ds-msc-c2')), id='e')
    dos = ['Always deal with SEBI registered Research Analyst.', 'Ensure that the Research Analyst has a valid registration certificate.', 'Check for SEBI registration number.',
           f'Please refer to the list of all SEBI registered Research Analysts which is available on SEBI website in the following link: <a class="ds-a" href="{E(SEBI_RA_LIST)}" target="_blank" rel="noopener">SEBI list of research analysts</a>',
           'Always pay attention towards disclosures made in the research reports before investing.', 'Pay your Research Analyst through banking channels only and maintain duly signed receipts mentioning the details of your payments.',
           'Before buying securities or applying in public offer, check for the research recommendation provided by your research Analyst.', 'Ask all relevant questions and clear your doubts with your Research Analyst before acting on the recommendation.',
           'Inform SEBI about Research Analyst offering assured or guaranteed returns']
    donts = ['Do not provide funds for investment to the Research Analyst.', 'Don’t fall prey to luring advertisements or market rumours.',
             'Do not get attracted to limited period discount or other incentive, gifts, etc. offered by Research Analyst.', 'Do not share login credentials and password of your trading and demat accounts with the Research Analyst']
    b += section('F. Expectations from investors', f'<div class="ds-msc-cols"><div class="ds-card"><h3 class="ds-msc-h3">Do ({len(dos)})</h3>{plist(dos, "ds-checks")}</div>'
                 f'<div class="ds-card"><h3 class="ds-msc-h3">Don’t ({len(donts)})</h3>{plist(donts, "ds-msc-no")}</div></div>', sub='Responsibilities of investors.', id='f')
    faqs = [('How long does a research analyst have to resolve my grievance?', 'An investor may approach the concerned Research Analyst, who shall strive to redress the grievance immediately, but not later than 21 days of the receipt of the grievance.'),
            ('Where can I file a complaint against a research analyst?', 'On SCORES 2.0 (scores.sebi.gov.in) or by email to the designated email ID of the Research Analyst Administration and Supervisory Body (RAASB). The first review is done by RAASB and the second by SEBI.'),
            ('What if I am not satisfied with the resolution?', 'You can file the complaint or grievance on the SMARTODR platform for resolution through online conciliation or arbitration.'),
            ('Should I give funds or my login details to a research analyst?', 'No. Do not provide funds for investment to the Research Analyst, and do not share login credentials and passwords of your trading and demat accounts with the Research Analyst.'),
            ('How do I check that a research analyst is registered?', 'Check the SEBI registration number and refer to the list of all SEBI registered Research Analysts on the SEBI website. Indiabulls Securities Limited is registered as a research analyst under ' + RA_NO + '.')]
    return rs_page('charter', b, faqs, toc=[(x, t) for x, t in [('a', 'Vision and mission'), ('b', 'Business'), ('c', 'Services'), ('d', 'Grievance redressal'), ('e', 'Rights'), ('f', 'Expectations')]])

# ---------------------------------------------------------------- 4. escalation matrix
MATRIX = [  # level, person, address lines, phone, emails [(label, email)]
    ('Customer Care', 'Ms. Diksha Singh', ['One International Centre (formerly IFC),', 'Tower 1, 4th Floor, Plot No. 612-613,', 'Elphinstone Mills Compound,', 'Senapati Bapat Marg, Mumbai, Maharashtra'], '022-61446300',
     [('For queries/support', 'helpdesk_research@indiabulls.com'), ('For grievances', 'grievances_research@indiabulls.com')]),
    ('Head of Customer Care', 'Mr. Hitesh Gohil', ['One International Centre (formerly IFC),', 'Tower 1, 4th Floor, Plot No. 612-613,', 'Elphinstone Mills Compound,', 'Senapati Bapat Marg, Mumbai, Maharashtra'], '022-61446363', [('', 'ISLheadresearch@indiabulls.com')]),
    ('Compliance Officer', 'Ms. Sangeeta Dahiya', ['Plot No. 108, 5th Floor, IT Park,', 'Udyog Vihar, Phase-I, Gurugram - 122016, Haryana.'], '0124-6685974', [('', 'Complianceofficer_research@indiabulls.com')]),
    ('Principal Officer', 'Ms. Vasundhara Nagpal', ['Plot No. 108, 5th Floor, IT Park,', 'Udyog Vihar, Phase-I, Gurugram - 122016, Haryana.'], '0124-6685972', [('', 'Principalofficer_research@indiabulls.com')]),
    ('Whole Time Director', 'Mr. Ashu Khanna', ['Plot No. 108, 5th Floor, IT Park, Udyog Vihar,', 'Phase-I, Gurugram - 122016, Haryana.'], '0124-6685811', [('', 'ISL_regulatory@indiabulls.com')]),
]
def rs_matrix():
    items = []
    for lvl, who, addr, ph, ems in MATRIX:
        em = ''.join(f'<p class="ds-msc-line"><span>{E(lab) if lab else "Email ID"}</span>{mail(e)}</p>' for lab, e in ems)
        body = (f'<div class="ds-msc-lvg"><div><p class="ds-p"><b>{who}</b></p><address class="ds-p">{addr_html(addr)}</address></div>'
                f'<div><p class="ds-msc-line"><span>Contact no.*</span>{tel(ph)}</p>{em}</div></div>'
                f'<div class="ds-msc-bra">{btn(TEL + "Call", "tel:" + re.sub(r"[^0-9]", "", ph), "s")}{btn(MAILI + "Email", "mailto:" + ems[-1][1], "s")}{cbtn(ems[-1][1], lvl + " email")}</div>')
        items.append((lvl, body))
    cards = '<ol class="ds-msc-lv">' + ''.join(f'<li><div class="ds-card"><h3>{t}</h3>{b_}</div></li>' for t, b_ in items) + '</ol>'
    b = section('Escalation levels', cards + '<p class="ds-note">* Working hours: Monday to Friday (9:00 AM to 6:00 PM) excluding trading holidays.</p>',
                sub='Start at level 1. Move up if your complaint is not resolved.', id='levels')
    b += section('Not satisfied with the response?', '<div class="ds-card"><p class="ds-p">In absence of response/complaint not addressed to your satisfaction, you may lodge a complaint with</p>'
                 + plist([f'SEBI at <a class="ds-a" href="{SCORES}/" target="_blank" rel="noopener">https://scores.sebi.gov.in/</a>', f'SMARTODR Dispute Website: <a class="ds-a" href="{ODR}/" target="_blank" rel="noopener">https://smartodr.in/</a>'])
                 + '<p class="ds-p" style="margin-top:12px"><b>Please quote your Service Ticket/Complaint Ref No. while raising your complaint at SEBI SCORES portal.</b></p>'
                 f'<div class="ds-msc-bra">{btn("Open SEBI SCORES", SCORES + "/", "p", " target=%s_blank%s rel=noopener" % (chr(34), chr(34)))}{btn("Open SMARTODR", ODR + "/", "s", " target=%s_blank%s rel=noopener" % (chr(34), chr(34)))}</div></div>', id='escalate')
    b += section('Read next', feat_grid([
        ('doc', 'Investor complaint data', 'Complaints received, resolved and pending against research services.', rs_path('data'), 'View data'),
        ('book', 'Investor charter', 'Timelines, your rights and how grievances are handled.', rs_path('charter'), 'Read charter'),
        ('bell', 'Stock broker grievance matrix', 'The escalation matrix for broking and depository services.', '/grievance-redressal', 'View matrix')], 3), id='next')
    faqs = [('Who do I contact first about research services?', 'Customer Care. Ms. Diksha Singh can be reached on 022-61446300. For queries or support write to helpdesk_research@indiabulls.com, and for grievances write to grievances_research@indiabulls.com.'),
            ('Who is the compliance officer for research services?', 'Ms. Sangeeta Dahiya, Plot No. 108, 5th Floor, IT Park, Udyog Vihar, Phase-I, Gurugram - 122016, Haryana. Phone 0124-6685974. Email Complianceofficer_research@indiabulls.com.'),
            ('When can I call?', 'Working hours are Monday to Friday, 9:00 AM to 6:00 PM, excluding trading holidays.'),
            ('What if my complaint is not resolved?', 'You may lodge a complaint with SEBI on the SCORES portal or on the SMARTODR dispute website. Quote your Service Ticket or Complaint Ref No. when you raise a complaint on SEBI SCORES.')]
    return rs_page('matrix', b, faqs)

# ---------------------------------------------------------------- 5. company information
def rs_company():
    rows = [('Company', 'Indiabulls Securities Limited (ISL / formerly known as Dhani Stocks Limited)'), ('Corporate Identification Number (CIN)', 'U74999DL2003PLC122874'),
            ('SEBI Research Analyst Registration Number', RA_NO), ('BSE Enlistment Number', '6629')]
    k = ('<div class="ds-card"><div class="ds-kv ds-msc-kv4">' + ''.join(f'<div class="ds-val"><span>{a}</span><b>{b_}</b></div>' for a, b_ in rows[1:]) +
         '<div class="ds-val"><span>Registered with SEBI on</span><b>4th August 2025</b><small>From the research analyst terms</small></div></div></div>')
    b = section('Company information', f'<p class="ds-p ds-msc-lede"><b>Indiabulls Securities Limited</b> (ISL / formerly known as Dhani Stocks Limited)</p><div style="margin-top:16px">{k}</div>', id='company')
    off = ''
    for t, nm, lines, extra in OFFICES:
        ex = ''.join(f'<p class="ds-p">{kk} {tel(v) if kk == "Tel." else E(v)}</p>' for kk, v in extra)
        off += f'<div class="ds-card ds-msc-off"><span class="ds-ico">{ico("layers")}</span><h3>{t}</h3><address class="ds-p">{addr_html(lines)}</address>{ex}</div>'
    b += section('Office addresses', f'<div class="ds-grid ds-grid-2">{off}</div>', id='offices')
    b += section('Compliance officer details (research analyst)', '<div class="ds-card ds-msc-off"><span class="ds-ico">' + ico('shield') + '</span><h3>Ms. Sangeeta Dahiya</h3>'
                 f'<p class="ds-msc-line"><span>Contact number</span>{tel("0124-6685974")}</p><p class="ds-msc-line"><span>Email id</span>{mail("complianceofficer_research@indiabulls.com")}</p>'
                 f'<div class="ds-msc-bra">{btn(TEL + "Call", "tel:01246685974", "s")}{btn(MAILI + "Email", "mailto:complianceofficer_research@indiabulls.com", "s")}{cbtn("complianceofficer_research@indiabulls.com", "compliance officer email")}</div></div>', id='compliance')
    b += section('Check our registration', '<div class="ds-card"><p class="ds-p">Always deal with a SEBI registered Research Analyst and check the registration number. You can refer to the list of SEBI registered Research Analysts on the SEBI website.</p>'
                 f'<div class="ds-msc-bra">{btn("Open the SEBI list" + EXT, SEBI_RA_LIST, "s", " target=%s_blank%s rel=noopener" % (chr(34), chr(34)))}{cbtn(RA_NO, "SEBI registration number", "Copy number")}</div></div>', id='verify')
    b += section('More disclosures', feat_grid([
        ('doc', 'Minimum mandatory terms', 'Mandatory terms and the Most Important Terms and Conditions.', rs_path('terms'), 'Read terms'),
        ('book', 'Investor charter', 'Vision, services, rights and responsibilities.', rs_path('charter'), 'Read charter'),
        ('bell', 'Grievance escalation matrix', 'Who to contact, level by level.', rs_path('matrix'), 'View matrix')], 3), id='next')
    faqs = [('Who is the research analyst?', f'Indiabulls Securities Limited (ISL, formerly known as Dhani Stocks Limited) is a SEBI registered research analyst, registration number {RA_NO}, with BSE enlistment number 6629.'),
            ('What is the CIN of Indiabulls Securities Limited?', 'U74999DL2003PLC122874.'),
            ('Where is the registered office?', 'A-2, First Floor, Kirti Nagar, New Delhi - 110015. Tel.: 011-41052775, Fax: 011-42137986.'),
            ('Who is the compliance officer for research services?', 'Ms. Sangeeta Dahiya. Contact number 0124-6685974. Email id complianceofficer_research@indiabulls.com.')]
    return rs_page('company', b, faqs)

# ================================================================== ORDER TYPES
SEGS = ['Equity delivery', 'Intraday', 'F&amp;O intraday', 'F&amp;O carry forward']
AVAIL_NOTE = 'Availability depends on the segment, exchange guidelines, and platform rules.'
OT = [  # id, tab label, title, one-line definition (live), key points (live), example (drafted, illustrative), segments (live table) or None
    ('market', 'Market', 'Market order', 'Executes immediately at the best available price; prioritizes speed over price.',
     ['Buy or sell securities instantly at the prevailing market price.', 'Best suited when quick execution is more important than price certainty.', 'Price may vary slightly due to market volatility and liquidity.'],
     'A stock is quoted near ₹100 and you place a market buy for 10 shares. The order is matched at once with the best available sell offers. You may pay a little more or less than ₹100.', None),
    ('limit', 'Limit', 'Limit order', 'Executes only at a specific price or better; prioritizes price control over speed.',
     ['Place an order at a specific price chosen by you.', 'Order is executed only if the market reaches your price or better.', 'Ideal for traders who want price control over execution speed.'],
     'A stock trades near ₹100. You place a buy limit at ₹98. The order fills only if the price falls to ₹98 or lower. If it never does, the order does not execute.', None),
    ('sl', 'Stop-loss', 'Stop-loss (SL) order', 'Triggers a market or limit order when a set trigger price is hit, used for risk management (e.g., SL-M for market, SL-L for limit).',
     ['SL (Stop-Loss Limit): Trigger price + limit price', 'SL-M (Stop-Loss Market): Trigger price, then market execution', 'Commonly used to limit losses on open positions.'],
     'You hold a stock bought at ₹100 and place a sell SL-M with trigger ₹95. If the price falls to ₹95, a market sell order is sent. With an SL order you also set a limit price, for example ₹94, so the sale happens only at ₹94 or better.', [0, 1, 2, 3]),
    ('ioc', 'IOC', 'Immediate or Cancel (IOC)', 'Executes partially or fully immediately; remaining quantity is canceled.',
     ['Executes immediately, in full or in part.', 'Any quantity that cannot be filled straight away is cancelled.'],
     'You place an IOC buy for 100 shares at ₹100, but only 60 are available at that price. 60 shares are bought and the other 40 are cancelled at once.', None),
    ('day', 'Day', 'Day order', 'Valid only for the trading day.',
     ['Stays active during the trading session.', 'If it has not executed by the close of the day, it expires.'],
     'You place a buy limit order at 11 AM. If it has not executed by the close of the session, it expires and you have to place it again.', None),
    ('amo', 'AMO', 'After Market Order (AMO)', 'Placed outside market hours for next-day execution (timing varies by segment).',
     ['Place buy or sell orders when the stock market is closed.', 'The system stores the order and sends it to the exchange when the next trading session begins.', 'Exact timings may vary as per exchange and system availability.'],
     'At 8 PM you decide to buy a stock. You place an AMO. The order is queued and sent to the exchange when the next session opens.', None),
    ('gtt', 'GTT', 'Good Till Cancelled (GTT)', 'Stays active for extended periods (e.g., 365 days) for price targets or stop-losses (single-leg or OCO).',
     ['Remains active until triggered or cancelled.', 'Useful for planned entry or exit.', 'Funds or securities are required only when the trigger activates.'],
     'A stock trades near ₹100 and you want to buy at ₹90. You set a GTT with trigger ₹90. If the price reaches ₹90 during market hours, a limit order is placed on the exchange. You can modify or cancel the GTT before it triggers.', [0, 3]),
    ('co', 'Cover order', 'Cover order (CO)', 'Intraday order with compulsory stop-loss.',
     ['Intraday only.', 'Encourages predefined risk control.', 'Availability subject to exchange and platform rules.'],
     'You buy a stock at the market and attach a stop-loss at ₹98 in the same order. The stop-loss is mandatory. The position is for the same day only.', [1, 2]),
    ('bo', 'Bracket order', 'Bracket order (BO)', 'Combines buy/sell with both a stop-loss and a profit-booking (target) order.',
     ['A structured intraday order where entry, target, and stop-loss are placed together.', 'Target and stop-loss are linked.', 'When one executes, the other is cancelled.', 'Availability subject to exchange guidelines.'],
     'You buy at ₹100 with a target of ₹105 and a stop-loss of ₹98, all in one order. If the target executes, the stop-loss is cancelled. If the stop-loss executes, the target is cancelled.', [1, 2]),
]
SEG_TABLE = [('Equity Delivery', ['SL', 'GTT']), ('Intraday', ['SL', 'CO', 'BO']), ('Futures &amp; Options Intraday', ['SL', 'CO', 'BO']), ('Futures &amp; Options Carry Forward', ['SL', 'GTT'])]
OT_GLOSS = [
    ('Order type', 'Trading order types dictate how your buy/sell instruction executes, with core types including Market Orders (immediate execution at best available price), Limit Orders (specific price control, not guaranteed execution), and Stop Orders (triggering a market/limit order once a price level is hit for risk management, like Stop-Loss/Take-Profit). Other types like Stop-Limit, Trailing Stop, Bracket Orders, and GTC (Good ‘Till Cancelled) offer advanced control over price, risk, and duration.'),
    ('Stop-loss order', 'A stop-loss order is an instruction to automatically sell a security (like a stock) when it hits a predetermined “stop price,” designed to limit potential losses or lock in profits when the market moves against your position, turning into a market order to sell at the next available price. It’s a risk management tool that removes emotion from selling by exiting a trade before losses become too large, but it doesn’t guarantee the exact stop price will be met, especially in fast-moving markets where it might sell at a lower price (price gap)'),
    ('SL (Stop-Loss Limit)', 'A stop-loss (SL) limit order is a type of trade instruction that combines a stop price and a limit price to manage risk. It’s used to automatically exit a position if the market moves against you, ensuring the trade executes within a specific price range, but not guaranteeing it will execute at all.'),
    ('SL-M (Stop-Loss Market)', 'A stop-loss market order (SL-M) is an automated trading instruction to sell (or buy) a security at the best available current price once a specified “stop price” is reached. Its primary purpose is to limit potential losses and manage risk without constant market monitoring.'),
    ('GTT order', 'It is a feature in stock trading that lets you set a buy or sell order with a specific trigger price, remaining active for up to a year (or 365 days) until that price is hit, at which point a limit or market order is automatically placed on the exchange, saving you from constant monitoring. It’s useful for automated investing, allowing you to set targets and stop-losses simultaneously (OCO - One Cancels Other) for disciplined entry and exit strategies without watching the market all day.'),
]
OT_FAQ = [
    ('Are all order types available in every segment?', 'No. Availability depends on the segment, exchange guidelines, and platform rules.'),
    ('Do GTT orders block funds immediately?', 'Funds or securities are required only when the trigger condition is met.'),
    ('Are advanced order types exchange-approved?', 'Yes. All order types operate as per exchange regulations.'),
    ('Can Stop-Loss orders be used for both buy and sell trades?', 'Yes. Stop-Loss orders can be placed for both buy and sell positions, depending on the trading strategy and market direction.'),
    ('When does a GTT order get triggered?', 'A GTT order is triggered when the predefined trigger price is reached during market hours. Once triggered, a limit order is placed on the exchange.'),
    ('Can GTT orders be modified or cancelled?', 'Yes. GTT orders can be modified or cancelled before they are triggered.'),
    ('Are Cover Orders and Bracket Orders available for delivery trades?', 'No. Cover Orders and Bracket Orders are typically available only for intraday trades, subject to exchange and platform availability.'),
    ('What happens if my stop-loss is not placed correctly in a Cover Order?', 'Cover Orders require a mandatory stop-loss. If the stop-loss criteria are not met, the order may be rejected.'),
    ('Is there any additional charge for using advanced order types?', 'There are no separate charges for placing different order types. Standard brokerage and statutory charges apply on execution.'),
]

def ot_panel(o):
    i, tab, title, df, pts_, ex, segs = o
    where = (plist([SEGS[j] for j in segs], 'ds-msc-segs') if segs else f'<p class="ds-p">{AVAIL_NOTE}</p>')
    return (f'<div class="ds-card ds-msc-otp"><div><h3 class="ds-msc-h3">{title}</h3><p class="ds-p">{df}</p>{plist(pts_, "ds-checks")}</div>'
            f'<div class="ds-msc-otx"><h4>Working example</h4><p class="ds-p">{ex}</p><p class="ds-note" style="margin-top:8px">Illustration only. The prices are not live quotes.</p>'
            f'<h4>Where it is available</h4>{where}</div></div>')

def order_types():
    cr = [('Home', '/'), ('Order types', None)]
    b = hero('order-types', 'Order types', 'Understand how different order types work before placing a trade. Stop-loss, GTT, cover and bracket orders, as per exchange rules.',
             ['Market, limit, stop-loss, GTT, cover and bracket orders', 'Try how an order behaves at different prices', 'No separate charge for order types. Brokerage and statutory charges apply on execution'],
             crumbs=cr)
    b += section('What are order types?', '<div class="ds-msc-what"><p class="ds-p ds-msc-lede">Order types define how, when, and at what price a buy or sell instruction is sent to the exchange.</p>'
                 + plist(['Different order types allow investors and traders to manage execution preference, price control, and risk exposure.', 'Availability of order types depends on the segment, exchange guidelines, and platform configuration.'], 'ds-checks') + '</div>', id='what')
    labs = [o[1] for o in OT]
    b += section('Explore every order type', tabs('ot', labs, [ot_panel(o) for o in OT], 'Order types'), id='explore',
                 lede='Pick an order type to see what it does, a working example and where it is available.')
    # ---- simulator
    sim_ctl = ('<div class="ds-card ds-msc-simc"><h3 class="ds-msc-h3">Set up an order</h3>'
               '<div class="ds-msc-simr"><span class="ds-msc-lab" id="ot-l1">Order type</span>' + chips('ot-type', [('market', 'Market'), ('limit', 'Limit'), ('sl', 'SL'), ('slm', 'SL-M')], 'Order type', 2) + '</div>'
               '<div class="ds-msc-simr"><span class="ds-msc-lab" id="ot-l2">Side</span>' + chips('ot-side', [('buy', 'Buy'), ('sell', 'Sell')], 'Buy or sell', 1) + '</div>'
               + fld('ot-ltp', 'Price now', 100, '₹', '', 60, 140, 1, '₹60', '₹140')
               + '<div data-show="sl slm">' + fld('ot-trg', 'Trigger price', 95, '₹', '', 60, 140, 1, '₹60', '₹140') + '</div>'
               + '<div data-show="limit sl">' + fld('ot-lim', 'Limit price', 94, '₹', '', 60, 140, 1, '₹60', '₹140') + '</div></div>')
    sim_out = ('<div class="ds-card ds-msc-simo" aria-live="polite"><p class="ds-msc-lab">What happens</p><p class="ds-msc-simh"><span class="ds-tag on" id="ot-state">Waiting</span><b id="ot-title"></b></p>'
               '<p class="ds-p" id="ot-text"></p><ol class="ds-msc-simst" id="ot-steps"></ol><p class="ds-msg" id="ot-hint" role="status"></p>'
               '<p class="ds-note">Illustration only. Real orders depend on live prices, liquidity, the segment and exchange rules.</p></div>')
    b += section('Try it: how an order behaves', f'<div class="ds-msc-sim" data-msc-sim>{sim_ctl}{sim_out}</div>', id='try',
                 lede='Move the price now and see when each order type executes, waits or triggers. It uses sample prices, not market data.')
    # ---- live sections
    sl = ('<div class="ds-grid ds-grid-2"><div class="ds-card"><h3 class="ds-msc-h3">Stop-Loss Order (SL/SL-M)</h3><p class="ds-p">A stop-loss order triggers when a predefined price level is reached, helping manage downside risk.</p>'
          '<h4 class="ds-msc-h4">Types</h4>' + plist(['SL (Stop-Loss Limit): Trigger price + limit price', 'SL-M (Stop-Loss Market): Trigger price, then market execution'])
          + '<h4 class="ds-msc-h4">Use case</h4><p class="ds-p">Commonly used to limit losses on open positions.</p></div>'
          '<div class="ds-card"><h3 class="ds-msc-h3">Good-Till-Triggered (GTT) Order</h3><p class="ds-p">A GTT order allows users to set a price trigger in advance. When the trigger price is reached during market hours, a limit order is automatically placed on the exchange.</p>'
          + plist(['Remains active until triggered or cancelled', 'Useful for planned entry or exit', 'Funds or securities are required only when the trigger activates'])
          + f'<p style="margin:8px 0 0"><a class="ds-link ds-arrow" href="{E(L("/investors/gtt-risk-management-policy-terms-of-use"))}">GTT risk management policy and terms of use</a></p></div></div>')
    b += section('Stop-loss orders (risk management)', sl, id='stoploss')
    intr = ('<div class="ds-grid ds-grid-2"><div class="ds-card"><h3 class="ds-msc-h3">Cover Order (CO)</h3><p class="ds-p">An intraday order with a mandatory stop-loss.</p>'
            + plist(['Intraday only', 'Encourages predefined risk control', 'Availability subject to exchange and platform rules'])
            + '</div><div class="ds-card"><h3 class="ds-msc-h3">Bracket Order (BO)</h3><p class="ds-p">A structured intraday order where entry, target, and stop-loss are placed together</p>'
            + plist(['Target and stop-loss are linked', 'When one executes, the other is cancelled', 'Availability subject to exchange guidelines']) + '</div></div>')
    b += section('Intraday order types', intr, id='intraday')
    amo = ('<div class="ds-split2"><div class="ds-card"><h3 class="ds-msc-h3">AMO (After Market Order)</h3><p class="ds-p">After Market Order (AMO) allows investors and traders to place buy or sell orders outside regular market hours, when the stock market is closed.</p>'
           '<p class="ds-p" style="margin-top:12px">AMO orders placed after market close are stored by the system and sent to the exchange when the next trading session begins.</p></div>'
           '<div class="ds-card"><h3 class="ds-msc-h3">When can AMO be placed?</h3>' + plist(['Orders that can be placed after-market hours. These get queued and are sent to the exchange when the market opens next.', 'Before the next trading session begins',
                                                                                  'Exact timings may vary as per exchange and system availability. (Timing varies by segment).']) + '</div></div>')
    b += section('After market orders', amo, id='amo')
    seg = tw('Order types across segments', ['Segment', 'Order type'], [[s, ' '.join(f'<span class="ds-tag on">{t}</span>' for t in ts)] for s, ts in SEG_TABLE], 'ds-msc-seg')
    b += section('Order types by segment', seg + '<p class="ds-note">*Subject to exchange rules, contract validity, and platform availability. SL = stop-loss, GTT = good till triggered, CO = cover order, BO = bracket order.</p>', id='segments',
                 sub='Order types across segments.')
    b += section('Choosing the appropriate order type', card(plist([
        'Use Stop-Loss orders to manage downside risk (also used for automatically managing risk or lock in profits without constantly monitoring the market)',
        'Use GTT orders for planned future execution', 'Use CO / BO for structured intraday trading'], 'ds-checks') + '<p class="ds-note">Order selection should align with individual trading or investment objectives.</p>'), id='choose')
    b += section('Important notes', card(plist(['Order execution is subject to market liquidity and price movement', 'Execution at a specific price is not guaranteed',
                                                 'Insufficient funds or securities may result in rejection', 'Users should understand order mechanics before placing trades'])), id='notes')
    b += section('Glossary', faq([(E(t), E(d)) for t, d in OT_GLOSS]), id='glossary', lede='Short definitions of the terms above.')
    b += section('Frequently asked questions', faq([(E(q), E(a)) for q, a in OT_FAQ]), id='faq')
    b += section('Learn more', blogs([('Difference between market and limit orders', '/blog/difference-between-market-and-limit-orders'), ('What is a GTT order?', '/blog/what-is-gtt-order'),
                                      ('Intraday vs delivery trading', '/blog/intraday-vs-delivery-trading')]), id='learn')
    b += band('Place orders with better clarity', 'Understand order types before trading in the securities market.', ('Open trading and Demat account', ONBOARD), ('See pricing', '/pricing'))
    b += f'<p class="ds-note">{RISK} Order execution is subject to market liquidity and price movement. Execution at a specific price is not guaranteed. Source: indiabullssecurities.com/order-types, read {SNAPD}. Examples are illustrations written for this page.</p>'
    ld = [bc_ld([('Home', ''), ('Order types', '/order-types')]), faq_ld(OT_FAQ)]
    return page('order-types', 'Order Types in Trading: Market, Limit, GTT, SL and More | Indiabulls Securities',
                'Explore all order types on Indiabulls Securities: market, limit, stop-loss, GTT, bracket and cover orders, and learn when to use each.', b, '/order-types', ld, scripts=JS)

# ================================================================== registry
reg('/awards-and-recognition', 'awards-and-recognition.html', awards, label='Awards and recognition', desc='Awards and recognitions earned by Indiabulls Securities', group='Company', k='awards best broker trophy honours recognition')
reg('/contact-us', 'contact-us.html', contact, label='Contact us', desc='Customer care, email, offices and branch addresses', group='Pages', k='contact phone email branch office address customer care helpline')
reg('/account-deletion', 'account-deletion.html', account_deletion, label='Account deletion', desc='Close or delete your account in the app', group='Pages', k='delete close demat trading account closure e-sign cmr')
reg('/order-types', 'order-types.html', order_types, label='Order types', desc='Market, limit, stop-loss, GTT, cover and bracket orders', group='Pages', k='order types stop loss sl gtt cover bracket amo ioc limit market')
reg(rs_path('data'), RSK['data'][2], rs_data, label='Research analyst investor complaint data', desc='Complaints against research services, monthly and yearly', group='Investors', k='research analyst complaints scores ra data')
reg(rs_path('terms'), RSK['terms'][2], rs_terms, label='Research analyst minimum mandatory terms and conditions', desc='Mandatory terms and MITC for research services', group='Investors', k='research analyst mitc terms fee raasb')
reg(rs_path('charter'), RSK['charter'][2], rs_charter, label='Research analyst investor charter', desc='Vision, rights and responsibilities for research clients', group='Investors', k='research analyst charter rights dos donts')
reg(rs_path('matrix'), RSK['matrix'][2], rs_matrix, label='Research analyst grievance escalation matrix', desc='Who to contact about research services', group='Investors', k='research analyst grievance escalation compliance officer principal officer')
reg(rs_path('company'), RSK['company'][2], rs_company, label='Research company information and regulatory disclosures', desc='CIN, SEBI registration, BSE enlistment and offices', group='Investors', k='research analyst cin inh registration bse enlistment')
