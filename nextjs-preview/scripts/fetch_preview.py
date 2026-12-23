#!/usr/bin/env python3
"""Download the preview site (https://indiabulls-website.vercel.app) into source-html/.

Only the pages listed in the preview's own dashboard (its home page) are fetched, plus the assets they use.
Nothing is taken from any other site. Run:  python3 -I scripts/fetch_preview.py
"""
import html, os, posixpath, re, urllib.request

BASE = 'https://indiabulls-website.vercel.app'
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'source-html')


def get(path):
    req = urllib.request.Request(BASE + path, headers={'User-Agent': 'page-export'})
    return urllib.request.urlopen(req, timeout=60).read()


def save(path, body):
    fn = os.path.join(OUT, path.lstrip('/'))
    os.makedirs(os.path.dirname(fn), exist_ok=True)
    open(fn, 'wb').write(body)


home = get('/')
save('/index.html', home)
paths = []
for row in re.findall(r'<tr[^>]*>(.*?)</tr>', home.decode('utf-8'), re.S):
    c = [html.unescape(re.sub(r'<[^>]+>', '', x).strip()) for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', row, re.S)]
    if len(c) >= 3 and c[2].startswith('/'):
        paths.append(c[2])
import urllib.error
skipped, done = [], 0
for p in paths:
    if p.endswith('/') or '.' in p.rsplit('/', 1)[-1]:
        url = p
    else:
        url = p + '/'          # the host redirects /pricing to /pricing/
    try:
        body = get(url)
    except urllib.error.HTTPError as e:   # the dashboard also lists pages the preview has not built yet (404)
        skipped.append((p, e.code)); continue
    save(url if url.endswith('.html') else url + 'index.html', body); done += 1
print('listed', len(paths), 'fetched', done, 'skipped (not on the preview yet):', len(skipped))
for p, c in skipped: print('  skipped', c, p)
for p in ['/dist/design-system.css', '/dist/design-system.js', '/dist/fonts/inter-latin.woff2', '/dist/images/gold.png',
          '/dist/images/silver.png', '/dist/images/nifty.png', '/docs/docs.css', '/docs/docs.js', '/tools/audit.js']:
    save(p, get(p))
print(done + 1, 'pages fetched')

# pages embedded in iframes (the docs demo frames): served by the preview but not listed on its dashboard
frames = set()
for dp, _, fs in os.walk(OUT):
    for fn in fs:
        if fn.endswith('.html'):
            rel = os.path.relpath(os.path.join(dp, fn), OUT)
            h = open(os.path.join(dp, fn), encoding='utf-8').read()
            for m in re.findall(r'<iframe[^>]*\ssrc="([^"]+)"', h):
                if not m.startswith(('http', '//')):
                    frames.add(re.sub(r'/[^/]*$', '/', '/' + rel) + m if not m.startswith('/') else m)
for fr in sorted(frames):
    fr = posixpath.normpath(fr)
    save(fr, get(fr)); print('frame page', fr)

# assets referenced by the pages and the stylesheet that are not downloaded yet (fonts, images)
from urllib.parse import urljoin, urlsplit


def page_url(rel):
    if rel == 'index.html': return '/'
    if rel.endswith('/index.html') and not rel.startswith('docs/'): return '/' + rel[:-10]
    return '/' + rel


need = set()
for dp, _, fs in os.walk(OUT):
    for fn in fs:
        full = os.path.join(dp, fn); rel = os.path.relpath(full, OUT)
        if fn.endswith('.html'):
            h = open(full, encoding='utf-8').read(); base = page_url(rel)
            refs = re.findall(r'(?:src|href|poster)="([^"]+)"', h) + re.findall(r'url\(["\']?([^)"\']+)', h)
        elif fn.endswith('.css'):
            h = open(full, encoding='utf-8').read(); base = '/' + rel
            refs = re.findall(r'url\(["\']?([^)"\']+)', h)
        else:
            continue
        for m in refs:
            if m.startswith(('http', '//', '#', 'mailto:', 'tel:', 'data:', 'javascript:')): continue
            path = urlsplit(urljoin('https://x.invalid' + base, m)).path
            if re.search(r'\.(png|jpg|jpeg|webp|svg|woff2?|ico|gif|avif)$', path): need.add(path)
for path in sorted(need):
    if os.path.exists(os.path.join(OUT, path.lstrip('/'))): continue
    try:
        save(path, get(path)); print('asset', path)
    except Exception as e:
        print('not on the preview either:', path)
