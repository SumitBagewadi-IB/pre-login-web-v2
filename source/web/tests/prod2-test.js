/* Playwright checks for the batch-2 product pages: bonds, stock-sip, margin-trading-facility, mobile-app, ibt-protrade
   (js/prod2.js, css/prod2.css, class prefix ds-p2-).
   Run:  export NODE_PATH=<folder with playwright-core>/node_modules CHROME=<chromium or headless shell>
         python3 ../build.py  (first)   then   node prod2-test.js [bonds|sip|mtf|app|ibt]  */
const { chromium } = require('playwright-core');
const path = require('path');
const base = 'file://' + path.resolve(__dirname, '..', '..', '..', 'web-pages') + '/';
const want = process.argv[2] || 'all';
let fails = 0, passes = 0;
const ok = (c, m) => { if (c) passes++; else fails++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  const open = async (url, o = {}) => {
    const ctx = await b.newContext({ viewport: { width: o.w || 1280, height: o.h || 900 }, colorScheme: o.theme || 'light', locale: 'en-IN', reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    pg.errs = [];
    pg.on('pageerror', e => pg.errs.push(e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource|net::/.test(m.text())) pg.errs.push(m.text()); });
    await pg.goto(base + url);
    await pg.waitForTimeout(250);
    return pg;
  };
  const txt = (pg, s) => pg.$eval(s, e => e.textContent.replace(/\s+/g, ' ').trim());
  const n = (pg, s) => pg.$$eval(s, a => a.length);
  const vis = (pg, s) => pg.$$eval(s, a => a.filter(e => !e.hidden && e.offsetParent !== null).length);
  const chip = (pg, g, v) => pg.click(`[data-chips="${g}"] button[data-v="${v}"]`);
  const pressed = (pg, g) => pg.$eval(`[data-chips="${g}"] [aria-pressed="true"]`, e => e.dataset.v);
  const out = (pg, root, k) => txt(pg, `[data-p2="${root}"] [data-out="${k}"]`);
  const setNum = async (pg, id, v) => { await pg.fill('#' + id, String(v)); await pg.dispatchEvent('#' + id, 'blur'); await pg.waitForTimeout(60); };
  const common = async (pg, name) => {
    ok(await n(pg, 'h1') === 1, name + ': one H1');
    ok(pg.errs.length === 0, name + ': no script errors ' + pg.errs.join('|'));
    ok(await n(pg, '.ds-crumb') === 1, name + ': breadcrumb');
    ok(await n(pg, 'script[type="application/ld+json"]') >= 2, name + ': FAQ and breadcrumb JSON-LD');
    ok(!/smart\s*basket/i.test(await pg.content()), name + ': no Smart Basket');
    ok(await n(pg, '.ds-band') === 1, name + ': CTA band');
    ok(await n(pg, '.ds-faq details') >= 11, name + ': FAQ items (' + await n(pg, '.ds-faq details') + ')');
    const first = pg.locator('.ds-faq details summary').first();
    await first.click(); ok(await pg.$eval('.ds-faq details', d => d.open), name + ': FAQ opens on click');
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, name + ': no sideways scroll at 1280');
    const ids = await pg.$$eval('[id]', a => a.map(e => e.id)); ok(new Set(ids).size === ids.length, name + ': unique ids');
  };
  const leadForm = async (pg, name) => {
    const f = pg.locator('form[data-lead]').first();
    await f.locator('input[name=mobile]').fill('12345'); await f.locator('button[type=submit]').click();
    ok(/valid 10-digit/.test(await f.locator('.ds-msg').textContent()), name + ': lead form rejects a bad number');
    ok(await f.locator('.ds-in.err').count() === 1, name + ': field outlined on error');
  };

  /* ============================================================ BONDS */
  if (want === 'all' || want === 'bonds') {
    console.log('\n== Bonds');
    let pg = await open('bonds.html');
    await common(pg, 'bonds'); await leadForm(pg, 'bonds');
    ok(await n(pg, '[data-p2="filter"] [data-p2i]') === 7, 'bonds: seven bond types');
    await chip(pg, 'bd-kind', 'co');
    ok(await vis(pg, '[data-p2="filter"] [data-p2i]') === 2 && await txt(pg, '[data-p2n]') === '2', 'bonds: Companies chip shows 2 types');
    await chip(pg, 'bd-kind', 'all'); await pg.fill('#bd-q', 'gold');
    ok(await vis(pg, '[data-p2="filter"] [data-p2i]') === 1, 'bonds: search "gold" shows Sovereign Gold Bonds');
    await pg.fill('#bd-q', 'zzzz');
    ok(await vis(pg, '[data-p2="filter"] [data-p2i]') === 0 && await pg.$eval('[data-p2e]', e => !e.hidden), 'bonds: empty state shows for no match');
    await pg.fill('#bd-q', '');
    ok(await vis(pg, '[data-p2="filter"] [data-p2i]') === 7, 'bonds: clearing search restores all');
    // calculator: live page example is 6% on 10,000 for 10 years
    ok(await out(pg, 'bond', 'cpy') === '₹600', 'bonds calc: ₹600 a year (' + await out(pg, 'bond', 'cpy') + ')');
    ok(await out(pg, 'bond', 'tot') === '₹6,000' && await out(pg, 'bond', 'ytm') === '6.00%', 'bonds calc: ₹6,000 interest, 6.00% yield at par');
    await setNum(pg, 'bd-px', 90);
    const y90 = parseFloat(await out(pg, 'bond', 'ytm'));
    ok(await out(pg, 'bond', 'pay') === '₹9,000' && y90 > 6.5 && y90 < 7.5, 'bonds calc: price 90 pays ₹9,000, yield above coupon (' + y90 + ')');
    await setNum(pg, 'bd-px', 110);
    ok(parseFloat(await out(pg, 'bond', 'ytm')) < 6, 'bonds calc: price 110 gives a yield below the coupon');
    await setNum(pg, 'bd-px', 100);
    await chip(pg, 'bd-freq', '2');
    ok(await n(pg, '[data-out=sched] tr') === 20, 'bonds calc: twice a year gives 20 payments (' + await n(pg, '[data-out=sched] tr') + ')');
    ok(await out(pg, 'bond', 'cpy') === '₹600', 'bonds calc: annual interest unchanged when paid twice a year');
    await chip(pg, 'bd-freq', '1'); await setNum(pg, 'bd-yrs', 5);
    ok(await n(pg, '[data-out=sched] tr') === 5 && await out(pg, 'bond', 'tot') === '₹3,000', 'bonds calc: 5 years gives 5 payments and ₹3,000');
    await pg.click('.ds-p2-sched summary'); ok(await pg.$eval('.ds-p2-sched', d => d.open), 'bonds calc: schedule opens');
    await pg.close();
    pg = await open('bonds.html', { w: 390, theme: 'dark' });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'bonds: no sideways scroll at 390 dark');
    ok(pg.errs.length === 0, 'bonds: no script errors at 390 ' + pg.errs.join('|'));
    await pg.close();
  }

  /* ============================================================ STOCK SIP */
  if (want === 'all' || want === 'sip') {
    console.log('\n== Stock SIP');
    let pg = await open('stock-sip.html');
    await common(pg, 'stock-sip'); await leadForm(pg, 'stock-sip');
    ok(await out(pg, 'sip', 'inv') === '₹6,00,000' && await out(pg, 'sip', 'cnt') === '120', 'estimator: ₹5,000 monthly for 10 years invests ₹6,00,000 in 120 purchases');
    const v0 = await pg.$eval('[data-p2="sip"] [data-out=val]', e => parseInt(e.textContent.replace(/[^0-9]/g, ''), 10));
    ok(v0 > 1100000 && v0 < 1130000, 'estimator: 12% a year gives about ₹11.2 lakh (' + v0 + ')');
    await chip(pg, 'ss-freq', '52');
    ok(await out(pg, 'sip', 'cnt') === '520' && await out(pg, 'sip', 'inv') === '₹26,00,000', 'estimator: weekly gives 520 purchases');
    await chip(pg, 'ss-freq', '12'); await setNum(pg, 'ss-ret', 1);
    ok(await pg.$eval('[data-p2="sip"] [data-out=gain]', e => parseInt(e.textContent.replace(/[^0-9]/g, ''), 10)) < 100000, 'estimator: 1% return gives a small gain');
    await setNum(pg, 'ss-ret', 12); await setNum(pg, 'ss-step', 10);
    const inv10 = await pg.$eval('[data-p2="sip"] [data-out=inv]', e => parseInt(e.textContent.replace(/[^0-9]/g, ''), 10));
    ok(inv10 > 600000, 'estimator: 10% yearly step-up raises the amount invested (' + inv10 + ')');
    await setNum(pg, 'ss-step', 0); await pg.fill('#ss-yrs', '1'); await pg.dispatchEvent('#ss-yrs', 'blur');
    ok(await out(pg, 'sip', 'inv') === '₹60,000', 'estimator: 1 year invests ₹60,000');
    // slider moves the number
    await pg.$eval('input[data-for=ss-amt]', e => { e.value = 10000; e.dispatchEvent(new Event('input', { bubbles: true })); });
    ok(await out(pg, 'sip', 'inv') === '₹1,20,000', 'estimator: slider to ₹10,000 updates the result');
    // price averaging
    ok(await n(pg, '[data-p2="rca"] [data-out=rows] tr') === 6, 'averaging: six rows');
    ok(await out(pg, 'rca', 'inv') === '₹30,000' && await out(pg, 'rca', 'avg') === '₹95.61' && await out(pg, 'rca', 'pavg') === '₹96.67', 'averaging: amount based gives ₹95.61 against ₹96.67');
    await chip(pg, 'rc-mode', 'qty');
    ok(await out(pg, 'rca', 'sh') === '300.00' && await out(pg, 'rca', 'avg') === '₹96.67', 'averaging: quantity based buys 300 shares at ₹96.67');
    ok(await pressed(pg, 'rc-mode') === 'qty', 'averaging: chip shows pressed state');
    ok(await n(pg, 'table') >= 2, 'comparison table present');
    await pg.close();
    pg = await open('stock-sip.html', { w: 390, theme: 'dark' });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'stock-sip: no sideways scroll at 390 dark');
    await pg.close();
  }

  /* ============================================================ MTF */
  if (want === 'all' || want === 'mtf') {
    console.log('\n== MTF');
    let pg = await open('margin-trading-facility.html');
    await common(pg, 'mtf'); await leadForm(pg, 'mtf');
    ok(await out(pg, 'mtf', 'pay') === '₹25,000' && await out(pg, 'mtf', 'fund') === '₹75,000' && await out(pg, 'mtf', 'lev') === '4.0x', 'estimator: ₹1,00,000 at 25% margin is ₹25,000 + ₹75,000, 4.0x');
    ok(await out(pg, 'mtf', 'ipd') === '₹28.77', 'estimator: 14% on ₹75,000 is ₹28.77 a day (' + await out(pg, 'mtf', 'ipd') + ')');
    ok(await out(pg, 'mtf', 'int') === '₹863.01', 'estimator: 30 days of interest is ₹863.01');
    ok(await pg.$eval('[data-p2="mtf"] [data-out=net]', e => e.classList.contains('ds-pos')), 'estimator: a gain after interest is coloured as a change');
    await chip(pg, 'mt-dir', 'down');
    ok(await pg.$eval('[data-p2="mtf"] [data-out=net]', e => e.classList.contains('ds-neg')) && /^-/.test(await out(pg, 'mtf', 'net')), 'estimator: a fall gives a negative result');
    ok(/falls 5%/.test(await out(pg, 'mtf', 'scen')), 'estimator: scenario heading follows the direction');
    await setNum(pg, 'mt-mar', 50);
    ok(await out(pg, 'mtf', 'pay') === '₹50,000' && await out(pg, 'mtf', 'lev') === '2.0x', 'estimator: 50% margin means 2.0x');
    await setNum(pg, 'mt-mar', 100);
    ok(await out(pg, 'mtf', 'ipd') === '₹0.00' && /no loan|No loan/i.test(await out(pg, 'mtf', 'be')), 'estimator: 100% margin has no interest');
    await setNum(pg, 'mt-mar', 10);
    ok(await out(pg, 'mtf', 'lev') === '4.0x', 'estimator: margin below 25% is held at 25% (4x cap)');
    // eligibility, from the real snapshot
    ok(/912 stocks match/.test(await txt(pg, '[data-p2="elig"] .ds-note')) && /855 of 912/.test(await out(pg, 'elig', 'elcount')), 'eligibility: 912 stocks, 855 eligible');
    ok(await n(pg, '[data-p2-list] li') === 8, 'eligibility: first page shows 8');
    await pg.click('[data-p2-more]'); ok(await n(pg, '[data-p2-list] li') === 16, 'eligibility: Show more adds 8');
    await pg.fill('#el-q', 'reliance');
    ok(await n(pg, '[data-p2-list] li') >= 1 && /Reliance Industries/.test(await txt(pg, '[data-p2-list] li')), 'eligibility: search finds Reliance Industries');
    ok(/MTF eligible/.test(await txt(pg, '[data-p2-list] li')) && await pg.$eval('[data-p2-list] li a', a => /^stock-reliance/.test(a.getAttribute('href'))), 'eligibility: row says eligible and links to the stock page');
    await pg.fill('#el-q', '');
    await chip(pg, 'el-st', 'no');
    const noN = await n(pg, '[data-p2-list] li'); ok(noN > 0 && /Not on MTF list/.test(await txt(pg, '[data-p2-list] li')), 'eligibility: Not eligible chip lists non-eligible stocks');
    ok(/57 stocks match/.test(await txt(pg, '[data-p2="elig"] .ds-note')), 'eligibility: 57 not eligible (' + (await txt(pg, '[data-p2="elig"] .ds-note')).slice(0, 30) + ')');
    await chip(pg, 'el-st', 'all'); await chip(pg, 'el-cap', '0');
    ok(await pg.$$eval('[data-p2-list] li .ds-tag.hm', a => a.every(t => t.textContent === 'Large cap')), 'eligibility: Large cap chip only shows large caps');
    await chip(pg, 'el-cap', 'all'); await pg.fill('#el-q', 'zzzzzz');
    ok(await pg.$eval('[data-p2="elig"] [data-p2e]', e => !e.hidden) && await n(pg, '[data-p2-list] li') === 0, 'eligibility: empty state for no match');
    // FAQ topic chips
    ok(await n(pg, '.ds-faq details') === 22, 'faq: all 22 live questions');
    await chip(pg, 'fq-cat', 'risk'); ok(await vis(pg, '.ds-faq details') === 3, 'faq: Risk chip shows 3 (' + await vis(pg, '.ds-faq details') + ')');
    await chip(pg, 'fq-cat', 'exit'); ok(await vis(pg, '.ds-faq details') === 4, 'faq: Exit chip shows 4 (' + await vis(pg, '.ds-faq details') + ')');
    await chip(pg, 'fq-cat', 'all'); ok(await vis(pg, '.ds-faq details') === 22, 'faq: All restores 22');
    // anchors from the steps
    ok(await pg.$eval('a[href="#eligible"]', a => !!document.getElementById('eligible')), 'See eligible stocks anchor exists');
    await pg.close();
    pg = await open('margin-trading-facility.html', { w: 390, theme: 'dark' });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'mtf: no sideways scroll at 390 dark');
    ok(pg.errs.length === 0, 'mtf: no script errors at 390 ' + pg.errs.join('|'));
    await pg.close();
  }

  /* ============================================================ MOBILE APP */
  if (want === 'all' || want === 'app') {
    console.log('\n== Mobile app');
    let pg = await open('mobile-app.html');
    await common(pg, 'mobile-app');
    const app = 'https://indiabullssecurities.onelink.me/Kaqz/IndiabullsWeb';
    ok(await pg.$$eval('[data-store]', a => a.length >= 4 && a.every(x => x.href === 'https://indiabullssecurities.onelink.me/Kaqz/IndiabullsWeb')), 'store buttons use the app link');
    ok(await n(pg, '.ds-p2-phone') >= 4 && await n(pg, 'img[alt*="QR" i], canvas') === 0, 'phone illustrations only, no QR code');
    ok(await n(pg, 'figcaption') >= 4 && /not a screenshot/i.test(await txt(pg, 'figcaption')), 'illustrations are labelled');
    // persona tabs
    ok(await pg.$eval('#app-persona-p0', e => !e.hidden) && await pg.$eval('#app-persona-p1', e => e.hidden), 'tabs: Beginners shown first');
    await pg.click('#app-persona-t1');
    ok(await pg.$eval('#app-persona-p1', e => !e.hidden) && await pg.$eval('#app-persona-p0', e => e.hidden), 'tabs: Investors panel opens');
    ok(await pg.$eval('#app-persona-t1', e => e.getAttribute('aria-selected') === 'true'), 'tabs: aria-selected follows');
    await pg.focus('#app-persona-t1'); await pg.keyboard.press('ArrowRight');
    ok(await pg.$eval('#app-persona-p2', e => !e.hidden), 'tabs: ArrowRight moves to Active traders');
    await pg.keyboard.press('Home'); ok(await pg.$eval('#app-persona-p0', e => !e.hidden), 'tabs: Home returns to Beginners');
    ok(await n(pg, 'a[href="ibt-protrade.html"]') >= 1, 'links to the IBT ProTrade page');
    await pg.close();
    pg = await open('mobile-app.html', { w: 390 });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'mobile-app: no sideways scroll at 390');
    ok(await pg.$$eval('[data-store]', a => a.every(x => x.getBoundingClientRect().height >= 44)), 'store buttons are 44px tall');
    await pg.close();
  }

  /* ============================================================ IBT PROTRADE */
  if (want === 'all' || want === 'ibt') {
    console.log('\n== IBT ProTrade');
    let pg = await open('ibt-protrade.html');
    await common(pg, 'ibt-protrade');
    ok(await n(pg, '#ibt-lay-t0, #ibt-lay-t1, #ibt-lay-t2, #ibt-lay-t3, #ibt-lay-t4, #ibt-lay-t5') === 6, 'layouts: six presets');
    await pg.click('#ibt-lay-t4');
    ok(await pg.$eval('#ibt-lay-p4', e => !e.hidden) && /Option chain/.test(await txt(pg, '#ibt-lay-p4 .ds-p2-lay')), 'layouts: Option analyser opens its schematic');
    await pg.focus('#ibt-lay-t4'); await pg.keyboard.press('End');
    ok(await pg.$eval('#ibt-lay-p5', e => !e.hidden) && /Future analyser/.test(await txt(pg, '#ibt-lay-p5 h3')), 'layouts: End key opens the last preset');
    ok(await n(pg, '#ibt-chain-t0, #ibt-chain-t1, #ibt-chain-t2, #ibt-chain-t3') === 4, 'option chain: four modes');
    await pg.click('#ibt-chain-t3'); ok(await pg.$eval('#ibt-chain-p3', e => !e.hidden) && await pg.$eval('#ibt-chain-p0', e => e.hidden), 'option chain: OI mode opens');
    ok(/Pinned above every mode/.test(await txt(pg, '#chain')), 'option chain: pinned header explained');
    await pg.click('#ibt-in-t1'); ok(/Future Screener/.test(await txt(pg, '#ibt-in-p1')), 'analytics: Futures screeners tab opens');
    await pg.click('#ibt-in-t2'); ok(/max-pain strike/.test(await txt(pg, '#ibt-in-p2')), 'analytics: Max pain tab opens');
    ok(await n(pg, 'a[href="ibt-protrade.html#layouts"], a[href="ibt-protrade.html#chain"], a[href="ibt-protrade.html#inside"]') === 3 && await n(pg, '#layouts, #chain, #inside') === 3, 'who it is for: three anchors resolve');
    ok(await pg.$$eval('.ds-tw table', t => t.length >= 1) && /Four modes/.test(await txt(pg, '.ds-tw')), 'comparison table present');
    ok(await pg.$eval('a[data-cta=hero]', a => a.href === 'https://login.indiabullssecurities.com/'), 'Launch button goes to the login');
    await pg.close();
    pg = await open('ibt-protrade.html', { w: 390, theme: 'dark' });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'ibt-protrade: no sideways scroll at 390 dark');
    await pg.click('#ibt-lay-t2'); ok(await pg.$eval('#ibt-lay-p2', e => !e.hidden), 'layouts: tab works on phone');
    ok(pg.errs.length === 0, 'ibt-protrade: no script errors at 390 ' + pg.errs.join('|'));
    await pg.close();
  }

  await b.close();
  console.log(`\n${passes} passed, ${fails} failed`);
  process.exit(fails ? 1 : 0);
})();
