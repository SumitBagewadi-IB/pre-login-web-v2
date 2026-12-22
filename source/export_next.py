#!/usr/bin/env python3
"""Export the generated site (web-pages/*.html) into the Next.js project (nextjs/).

For every page it writes   nextjs/content/pages/<stem>.json   (meta, JSON-LD, body fragment, scripts, active nav item)
and also                   nextjs/content/routes.json          (route -> stem, kind, title)
                           nextjs/content/shell.json           (menu, footer, icons, constants: rendered by React components)
                           nextjs/public/assets/*              (css/js/data, with links rewritten from local .html names to routes)

Links: the static site links pages by file name (stock-tcs.html). Next.js serves the canonical paths
(/stock/tcs), so every href inside page bodies, in the shell, and inside the JS data files is rewritten.

Run from anywhere:  python3 source/export_next.py
"""
import os, re, sys, json, html, shutil, collections
from urllib.parse import unquote, quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, 'web-pages')
NEXT = os.path.join(ROOT, 'nextjs')
CONTENT = os.path.join(NEXT, 'content')
PUB = os.path.join(NEXT, 'public', 'assets')
SITE = 'https://www.indiabullssecurities.com'

sys.path.insert(0, os.path.join(ROOT, 'source', 'web'))
sys.path.insert(0, os.path.join(ROOT, 'source'))
import boot  # noqa: registers every page module so shell.LOCAL, MENU and friends are populated
import shell, menu as M


# ---------------------------------------------------------------- 1. canonical route for every page file
def meta1(h, pat):
    m = re.search(pat, h, re.S)
    return html.unescape(m.group(1)) if m else ''

files = sorted(f for f in os.listdir(WEB) if f.endswith('.html'))
file2route, route2files, titles = {}, collections.defaultdict(list), {}
canon_of = {}


def enc(r):
    return quote(r, safe="/&=+$,-_.!~*'():@")

raw = {}
for f in files:
    h = open(os.path.join(WEB, f), encoding='utf-8').read()
    raw[f] = h
    canon = meta1(h, r'<link rel="canonical" href="([^"]*)"')
    if not canon.startswith(SITE):
        print('! no canonical', f); continue
    route = canon[len(SITE):] or '/'
    route = unquote(route.split('#')[0].split('?')[0])   # route keys are decoded; links are re-encoded by enc()
    canon_of[f] = canon
    file2route[f] = route
    route2files[route].append(f)
    titles[f] = meta1(h, r'<title>(.*?)</title>')

dups = {r: fs for r, fs in route2files.items() if len(fs) > 1}
if dups:
    print('! duplicate canonical routes:', len(dups), list(dups.items())[:5])
# first file wins for a duplicated route; the other file names still resolve to the same route
route2file = {r: fs[0] for r, fs in route2files.items()}


# ---------------------------------------------------------------- 2. link rewriting
LEFT = collections.Counter()
ATTR = re.compile(r'''(\b(?:href|src|action|poster|data-href)=)(["'])(.*?)\2''', re.S)


def fix_url(v, log=None):
    if not v or v[0] in '#' or re.match(r'^(?:[a-z][a-z0-9+.-]*:|//)', v, re.I):
        return v
    if v.startswith('/'):
        return v
    if v.startswith('assets/'):
        return '/' + v
    m = re.match(r'^([A-Za-z0-9._%&+-]+)\.html([?#].*)?$', v)
    if m:
        f = m.group(1) + '.html'
        r = file2route.get(f)
        if r is not None:
            return enc(r) + (m.group(2) or '')
        LEFT['unmapped ' + f] += 1
        return v
    LEFT['relative ' + v[:40]] += 1
    return v


QUOTED = re.compile(r'''((?:["']|&quot;|&#39;|&#x27;))([A-Za-z0-9_%&+-]+)\.html(?=(?:["'#?]|&quot;|&#39;|&#x27;))''')


def fix_quoted(s):
    def sub(m):
        r = file2route.get(m.group(2) + '.html')
        return m.group(1) + enc(r) if r is not None else m.group(0)
    return QUOTED.sub(sub, s)


def fix_attrs(s):
    return ATTR.sub(lambda m: m.group(1) + m.group(2) + html.escape(fix_url(html.unescape(m.group(3))), quote=False).replace('"', '&quot;') + m.group(2)
                    if fix_url(html.unescape(m.group(3))) != html.unescape(m.group(3)) else m.group(0), s)


# ---------------------------------------------------------------- 3. page parsing
def kind_of(route):
    p = route.strip('/').split('/')
    if route == '/': return 'home'
    head = p[0]
    if head == 'stock' and len(p) == 2 and p[1] not in ('market-movers', 'screener', 'corporate-actions'): return 'stock'
    if head == 'stock' and len(p) == 3 and p[1] != 'stocks-list': return 'stock-tab'
    if head == 'mutual-fund' and len(p) == 2 and p[1] not in ('nfo', 'screener', 'scheme-comparison'): return 'mutual-fund'
    if head == 'ipo' and len(p) == 2 and p[1] != 'dashboard': return 'ipo'
    if head == 'blog' and len(p) == 2: return 'blog'
    if head == 'calculators' and len(p) == 2: return 'calculator'
    if head == 'indices' and len(p) == 2: return 'index'
    if head == 'investors': return 'investors'
    if head == 'about-us': return 'company'
    return 'page'


ACTIVE_RE = re.compile(r'<(?:button|a)[^>]*aria-current="page"[^>]*>([^<]+)')
EXEC_SCRIPT = re.compile(r'<script(?![^>]*\btype="(?:application/(?:ld\+)?json|text/template)")[^>]*>(?!</script>)(.+?)</script>', re.S)
exec_inline = []
unparsed = []


def parse(f, h):
    route = file2route[f]
    head = h[:h.find('</head>')]
    title = meta1(head, r'<title>(.*?)</title>')
    desc = meta1(head, r'<meta name="description" content="([^"]*)"')
    robots = meta1(head, r'<meta name="robots" content="([^"]*)"') or 'index, follow'
    og_title = meta1(head, r'<meta property="og:title" content="([^"]*)"')
    og_img = meta1(head, r'<meta property="og:image" content="([^"]*)"')
    ld = [m.strip() for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)]
    styles = [fix_url(x) for x in re.findall(r'<link rel="stylesheet" href="([^"]*)"', head) if 'design-system.css' not in x]
    ibpage = meta1(head, r'window\.IB=\{[^}]*page:"([^"]*)"') or os.path.splitext(f)[0]
    onboard_override = None

    mi = h.find('<main id="main">')
    mj = h.find('</main>', mi)
    if mi < 0 or mj < 0:
        unparsed.append(f); return None
    inner = h[mi + len('<main id="main">'):mj]
    inner = re.sub(r'^\s*<div class="ds-wrap">', '', inner, count=1)
    inner = re.sub(r'</div>\s*$', '', inner, count=1)
    body_cls = meta1(h, r'<body class="([^"]*)"') or 'ds-page'

    # header active item
    hs, he = h.find('<header class="ds-hdr">'), h.find('</header>', h.find('<header class="ds-hdr">'))
    am = ACTIVE_RE.search(h[hs:he]) if hs >= 0 else None
    active = html.unescape(am.group(1)).strip() if am else ''

    # sticky mobile CTA
    mob = re.search(r'<div class="ds-mob" id="mob" aria-hidden="true">(.*?)</div>', h, re.S)
    mob_html = mob.group(1) if mob else ''

    # trailing scripts (after footer): src list (site-wide ones are loaded by the layout) and inline ones
    tail = h[h.rfind('</footer>'):]
    scripts = [fix_url(s) for s in re.findall(r'<script src="([^"]*)"', tail)]
    scripts = [s for s in scripts if not s.endswith(('/assets/site.js', '/assets/search-index.js'))]
    # executable inline scripts inside the body fragment would not run when inserted by React
    if EXEC_SCRIPT.search(inner):
        exec_inline.append(f)

    inner = fix_quoted(fix_attrs(inner))
    mob_html = fix_attrs(mob_html)
    ld = [fix_attrs(x) if False else x for x in ld]
    return dict(route=route, canonical=canon_of[f], stem=os.path.splitext(f)[0], kind=kind_of(route), title=title, description=desc, robots=robots,
                ogTitle=og_title if og_title != title else '', ogImage=og_img, jsonLd=ld, styles=styles, scripts=scripts,
                ibPage=ibpage, bodyClass=body_cls, active=active, mob=mob_html, body=inner)


os.makedirs(os.path.join(CONTENT, 'pages'), exist_ok=True)
for old in os.listdir(os.path.join(CONTENT, 'pages')):
    os.remove(os.path.join(CONTENT, 'pages', old))
routes = []
kinds = collections.Counter()
for f in files:
    if f not in file2route: continue
    d = parse(f, raw[f])
    if d is None: continue
    if route2file[d['route']] != f:   # duplicate canonical: keep the first file only
        continue
    with open(os.path.join(CONTENT, 'pages', d['stem'] + '.json'), 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, separators=(',', ':'))
    routes.append(dict(route=d['route'], stem=d['stem'], kind=d['kind'], title=d['title']))
    kinds[d['kind']] += 1
json.dump(routes, open(os.path.join(CONTENT, 'routes.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('pages exported:', len(routes), dict(kinds))
if unparsed: print('! unparsed:', unparsed[:10])
if exec_inline: print('! pages with executable inline <script> inside body (would not run):', len(exec_inline), exec_inline[:10])


# ---------------------------------------------------------------- 4. shell data (menu, footer, icons)
def R(path):
    """Menu path (live-site style) -> Next route, or an absolute URL if there is no local page."""
    if path == 'ONBOARD': return shell.ONBOARD
    u = shell.L(path)
    return fix_url(u) if not u.startswith('http') else u

menu = []
for i, m in enumerate(M.MENU):
    if m['kind'] == 'link':
        menu.append(dict(label=m['label'], kind='link', href=R(m['path']), match=m['match']))
        continue
    cols = [dict(heading=h, items=[dict(title=t, href=R(p), desc=d) for t, p, d in its]) for h, its in m['cols']]
    promo = None
    if m.get('promo'):
        pt, px, pl, pp = m['promo']
        promo = dict(title=pt, text=px, label=pl, href=R(pp), cta=(pp == 'ONBOARD'))
    menu.append(dict(label=m['label'], kind='dd', cols=cols, promo=promo, match=m['match']))

foot_html = shell._footer()
legal = re.search(r'<div class="ds-legal">(.*)</div></div></footer>', foot_html, re.S).group(1)
legal = fix_attrs(shell.relink(legal))
# the stock A to Z links in the footer point to live URLs: map to the local routes where they exist
legal = re.sub(r'href="' + re.escape(SITE) + r'(/[^"]*)"', lambda m: 'href="%s"' % (m.group(1) if (m.group(1) in route2file) else SITE + m.group(1)), legal)
footer = dict(cols=[dict(heading=h, links=[dict(title=t, href=R(p)) for t, p in ls]) for h, ls in shell.FOOT_COLS],
              social=[dict(id=i, name=n, href=u, svg=shell._I[i]) for i, n, u in shell.SOC], legalHtml=legal)
icons = dict(search=shell._I['search'], moon=shell._I['moon'], menu=shell._I['menu'])
shell_json = dict(menu=menu, footer=footer, icons=icons,
                  consts=dict(onboard=shell.ONBOARD, login=shell.LOGIN, app=shell.APP, site=SITE, logoLight=shell.LOGO % 'light', logoDark=shell.LOGO % 'dark'))
json.dump(shell_json, open(os.path.join(CONTENT, 'shell.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('shell.json written: menu items', len(menu), 'footer cols', len(footer['cols']))


# ---------------------------------------------------------------- 5. static assets (css/js/data) with link rewriting
os.makedirs(PUB, exist_ok=True)
for old in os.listdir(PUB):
    os.remove(os.path.join(PUB, old))
HTML_NAME = re.compile(r'(?<![A-Za-z0-9_./-])([A-Za-z0-9_%&+-]+)\.html(?![A-Za-z0-9_])')
js_changes = collections.Counter()


def fix_js(name, s):
    def sub(m):
        f = m.group(1) + '.html'
        r = file2route.get(f)
        if r is None: return m.group(0)
        js_changes[name] += 1
        return r
    s = HTML_NAME.sub(sub, s)
    # data files and scripts load each other relative to the page: make those absolute
    s2 = re.sub(r'(["\'`])assets/', r'\1/assets/', s)
    if s2 != s: js_changes[name + ' (assets/)'] += 1
    return s2

for a in sorted(os.listdir(os.path.join(WEB, 'assets'))):
    src = os.path.join(WEB, 'assets', a)
    if not os.path.isfile(src): continue
    if a.endswith('.js'):
        s = open(src, encoding='utf-8').read()
        s = fix_js(a, s)
        open(os.path.join(PUB, a), 'w', encoding='utf-8').write(s)
    else:
        shutil.copy(src, os.path.join(PUB, a))
# links that scripts build from a slug ('stock-' + slug + '.html') become canonical routes
DYN = {
    'site.js': [("('stock-' + r[1] + '.html')", "('/stock/' + r[1])"), ("('mf-' + r[1] + '.html')", "('/mutual-fund/' + r[1])")],
    'sts.js': [("'stock-' + r.sl + '.html'", "'/stock/' + r.sl")],
    'mfs.js': [("'mf-' + r.sl + '.html'", "'/mutual-fund/' + r.sl")],
    'mfc.js': [("'mf-' + r.sl + '.html'", "'/mutual-fund/' + r.sl")],
    'prod2.js': [("href=\"stock-' + esc(r[2]) + '.html\"", "href=\"/stock/' + esc(r[2]) + '\"")],
    'az.js': [("return 'stock-' + slug.toLowerCase()", "return '/stock/' + slug.toLowerCase()"), (".replace(/^-+|-+$/g, '') + '.html'; }", ".replace(/^-+|-+$/g, ''); }")],
}
for name, pairs in DYN.items():
    pth = os.path.join(PUB, name)
    if not os.path.exists(pth): continue
    t = open(pth, encoding='utf-8').read()
    for a, b in pairs:
        if t.count(a) != 1: print('! dynamic link patch not applied', name, a[:50], t.count(a))
        t = t.replace(a, b)
    open(pth, 'w', encoding='utf-8').write(t)
print('assets copied:', len(os.listdir(PUB)), ' js files with links rewritten:', len([k for k in js_changes if '(' not in k]))

if LEFT:
    print('! links not rewritten:')
    for k, n in LEFT.most_common(25): print('   ', n, k)
shutil.copy(os.path.join(WEB, 'assets', 'design-system.css'), os.path.join(NEXT, 'app', 'design-system.css')) if os.path.isdir(os.path.join(NEXT, 'app')) else None
