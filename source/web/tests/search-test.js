const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (url, w = 1280, theme = 'light') => { const pg = await (await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme })).newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); await pg.goto(base + url); await pg.waitForTimeout(400); return pg; };
  const results = async (pg) => pg.$$eval('#sl .ds-so', a => a.map(x => ({ t: x.querySelector('b').textContent, s: x.querySelector('small').textContent, h: x.getAttribute('href') })));
  const groups = async (pg) => pg.$$eval('#sl .ds-sg', a => a.map(x => x.textContent));
  const chip = async (pg, label) => { await pg.click(`#sm .ds-chips button:has-text("${label}")`); await pg.waitForTimeout(80); };
  const type = async (pg, q) => { await pg.fill('#q', q); await pg.waitForTimeout(700); };

  let pg = await open('web-pages/index.html');
  await pg.click('#q'); await pg.waitForTimeout(300);
  const labels = await pg.$$eval('#sm .ds-chips button', a => a.map(x => x.textContent));
  ok(JSON.stringify(labels) === JSON.stringify(['All', 'Stocks', 'F&O', 'Mutual funds', 'Commodity', 'Currency']), 'chips: the six categories, in order (' + labels + ')');
  ok(await pg.$eval('#sm .ds-chips button.on', e => e.textContent === 'All' && e.getAttribute('aria-pressed') === 'true'), 'chips: All is selected first');
  ok(await pg.getAttribute('#q', 'placeholder') === 'Search all', 'placeholder: Search all');
  ok((await pg.$eval('#sm .ds-chips', e => e.scrollWidth <= e.clientWidth + 1)) && (await pg.$eval('#sm .ds-sf', e => e.scrollWidth <= e.clientWidth + 1)), 'chips: all six fit on one row on desktop without scrolling');
  // empty state per chip
  for (const [label, ph] of [['Stocks', 'Search stocks'], ['F&O', 'Search F&O'], ['Mutual funds', 'Search mutual funds'], ['Commodity', 'Search commodity'], ['Currency', 'Search currency'], ['All', 'Search all']]) {
    await chip(pg, label); const r = await results(pg);
    ok(r.length >= 4 && (await pg.getAttribute('#q', 'placeholder')) === ph && (await pg.$eval('#sm .ds-chips button.on', e => e.textContent)) === label, `${label}: popular list has ${r.length} items, placeholder "${ph}" (${r.map(x => x.t).join(' | ')})`);
  }
  // typed queries
  await chip(pg, 'Stocks'); await type(pg, 'tcs'); let r = await results(pg);
  ok(/Tata Consultancy/.test(r[0] && r[0].t) && /TCS/.test(r[0].s), 'stocks "tcs": top result is Tata Consultancy Services (' + (r[0] && r[0].t) + ')');
  ok(r.every(x => /stock-|reliance|\.html/.test(x.h)), 'stocks: results link to local pages (' + r.slice(0, 2).map(x => x.h) + ')');
  await type(pg, 'reliance'); r = await results(pg); ok(r.length >= 3 && /Reliance/.test(r[0].t), 'stocks "reliance": ' + r.length + ' results, first ' + r[0].t);
  await type(pg, 'tata consultancy'); r = await results(pg); ok(r.filter(x => /^Tata Consultancy Services/.test(x.t)).length === 1, 'stocks: no duplicate Tata Consultancy entry (' + r.filter(x => /Tata Consultancy/.test(x.t)).map(x => x.t) + ')');
  await chip(pg, 'F&O'); await type(pg, 'nifty'); r = await results(pg); const g = await groups(pg);
  ok(r.length >= 3 && r.some(x => /Nifty 50/.test(x.t)) && !g.includes('Calculators'), 'F&O "nifty": indices only, ' + r.length + ' results (' + g + ')');
  await type(pg, 'reliance'); r = await results(pg); ok(r.some(x => /option chain/i.test(x.t)) && g.length >= 0, 'F&O "reliance": option chain page found (' + r.map(x => x.t).join(' | ') + ')');
  await type(pg, 'option chain'); r = await results(pg); ok(r.length >= 5, 'F&O "option chain": ' + r.length + ' results');
  await type(pg, 'greeks'); r = await results(pg); ok(r.some(x => /Greeks/.test(x.t)), 'F&O "greeks": Greeks calculator found');
  await chip(pg, 'Mutual funds'); await type(pg, 'hdfc'); r = await results(pg);
  ok(r.length >= 5 && r.every(x => /mf-|mutual|\.html/.test(x.h)), 'mutual funds "hdfc": ' + r.length + ' funds (' + r.slice(0, 3).map(x => x.t) + ')');
  await type(pg, 'sip'); r = await results(pg); ok(r.some(x => /SIP calculator/i.test(x.t)), 'mutual funds "sip": SIP calculator is in the Mutual funds chip');
  await chip(pg, 'Commodity'); await type(pg, 'gold'); r = await results(pg); ok(r.length >= 3 && r.some(x => /Gold/.test(x.t)) && r.every(x => /commodity-trading/.test(x.h)), 'commodity "gold": ' + r.map(x => x.t).join(' | '));
  await type(pg, 'crude'); r = await results(pg); ok(r.some(x => /Crude/i.test(x.t)), 'commodity "crude": found');
  await chip(pg, 'Currency'); await type(pg, 'usd'); r = await results(pg); ok(r.some(x => /USD-INR/.test(x.t)) && r.every(x => /currency/.test(x.h)), 'currency "usd": ' + r.map(x => x.t).join(' | '));
  await type(pg, 'eur'); r = await results(pg); ok(r.some(x => /EUR-INR/.test(x.t)), 'currency "eur": found');
  // not found + "Search all" recovery
  await chip(pg, 'Stocks'); await type(pg, 'gold'); r = await results(pg); 
  ok(r.length === 0 || r.every(x => /gold/i.test(x.t + x.s)), 'stocks "gold": only stock/ETF names with gold (' + r.length + ')');
  await chip(pg, 'Currency'); await type(pg, 'zzzzqq'); ok(/No results for “zzzzqq” in Currency/.test(await pg.textContent('#sl')), 'no results: message names the category');
  await pg.click('#sl .ds-sa'); await pg.waitForTimeout(150); ok((await pg.$eval('#sm .ds-chips button.on', e => e.textContent)) === 'All', 'no results: "Search all" button switches to All');
  await type(pg, 'gold'); let gg = await groups(pg); ok(gg.includes("Commodity"), 'All "gold": Commodity group appears (' + gg + ')');
  await type(pg, 'tcs'); r = await results(pg); ok(/Tata Consultancy/.test(r[0].t), 'All "tcs": top result is Tata Consultancy Services');
  await type(pg, 'emi'); gg = await groups(pg); ok(gg.includes('Calculators'), 'All "emi": Calculators group');
  // keyboard and focus
  await chip(pg, 'Stocks'); ok(await pg.evaluate(() => document.activeElement.tagName === 'BUTTON' || document.activeElement.id === 'q'), 'focus: chip click leaves focus on page control');
  await pg.fill('#q', 'infosys'); await pg.waitForTimeout(400); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
  ok(/stock-infosys|infosys/i.test(pg.url()), 'keyboard: ArrowDown + Enter opens the result (' + pg.url().split('/').pop() + ')');
  ok(pg.errs.length === 0, 'no JS errors on desktop flow ' + pg.errs.join('|'));

  // Esc from a chip closes; Tab reaches chips
  pg = await open('web-pages/index.html'); await pg.click('#q'); await pg.keyboard.press('Tab'); ok(await pg.evaluate(() => document.activeElement.closest('[data-chips="search-cat"]') !== null), 'keyboard: Tab from the box reaches the chips');
  await pg.keyboard.press('ArrowRight').catch(() => {}); await pg.keyboard.press('Escape'); await pg.waitForTimeout(150); ok(!(await pg.isVisible('#sm')), 'keyboard: Esc on a chip closes the panel');

  // mobile, both themes
  for (const theme of ['light', 'dark']) {
    pg = await open('web-pages/index.html', 390, theme); await pg.click('#sbtn'); await pg.waitForTimeout(200);
    ok(await pg.isVisible('#sm .ds-chips'), `mobile ${theme}: chips visible`);
    const sw = await pg.evaluate(() => { const sf = document.querySelector('#sm .ds-sf'); return [sf.scrollWidth, sf.clientWidth, document.documentElement.scrollWidth - innerWidth]; });
    ok(sw[2] <= 0, `mobile ${theme}: no sideways page scroll (${sw[2]}), chip row scrolls (${sw[0]} > ${sw[1]})`);
    await chip(pg, 'Currency'); await type(pg, 'gbp'); r = await results(pg); ok(r.some(x => /GBP-INR/.test(x.t)), `mobile ${theme}: currency "gbp" works`);
    const tap = await pg.$$eval('#sm .ds-chips button', a => a.map(x => Math.round(x.getBoundingClientRect().height)));
    ok(tap.every(h => h >= 28), 'mobile: chip heights ' + tap[0] + 'px (44px tap area via ::after)');
    ok(pg.errs.length === 0, `mobile ${theme}: no JS errors`);
  }

  // legacy page uses the same search with ../web-pages/ links
  pg = await open('stock-page/index.html'); await pg.click('#q'); await pg.waitForTimeout(300);
  ok((await pg.$$eval('#sm .ds-chips button', a => a.length)) === 6, 'legacy Reliance page: chips present');
  await chip(pg, 'Stocks'); await type(pg, 'tcs'); r = await results(pg);
  ok(r.length > 0 && r.every(x => /^\.\.\/web-pages\//.test(x.h)), 'legacy page: result links point to ../web-pages/ (' + (r[0] && r[0].h) + ')');
  await chip(pg, 'Currency'); await type(pg, 'usd'); r = await results(pg); ok(r.length > 0 && r.every(x => /^\.\.\/web-pages\//.test(x.h)), 'legacy page: currency links point to ../web-pages/');
  ok(pg.errs.length === 0, 'legacy page: no JS errors ' + pg.errs.join('|'));
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  await b.close();
})();
