const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const tick = async (pg, sel) => { await pg.$eval(sel, e => { if (!e.checked) e.click(); }); await pg.waitForTimeout(100); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (url, w = 1280, theme = 'light', ready = '#sts.is-ready') => { const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme }); const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) pg.errs.push(m.text()); }); await pg.goto(base + url); await pg.waitForSelector(ready); await pg.waitForTimeout(250); return pg; };
  const count = async (pg) => Number((await pg.textContent('.ds-scr-count')).replace(/,/g, '').match(/(\d+)/)[1]);

  // ---------- stock screener
  let pg = await open('stock-screener.html');
  ok((await count(pg)) === 912 && (await pg.$$eval('.ds-scr-r', a => a.length)) === 25, 'stocks: 912 stocks, 25 rows first');
  ok(pg.errs.length === 0, 'stocks: no JS errors ' + pg.errs.join('|'));
  ok((await pg.$$eval('.ds-scr-hc .ds-scr-smp', a => a.length)) === 3, 'stocks: the three sample columns are tagged Sample');
  ok(/stock-reliance-industries-ltd\.html$/.test(await pg.$eval('.ds-scr-r a.ds-scr-n', a => a.getAttribute('href'))), 'stocks: first row (largest) links to the full Reliance page');
  await pg.click('.ds-scr-pill[data-p=fno]'); ok((await count(pg)) === 217, 'preset F&O stocks: 217');
  await pg.click('.ds-scr-pill[data-p=lc]'); const both = await count(pg); ok(both > 50 && both < 217, 'F&O + large cap: ' + both);
  await pg.click('.ds-scr-pill[data-p=all]');
  await pg.click('.ds-scr-gh:has-text("Price")'); await pg.fill('.ds-scr-g[data-f=price] input[data-r=min]', '1000'); await pg.fill('.ds-scr-g[data-f=price] input[data-r=max]', '2000'); await pg.waitForTimeout(500);
  const pr = await pg.$$eval('.ds-scr-r .ds-scr-c-price b', a => a.map(x => parseFloat(x.textContent.replace(/[^\d.]/g, '')))); ok(pr.length > 0 && pr.every(v => v >= 1000 && v <= 2000), 'price range 1,000 to 2,000: ' + (await count(pg)) + ' stocks, all in range');
  ok((await pg.$$eval('.ds-scr-ch', a => a.map(x => x.textContent))).some(t => /Price/.test(t)), 'price range shows as an active chip');
  await pg.click('.ds-scr-clr, [data-clear]').catch(() => {}); await pg.click('.ds-scr-pill[data-p=all]'); await pg.waitForTimeout(200);
  await pg.click('.ds-scr-gh:has-text("Sector")'); await pg.fill('.ds-scr-g[data-f=sec] .ds-search input', 'bank'); await pg.waitForTimeout(150);
  ok((await pg.$$eval('.ds-scr-g[data-f=sec] .ds-scr-o:not([hidden])', a => a.length)) >= 1, 'sector search narrows the sector list');
  await tick(pg, 'input[data-v="Banks"]'); const banks = await count(pg); ok(banks > 5 && banks < 100, 'sector Banks: ' + banks);
  await pg.selectOption('.ds-scr-sort select', 'y1'); const y1 = await pg.$$eval('.ds-scr-r .ds-scr-c-y1 b', a => a.map(x => parseFloat(x.textContent.replace(/[^\d.\-]/g, '')))); ok(y1.slice(0, 20).every((v, i) => v >= y1[i + 1]), '1Y (sample) sort descending (' + y1.slice(0, 3) + ')');
  await pg.fill('.ds-scr-q input', 'zzzzzz'); await pg.waitForTimeout(400); ok(await pg.isVisible('.ds-scr-empty'), 'no matches: empty state');
  await pg.click('[data-clear]'); await pg.waitForTimeout(200);
  await pg.fill('.ds-scr-q input', 'tcs'); await pg.waitForTimeout(400); ok((await count(pg)) >= 1 && /Tata Consultancy/.test(await pg.textContent('.ds-scr-r .ds-scr-n')), 'search by symbol "tcs"');
  ok(pg.errs.length === 0, 'stocks desktop flow: no JS errors ' + pg.errs.join('|'));
  // deterministic sample data: same on every load
  const a1 = await (await open('stock-screener.html')).$$eval('.ds-scr-r .ds-scr-c-pe b', a => a.slice(0, 5).map(x => x.textContent)); const a2 = await (await open('stock-screener.html')).$$eval('.ds-scr-r .ds-scr-c-pe b', a => a.slice(0, 5).map(x => x.textContent));
  ok(JSON.stringify(a1) === JSON.stringify(a2), 'sample values are stable across loads (' + a1 + ')');
  for (const theme of ['light', 'dark']) { pg = await open('stock-screener.html', 390, theme); ok((await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !(await pg.isVisible('.ds-scr-h')), `stocks mobile ${theme}: cards, no sideways scroll`); await pg.click('.ds-scr-fbtn'); await pg.waitForTimeout(350); ok(await pg.isVisible('.ds-scr-f'), `stocks mobile ${theme}: filter sheet opens`); await pg.click('.ds-scr-fx'); ok(pg.errs.length === 0, `stocks mobile ${theme}: no errors`); }

  // ---------- comparison page
  pg = await open('mf-scheme-comparison.html', 1280, 'light', '#mfc.is-ready');
  ok(await pg.isVisible('.ds-cmp-empty') && !(await pg.isVisible('.ds-cmp-out')), 'compare: empty state when nothing is picked');
  await pg.click('.ds-cmp-sugl [data-g="0"]'); await pg.waitForTimeout(300); ok((await pg.$$eval('.ds-cmp-slot:not(.ds-cmp-empty-slot)', a => a.length)) === 3 && await pg.isVisible('.ds-cmp-out'), 'compare: quick start fills 3 large cap funds');
  ok(/ids=.+,.+,.+/.test(pg.url()), 'compare: URL holds the ids');
  ok((await pg.$$eval('.ds-cmp-best', a => a.length)) > 3, 'compare: best values are marked (' + (await pg.$$eval('.ds-cmp-best', a => a.length)) + ')');
  await pg.fill('#mfc-q', 'quant'); await pg.waitForTimeout(250); const opts = await pg.$$eval('#mfc-lb [role=option]', a => a.length); ok(opts > 0, 'compare: search lists matches (' + opts + ')');
  await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(250); ok((await pg.$$eval('.ds-cmp-slot:not(.ds-cmp-empty-slot)', a => a.length)) === 4, 'compare: keyboard add makes 4');
  await pg.fill('#mfc-q', 'hdfc'); await pg.waitForTimeout(250); await pg.click('#mfc-lb [role=option] >> nth=0'); await pg.waitForTimeout(200); ok(/up to 4/.test(await pg.textContent('.ds-cmp-msg')) && (await pg.$$eval('.ds-cmp-slot:not(.ds-cmp-empty-slot)', a => a.length)) === 4, 'compare: a fifth fund is refused with a message');
  const rowsAll = await pg.$$eval('.ds-cmp-r', a => a.length); await pg.$eval('#mfc-diff', e => e.click()); await pg.waitForTimeout(200); const rowsDiff = await pg.$$eval('.ds-cmp-r', a => a.length); ok(rowsDiff < rowsAll && rowsDiff > 0, `compare: "only differences" hides identical rows (${rowsAll} to ${rowsDiff})`);
  await pg.$eval('#mfc-diff', e => e.click());
  await pg.click('.ds-cmp-x >> nth=0'); await pg.waitForTimeout(200); ok((await pg.$$eval('.ds-cmp-slot:not(.ds-cmp-empty-slot)', a => a.length)) === 3, 'compare: remove a fund');
  const bars = await pg.$$eval('.ds-cmp-rbar', a => a.length); ok(bars === 9, 'compare: returns bars for 3 funds x 3 periods (' + bars + ')');
  ok(await pg.$eval('.ds-cmp-ov', e => /Sample/.test(e.textContent)), 'compare: overlap is labelled Sample');
  await pg.click('#mfc-clear'); ok(await pg.isVisible('.ds-cmp-empty'), 'compare: clear all');
  ok(pg.errs.length === 0, 'compare desktop: no JS errors ' + pg.errs.join('|'));
  // from the screener
  pg = await open('mf-screener.html', 1280, 'light', '#mfs.is-ready'); await pg.evaluate(() => localStorage.removeItem('ib-cmp-mf'));
  const cks = await pg.$$('input[data-cmp]'); await cks[0].click({ force: true }); await cks[1].click({ force: true }); await cks[2].click({ force: true });
  await Promise.all([pg.waitForURL(/mf-scheme-comparison\.html\?ids=/), pg.click('.ds-scr-tgo a')]); await pg.waitForSelector('#mfc.is-ready');
  ok((await pg.$$eval('.ds-cmp-slot:not(.ds-cmp-empty-slot)', a => a.length)) === 3 && await pg.isVisible('.ds-cmp-t'), 'screener to compare: 3 funds arrive and the table shows');
  for (const theme of ['light', 'dark']) { pg = await open('mf-scheme-comparison.html?ids=hdfc-mid-cap-fund,nippon-india-multi-cap-fund,kotak-flexi-cap-fund,axis-liquid-fund', 390, theme, '#mfc.is-ready'); ok((await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && (await pg.isVisible('.ds-cmp-t')), `compare mobile ${theme}: 4 funds, table scrolls inside its box, page does not`); ok(pg.errs.length === 0, `compare mobile ${theme}: no errors ` + pg.errs.join('|')); }
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  await b.close();
})();
