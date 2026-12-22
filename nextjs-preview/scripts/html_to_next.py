#!/usr/bin/env python3
"""Convert the preview site's HTML pages (source-html/) into Next.js pages (app/).

Input : source-html/**/*.html  (downloaded from the preview with scripts/fetch_preview.py; the only source)
Output: app/(site)/<route>/page.tsx and app/(docs)/docs/<route>/page.tsx   one real page file per HTML page (JSX)
        components/Header.tsx                                                the shared header, as one React component
        lib/routes.json                                                      route -> source file, for the tests

What is converted: the <head> becomes the page's `metadata` / `viewport` exports (title, description, robots, canonical,
hreflang, Open Graph, Twitter), JSON-LD blocks stay as scripts, and the <body> becomes JSX. Links between preview pages are
rewritten to Next routes (no .html, no trailing slash); links to anything else are left exactly as the preview has them.

Run from the project folder:  python3 scripts/html_to_next.py
"""
import collections, html, json, os, posixpath, re, shutil, sys
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'source-html')
APP = os.path.join(ROOT, 'app')

# ------------------------------------------------------------------ tiny DOM
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
INLINE = {'a', 'abbr', 'b', 'button', 'canvas', 'code', 'em', 'i', 'img', 'input', 'kbd', 'label', 'mark', 'select', 'small', 'span',
          'strong', 'sub', 'sup', 'svg', 'time', 'u', 'br', 'textarea', 's', 'q', 'cite'}


class Node:
    __slots__ = ('tag', 'attrs', 'kids', 'text', 'parent')

    def __init__(self, tag=None, attrs=None, text=None):
        self.tag, self.attrs, self.kids, self.text, self.parent = tag, attrs or [], [], text, None

    def get(self, k, d=None):
        for a, v in self.attrs:
            if a == k: return v
        return d

    def cls(self):
        return (self.get('class') or '').split()


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root'); self.cur = self.root; self.raw = None

    def add(self, n):
        n.parent = self.cur; self.cur.kids.append(n)

    def handle_starttag(self, tag, attrs):
        n = Node(tag, [(k, v if v is not None else '') for k, v in attrs]); self.add(n)
        if tag not in VOID:
            self.cur = n
        if tag in ('script', 'style'): self.raw = tag

    def handle_startendtag(self, tag, attrs):
        n = Node(tag, [(k, v if v is not None else '') for k, v in attrs]); self.add(n)

    def handle_endtag(self, tag):
        if tag in VOID: return
        n = self.cur
        while n is not None and n.tag != tag: n = n.parent
        if n is None or n.tag == '#root': return        # stray closing tag
        self.cur = n.parent
        if tag == self.raw: self.raw = None

    def handle_data(self, data):
        if not data: return
        if self.cur.kids and self.cur.kids[-1].tag is None:
            self.cur.kids[-1].text += data
        else:
            self.add(Node(None, None, data))

    def handle_comment(self, data): pass
    def handle_decl(self, decl): pass


def parse(src):
    b = Builder(); b.feed(src); b.close(); return b.root


def find(n, pred):
    if n.tag and pred(n): return n
    for k in n.kids:
        r = find(k, pred)
        if r: return r
    return None


def find_all(n, pred, out=None):
    out = [] if out is None else out
    if n.tag and pred(n): out.append(n)
    for k in n.kids: find_all(k, pred, out)
    return out


def text_of(n):
    return ''.join(k.text if k.tag is None else text_of(k) for k in n.kids)


# ------------------------------------------------------------------ routes
def page_url(rel):
    """source-html/<rel> -> preview address"""
    if rel == 'index.html': return '/'
    if rel.endswith('/index.html') and not rel.startswith('docs/'): return '/' + rel[:-len('index.html')]
    return '/' + rel


def route_of(url):
    p = url
    if p.endswith('.html'): p = p[:-5]
    if p.endswith('/index'): p = p[:-6]
    p = p.rstrip('/')
    return p or '/'


sources = {}
for dp, _, fs in os.walk(SRC):
    for f in fs:
        if f.endswith('.html'):
            rel = os.path.relpath(os.path.join(dp, f), SRC)
            sources[rel] = open(os.path.join(dp, f), encoding='utf-8').read()
ROUTES = {}                  # route -> rel
for rel in sorted(sources): ROUTES[route_of(page_url(rel))] = rel
ASSET_PREFIX = ('/dist/', '/docs/docs.', '/tools/')
dead_links = collections.Counter()
left_relative = collections.Counter()


def fix_url(v, base_url):
    """Rewrite a link or asset reference found on the page served at base_url."""
    if v == '' or v.startswith(('#', 'mailto:', 'tel:', 'javascript:', 'data:', 'http:', 'https:', '//')): return v
    u = urlsplit(urljoin('https://x.invalid' + base_url, v))
    path = u.path
    tail = ('?' + u.query if u.query else '') + ('#' + u.fragment if u.fragment else '')
    if path.startswith(ASSET_PREFIX) or re.search(r'\.(css|js|png|jpg|jpeg|webp|svg|woff2|ico|json|xml|txt)$', path):
        return path + tail
    r = route_of(path)
    if r in ROUTES: return r + tail
    dead_links[path] += 1
    return r + tail


# ------------------------------------------------------------------ JSX emission
ATTR = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'crossorigin': 'crossOrigin', 'inputmode': 'inputMode',
        'autocomplete': 'autoComplete', 'maxlength': 'maxLength', 'colspan': 'colSpan', 'rowspan': 'rowSpan', 'datetime': 'dateTime',
        'fetchpriority': 'fetchPriority', 'srcset': 'srcSet', 'hreflang': 'hrefLang', 'charset': 'charSet', 'readonly': 'readOnly',
        'novalidate': 'noValidate', 'enterkeyhint': 'enterKeyHint', 'allowfullscreen': 'allowFullScreen', 'frameborder': 'frameBorder',
        'contenteditable': 'contentEditable', 'spellcheck': 'spellCheck', 'viewbox': 'viewBox', 'preserveaspectratio': 'preserveAspectRatio',
        'pathlength': 'pathLength', 'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
        'stroke-dasharray': 'strokeDasharray', 'stroke-dashoffset': 'strokeDashoffset', 'stroke-opacity': 'strokeOpacity',
        'fill-opacity': 'fillOpacity', 'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'clip-path': 'clipPath', 'text-anchor': 'textAnchor',
        'font-size': 'fontSize', 'font-weight': 'fontWeight', 'font-family': 'fontFamily', 'dominant-baseline': 'dominantBaseline',
        'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity', 'vector-effect': 'vectorEffect', 'gradientunits': 'gradientUnits',
        'xlink:href': 'xlinkHref', 'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv', 'autofocus': 'autoFocus',
        'referrerpolicy': 'referrerPolicy', 'playsinline': 'playsInline', 'tabindex ': 'tabIndex'}
NUMERIC = {'tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'rows', 'cols', 'size', 'start', 'span', 'aria-valuenow', 'aria-valuemin',
           'aria-valuemax', 'aria-level', 'aria-posinset', 'aria-setsize', 'aria-colcount', 'aria-rowcount', 'aria-colindex', 'aria-rowindex'}
BOOL = {'hidden', 'open', 'disabled', 'required', 'readonly', 'multiple', 'autofocus', 'novalidate', 'inert', 'controls', 'loop', 'muted',
        'autoplay', 'allowfullscreen', 'playsinline', 'checked', 'selected', 'async', 'defer', 'itemscope'}


def js_str(s):
    return json.dumps(s, ensure_ascii=False).replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')


def css_key(k):
    if k.startswith('--'): return k
    k = k.strip().lower()
    if k.startswith('-ms-'): k = k[1:]
    parts = k.split('-')
    return parts[0] + ''.join(p[:1].upper() + p[1:] for p in parts[1:]) if not k.startswith('-') else ''.join(p[:1].upper() + p[1:] for p in k.split('-') if p)


def style_obj(s):
    decls, depth, cur = [], 0, ''
    for ch in s:
        if ch == '(': depth += 1
        if ch == ')': depth -= 1
        if ch == ';' and depth == 0: decls.append(cur); cur = ''
        else: cur += ch
    decls.append(cur)
    out = []
    for d in decls:
        if ':' not in d: continue
        k, v = d.split(':', 1)
        k, v = k.strip(), v.strip()
        if not k: continue
        out.append(f'{js_str(css_key(k))}: {js_str(v)}')
    return '{{' + ', '.join(out) + '}}'


class Ctx:
    def __init__(self, base_url):
        self.base = base_url
        self.uses = set()           # components used: LogoImg
        self.header_results = None


def attr_value(v):
    if re.search(r'[&"\\{}\n\r\t<]', v): return '{' + js_str(v) + '}'
    return '"' + v + '"'


def is_inline(n):
    return n is not None and (n.tag is None or n.tag in INLINE)


def jsx_text(t):
    """Text safe for JSX: raw if it contains nothing special, otherwise a JS string expression."""
    if re.search(r'[{}<>&`\\\u00a0\u2028\u2029]', t): return '{' + js_str(t) + '}'
    return t


def emit_attrs(n, ctx):
    out = []
    tag = n.tag
    sel = None
    itype = (n.get('type') or '').lower()
    for k, v in n.attrs:
        if k == 'onerror' and tag == 'img': continue
        if k == 'selected' and tag == 'option': continue
        if k == 'style':
            out.append('style=' + style_obj(v)); continue
        if k in ('href', 'src', 'poster', 'action') and not v.startswith(('http:', 'https:', '//')):
            v = fix_url(v, ctx.base)
        name = ATTR.get(k, k)
        if tag == 'input' and k == 'value' and itype not in ('checkbox', 'radio'): name = 'defaultValue'
        if tag == 'input' and k == 'checked': name = 'defaultChecked'
        if k in BOOL and (v == '' or v == k):
            out.append(name)
            continue
        if k == 'hidden': out.append('hidden=' + attr_value(v)); continue
        if name in NUMERIC and re.fullmatch(r'-?\d+(\.\d+)?', v):
            out.append(f'{name}={{{v}}}'); continue
        out.append(f'{name}={attr_value(v)}')
    if tag == 'select':
        opt = find(n, lambda x: x.tag == 'option' and x.get('selected') is not None)
        if opt is not None:
            val = opt.get('value')
            if val is None: val = text_of(opt).strip()
            out.append('defaultValue=' + attr_value(val))
    return out


def emit_children(n, depth, ctx):
    lines, pad = [], '  ' * depth
    kids = n.kids
    pre, anc = False, n
    while anc is not None:   # whitespace is significant inside <pre>/<textarea> at any depth (e.g. <pre><code>)
        if anc.tag in ('pre', 'textarea'): pre = True; break
        anc = anc.parent
    for i, k in enumerate(kids):
        prev = kids[i - 1] if i else None
        nxt = kids[i + 1] if i + 1 < len(kids) else None
        if k.tag is None:
            t = k.text
            if pre:
                lines.append(pad + '{' + js_str(t) + '}'); continue
            t = re.sub(r'[ \t\r\n\f]+', ' ', t)
            core = t.strip(' ')
            inl = n.tag in INLINE   # a space at the edge of an inline element (<span>RELIANCE </span>1320) is rendered, so it is kept
            before = (prev is not None and is_inline(prev)) or (prev is None and inl)
            after = (nxt is not None and is_inline(nxt)) or (nxt is None and inl)
            if not core:
                if t and before and after: lines.append(pad + "{' '}")
                continue
            if t.startswith(' ') and before: lines.append(pad + "{' '}")
            lines.append(pad + jsx_text(core))
            if t.endswith(' ') and after: lines.append(pad + "{' '}")
        else:
            lines.append(emit(k, depth, ctx))
    return lines


def emit(n, depth, ctx):
    pad = '  ' * depth
    tag = n.tag
    if tag in ('script', 'style'):
        attrs = [a for a in emit_attrs(n, ctx) if not a.startswith('src=') or True]
        body = text_of(n)
        if tag == 'style' and 'precedence' not in ' '.join(attrs): pass
        a = (' ' + ' '.join(attrs)) if attrs else ''
        if body.strip(): return f'{pad}<{tag}{a} dangerouslySetInnerHTML={{{{ __html: {js_str(body)} }}}} />'
        return f'{pad}<{tag}{a} />'
    if tag == 'img' and n.get('onerror') is not None:
        m = re.search(r"createTextNode\('([^']*)'\)", n.get('onerror'))
        ctx.uses.add('LogoImg')
        attrs = emit_attrs(n, ctx)
        return f"{pad}<LogoImg fallback={attr_value(m.group(1) if m else '')} {' '.join(attrs)} />"
    attrs = emit_attrs(n, ctx)
    a = (' ' + ' '.join(attrs)) if attrs else ''
    if tag in VOID or (not n.kids and tag in ('path', 'polyline', 'circle', 'rect', 'line', 'ellipse')):
        return f'{pad}<{tag}{a} />'
    if (tag == 'ul' and 'ds-search-results' in n.cls()) and ctx.header_results is not None:
        return ctx.header_results(n, depth, a)
    kids = emit_children(n, depth + 1, ctx)
    if not kids: return f'{pad}<{tag}{a}></{tag}>'
    if len(kids) == 1 and '\n' not in kids[0] and len(kids[0].strip()) < 80 and not kids[0].lstrip().startswith('<'):
        return f'{pad}<{tag}{a}>{kids[0].strip()}</{tag}>'
    return f'{pad}<{tag}{a}>\n' + '\n'.join(kids) + f'\n{pad}</{tag}>'


# ------------------------------------------------------------------ head -> metadata
def meta_map(head):
    metas = [(dict(m.attrs)) for m in find_all(head, lambda x: x.tag == 'meta')]
    links = [(dict(m.attrs)) for m in find_all(head, lambda x: x.tag == 'link')]
    title_n = find(head, lambda x: x.tag == 'title')
    md, vp = {}, {}
    title = text_of(title_n).strip() if title_n else ''
    if title: md['title'] = title
    by = {}
    for m in metas:
        key = m.get('name') or m.get('property')
        if key and 'content' in m: by.setdefault(key, []).append(m)
    one = lambda k: (by.get(k) or [{}])[0].get('content')
    if one('description'): md['description'] = one('description')
    if one('robots'):
        t = [x.strip() for x in one('robots').split(',')]
        r = {'index': 'noindex' not in t, 'follow': 'nofollow' not in t}
        for x in t:
            if x.startswith('max-image-preview:'): r['max-image-preview'] = x.split(':')[1]
            if x.startswith('max-snippet:'): r['max-snippet'] = int(x.split(':')[1])
            if x.startswith('max-video-preview:'): r['max-video-preview'] = int(x.split(':')[1])
        md['robots'] = r
    alt = {}
    langs = {}
    for l in links:
        rel = l.get('rel')
        if rel == 'canonical': alt['canonical'] = l.get('href')
        if rel == 'alternate' and l.get('hreflang'): langs[l['hreflang']] = l.get('href')
    if langs: alt['languages'] = langs
    if alt: md['alternates'] = alt
    og = {}
    for k, name in (('og:type', 'type'), ('og:site_name', 'siteName'), ('og:locale', 'locale'), ('og:title', 'title'),
                    ('og:description', 'description'), ('og:url', 'url')):
        if one(k): og[name] = one(k)
    if one('og:image'):
        img = {'url': one('og:image')}
        if one('og:image:width'): img['width'] = int(one('og:image:width'))
        if one('og:image:height'): img['height'] = int(one('og:image:height'))
        if one('og:image:alt'): img['alt'] = one('og:image:alt')
        og['images'] = [img]
    if og: md['openGraph'] = og
    tw = {}
    for k, name in (('twitter:card', 'card'), ('twitter:title', 'title'), ('twitter:description', 'description')):
        if one(k): tw[name] = one(k)
    if one('twitter:image'): tw['images'] = [one('twitter:image')]
    if tw: md['twitter'] = tw
    other = {}
    if one('og:updated_time'): other['og:updated_time'] = one('og:updated_time')
    if one('format-detection'): other['format-detection'] = one('format-detection')
    if other: md['other'] = other
    tcs = [{'media': m.get('media'), 'color': m['content']} for m in by.get('theme-color', []) if m.get('media')] or \
          [{'color': m['content']} for m in by.get('theme-color', [])]
    vpm = one('viewport') or ''
    if tcs: vp['themeColor'] = tcs
    if 'viewport-fit=cover' in vpm: vp['viewportFit'] = 'cover'
    return md, vp


def ts_obj(o, indent=0):
    """JS object literal"""
    pad = '  ' * (indent + 1)
    if isinstance(o, dict):
        if not o: return '{}'
        items = []
        for k, v in o.items():
            key = k if re.match(r'^[A-Za-z_$][\w$]*$', k) else js_str(k)
            items.append(f'{pad}{key}: {ts_obj(v, indent + 1)},')
        return '{\n' + '\n'.join(items) + '\n' + '  ' * indent + '}'
    if isinstance(o, list):
        return '[' + ', '.join(ts_obj(x, indent) for x in o) + ']'
    if isinstance(o, bool): return 'true' if o else 'false'
    if isinstance(o, (int, float)): return str(o)
    return js_str(o)


# ------------------------------------------------------------------ pages
def norm_script(s): return re.sub(r'\s+', ' ', s).strip()


def convert_page(rel, src, header_default, defaults):
    url = page_url(rel)
    base = url if not url.endswith('/') else url
    dom = parse(src)
    htmln = find(dom, lambda x: x.tag == 'html')
    head = find(htmln, lambda x: x.tag == 'head'); body = find(htmln, lambda x: x.tag == 'body')
    md, vp = meta_map(head)
    ctx = Ctx(base)
    # head extras
    head_inline, styles, sheets = [], [], []
    for n in head.kids:
        if n.tag == 'script' and n.get('src') is None and n.get('type') is None: head_inline.append(text_of(n))
        elif n.tag == 'script' and n.get('type') == 'application/ld+json': pass
        elif n.tag == 'style': styles.append(text_of(n))
        elif n.tag == 'link' and n.get('rel') == 'stylesheet':
            h = fix_url(n.get('href'), base)
            if h != '/dist/design-system.css': sheets.append(h)
    ld = [text_of(n) for n in find_all(head, lambda x: x.tag == 'script' and x.get('type') == 'application/ld+json')]
    group = 'docs' if rel.startswith('docs/') else 'site'
    # body pieces
    scripts, body_jsx = [], []
    hdr = find(body, lambda x: x.tag == 'header' and 'ds-header' in x.cls() and x.parent is body)
    results_prop = ''
    if hdr is not None:
        ul = find(hdr, lambda x: x.tag == 'ul' and 'ds-search-results' in x.cls())
        c2 = Ctx(base)
        mine = '\n'.join(l.strip() for l in emit_children(ul, 0, c2)) if ul is not None else ''
        if mine != header_default['norm']:
            kids = emit_children(ul, 4, c2)
            results_prop = ' results={\n        <>\n' + '\n'.join(kids) + '\n        </>\n      }'
            ctx.uses |= c2.uses
    for s_ in head_inline:
        if norm_script(s_) == defaults['head'][group]: continue
        body_jsx.append('      <script dangerouslySetInnerHTML={{ __html: %s }} />' % js_str(s_.strip()))
    for sheet in sheets:
        body_jsx.append('      <link rel="stylesheet" href=%s precedence="default" />' % attr_value(sheet))
    for i, st in enumerate(styles):
        body_jsx.append('      <style href=%s precedence="default" dangerouslySetInnerHTML={{ __html: %s }} />' % (attr_value(os.path.splitext(rel.replace('/', '-'))[0] + '-' + str(i)), js_str(st.strip())))
    for j in ld:
        body_jsx.append('      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: %s }} />' % js_str(j.strip()))
    for n in body.kids:
        if n.tag is None: continue
        if n.tag == 'script' and n.get('src') is not None:
            scripts.append(fix_url(n.get('src'), base)); continue
        if n is hdr:
            body_jsx.append(f'      <Header{results_prop} />'); continue
        body_jsx.append(emit(n, 3, ctx))
    jsx = '\n'.join(body_jsx)
    imports = ["import type { Metadata, Viewport } from 'next';"]
    if hdr is not None: imports.append("import { Header } from '@/components/Header';")
    if 'LogoImg' in ctx.uses: imports.append("import { LogoImg } from '@/components/LogoImg';")
    imports.append("import { PageScripts } from '@/components/PageScripts';")
    code = '\n'.join(imports) + '\n\n'
    code += f'// Source: {rel}  (preview address {url})\n'
    code += f'export const metadata: Metadata = {ts_obj(md)};\n\n'
    if vp: code += f'export const viewport: Viewport = {ts_obj(vp)};\n\n'
    code += 'export default function Page() {\n  return (\n    <>\n' + jsx + '\n      <PageScripts srcs={' + json.dumps(scripts) + '} />\n    </>\n  );\n}\n'
    return code, route_of(url), group, head_inline, md, vp


def main():
    # shared header from the pricing page
    pricing = parse(sources['pricing/index.html'])
    hdr0 = find(pricing, lambda x: x.tag == 'header' and 'ds-header' in x.cls())
    base0 = '/pricing/'
    ul0 = find(hdr0, lambda x: x.tag == 'ul' and 'ds-search-results' in x.cls())
    c0 = Ctx(base0)
    default_norm = '\n'.join(l.strip() for l in emit_children(ul0, 0, c0))

    def header_results(n, depth, a):
        pad = '  ' * depth
        return f'{pad}<ul{a}>\n{pad}  {{results ?? <DefaultResults />}}\n{pad}</ul>'
    c0.header_results = header_results
    header_jsx = emit(hdr0, 2, c0)
    default_results = '\n'.join(emit_children(ul0, 2, Ctx(base0)))
    hdr_code = ("import type { ReactNode } from 'react';\n"
                + ("import { LogoImg } from '@/components/LogoImg';\n" if 'LogoImg' in c0.uses else '')
                + "\n// Shared site header (generated from the preview's header by scripts/html_to_next.py).\n"
                  "// `results` replaces the default search suggestions (the stock and index pages list their own first).\n"
                  "function DefaultResults() {\n  return (\n    <>\n" + default_results.replace('\n  ', '\n  ') + "\n    </>\n  );\n}\n\n"
                  "export function Header({ results }: { results?: ReactNode }) {\n  return (\n" + header_jsx + "\n  );\n}\n")
    open(os.path.join(ROOT, 'components', 'Header.tsx'), 'w', encoding='utf-8').write(hdr_code)

    # defaults per group: the head script and the preconnect/preload links shared by (almost) every page go to the layout
    hs = {'site': collections.Counter(), 'docs': collections.Counter()}
    raw_script, links_by = {}, {'site': collections.Counter(), 'docs': collections.Counter()}
    lang = {}
    count = {'site': 0, 'docs': 0}
    for rel, src in sources.items():
        g = 'docs' if rel.startswith('docs/') else 'site'
        count[g] += 1
        d = parse(src); h = find(d, lambda x: x.tag == 'head'); hm = find(d, lambda x: x.tag == 'html')
        lang.setdefault(g, hm.get('lang')); 
        for n in h.kids:
            if n.tag == 'script' and n.get('src') is None and n.get('type') is None:
                k = norm_script(text_of(n)); hs[g][k] += 1; raw_script[(g, k)] = text_of(n).strip()
            if n.tag == 'link' and n.get('rel') in ('preconnect', 'preload'):
                links_by[g][json.dumps(sorted(n.attrs))] += 1
    defaults = {'head': {g: hs[g].most_common(1)[0][0] for g in hs}}
    for g in ('site', 'docs'):
        common = [json.loads(k) for k, n in links_by[g].items() if n >= count[g] * 0.9]
        gname = '(docs)' if g == 'docs' else '(site)'
        link_jsx = ''
        for attrs in common:
            at = ' '.join(f"{ATTR.get(k, k)}={attr_value(fix_url(v, '/x/') if k == 'href' and not v.startswith('http') else v)}" if (v != '' or k == 'crossorigin') else ATTR.get(k, k) for k, v in attrs)
            link_jsx += f'        <link {at} />\n'
        theme = raw_script[(g, defaults['head'][g])]
        lay = ("import type { ReactNode } from 'react';\n\n"
               f"// Root layout of the {'documentation' if g == 'docs' else 'site'} pages (generated by scripts/html_to_next.py).\n"
               f"const HEAD_SCRIPT = {js_str(theme)};\n\n"
               "export default function RootLayout({ children }: { children: ReactNode }) {\n"
               "  return (\n"
               f"    <html lang={attr_value(lang[g])} data-theme=\"light\" suppressHydrationWarning>\n"
               "      <head>\n" + link_jsx +
               '        <link rel="stylesheet" href="/dist/design-system.css" precedence="default" />\n'
               "        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />\n"
               "      </head>\n"
               '      <body className="ds-page" suppressHydrationWarning>{children}</body>\n'
               "    </html>\n  );\n}\n")
        os.makedirs(os.path.join(APP, gname), exist_ok=True)
        open(os.path.join(APP, gname, 'layout.tsx'), 'w', encoding='utf-8').write(lay)
        print(g, 'layout links:', len(common), ' default head script:', defaults['head'][g][:70])

    # clean old pages
    for g in ('(site)', '(docs)'):
        d = os.path.join(APP, g)
        if os.path.isdir(d):
            for name in os.listdir(d):
                if name in ('layout.tsx',): continue
                p = os.path.join(d, name)
                shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
    # assets: every non-HTML file of the preview is served unchanged from public/ at the same path
    pub = os.path.join(ROOT, 'public')
    n_assets = 0
    for dp, _, fs in os.walk(SRC):
        for f in fs:
            if f.endswith('.html'): continue
            src_f = os.path.join(dp, f); dst = os.path.join(pub, os.path.relpath(src_f, SRC))
            os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copyfile(src_f, dst); n_assets += 1
    print('assets synced to public/:', n_assets)
    routes, head_scripts = {}, collections.Counter()
    for rel, src in sorted(sources.items()):
        code, route, group, hi, md, vp = convert_page(rel, src, {'norm': default_norm}, defaults)
        for s_ in hi:
            if norm_script(s_) != defaults['head'][group]: head_scripts[norm_script(s_)[:90]] += 1
        gdir = '(docs)' if group == 'docs' else '(site)'
        d = os.path.join(APP, gdir, route.lstrip('/'))
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'page.tsx'), 'w', encoding='utf-8').write(code)
        routes[route] = rel
    os.makedirs(os.path.join(ROOT, 'lib'), exist_ok=True)
    json.dump(dict(sorted(routes.items())), open(os.path.join(ROOT, 'lib', 'routes.json'), 'w'), indent=1)
    print('pages written:', len(routes))
    print('links to preview pages that do not exist (kept as in the source):', dict(dead_links.most_common(12)))
    print('inline head scripts written into pages:', dict(head_scripts))


if __name__ == '__main__':
    main()
