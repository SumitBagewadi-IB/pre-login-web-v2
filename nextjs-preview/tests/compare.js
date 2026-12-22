// Each page: original preview HTML vs the Next.js page, JavaScript OFF. Compares metadata, DOM structure, text and links.
const { chromium } = require('playwright-core');
const { serve, routes, origUrl } = require('./lib');
const sig = () => {
  const q = (s) => document.querySelector(s);
  const tree = (el) => [...el.querySelectorAll('*')].map((e) => e.tagName + (typeof e.className === 'string' && e.className ? '.' + e.className : '')).join('|');
  const txt = (el) => (el ? el.textContent.replace(/\s+/g, '') : '');
  const meta = (s, a = 'content') => (q(s) || {}).getAttribute ? q(s).getAttribute(a) : null;
  const body = document.body.cloneNode(true);
  body.querySelectorAll('script,noscript,style,link').forEach((e) => e.remove());
  [...body.children].forEach((e) => { if (e.tagName === 'DIV' && e.hidden && !e.className && !e.id) e.remove(); });   // Next's streaming placeholder
  const m = {};
  document.querySelectorAll('meta[name],meta[property]').forEach((e) => { m[e.getAttribute('name') || e.getAttribute('property')] = (m[e.getAttribute('name') || e.getAttribute('property')] || '') + '|' + e.content; });
  return {
    title: document.title, canon: meta('link[rel=canonical]', 'href'), lang: document.documentElement.lang,
    hreflang: [...document.querySelectorAll('link[rel=alternate]')].map((l) => l.hreflang + '=' + l.href).join(' '),
    meta: m,
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent.trim()),
    json: [...document.querySelectorAll('script[type="application/json"]')].map((s) => s.textContent.trim()),
    tree: tree(body), text: txt(body),
    // whitespace-sensitive checks: exact text of <pre>/<textarea>, and the rendered page text (innerText) with whitespace collapsed to single spaces
    pres: [...document.querySelectorAll('pre,textarea')].map((e) => e.textContent),
    textn: document.body.innerText.replace(/\s+/g, ' ').trim(),
    hrefs: [...body.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    imgs: [...body.querySelectorAll('img')].map((i) => i.getAttribute('src')),
    ids: [...body.querySelectorAll('[id]')].map((e) => e.id).join(' '),
    attrs: [...body.querySelectorAll('*')].map((e) => [...e.attributes].map((a) => a.name).filter((n) => n !== 'class').sort().join(',')).join('|'),
  };
};
(async () => {
  const want = process.argv[2] ? process.argv[2].split(',') : null;
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ javaScriptEnabled: false });
  await serve(ctx);
  const page = await ctx.newPage();
  let bad = 0, n = 0;
  const route2src = Object.entries(routes);
  const rt = Object.fromEntries(route2src.map(([r, f]) => [origUrl(f), r]));
  const fixHref = (h, from) => {            // normalise the original's links the way the converter does
    if (!h || /^(#|mailto:|tel:|javascript:|https?:|\/\/)/.test(h)) return h;
    const u = new URL(h, 'https://x.invalid' + from); let p = u.pathname;
    if (/\.(css|js|png|jpg|webp|svg|woff2|ico|json|xml|txt)$/.test(p) || p.startsWith('/dist/')) return p + u.search + u.hash;
    let r = p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';
    return r + u.search + u.hash;
  };
  for (const [route, rel] of route2src) {
    if (want && !want.includes(rel) && !want.includes(route)) continue;
    n++;
    const from = origUrl(rel);
    let a, c;
    try {
      await page.goto('https://orig.test' + from, { timeout: 120000 }); a = await page.evaluate(sig);
      await page.goto('https://nx.test' + encodeURI(route), { timeout: 120000 }); c = await page.evaluate(sig);
    } catch (e) { bad++; console.log('ERROR', rel, e.message.split('\n')[0]); continue; }
    delete a.meta.viewport; delete c.meta.viewport;      // Next writes "initial-scale=1" where the source had "1.0"
    a.meta['theme-color'] = [...new Set(String(a.meta['theme-color']).split('|'))].sort().join('|'); c.meta['theme-color'] = [...new Set(String(c.meta['theme-color']).split('|'))].sort().join('|');
    const d = [];
    for (const k of ['title', 'canon', 'lang', 'hreflang', 'text', 'ids', 'textn']) if (a[k] !== c[k]) d.push(k);
    if (JSON.stringify(a.pres) !== JSON.stringify(c.pres)) d.push('pre-whitespace');
    if (a.tree !== c.tree) { const x = a.tree.split('|'), y = c.tree.split('|'); let i = 0; while (i < x.length && x[i] === y[i]) i++; d.push(`tree@${i}/${x.length}/${y.length}: ${x.slice(Math.max(0, i - 1), i + 2).join(' > ')} vs ${y.slice(Math.max(0, i - 1), i + 2).join(' > ')}`); }
    if (a.attrs !== c.attrs) { const x = a.attrs.split('|'), y = c.attrs.split('|'); let i = 0; while (i < x.length && x[i] === y[i]) i++; d.push(`attrs@${i}: ${x[i]} vs ${y[i]}`); }
    const sortObj = (o) => JSON.stringify(Object.keys(o).sort().map((k) => [k, o[k]]));
    if (sortObj(a.meta) !== sortObj(c.meta)) d.push('meta:' + Object.keys({ ...a.meta, ...c.meta }).filter((k) => a.meta[k] !== c.meta[k]).join(','));
    if (JSON.stringify(a.ld) !== JSON.stringify(c.ld)) d.push('ld');
    if (JSON.stringify(a.json) !== JSON.stringify(c.json)) d.push('json');
    const ah = a.hrefs.map((h) => fixHref(h, from));
    if (JSON.stringify(ah) !== JSON.stringify(c.hrefs)) { const i = ah.findIndex((x, i) => x !== c.hrefs[i]); d.push(`hrefs@${i}: ${ah[i]} vs ${c.hrefs[i]}`); }
    if (JSON.stringify(a.imgs.map((x) => fixHref(x, from))) !== JSON.stringify(c.imgs)) d.push('imgs');
    if (d.length) { bad++; console.log('DIFF', rel, d.join('; ').slice(0, 240)); }
  }
  console.log(`compared ${n} pages, ${bad} with differences`);
  await b.close();
})();
