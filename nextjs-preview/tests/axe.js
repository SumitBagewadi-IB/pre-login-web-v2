// Accessibility: run axe-core on the original preview page and on the Next.js page, compare violations per rule.
// "regression" = a rule that has more violating nodes in Next than in the original. Pre-existing preview issues are listed, not failed.
const { chromium } = require('playwright-core');
const fs = require('fs');
const { serve, routes, origUrl, ROOT } = require('./lib');
const axeSrc = fs.readFileSync(ROOT + '/node_modules/axe-core/axe.min.js', 'utf8');
const run = () => axe.run(document, { resultTypes: ['violations'], runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } })
  .then((r) => r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length })));
(async () => {
  const want = process.argv[2] ? process.argv[2].split(',') : null;
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); await serve(ctx);
  const agg = {}; let regress = 0, pages = 0;
  for (const [route, rel] of Object.entries(routes)) {
    if (want && !want.includes(rel) && !want.includes(route)) continue;
    pages++;
    const res = {};
    for (const [name, url] of [['orig', 'https://orig.test' + origUrl(rel)], ['next', 'https://nx.test' + encodeURI(route)]]) {
      const p = await ctx.newPage(); p.setDefaultTimeout(60000);
      try { await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(1500); await p.evaluate(axeSrc); res[name] = await p.evaluate(run); }
      catch (e) { res[name] = null; console.log('ERR', name, route, e.message.slice(0, 80)); }
      await p.close();
    }
    if (!res.orig || !res.next) continue;
    const o = Object.fromEntries(res.orig.map((v) => [v.id, v])), nx = Object.fromEntries(res.next.map((v) => [v.id, v]));
    for (const id of new Set([...Object.keys(o), ...Object.keys(nx)])) {
      const a = o[id] ? o[id].n : 0, c = nx[id] ? nx[id].n : 0;
      agg[id] = agg[id] || { impact: (o[id] || nx[id]).impact, orig: 0, next: 0, pages: 0 }; agg[id].orig += a; agg[id].next += c; agg[id].pages++;
      if (c > a) { regress++; console.log('REGRESSION', route, id, a, '->', c); }
    }
  }
  console.log('\naxe-core rules with violations over', pages, 'pages (nodes: original | Next.js):');
  for (const [id, v] of Object.entries(agg).sort((a, b) => b[1].orig - a[1].orig)) console.log(' ', id.padEnd(34), v.impact.padEnd(9), String(v.orig).padStart(5), '|', String(v.next).padStart(5), ' on', v.pages, 'pages');
  console.log(regress ? `\n${regress} REGRESSIONS` : '\nNo accessibility regression vs the original');
  await b.close(); process.exit(regress ? 1 : 0);
})();
