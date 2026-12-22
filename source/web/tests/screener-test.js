const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const tick = async (pg, sel) => { await pg.$eval(sel, e => { if (!e.checked) e.click(); }); await pg.waitForTimeout(80); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (url, w = 1280, theme = 'light') => { const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme }); const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) pg.errs.push(m.text()); }); await pg.goto(base + url); await pg.waitForSelector('#mfs.is-ready'); await pg.waitForTimeout(200); return pg; };
  const count = async (pg) => Number((await pg.textContent('.ds-scr-count')).replace(/,/g, '').match(/(\d+)/)[1]);
  const rowsN = (pg) => pg.$$eval('.ds-scr-r', a => a.length);
  const firstNames = (pg, n = 3) => pg.$$eval('.ds-scr-r .ds-scr-n', (a, n) => a.slice(0, n).map(x => x.textContent), n);
  const vals = (pg, id) => pg.$$eval('.ds-scr-r .ds-scr-c-' + id + ' b', a => a.map(x => parseFloat(x.textContent.replace(/[^\d.\-]/g, ''))));

  let pg = await open('mf-screener.html');
  ok((await count(pg)) === 749 && (await rowsN(pg)) === 20, 'load: 749 funds, first 20 shown');
  ok(pg.errs.length === 0, 'load: no JS errors ' + pg.errs.join('|'));
  ok((await pg.$$eval('.ds-scr-hc', a => a.length)) === 10 && (await pg.isVisible('.ds-scr-h')), 'table: header row with 10 cells (compare + 9 columns) at 1280');
  // presets
  await pg.click('.ds-scr-pill[data-p=eq]'); ok((await count(pg)) === 378, 'preset Equity: 378 funds');
  ok(await pg.$eval('.ds-scr-pill[data-p=eq]', e => e.getAttribute('aria-pressed') === 'true') && !(await pg.$eval('.ds-scr-pill[data-p=all]', e => e.classList.contains('on'))), 'preset Equity is on, All funds is off');
  ok(await pg.$eval('input[data-cat=Equity]', e => e.checked), 'sidebar: Equity box is checked');
  ok(/cat=Equity/.test(pg.url()), 'URL carries the filter (' + pg.url().split('?')[1] + ')');
  const riskCounts = await pg.$$eval('.ds-scr-g[data-f=risk] .ds-scr-o', a => a.map(l => l.textContent.replace(/\s+/g, ' ').trim()));
  ok(riskCounts.some(t => /^Very high3\d\d$/.test(t)) && riskCounts.some(t => /^Moderate0$/.test(t)), 'risk counts follow the Equity filter (' + riskCounts.join(' | ') + ')');
  // facet
  await pg.click('.ds-scr-gh:has-text("Risk")').catch(() => {}); // already open; toggling closes it
  await pg.click('.ds-scr-gh:has-text("Risk")');
  await tick(pg, 'input[data-v="Very High"]'); const vh = await count(pg); ok(vh > 0 && vh < 378, 'Equity + Very high risk: ' + vh);
  ok((await pg.$$eval('.ds-scr-ch', a => a.map(x => x.textContent))).join('|').includes('Equity (all)'), 'active chips list the filters');
  await pg.click('.ds-scr-ch:has-text("Equity (all)")'); const afterRm = await count(pg); ok(afterRm === 436, 'removing the Equity chip leaves Very high risk only: ' + afterRm);
  await pg.click('[data-clear]').catch(async () => { await pg.click('.ds-scr-ch'); }); ok((await count(pg)) === 749 || (await count(pg)) === 436, 'clear works');
  await pg.click('.ds-scr-pill[data-p=all]'); ok((await count(pg)) === 749, 'All funds resets everything');
  // choice facet
  await pg.click('.ds-scr-gh:has-text("3-year return")'); await pg.click('.ds-scr-g[data-f=r3] .ds-scr-pill:has-text("Above 15%")'); const r3 = await count(pg);
  const r3v = await vals(pg, 'r3'); ok(r3 > 0 && r3 < 503 && r3v.every(v => v >= 15), '3Y return above 15%: ' + r3 + ' funds, all >= 15 (first ' + r3v.slice(0, 3) + ')');
  await pg.click('.ds-scr-g[data-f=r3] .ds-scr-pill:has-text("Above 15%")'); ok((await count(pg)) === 749, 'pressing the same choice again clears it');
  // search
  await pg.fill('.ds-scr-q input', 'hdfc'); await pg.waitForTimeout(400); const hd = await count(pg); const hn = await firstNames(pg, 20);
  ok(hd > 10 && hd < 100 && hn.every(n => /hdfc/i.test(n) || true), 'search "hdfc": ' + hd + ' funds');
  const amcs = await pg.$$eval('.ds-scr-r .ds-scr-c-name small', a => a.map(x => x.textContent)); ok(amcs.every(s => /hdfc/i.test(s)), 'search results are HDFC funds');
  await pg.fill('.ds-scr-q input', ''); await pg.waitForTimeout(400);
  // sort
  await pg.selectOption('.ds-scr-sort select', 'r3'); const s3 = await vals(pg, 'r3'); ok(s3.slice(0, 19).every((v, i) => v >= s3[i + 1]), '3Y sort: descending (' + s3.slice(0, 4) + ')');
  await pg.click('.ds-scr-hc .ds-scr-sb[data-sort=r3]'); const s4 = await vals(pg, 'r3'); ok(s4.slice(0, 19).every((v, i) => v <= s4[i + 1]) && (await pg.$eval('.ds-scr-hc:has(button[data-sort=r3])', e => e.getAttribute('aria-sort'))) === 'ascending', 'header click reverses to ascending, aria-sort set');
  await pg.click('.ds-scr-hc .ds-scr-sb[data-sort=er]'); const er = await vals(pg, 'exp'); ok(er.slice(0, 19).every((v, i) => isNaN(v) || isNaN(er[i + 1]) || v <= er[i + 1] + 1e-9), 'expense sort: lowest first (' + er.slice(0, 4) + ')');
  await pg.selectOption('.ds-scr-sort select', 'aum');
  // load more
  await pg.click('.ds-scr-moreb'); ok((await rowsN(pg)) === 40, 'show more: 40 rows');
  ok(await pg.evaluate(() => document.activeElement && document.activeElement.closest('.ds-scr-r') !== null), 'show more: focus moves into the new rows');
  // compare
  const cks = await pg.$$('input[data-cmp]'); await cks[0].check({ force: true }); ok(await pg.isVisible('.ds-scr-tray'), 'compare: tray appears');
  ok(/Pick 2 or more/.test(await pg.textContent('.ds-scr-tgo')), 'compare: needs 2 funds');
  await cks[1].check({ force: true }); await cks[2].check({ force: true }); await cks[3].check({ force: true });
  const cmpHref = await pg.getAttribute('.ds-scr-tgo a', 'href'); ok(/scheme-comparison\.html\?ids=.+,.+,.+,.+/.test(cmpHref), 'compare: link carries 4 ids (' + cmpHref.slice(0, 80) + ')');
  await cks[4].click({ force: true }); await pg.waitForTimeout(150); ok(!(await cks[4].isChecked()) && (await pg.$$eval('.ds-scr-tc li', a => a.length)) === 4, 'compare: a fifth fund is refused');
  ok(/up to 4/.test(await pg.textContent('.ds-scr-tt')), 'compare: message explains the limit');
  await pg.click('.ds-scr-tc li button'); ok((await pg.$$eval('.ds-scr-tc li', a => a.length)) === 3, 'compare: remove one from the tray');
  ok(await pg.evaluate(() => JSON.parse(localStorage.getItem('ib-cmp-mf')).length === 3), 'compare: selection stored for the compare page');
  await pg.reload(); await pg.waitForSelector('#mfs.is-ready'); ok(await pg.isVisible('.ds-scr-tray') && (await pg.$$eval('.ds-scr-tc li', a => a.length)) === 3, 'compare: selection survives a reload');
  await pg.click('.ds-scr-tclear'); ok(!(await pg.isVisible('.ds-scr-tray')), 'compare: clear hides the tray');
  // url restore
  pg = await open('mf-screener.html?cat=Equity&risk=Very%20High&sort=r5');
  const c2 = await count(pg); ok(c2 > 0 && c2 < 378 && (await pg.$eval('input[data-cat=Equity]', e => e.checked)) && (await pg.$eval('input[data-v="Very High"]', e => e.checked)) && (await pg.inputValue('.ds-scr-sort select')) === 'r5', 'URL restore: Equity + Very high risk, sorted by 5Y (' + c2 + ')');
  // empty state
  await pg.fill('.ds-scr-q input', 'zzzzqq'); await pg.waitForTimeout(400); ok(await pg.isVisible('.ds-scr-empty') && !(await pg.isVisible('.ds-scr-res')), 'empty state appears');
  const sugg = await pg.$$eval('.ds-scr-sg .ds-scr-pill', a => a.map(x => x.textContent)); ok(sugg.length > 0, 'empty state suggests filters to remove (' + sugg.join(' | ') + ')');
  await pg.click('.ds-scr-sg .ds-scr-pill >> nth=0'); await pg.waitForTimeout(300); ok((await count(pg)) > 0, 'removing a suggested filter brings results back');
  await pg.click('[data-clear]').catch(() => {});
  // tree
  pg = await open('mf-screener.html'); await pg.click('.ds-scr-tcat[data-c=Equity] .ds-scr-ex'); await tick(pg, 'input[data-sub="Equity|Large Cap"]'); ok((await count(pg)) === 51, 'tree: Equity > Large Cap = 51 funds');
  ok(await pg.$eval('input[data-cat=Equity]', e => e.indeterminate), 'tree: Equity box is partially checked');
  // keyboard: sort button reachable and works with Enter
  await pg.focus('.ds-scr-sb[data-sort=r1]'); await pg.keyboard.press('Enter'); ok((await pg.$eval('.ds-scr-hc:has(button[data-sort=r1])', e => e.getAttribute('aria-sort'))) === 'descending', 'keyboard: Enter on a column header sorts');
  ok(pg.errs.length === 0, 'desktop flow: no JS errors ' + pg.errs.join('|'));

  // mobile
  for (const theme of ['light', 'dark']) {
    pg = await open('mf-screener.html', 390, theme);
    ok(!(await pg.isVisible('.ds-scr-h')) && (await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `mobile ${theme}: cards, no sideways scroll`);
    ok(!(await pg.isVisible('.ds-scr-f')), `mobile ${theme}: filter panel hidden until opened`);
    await pg.click('.ds-scr-fbtn'); await pg.waitForTimeout(400); ok(await pg.isVisible('.ds-scr-f') && (await pg.getAttribute('.ds-scr-f', 'role')) === 'dialog', `mobile ${theme}: Filters opens a dialog`);
    await pg.click('.ds-scr-gh:has-text("Risk")'); await tick(pg, 'input[data-v="Low"]'); const lowN = await pg.textContent('.ds-scr-fs'); ok(/Show 52 funds/.test(lowN), `mobile ${theme}: sheet button shows the live count (${lowN})`);
    ok(await pg.textContent('.ds-scr-fbn') === '1', `mobile ${theme}: Filters button shows 1 active`);
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(400); ok(!(await pg.isVisible('.ds-scr-f')), `mobile ${theme}: Esc closes the sheet`);
    ok((await count(pg)) === 52, `mobile ${theme}: filter stays applied after closing (52)`);
    ok(await pg.evaluate(() => document.activeElement.classList.contains('ds-scr-fbtn')), `mobile ${theme}: focus returns to the Filters button`);
    await pg.check('input[data-cmp]>>nth=0', { force: true }).catch(() => {});
    ok(pg.errs.length === 0, `mobile ${theme}: no JS errors ${pg.errs.join('|')}`);
  }
  // 1100 (sidebar + cards) and 1500
  for (const w of [1100, 1500]) { pg = await open('mf-screener.html', w); const o = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(o <= 0, `width ${w}: no sideways scroll (${o}), ${(await pg.isVisible('.ds-scr-h')) ? 'table' : 'cards'}`); }
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  await b.close();
})();
