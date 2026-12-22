const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (w = 1280, theme = 'light') => { const pg = await (await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme })).newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) pg.errs.push(m.text()); }); await pg.goto(base + 'ipo-dashboard.html'); await pg.waitForSelector('#ipd.is-ready'); await pg.waitForTimeout(200); return pg; };
  const names = (pg) => pg.$$eval('.ds-ipd-r .ds-ipd-nm', a => a.map(x => x.textContent));
  let pg = await open();
  ok(!/GMP|grey market|kostak/i.test(await pg.evaluate(() => document.body.innerText)), 'page has no GMP, grey market or kostak text');
  ok(pg.errs.length === 0, 'load: no JS errors ' + pg.errs.join('|'));
  ok(JSON.stringify(await pg.$$eval('[data-k]', a => a.map(x => x.textContent))) === '["4","2","2","3"]', 'summary strip: 4 open, 2 upcoming, 2 closing today, 3 at 10x or more');
  ok(JSON.stringify(await pg.$$eval('[data-count]', a => a.map(x => x.textContent))) === '["4","2","1","1","8"]', 'tab counts 4 / 2 / 1 / 1 / 8');
  let n = await names(pg); ok(n.length === 4 && n[0] === 'ApexAero Components', 'Open now lists 4, highest subscription first (' + n[0] + ')');
  await pg.click('#ipd-t-upcoming'); n = await names(pg); ok(n.length === 2 && n[0] === 'SuryaSolar EPC Ltd', 'Upcoming: 2, opening soonest first');
  ok((await pg.$eval('#ipd-t-upcoming', e => e.getAttribute('aria-selected'))) === 'true' && (await pg.$eval('#ipd-t-open', e => e.tabIndex)) === -1, 'tabs: aria-selected and roving tabindex');
  await pg.focus('#ipd-t-upcoming'); await pg.keyboard.press('ArrowRight'); ok((await names(pg))[0] === 'VedaBio Pharma Ltd', 'keyboard: ArrowRight moves to Allotment out');
  await pg.click('#ipd-t-all'); ok((await names(pg)).length === 8, 'All IPOs: 8');
  await pg.click('[data-chips="ipd-seg"] [data-v="SME"]'); n = await names(pg); ok(n.length === 3 && n.every(x => /ApexAero|MetroMed|KisanDrone/.test(x)), 'segment SME: ' + n.join(', '));
  await pg.click('[data-chips="ipd-seg"] [data-v="all"]');
  await pg.click('[data-chip=closing]'); n = await names(pg); ok(n.length === 2, 'Closing today: 2 (' + n.join(', ') + ')'); await pg.click('[data-chip=closing]');
  await pg.click('[data-chip=high]'); ok((await names(pg)).length === 5, 'Subscribed 10x or more: 5 across all (' + (await names(pg)).join(', ') + ')'); await pg.click('[data-chip=high]');
  await pg.fill('#ipd-q', 'solar'); await pg.waitForTimeout(300); n = await names(pg); ok(n.length === 1 && /SuryaSolar/.test(n[0]), 'search "solar"');
  await pg.fill('#ipd-q', 'zzzz'); await pg.waitForTimeout(300); ok(await pg.isVisible('#ipd-empty') && !(await pg.isVisible('.ds-ipd-res')), 'empty state when nothing matches');
  await pg.click('#ipd-empty-clear'); await pg.waitForTimeout(200); ok((await names(pg)).length === 8, 'clear filters restores the list');
  await pg.click('#ipd-t-open'); await pg.click('.ds-ipd-hc .ds-scr-sb[data-sort=min]'); const mins = await pg.$$eval('.ds-ipd-c-price small', a => a.map(x => parseInt(x.textContent.replace(/[^\d]/g, '').slice(0, 6)))); ok(await pg.$eval('.ds-ipd-hc:has([data-sort=min])', e => e.getAttribute('aria-sort')) === 'ascending', 'header sort sets aria-sort');
  // drawer
  await pg.click('#ipd-t-open'); await pg.click('.ds-ipd-nm >> nth=0'); await pg.waitForTimeout(350); ok(await pg.isVisible('#ipd-drawer') && (await pg.textContent('#ipd-dr-t')).length > 3, 'drawer opens with the IPO name');
  ok(await pg.evaluate(() => document.activeElement.closest('#ipd-drawer') !== null), 'drawer: focus moves inside');
  ok((await pg.$$eval('.ds-ipd-tl li', a => a.length)) === 5 && (await pg.$$eval('.ds-ipd-pr', a => a.length)) >= 5, 'drawer: 5 key dates, subscription and valuation bars');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(350); ok(!(await pg.isVisible('#ipd-drawer')) && (await pg.evaluate(() => document.activeElement.classList.contains('ds-ipd-nm'))), 'drawer: Esc closes and focus returns to the IPO name');
  // allotment helper
  await pg.click('a[data-allot]'); await pg.waitForTimeout(300); ok(await pg.isVisible('#ipd-modal'), 'allotment helper opens');
  await pg.fill('#ipd-pan', 'abc123'); await pg.click('#ipd-al-go'); ok(/does not look right/.test(await pg.textContent('#ipd-al-out')), 'bad PAN is rejected');
  await pg.fill('#ipd-pan', 'abcde1234f'); ok((await pg.inputValue('#ipd-pan')) === 'ABCDE1234F', 'PAN is upper-cased'); await pg.click('#ipd-al-go');
  ok(/KFin Technologies/.test(await pg.textContent('#ipd-al-out')) && (await pg.getAttribute('#ipd-al-out a', 'href')).startsWith('https://ipostatus.kfintech.com'), 'valid PAN shows the registrar link');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); ok(!(await pg.isVisible('#ipd-modal')), 'allotment helper: Esc closes');
  // calculators
  await pg.selectOption('#ipd-lot-ipo', 'nexagrid'); await pg.fill('#ipd-lots', '3'); await pg.waitForTimeout(150);
  ok((await pg.textContent('[data-o=shares]')) === '105' && (await pg.textContent('[data-o=amount]')) === '₹44,625' && /Retail/.test(await pg.textContent('[data-o=cat]')), 'lots: 3 lots of NexaGrid = 105 shares, ₹44,625, retail');
  await pg.fill('#ipd-lots', '14'); await pg.waitForTimeout(150); ok(/sNII/.test(await pg.textContent('[data-o=cat]')), 'lots: 14 lots (₹2,08,250) is sNII');
  await pg.click('#ipd-ct-gain'); await pg.selectOption('#ipd-gain-ipo', 'nexagrid'); await pg.fill('#ipd-pct', '20'); await pg.waitForTimeout(150);
  ok((await pg.textContent('[data-o=lp]')) === '₹510' && (await pg.textContent('[data-o=gross]')) === '+₹2,975' && (await pg.textContent('[data-o=net]')) === '+₹2,380', 'gain: +20% on 425 = ₹510, ₹2,975 per lot, ₹2,380 after tax');
  await pg.fill('#ipd-pct', '-10'); await pg.waitForTimeout(150); ok((await pg.textContent('[data-o=gross]')) === '-₹1,488' && (await pg.textContent('[data-o=net]')) === '-₹1,488', 'gain: a loss is not taxed (' + (await pg.textContent('[data-o=net]')) + ')');
  // alert
  await pg.fill('#ipd-alert-in', '12345'); await pg.click('#ipd-alert button'); ok(/valid|10-digit/.test(await pg.textContent('#ipd-alert-msg')), 'alert form rejects a bad contact');
  await pg.fill('#ipd-alert-in', '+91 98765 43210'); await pg.click('#ipd-alert button'); ok(/on the list/.test(await pg.textContent('#ipd-alert-msg')), 'alert form accepts a mobile number');
  // upcoming alert toggle
  await pg.click('#ipd-t-upcoming'); await pg.click('[data-alert=suryasolar]'); ok((await pg.$eval('[data-alert=suryasolar]', e => e.getAttribute('aria-pressed'))) === 'true', 'Set alert toggles on and stays pressed');
  // quick links, calendar, tracker
  await pg.click('[data-seg="SME"]'); await pg.waitForTimeout(200); ok((await names(pg)).length === 3 && (await pg.$eval('#ipd-t-all', e => e.getAttribute('aria-selected'))) === 'true', 'SME quick link filters the dashboard');
  ok((await pg.$$eval('.ds-ipd-day', a => a.length)) >= 5, 'calendar shows the days with events');
  ok((await pg.$$eval('#ipd-perf tr', a => a.length)) === 6 && /\+47\.1%/.test(await pg.textContent('#ipd-perf tr')), 'tracker: 6 rows, KisanDrone +47.1%');
  ok(pg.errs.length === 0, 'desktop flow: no JS errors ' + pg.errs.join('|'));
  // cards toggle
  pg = await open(); await pg.click('[data-chips="ipd-view"] [data-v="cards"]'); ok(await pg.$eval('.ds-ipd-res', e => e.classList.contains('is-cards')) && !(await pg.isVisible('.ds-ipd-h')), 'Cards view works on a wide screen');

  // v2 redesign checks
  pg = await open();
  ok(await pg.isVisible('.ds-ipd-r >> nth=0') && (await pg.$eval('.ds-ipd-r', e => e.getBoundingClientRect().top)) < 900, 'first IPO row is visible without scrolling past the fold at 1280x900');
  await pg.click('[data-kpi=upcoming]'); await pg.waitForTimeout(300); ok((await names(pg)).length === 2 && (await pg.$eval('#ipd-t-upcoming', e => e.getAttribute('aria-selected'))) === 'true' && (await pg.$eval('[data-kpi=upcoming]', e => e.getAttribute('aria-pressed'))) === 'true', 'KPI tile Upcoming filters the list and shows pressed');
  await pg.click('[data-kpi=closing]'); await pg.waitForTimeout(300); n = await names(pg); ok(n.length === 2 && (await pg.$eval('[data-chip=closing]', e => e.getAttribute('aria-pressed'))) === 'true', 'KPI tile Closing today: 2 IPOs and the chip is on');
  await pg.click('[data-kpi=high]'); await pg.waitForTimeout(300); ok((await names(pg)).length === 3 && (await pg.$eval('[data-chip=closing]', e => e.getAttribute('aria-pressed'))) === 'false', 'KPI tile 10x or more: 3 open IPOs, closing chip cleared');
  await pg.click('[data-kpi=open]'); await pg.waitForTimeout(300); ok((await names(pg)).length === 4, 'KPI tile Open now resets to 4');
  ok((await pg.$$eval('.ds-ipd-day', a => a.length)) === 7 && (await pg.$$eval('.ds-ipd-day.is-off', a => a.length)) === 2, 'calendar shows 7 days, 2 weekend days muted');
  const cb = await pg.$eval('#ipd-cal', e => { const r = e.getBoundingClientRect(), p = e.parentElement.getBoundingClientRect(); return [r.right, p.right, e.scrollWidth - e.clientWidth]; }); ok(cb[0] <= cb[1] + 1 && cb[2] <= 0, 'calendar fits its container (no sideways scroll)');
  await pg.click('.ds-ipd-r >> nth=0', { position: { x: 400, y: 20 } }); await pg.waitForTimeout(300); ok(await pg.isVisible('#ipd-drawer') && /ApexAero/.test(await pg.textContent('#ipd-dr-t')), 'clicking a table row opens its detail panel');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  ok((await pg.$$eval('.ds-ipd-sort option', a => a.map(x => x.textContent.length))).every(l => l <= 16), 'sort labels are short enough not to truncate');
  const tw = await pg.$eval('.ds-ipd-r', e => e.scrollWidth - e.clientWidth); ok(tw <= 0, 'table row has no horizontal overflow at 1280');
  ok(!/\bsample\b/i.test(await pg.$eval('.ds-ipd-hc.ds-ipd-c-act', e => e.textContent)) && (await pg.$eval('.ds-ipd-hc.ds-ipd-c-act .ds-sr', e => e.textContent)) === 'Action', 'actions column has a screen-reader header');
  for (const w of [1100, 820]) { const p2 = await open(w); ok(await p2.$eval('.ds-ipd-res', e => e.classList.contains('is-cards')) && !(await p2.isVisible('.ds-ipd-h')) && (await p2.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `width ${w}: cards, no overflow`); }
  { const p3 = await open(390); const hs = await p3.$$eval('.ds-ipd-res .ds-ipd-r:first-child .ds-btn, .ds-ipd-res .ds-ipd-r:first-child .ds-ipd-dl', a => a.map(x => Math.round(x.getBoundingClientRect().height))); ok(hs.length === 2 && hs.every(h => h >= 44), 'mobile card Apply and Details are 44px tall (' + hs + ')');
    const kp = await p3.$$eval('.ds-ipd-kp', a => a.map(x => Math.round(x.getBoundingClientRect().height))); ok(kp.length === 4 && kp.every(h => h >= 44), 'KPI tiles are tap sized');
    const top = await p3.$eval('.ds-ipd-r', e => e.getBoundingClientRect().top); ok(top < 1000, 'mobile: first card starts above 1000px (' + Math.round(top) + ')'); }
  // mobile
  for (const theme of ['light', 'dark']) { pg = await open(390, theme); ok((await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0 && !(await pg.isVisible('.ds-ipd-h')) && !(await pg.isVisible('.ds-ipd-vw')), `mobile ${theme}: cards, no sideways scroll, no view toggle`);
    await pg.click('.ds-ipd-nm >> nth=0'); await pg.waitForTimeout(350); const box = await pg.$eval('#ipd-drawer', e => { const r = e.getBoundingClientRect(); return [r.width, innerWidth]; }); ok(box[0] === box[1], `mobile ${theme}: drawer fills the width`);
    await pg.keyboard.press('Escape'); ok(pg.errs.length === 0, `mobile ${theme}: no JS errors`); }
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); await b.close();
})();
