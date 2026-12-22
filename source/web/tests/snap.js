const { chromium } = require('playwright-core');
// usage: node snap.js page width theme out [y h] [actionJs]   (page = file stem in web-pages, may include ?query)
(async () => {
  const [p, w, theme, out, y, h, act] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const pg = await (await b.newContext({ viewport: { width: +w, height: 900 }, colorScheme: theme })).newPage(); const errs = [];
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  const [file, q] = p.split('?');
  await pg.goto('file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/' + file + '.html' + (q ? '?' + q : '')); await pg.waitForTimeout(900);
  if (act) { await pg.evaluate(act); await pg.waitForTimeout(500); }
  const top = +y || 0;
  await pg.screenshot({ path: out, fullPage: true, clip: { x: 0, y: top, width: +w, height: +h || 1100 } });
  console.log(out, errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no-errors');
  await b.close();
})();
