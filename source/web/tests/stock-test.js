const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (url, w = 1280, theme = 'light') => { const pg = await (await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme })).newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); await pg.goto(base + url); await pg.waitForTimeout(700); return pg; };

  // 1. the real Reliance page is the one every stock link reaches
  let pg = await open('index.html'); await pg.click('#q'); await pg.fill('#q', 'reliance industries'); await pg.waitForTimeout(800);
  const rl = await pg.$$eval('#sl .ds-so', a => a.map(x => x.getAttribute('href'))); ok(rl[0] === 'stock-reliance-industries-ltd.html', 'Search "reliance industries": first result is the full Reliance page (' + rl[0] + ')');
  // 2. the full page
  pg = await open('stock-reliance-industries-ltd.html');
  ok(await pg.isVisible('#chart') && /1,334/.test(await pg.textContent('.price')), 'Reliance: chart and price are there (' + (await pg.textContent('.price')).trim().slice(0, 20) + ')');
  ok(pg.errs.length === 0, 'Reliance: no JS errors ' + pg.errs.join('|'));
  const hrefs = await pg.$$eval('.tabs a, #tabbar a', a => a.map(x => x.getAttribute('href')));
  ok(hrefs.includes('stock-reliance-industries-ltd-technicals.html') && hrefs.includes('stock-reliance-industries-ltd-fno.html'), 'Reliance: tab links use the site names (' + hrefs.slice(0, 5) + ')');
  const crumbs = await pg.$$eval('.topcr a', a => a.map(x => x.getAttribute('href')));
  ok(crumbs[0] === 'index.html' && crumbs[1] === 'stock.html', 'Reliance: breadcrumb goes Home -> index.html, Stocks -> stock.html (' + crumbs + ')');
  await pg.click('.tabs a:has-text("Technicals")'); await pg.waitForLoadState(); await pg.waitForTimeout(500);
  ok(/technicals\.html$/.test(pg.url()), 'Reliance: Technicals tab opens its page');
  ok(await pg.isVisible('h1') && /Technical/.test(await pg.textContent('h1')), 'Reliance technicals: H1 ' + (await pg.textContent('h1')).trim());
  await pg.click('.tabs a:has-text("Overview")'); await pg.waitForLoadState(); ok(/stock-reliance-industries-ltd\.html$/.test(pg.url()), 'Reliance: Overview tab comes back');
  // search + theme on the page
  await pg.click('#q'); await pg.waitForTimeout(300); await pg.click('#sm .ds-chips button:has-text("Stocks")'); await pg.fill('#q', 'infosys'); await pg.waitForTimeout(700);
  const sr = await pg.$$eval('#sl .ds-so', a => a.map(x => x.getAttribute('href')));
  ok(sr.length > 0 && sr.every(h => !/^\.\./.test(h)) && sr.some(h => /infosys/.test(h)), 'Reliance: search results link to site pages (' + sr.slice(0, 2) + ')');
  await pg.keyboard.press('Escape'); await pg.keyboard.press('Escape');
  const c0 = await pg.evaluate(() => getComputedStyle(document.body).backgroundColor); await pg.click('.ds-themebtn'); await pg.waitForTimeout(700);
  ok(c0 !== (await pg.evaluate(() => getComputedStyle(document.body).backgroundColor)) && pg.errs.length === 0, 'Reliance: theme toggle works with no errors');
  // F&O tab data
  pg = await open('stock-reliance-industries-ltd-fno.html'); ok(await pg.isVisible('.chain, #chain, table') && pg.errs.length === 0, 'Reliance F&O tab: option chain table renders, no errors');
  pg = await open('stock-reliance-industries-ltd-news.html'); ok(pg.errs.length === 0, 'Reliance news tab: no errors');
  pg = await open('stock-reliance-industries-ltd-events.html'); ok(pg.errs.length === 0, 'Reliance events tab: no errors');
  // mobile
  pg = await open('stock-reliance-industries-ltd.html', 390, 'dark'); await pg.click('#menubtn'); ok(await pg.isVisible('#menu') && (await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, 'Reliance mobile dark: menu opens, no sideways scroll');

  // 3. generic stock pages
  pg = await open('stock-tata-consultancy-serv-lt.html');
  ok(/Tata Consultancy Services/.test(await pg.textContent('h1')) && /2,693/.test(await pg.textContent('.ds-quote')), 'TCS: name and last close shown');
  ok(await pg.isVisible('.ds-rail form') && !(await pg.isVisible('.ds-only-m')), 'TCS desktop: rail form shown');
  const peers = await pg.$$eval('#peers tbody th a', a => a.map(x => x.textContent)); ok(peers.length === 6 && !peers.includes('Tata Consultancy Services'), 'TCS: six sector peers, not itself (' + peers.slice(0, 3) + ')');
  pg = await open('stock-tata-consultancy-services-ltd.html'); ok(/2,693/.test(await pg.textContent('.ds-quote')), 'TCS second slug shows the same snapshot');
  pg = await open('stock-sbi-etf-nifty-50.html'); ok(/not on this page yet/.test(await pg.textContent('#snapshot')) && !(await pg.$('.ds-quote')), 'ETF without data: honest empty state, no invented price');
  pg = await open('stock-hdfc-bank-ltd.html'); ok(/HDFCBANK/.test(await pg.textContent('.ds-tags')), 'HDFC Bank: symbol tag');
  for (const t of ['light', 'dark']) { pg = await open('stock-tata-consultancy-serv-lt.html', 390, t); const o = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(o <= 0 && (await pg.$$eval('[data-lead-card]', a => a.filter(e => e.offsetParent).length)) === 1, `TCS mobile ${t}: no sideways scroll, one visible lead card`); }
  pg = await open('stock-tata-consultancy-services-ltd-nse-option-chain.html');
  ok(/option chain/.test(await pg.textContent('h1')) && (await pg.$$eval('.ds-crumb a', a => a.map(x => x.textContent))).includes('Tata Consultancy Services'), 'Option chain: title and link back to the stock');
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  await b.close();
})();
