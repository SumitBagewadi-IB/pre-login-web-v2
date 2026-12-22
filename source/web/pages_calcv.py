"""Calculator variants: bank FD, RD and PPF calculators, fund-house SIP calculators, and the full calculators hub.
The engine, fields and content blocks are the base calculators in pages_calc.py (one config per type); a variant changes the name, the intro,
the live rate note (first FAQ answer from the live page, read 09 Dec 2026), related links and internal links to its siblings.
Titles, descriptions and FAQs come from calc_data.json (the live site). No bank rates are invented: the rate field keeps the generic default and the page says so."""
import re
from shell import *
from data import CALCS, AMC_SIP, CALC_ICON
import pages_a
import pages_calc as C

LIVE = C.LIVE
FAM = {'fd': ('FD', 'fixed deposit', 'FD calculators by bank'), 'rd': ('RD', 'recurring deposit', 'RD calculators by bank'),
       'ppf': ('PPF', 'PPF account', 'PPF calculators by bank'), 'sip': ('SIP', 'SIP', 'SIP calculators by fund house')}
RX0 = re.compile(r'^(.+)-(fd|rd|ppf|sip)-calculator$')
AMC_KEYS = {k for _, k in AMC_SIP}


class _RX:
    @staticmethod
    def match(s):
        m = RX0.match(s)
        return m if m and (m.group(2) != 'sip' or m.group(1) in AMC_KEYS) else None


RX = _RX


def _variants():
    out = {}
    for slug in LIVE:
        m = RX.match(slug)
        if not m or ('/calculators/' + slug) in LOCAL or slug == 'sip-calculator': continue
        key, fam = m.group(1), m.group(2)
        nm = (LIVE[slug].get('name') or '').replace(' Calculator', '')
        inst = re.sub(r'\s+(FD|RD|PPF|SIP)$', '', nm).strip() or key.replace('-', ' ').title()
        out[slug] = dict(slug=slug, key=key, fam=fam, inst=inst, name=C.sentence(LIVE[slug]['name']))
    return out


V = _variants()
# every calculator of each family, base type included, so sibling links cover pages registered elsewhere too
ALL = {f: sorted([s for s in LIVE if RX.match(s) and RX.match(s).group(2) == f], key=lambda s: (LIVE[s].get('name') or s)) for f in FAM}


def _inst(slug):
    m = RX.match(slug); nm = (LIVE[slug].get('name') or '').replace(' Calculator', '')
    return re.sub(r'\s+(FD|RD|PPF|SIP)$', '', nm).strip() or m.group(1).title()


def _sib_links(fam, current):
    return ''.join(f'<a href="{E(L("/calculators/" + s))}"{" aria-current=page" if s == current else ""}>{E(_inst(s))} {FAM[fam][0]} calculator</a>' for s in ALL[fam])


def _rate_ref(v):
    faqs = LIVE[v['slug']]['faqs']
    if not faqs: return ''
    q, a = faqs[0]
    if 'rate' not in q.lower(): return ''
    return section(f'{v["inst"]} {FAM[v["fam"]][0]} interest rate',
                   f'<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">{E(q)}</h3><p class="ds-p">{E(a)}</p>'
                   f'<p class="ds-note">As published on the live Indiabulls Securities page, {C.ASOF}. Rates change. The calculator above does not fetch bank rates: enter the rate you are offered, and confirm it with {E(v["inst"])} before you invest.</p></div>', id='rate')


SUB = {'fd': 'Estimate the maturity value and interest on a {inst} fixed deposit. Enter your deposit, the interest rate you are offered and the tenure.',
       'rd': 'See what a {inst} recurring deposit can grow to. Enter your monthly deposit, the interest rate you are offered and the tenure.',
       'ppf': 'Estimate the maturity value and tax-free interest of a PPF account at {inst}. The PPF rate is set by the Government of India, so the result is the same at every bank and post office.'}


def bank_page(slug):
    v = V[slug]; fam = v['fam']; t = C.T[fam]
    live = LIVE[slug]
    same = [s for f in ('fd', 'rd', 'ppf') for s in ALL[f] if s != slug and _inst(s) == v['inst']][:2]
    rel = same + [t['slug']] + [s for s in t['rel'] if s not in same][:3]
    variant = dict(family=fam, label=v['inst'], ref=_rate_ref(v),
                   links=(FAM[fam][2], _sib_links(fam, slug)))
    return C.calc_page(slug, t, v['name'], [(q, a) for q, a in live['faqs']], extra_cfg=dict(name=v['name']), variant=variant, rel=rel,
                       hero_sub=SUB[fam].format(inst=v['inst']))


def sip_page(slug):
    v = V[slug]; live = LIVE[slug]; inst = v['inst']
    faqs = [(q, a) for q, a in live['faqs']]
    body = hero(slug, v['name'], f'Estimate what a monthly {inst} mutual fund SIP can grow to. Enter your instalment, the return you expect and the period. Returns are not guaranteed.', None, lead=False, actions=False,
                crumbs=[('Home', '/'), ('Calculators', '/calculators'), (v['name'], None)])
    body += section('Estimate your returns', pages_a.sip_card(cta='sip-' + v['key']), id='calc')
    body += section(f'How the {inst} SIP calculator works', f'''<div class="ds-split2"><div><p class="ds-p">Each month your instalment is invested and earns the monthly return. Because earnings are reinvested, growth compounds, so the longer you stay invested the more it adds up.</p>
<p class="ds-p" style="margin-top:12px">{E(inst)} mutual fund returns depend on the scheme you pick and on the market. Use a return you think is reasonable for the scheme type, and try a lower one too.</p>
<p class="ds-p" style="margin-top:12px"><b>M = P × [((1 + i)ⁿ − 1) ÷ i] × (1 + i)</b></p></div>
{checks(['<strong>M</strong> is the amount you receive at maturity.', '<strong>P</strong> is the amount you invest each month.', '<strong>n</strong> is the number of monthly instalments.', '<strong>i</strong> is the monthly rate of return (annual rate ÷ 12).'])}</div>''')
    body += section('Why invest through a SIP', feat_grid([
        ('repeat', 'Discipline', 'A fixed date and amount builds the habit without timing the market.', None, None),
        ('chart', 'Rupee-cost averaging', 'You buy more units when prices fall and fewer when they rise.', None, None),
        ('wallet', 'Start small', 'Begin with as little as ₹100 a month in many schemes.', None, None),
        ('trend', 'Compounding', 'Returns earn returns. Time does the heavy lifting.', None, None)], 4))
    body += band(f'Start a {inst} SIP with Indiabulls', 'Open a free Demat account and invest in mutual funds in minutes.', ('Open free account', ONBOARD), ('Explore mutual funds', L('/mutual-fund')))
    body += section(FAM['sip'][2], f'<p class="ds-links">{_sib_links("sip", slug)}</p>')
    body += section('More calculators', feat_grid([('calc', t, d, f'/calculators/{s}', 'Calculate') for t, s, d, c in CALCS if s in ('sip-calculator', 'lumpsum-calculator', 'step-up-sip-calculator', 'swp-calculator', 'cagr-calculator', 'goal-planning-calculator')], 3) +
                    f'<p style="margin:12px 0 0"><a class="ds-link ds-arrow" href="{L("/calculators")}">All calculators</a></p>')
    body += section('Frequently asked questions', faq(faqs))
    body += '<section class="ds-section"><p class="ds-note" style="margin-top:0">Returns are estimates and not guaranteed. Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. Indiabulls Securities is a SEBI-registered stock broker.</p></section>'
    return page(slug, C.title_of(slug, v['name'], v['name'] + ' | Indiabulls Securities'), C.desc_of(slug, f'Free {inst} SIP calculator.'), body, '/calculators',
                [faq_ld(faqs), C.breadcrumb_ld(v['name'], slug), C.app_ld(v['name'], slug, LIVE[slug]['desc'])], path=f'/calculators/{slug}')


for _s, _v in V.items():
    fn = (lambda s=_s: sip_page(s)) if _v['fam'] == 'sip' else (lambda s=_s: bank_page(s))
    reg('/calculators/' + _s, 'calc-' + _s + '.html', fn, label=C.sentence(LIVE[_s]['name'])[:1].upper() + C.sentence(LIVE[_s]['name'])[1:], desc=(LIVE[_s]['desc'] or '')[:90].rstrip(' .') + '.', group='Calculators', k=_s.replace('-', ' '))


# ------------------------------------------------------------------ calculators hub: the 25 main calculators plus every bank and fund-house variant
def hub():
    html_ = _orig_hub()                # the existing hub (filterable grid of the main calculators)
    n_main = len(CALCS)
    n_var = sum(len(ALL[f]) for f in FAM)
    panels = []
    for f in ('sip', 'fd', 'rd', 'ppf'):
        ls = ''.join(f'<a href="{E(L("/calculators/" + s))}">{E(_inst(s))} {FAM[f][0]} calculator</a>' for s in ALL[f])
        panels.append(f'<p class="ds-links">{ls}</p>')
    labels = [f'SIP by fund house ({len(ALL["sip"])})', f'FD by bank ({len(ALL["fd"])})', f'RD by bank ({len(ALL["rd"])})', f'PPF by bank ({len(ALL["ppf"])})']
    block = section('Bank and fund-house calculators', tabs('calcv', labels, panels, 'Calculators by bank and fund house'),
                    lede=f'The same calculators with the name and rate note of your bank or fund house. {n_var} pages for SIP, FD, RD and PPF.', id='by-bank')
    marker = '<section class="ds-section"><h2 class="ds-h2">Put your plan to work</h2>'
    assert marker in html_, 'hub marker moved'
    html_ = html_.replace(marker, block + marker, 1)
    return html_.replace('All calculators (<span id="calc-n">25</span>)', f'Main calculators (<span id="calc-n">{n_main}</span>)')


# build.py maps calculators.html to pages_a.calculators: swap in the extended hub (boot imports this module before that map is built)
_orig_hub = pages_a.calculators
pages_a.calculators = hub
