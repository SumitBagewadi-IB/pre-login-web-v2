// JavaScript ON: the original preview page and the Next.js page must behave the same.
// Per page: no console/page errors, no hydration warnings, no failed local requests, the design-system script enhances the page
// (same number of enhanced elements as the original), header menu + theme toggle work, no sideways scroll at 390 and 1280.
const { chromium } = require('playwright-core');
const { serve, routes, origUrl } = require('./lib');
const probe = () => {
  const n = (s) => document.querySelectorAll(s).length;
  return {
    overflow: document.documentElement.scrollWidth - innerWidth,
    theme: document.documentElement.dataset.theme,
    dsjs: document.documentElement.classList.contains('ds-js'),
    // things the script builds or toggles: counts must match between original and Next
    svg: n('svg'), canvas: n('canvas'), hiddenAttr: [...document.querySelectorAll('[hidden]')].filter((e) => !(e.parentElement === document.body && e.tagName === 'DIV' && !e.className && !e.id)).length, expanded: n('[aria-expanded="true"]'), selected: n('[aria-selected="true"]'),
    pressed: n('[aria-pressed="true"]'), dataEnh: n('[data-ds-ready],[data-ds-init],[data-enhanced]'), rows: n('tr'), kids: [...document.body.getElementsByTagName('*')].filter((e) => e.tagName !== 'SCRIPT' && e.tagName !== 'NEXT-ROUTE-ANNOUNCER' && !e.closest('body > div[hidden]:not([class]):not([id])')).length,
  };
};
(async () => {
  const want = process.argv[2] ? process.argv[2].split(',') : null;
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  let fails = 0, n = 0;
  const bad = (m) => { fails++; console.log('FAIL', m); };
  for (const width of [1280, 390]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } }); await serve(ctx);
    for (const [route, rel] of Object.entries(routes)) {
      if (want && !want.includes(rel) && !want.includes(route)) continue;
      n++;
      const res = {};
      for (const [name, url] of [['orig', 'https://orig.test' + origUrl(rel)], ['next', 'https://nx.test' + encodeURI(route)]]) {
        const p = await ctx.newPage(); p.setDefaultTimeout(60000);
        await p.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => console.error('CSP violation: ' + e.violatedDirective + ' ' + e.blockedURI)));
        const errs = [], fail = [];
        p.on('pageerror', (e) => errs.push('pageerror ' + e.message.slice(0, 120)));
        p.on('console', (m) => { if ((m.type() === 'error') || /hydrat|did not match|warning:/i.test(m.text())) errs.push(m.text().slice(0, 160)); });
        p.on('response', (r) => { if (r.status() >= 400 && /(nx|orig)\.test/.test(r.url())) fail.push(r.status() + ' ' + new URL(r.url()).pathname); });
        try {
          await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(1800);
          res[name] = { ...(await p.evaluate(probe)), errs, fail };
          if (name === 'next' && width === 1280) {
            const btn = await p.$('.ds-header-link'); if (btn) { await btn.click(); const open = await p.evaluate(() => document.querySelectorAll('.ds-header-link[aria-expanded="true"]').length); if (!open) bad(`${route}: header menu did not open`); await p.keyboard.press('Escape'); }
            const th = await p.$('[data-ds-theme-toggle]'); if (th) { const before = await p.evaluate(() => document.documentElement.dataset.theme); await th.click(); await p.waitForTimeout(500); const after = await p.evaluate(() => document.documentElement.dataset.theme); if (before === after) bad(`${route}: theme toggle did nothing`); await p.evaluate(() => localStorage.clear()); }
          }
        } catch (e) { res[name] = null; bad(`${route} [${name}] ${e.message.split('\n')[0]}`); }
        await p.close();
      }
      const o = res.orig, x = res.next; if (!o || !x) continue;
      if (x.errs.length) bad(`${route} @${width}: ${x.errs.slice(0, 2).join(' | ')}`);
      if (x.fail.length) bad(`${route} @${width}: failed requests ${x.fail.slice(0, 3)}`);
      if (x.overflow > Math.max(1, o.overflow + 1)) bad(`${route} @${width}: overflow ${x.overflow} (original ${o.overflow})`);
      for (const k of ['dsjs', 'svg', 'canvas', 'hiddenAttr', 'expanded', 'selected', 'pressed', 'rows', 'kids']) if (o[k] !== x[k]) bad(`${route} @${width}: ${k} original ${o[k]} vs next ${x[k]}`);
    }
    await ctx.close();
  }
  console.log(fails ? `${fails} FAILURES` : `ALL PASSED (${n} page runs)`);
  await b.close();
})();
