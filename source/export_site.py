"""Copies the five Reliance Industries pages (built by source/build.py into stock-page/) into web-pages/ so the Worker serves them.

  stock-page/index.html      -> web-pages/stock-reliance-industries-ltd.html            (the page every stock link points to)
  stock-page/technicals.html -> web-pages/stock-reliance-industries-ltd-technicals.html
  stock-page/fno.html        -> web-pages/stock-reliance-industries-ltd-fno.html
  stock-page/news.html       -> web-pages/stock-reliance-industries-ltd-news.html
  stock-page/events.html     -> web-pages/stock-reliance-industries-ltd-events.html

Links are rewritten for the web-pages folder: tab links use the new names, links into web-pages lose their ../web-pages/ prefix, and
root-relative links (/blog/..., /stock/...) go to the local page when one is built, otherwise to the live site.
Run order: python3 source/web/build.py ; python3 source/build.py   (source/build.py calls this at the end)."""
import os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'web'))
import boot, shell

SRC = os.path.join(HERE, '..', 'stock-page')
DST = os.path.join(HERE, '..', 'web-pages')
STEM = 'stock-reliance-industries-ltd'
NAMES = {'index.html': STEM + '.html', 'technicals.html': STEM + '-technicals.html', 'fno.html': STEM + '-fno.html', 'news.html': STEM + '-news.html', 'events.html': STEM + '-events.html'}


def root_link(m):
    path = m.group(1)
    base, sep, frag = path.partition('#')
    base = base.split('?')[0]
    f = shell.LOCAL.get(base.rstrip('/') or '/')
    if f and not f.startswith('..'): return f'href="{f}{sep}{frag}"'
    return f'href="{shell.SITE}{path}"'


def convert(h):
    h = re.sub(r'href="(index|technicals|fno|news|events)\.html((?:#[^"]*)?)"', lambda m: f'href="{NAMES[m.group(1) + ".html"]}{m.group(2)}"', h)   # tab links
    h = h.replace('../web-pages/', '')                                                                                                              # shared header, footer and search links
    h = re.sub(r'href="(/(?!/)[^"]*)"', root_link, h)                                                                                               # root-relative links
    h = shell.relink(h)                                                                                                                              # absolute live-site links that have a local page
    h = h.replace('assets/app.css', 'assets/stock-app.css').replace('assets/app.js', 'assets/stock-app.js')
    return h


def main():
    if not os.path.exists(os.path.join(DST, 'assets', 'design-system.css')):
        sys.exit('run source/web/build.py first')
    for src, dst in NAMES.items():
        p = os.path.join(SRC, src)
        if not os.path.exists(p): continue
        open(os.path.join(DST, dst), 'w', encoding='utf-8').write(convert(open(p, encoding='utf-8').read()))
    shutil.copy(os.path.join(SRC, 'assets', 'app.css'), os.path.join(DST, 'assets', 'stock-app.css'))
    shutil.copy(os.path.join(SRC, 'assets', 'app.js'), os.path.join(DST, 'assets', 'stock-app.js'))
    print('exported', len(NAMES), 'Reliance pages to web-pages/')


if __name__ == '__main__':
    main()
