/* Playwright checks for the rebuilt corporate actions, NFO and A to Z pages (js/ca.js, js/nfo.js, js/az.js).
   Run:  export NODE_PATH=<folder with playwright-core>/node_modules CHROME=<chromium or headless shell>
         python3 ../build.py  (first)   then   node tools2-test.js [ca|nfo|az]
   The clock is fixed so "today" is the same on every run: 16 Dec 2026, 10:30 IST (the snapshot data runs 11 Nov to 30 Dec 2026). */
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const base = 'file://' + path.resolve(__dirname, '..', '..', '..', 'web-pages') + '/';
const want = process.argv[2] || 'all';
let fails = 0, passes = 0;
const ok = (c, m) => { if (c) passes++; else fails++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const T0 = '2026-12-16T10:30:00+05:30';

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
  const open = async (url, o = {}) => {
    const ctx = await b.newContext({ viewport: { width: o.w || 1280, height: o.h || 900 }, colorScheme: o.theme || 'light', timezoneId: 'Asia/Kolkata', locale: 'en-IN', acceptDownloads: true, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    pg.errs = [];
    pg.on('pageerror', e => pg.errs.push(e.message));
    pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource|net::/.test(m.text())) pg.errs.push(m.text()); });
    if (o.noImages) await pg.route(/company-logos|amclogos/, r => r.abort());
    await pg.clock.setFixedTime(new Date(o.date || T0));
    await pg.goto(base + url);
    await pg.waitForTimeout(o.wait || 250);
    return pg;
  };
  const txt = (pg, s) => pg.$eval(s, e => e.textContent.replace(/\s+/g, ' ').trim());
  const n = (pg, s) => pg.$$eval(s, a => a.length);
  const pressed = (pg, g) => pg.$eval(`${g} button[aria-pressed="true"]`, e => e.getAttribute('data-v'));
  const settle = (pg, ms = 320) => pg.waitForTimeout(ms);

  /* ============================================================ CORPORATE ACTIONS */
  if (want === 'all' || want === 'ca') {
    console.log('\n== Corporate actions');
    let pg = await open('stock-corporate-actions.html');
    const data = await pg.evaluate(() => window.IB_CAD.rows.map(r => ({ name: r[0], sym: r[1], types: r[6], ex: r[10], href: r[2] })));
    const day = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 864e5), T = day('2026-12-16');
    const inWin = (lo, hi) => data.filter(r => day(r.ex) >= lo && day(r.ex) <= hi);
    ok(data.length === 414, 'data: 414 rows (' + data.length + ')');
    ok(pg.errs.length === 0, 'no script errors on load ' + pg.errs.join('|'));
    // defaults: today is inside the data, so the page opens on Upcoming
    ok(await pressed(pg, '#ca-when') === 'up', 'default period is Upcoming');
    const up = inWin(T, 1e9);
    ok(up.length === 10, 'ten actions are dated 16 Dec or later (' + up.length + ')');
    ok(await n(pg, '.ds-ca-item') === up.length, 'upcoming list shows all ' + up.length + ' cards');
    ok(/^10 actions/.test(await txt(pg, '.ds-ca-hl')), 'summary headline says 10 actions (' + await txt(pg, '.ds-ca-hl') + ')');
    const heads = await pg.$$eval('.ds-ca-dh', a => a.map(h => h.textContent.replace(/\s+/g, ' ').trim()));
    ok(heads.length === 6 && /^Wed,? 16 Dec 2026 Today/.test(heads[0]) && /2 actions$/.test(heads[0]), 'date headings: 6 groups, first is Wed 16 Dec 2026 Today with "2 actions" (' + heads[0] + ')');
    ok(/Thu,? 17 Dec 2026 Tomorrow/.test(heads[1]), 'second heading is Tomorrow (' + heads[1] + ')');
    ok(/in 6 days|in 14 days/.test(heads.slice(2).join('|')), 'later headings carry a relative day (' + heads[5] + ')');
    const stats = await pg.$$eval('.ds-ca-stats li', a => a.map(l => +l.querySelector('b').textContent));
    ok(stats.reduce((x, y) => x + y, 0) === 10, 'summary counts by type add up to the total (' + stats + ')');
    const nx = await pg.$$eval('.ds-ca-nx', a => a.map(x => x.textContent.replace(/\s+/g, ' ').trim()));
    const nextExp = data.filter(r => r.types[0] !== 'board' && day(r.ex) >= T).length;
    ok(nx.length === Math.min(3, nextExp) && /Dividend|Bonus/.test(nx[0]), 'next ex-dates lists ' + nx.length + ' (' + nx.join(' | ') + ')');
    // type chips: counts match the rendered list, one chip at a time
    const chipCounts = await pg.$$eval('#ca-type button', a => a.map(x => [x.getAttribute('data-v'), +x.querySelector('[data-n]').textContent.replace(/,/g, '')]));
    ok(chipCounts[0][1] === 10, 'chip All shows 10 (' + JSON.stringify(chipCounts) + ')');
    for (const [v, c] of chipCounts) {
      const exp = v === 'all' ? up.length : up.filter(r => r.types.includes(v)).length;
      ok(c === exp, `chip ${v} count ${c} equals data ${exp}`);
      await pg.click(`#ca-type button[data-v="${v}"]`); await settle(pg, 120);
      const shown = await n(pg, '.ds-ca-item');
      ok(shown === exp && (exp > 0 ? await pg.isHidden('#ca-empty') : await pg.isVisible('#ca-empty')), `type ${v}: ${shown} cards, empty state ${exp ? 'hidden' : 'shown'}`);
    }
    await pg.click('#ca-type button[data-v="split"]'); await settle(pg, 100);
    ok(/board meetings that will consider/.test(await txt(pg, '#ca-tnote')), 'splits chip explains that they are board meetings');
    await pg.click('#ca-type button[data-v="rights"]'); await settle(pg, 100);
    ok(/No rights issues in this range/.test(await txt(pg, '#ca-empty')) && /Show all types/.test(await txt(pg, '#ca-empty')), 'empty state names the type and offers a way out');
    await pg.click('#ca-empty [data-act="all-types"]'); await settle(pg, 100);
    ok(await pressed(pg, '#ca-type') === 'all' && await n(pg, '.ds-ca-item') === 10, 'Show all types goes back to all 10');

    // period and range
    await pg.click('#ca-when button[data-v="past"]'); await settle(pg, 100);
    const past = inWin(-1e9, T - 1);
    ok(past.length === 404, '404 actions are dated before 16 Dec (' + past.length + ')');
    ok(await n(pg, '.ds-ca-item') === 24 && await pg.isVisible('#ca-more'), 'past: first 24 cards and a Load more button');
    ok(/Showing 24 of 404/.test(await txt(pg, '#ca-count')), 'count line says Showing 24 of 404 (' + await txt(pg, '#ca-count') + ')');
    const firstHead = await txt(pg, '.ds-ca-dh');
    ok(/Tue,? 15 Dec 2026 Yesterday/.test(firstHead), 'past list starts with the most recent day, tagged Yesterday (' + firstHead + ')');
    await pg.click('#ca-more'); await settle(pg, 100);
    ok(await n(pg, '.ds-ca-item') === 48 && /Showing 48 of 404/.test(await txt(pg, '#ca-count')), 'Load more adds 24 (48 shown)');
    ok(await pg.evaluate(() => document.activeElement.closest('.ds-ca-item') !== null), 'focus moves to the first new card');
    for (let i = 0; i < 20 && await pg.isVisible('#ca-more'); i++) { await pg.click('#ca-more'); await settle(pg, 40); }
    ok(await n(pg, '.ds-ca-item') === 404 && await pg.isHidden('#ca-more') && /^404 actions/.test(await txt(pg, '#ca-count')), 'all 404 loaded, button gone');
    // a day split across two loads must still be one group
    const dayIds = await pg.$$eval('.ds-ca-day', a => a.map(d => d.getAttribute('data-day')));
    ok(new Set(dayIds).size === dayIds.length, 'each day is one group even when it spans two pages (' + dayIds.length + ' groups)');
    await pg.click('#ca-when button[data-v="all"]'); await settle(pg, 100);
    ok(/^414 actions/.test(await txt(pg, '#ca-sum .ds-ca-hl')), 'All dates: 414 actions in the summary');
    const orderDays = await pg.$$eval('.ds-ca-day', a => a.map(d => +d.getAttribute('data-day')));
    ok(orderDays.every((d, i) => i === 0 || d > orderDays[i - 1]), 'All dates is in date order, oldest first');
    for (const [r, exp] of [['7', inWin(-1e9, 1e9).filter(x => day(x.ex) >= T - 7 && day(x.ex) <= T + 7).length], ['15', inWin(T - 15, T + 15).length], ['30', inWin(T - 30, T + 30).length]]) {
      await pg.click(`#ca-range button[data-v="${r}"]`); await settle(pg, 100);
      ok(await pressed(pg, '#ca-range') === r && +(await txt(pg, '#ca-sum .ds-ca-hl')).split(' ')[0].replace(/,/g, '') === exp, `All dates + ${r} days: ${exp} actions within ${r} days of today`);
    }
    await pg.click('#ca-when button[data-v="up"]'); await pg.click('#ca-range button[data-v="7"]'); await settle(pg, 100);
    ok(+(await txt(pg, '#ca-sum .ds-ca-hl')).split(' ')[0] === inWin(T, T + 7).length, 'Upcoming + 7 days: ' + inWin(T, T + 7).length + ' actions');
    await pg.click('#ca-when button[data-v="past"]'); await settle(pg, 100);
    ok(+(await txt(pg, '#ca-sum .ds-ca-hl')).split(' ')[0] === inWin(T - 7, T - 1).length, 'Past + 7 days: ' + inWin(T - 7, T - 1).length + ' actions');
    // custom range
    await pg.click('#ca-range button[data-v="custom"]'); await settle(pg, 100);
    ok(await pg.isVisible('#ca-dates') && await pressed(pg, '#ca-when') === 'all', 'Custom shows the two date fields and switches to All dates');
    await pg.fill('#ca-from', '2026-12-03'); await pg.fill('#ca-to', '2026-12-04'); await settle(pg, 150);
    ok(+(await txt(pg, '#ca-sum .ds-ca-hl')).split(' ')[0] === inWin(day('2026-12-03'), day('2026-12-04')).length, 'custom 03 to 04 Dec: ' + inWin(day('2026-12-03'), day('2026-12-04')).length + ' actions');
    ok(/from 03 Dec to 04 Dec 2026/.test(await txt(pg, '#ca-sum .ds-ca-hl small')), 'summary names the date span (' + await txt(pg, '#ca-sum .ds-ca-hl small') + ')');
    await pg.fill('#ca-from', '2026-12-09'); await settle(pg, 150);
    ok(await pg.inputValue('#ca-from') === '2026-12-04' && await pg.inputValue('#ca-to') === '2026-12-09', 'a start date after the end date swaps the two');
    ok(/range=custom/.test(pg.url()) && /from=2026-12-04/.test(pg.url()) && /to=2026-12-09/.test(pg.url()), 'custom range is in the URL (' + pg.url().split('?')[1] + ')');
    // reset
    ok(await pg.isVisible('#ca-reset'), 'Reset filters is visible when something is changed');
    await pg.click('#ca-reset'); await settle(pg, 100);
    ok(await pressed(pg, '#ca-when') === 'up' && await pressed(pg, '#ca-range') === 'any' && await n(pg, '.ds-ca-item') === 10 && await pg.isHidden('#ca-reset') && !/\?/.test(pg.url()), 'Reset goes back to the default view and clears the URL');
    // search
    await pg.click('#ca-when button[data-v="all"]'); await settle(pg, 100);
    await pg.fill('#ca-q', 'lalpath'); await settle(pg, 300);
    ok(await n(pg, '.ds-ca-item') === 1 && /Lal Pathlabs/i.test(await txt(pg, '.ds-ca-item .ds-co')), 'search "lalpath" finds Dr Lal Pathlabs');
    await pg.fill('#ca-q', 'TATASTEEL'); await settle(pg, 300);
    const symHit = data.find(r => r.sym && r.sym.length > 5);
    await pg.fill('#ca-q', symHit.sym.toUpperCase()); await settle(pg, 300);
    ok(await n(pg, '.ds-ca-item') === data.filter(r => (r.name + ' ' + r.sym).toLowerCase().includes(symHit.sym.toLowerCase())).length && await n(pg, '.ds-ca-item') >= 1, 'search by symbol ' + symHit.sym + ' is case-insensitive');
    await pg.fill('#ca-q', 'finance'); await settle(pg, 300);
    const names = await pg.$$eval('.ds-ca-item .ds-co', a => a.map(x => x.textContent.toLowerCase()));
    const finN = data.filter(r => (r.name + ' ' + r.sym).toLowerCase().includes('finance')).length;
    ok(names.length > 1 && names.length === Math.min(24, finN) && names.every(t => t.includes('finance')), 'search "finance": ' + names.length + ' of ' + finN + ' cards, all match');
    ok(/q=finance/.test(pg.url()), 'search is in the URL');
    await pg.fill('#ca-q', 'zzzqq'); await settle(pg, 300);
    ok(await pg.isVisible('#ca-empty') && /No match for “zzzqq”/.test(await txt(pg, '#ca-empty')) && await n(pg, '.ds-ca-item') === 0, 'no match: empty state names the search');
    await pg.click('#ca-empty [data-act="clear-q"]'); await settle(pg, 150);
    ok(await n(pg, '.ds-ca-item') === 24 && await pg.inputValue('#ca-q') === '', 'Clear search restores the list');
    await pg.fill('#ca-q', 'zzzqq'); await settle(pg, 300); await pg.keyboard.press('Escape'); await settle(pg, 150);
    ok(await pg.inputValue('#ca-q') === '', 'Esc clears the search box');
    await pg.close();

    // details and calendar
    pg = await open('stock-corporate-actions.html?when=past&type=dividend');
    ok(await pressed(pg, '#ca-when') === 'past' && await pressed(pg, '#ca-type') === 'dividend', 'deep link ?when=past&type=dividend sets both chips');
    const card = (await pg.$$('.ds-ca-item'))[0];
    const tg = await card.$('[data-tg]');
    ok(await tg.getAttribute('aria-expanded') === 'false' && await card.$eval('.ds-ca-more', e => e.hidden), 'details start closed');
    await tg.click();
    ok(await tg.getAttribute('aria-expanded') === 'true' && await card.$eval('.ds-ca-more', e => !e.hidden && e.textContent.length > 40), 'Details opens the full text');
    await tg.click();
    ok(await card.$eval('.ds-ca-more', e => e.hidden), 'Details closes again');
    const fact = await card.$$eval('.ds-ca-kv > div', a => a.map(d => d.textContent.replace(/\s+/g, ' ').trim()));
    ok(fact.length === 3 && /₹/.test(fact[0]) && /Record date/.test(fact[1]) && /Ex-date/.test(fact[2]), 'dividend card key facts: amount, record date, ex-date (' + fact.join(' | ') + ')');
    const [dl] = await Promise.all([pg.waitForEvent('download'), (await card.$('[data-ics]')).click()]);
    const file = fs.readFileSync(await dl.path(), 'utf8');
    ok(/^BEGIN:VCALENDAR\r\n/.test(file) && /END:VCALENDAR\r\n$/.test(file) && (file.match(/BEGIN:VEVENT/g) || []).length === 1, 'single .ics: one VEVENT, CRLF, valid wrapper (' + dl.suggestedFilename() + ')');
    const exd = dl.suggestedFilename().match(/(\d{4})-(\d\d)-(\d\d)\.ics$/), nextD = new Date(Date.UTC(+exd[1], +exd[2] - 1, +exd[3] + 1)).toISOString().slice(0, 10).replace(/-/g, '');
    ok(file.includes('DTSTART;VALUE=DATE:' + exd[1] + exd[2] + exd[3]) && file.includes('DTEND;VALUE=DATE:' + nextD) && /SUMMARY:Ex-dividend: /.test(file) && /TRIGGER:-PT15H/.test(file), '.ics has the ex-date as an all-day event with a reminder');
    ok(file.split('\r\n').every(l => Buffer.byteLength(l) <= 75), '.ics lines are folded to 75 bytes');
    ok(/Downloaded/.test(await card.$eval('[data-ics]', e => e.textContent)), 'button confirms with "Downloaded"');
    const total = +(await txt(pg, '#ca-count').then(t => t.match(/of ([\d,]+)/)[1].replace(/,/g, '')));
    const [dl2] = await Promise.all([pg.waitForEvent('download'), pg.click('#ca-ics')]);
    const f2 = fs.readFileSync(await dl2.path(), 'utf8');
    ok((f2.match(/BEGIN:VEVENT/g) || []).length === Math.min(total, 300) && /^corporate-actions-2026-11-\d\d-to-2026-12-11\.ics$/.test(dl2.suggestedFilename()), 'Add all to calendar: ' + (f2.match(/BEGIN:VEVENT/g) || []).length + ' events (' + dl2.suggestedFilename() + ')');
    const dts = [...f2.matchAll(/DTSTART;VALUE=DATE:(\d+)/g)].map(m => m[1]);
    ok(dts.every((d, i) => i === 0 || d >= dts[i - 1]), 'events in the file are in date order');
    // sticky date headings: on a long day the heading stays put under the header while its cards scroll by
    await pg.goto(base + 'stock-corporate-actions.html?when=past'); await pg.waitForTimeout(300);
    ok(await pg.$eval('.ds-ca-dh', e => getComputedStyle(e).position === 'sticky'), 'date headings are sticky');
    for (const [w, lo, hi] of [[1280, 80, 96], [390, 60, 68]]) {
      await pg.setViewportSize({ width: w, height: 800 });
      await pg.evaluate(() => { const d = document.querySelector('.ds-ca-day'); window.scrollTo(0, d.getBoundingClientRect().top + scrollY + 260); }); await settle(pg, 150);
      const top = await pg.$eval('.ds-ca-dh', e => Math.round(e.getBoundingClientRect().top));
      ok(top >= lo && top <= hi, `${w}px: the first date heading is held at ${top}px under the header (${lo} to ${hi})`);
    }
    await pg.setViewportSize({ width: 1280, height: 900 });
    ok(pg.errs.length === 0, 'no script errors ' + pg.errs.join('|'));
    await pg.close();

    // logo fallback
    pg = await open('stock-corporate-actions.html', { noImages: true, wait: 600 });
    ok(await n(pg, '.ds-ca-item .lg') > 0 && await n(pg, '.ds-ca-item img') === 0, 'logos that fail to load fall back to initials');
    await pg.close();

    // a day after the data ends: no upcoming, so the page opens on Past and says why
    pg = await open('stock-corporate-actions.html', { date: '2027-03-01T10:00:00+05:30' });
    ok(await pressed(pg, '#ca-when') === 'past' && /Nothing is scheduled after today/.test(await txt(pg, '#ca-tnote')), 'after the data ends the page opens on Past with an explanation');
    ok(/No ex-dates after today/.test(await txt(pg, '.ds-ca-next')), 'next ex-dates explains there are none');
    await pg.click('#ca-when button[data-v="up"]'); await settle(pg, 100);
    ok(/No upcoming actions in this snapshot/.test(await txt(pg, '#ca-empty')), 'Upcoming shows an honest empty state');
    await pg.click('#ca-empty [data-act="past"]'); await settle(pg, 100);
    ok(await pressed(pg, '#ca-when') === 'past' && await n(pg, '.ds-ca-item') === 24, 'the empty state button goes to Past');
    await pg.close();

    // phone, both themes: no sideways scroll, controls scroll inside themselves
    for (const theme of ['light', 'dark']) {
      pg = await open('stock-corporate-actions.html', { w: 390, h: 844, theme });
      const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      ok(ov <= 0, `390 ${theme}: no sideways page scroll (${ov})`);
      const tap = (await pg.$$eval('.ds-ca-foot button, #ca-more, .ds-ca-nx, #ca-q', a => a.map(e => Math.round(e.getBoundingClientRect().height)))).filter(h => h > 0);
      ok(tap.every(h => h >= 44), `390 ${theme}: card buttons and links are 44px or more (${[...new Set(tap)]})`);
      await pg.close();
    }
  }

  /* ============================================================ NFO */
  if (want === 'all' || want === 'nfo') {
    console.log('\n== NFO');
    let pg = await open('mf-nfo.html');
    const items = await pg.evaluate(() => JSON.parse(document.getElementById('nfo-data').textContent));
    const day = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 864e5), T = day('2026-12-16');
    const st = x => T < day(x.o) ? 'upcoming' : T > day(x.c) ? 'closed' : 'open';
    const cnt = k => items.filter(x => st(x) === k).length;
    ok(items.length === 22 && items.every(x => /^2026-\d\d-\d\d$/.test(x.o) && x.href), '22 offers with ISO dates and a details link');
    ok(pg.errs.length === 0, 'no script errors ' + pg.errs.join('|'));
    ok(cnt('open') === 5 && cnt('upcoming') === 0 && cnt('closed') === 17, 'on 16 Dec: 5 open, 0 upcoming, 17 closed (' + [cnt('open'), cnt('upcoming'), cnt('closed')] + ')');
    ok(await pressed(pg, '#nfo-status') === 'open', 'default view is Open now (there are open offers)');
    ok(await n(pg, '.ds-nfo-card') === 5, '5 cards shown');
    const sc = await pg.$$eval('#nfo-status button', a => a.map(x => x.textContent.replace(/\s+/g, ' ').trim()));
    ok(JSON.stringify(sc) === JSON.stringify(['Open now 5', 'Upcoming 0', 'Closed 17', 'All 22']), 'status chips carry counts (' + sc + ')');
    const cc = await pg.$$eval('#nfo-cat button', a => a.map(x => x.textContent.replace(/\s+/g, ' ').trim()));
    ok(cc[0] === 'All categories 5' && cc.some(t => /^Equity 3$/.test(t)) && cc.some(t => /^Hybrid 2$/.test(t)) && cc.some(t => /^Debt 0$/.test(t)), 'category chips carry counts for the current status (' + cc + ')');
    // card content
    const c0 = (await pg.$$('.ds-nfo-card'))[0];
    const name0 = await c0.$eval('.ds-nfo-nm', e => e.textContent);
    ok(/Nippon India Nifty India Defence Index Fund/.test(name0), 'sorted by closing soonest: first card closes 17 Dec (' + name0 + ')');
    ok(/Closes tomorrow/.test(await c0.$eval('.ds-nfo-cd', e => e.textContent)), 'countdown says Closes tomorrow');
    const pcts = await pg.$$eval('.ds-nfo-card', a => a.map(c => [c.querySelector('.ds-nfo-nm').textContent, c.querySelector('.ds-nfo-track > i').style.width, c.querySelector('.ds-nfo-cd').textContent]));
    const life = pcts.find(p => /Life Cycle Fund 2036/.test(p[0]));
    ok(life && life[1] === '67%' && /Closes in 5 days/.test(life[2]) && /Day 10 of 15/.test(life[2]), 'progress bar: Life Cycle 2036 is on day 10 of 15 (67%) and closes in 5 days (' + (life && life.slice(1)) + ')');
    ok(await c0.$eval('.ds-chg', e => e.classList.contains('up') && e.textContent === 'Open'), 'status pill reads Open');
    const apply = await c0.$('a.ds-btn-p'), det = await c0.$('a.ds-btn-s');
    ok(/^https:\/\/stocks-onboarding\.indiabullssecurities\.com/.test(await apply.getAttribute('href')) && /Apply/.test(await apply.textContent()), 'Apply goes to account opening');
    ok(/mf-|^https:\/\/www\.indiabullssecurities\.com\/mutual-fund\//.test(await det.getAttribute('href')), 'Details goes to the fund page (' + await det.getAttribute('href') + ')');
    ok(await c0.$eval('.ds-nfo-kv', e => /Minimum investment/.test(e.textContent) && /₹1,000/.test(e.textContent)), 'minimum investment is shown in Indian format');
    // status segments
    await pg.click('#nfo-status button[data-v="upcoming"]'); await settle(pg, 80);
    ok(await n(pg, '.ds-nfo-card') === 0 && /No upcoming NFOs yet/.test(await txt(pg, '#nfo-empty')) && /Open now \(5\)/.test(await txt(pg, '#nfo-empty')), 'Upcoming is empty: honest message and the other segments offered');
    await pg.click('#nfo-empty [data-act="open"]'); await settle(pg, 80);
    ok(await pressed(pg, '#nfo-status') === 'open' && await n(pg, '.ds-nfo-card') === 5, 'the empty state button switches to Open now');
    await pg.click('#nfo-status button[data-v="closed"]'); await settle(pg, 80);
    ok(await n(pg, '.ds-nfo-card') === 17, 'Closed shows 17 cards');
    ok(await n(pg, '.ds-nfo-card a.ds-btn-p') === 0 && await n(pg, '.ds-nfo-card a.ds-btn-s') === 17, 'closed offers have Details only, no Apply');
    ok(await pg.$$eval('.ds-nfo-card .ds-nfo-track', a => a.every(t => t.classList.contains('off') && t.querySelector('i').style.width === '100%')), 'closed bars are full and muted');
    const cd = await pg.$$eval('.ds-nfo-card .ds-nfo-cd b', a => a.map(e => e.textContent));
    ok(cd.every(t => /^Closed (yesterday|\d+ days ago|on )/.test(t)), 'closed countdown reads "Closed N days ago" (' + cd.slice(0, 2) + ')');
    const order = await pg.$$eval('.ds-nfo-card', a => a.map(c => c.querySelectorAll('.ds-nfo-dates b')[1].textContent));
    const ts = order.map(s => Date.parse(s + ' UTC'));
    ok(ts.every((t, i) => i === 0 || t <= ts[i - 1]), 'closing sort puts the most recently closed first for closed offers (' + order.slice(0, 3) + ')');
    await pg.click('#nfo-status button[data-v="all"]'); await settle(pg, 80);
    ok(await n(pg, '.ds-nfo-card') === 22, 'All shows 22');
    const o2 = await pg.$$eval('.ds-nfo-card', a => a.map(c => c.getAttribute('data-st')));
    ok(o2.slice(0, 5).every(s => s === 'open') && o2.slice(5).every(s => s === 'closed'), 'in All, open offers come before closed ones');
    // category
    await pg.click('#nfo-cat button[data-v="Debt"]'); await settle(pg, 80);
    const debt = items.filter(x => x.cat === 'Debt').length;
    ok(await n(pg, '.ds-nfo-card') === debt && debt > 0, 'category Debt: ' + debt + ' cards');
    await pg.click('#nfo-status button[data-v="open"]'); await settle(pg, 80);
    ok(await n(pg, '.ds-nfo-card') === 0 && /No debt NFOs open right now/.test(await txt(pg, '#nfo-empty')), 'Debt + Open now: empty state names both');
    await pg.click('#nfo-empty [data-act="all-cats"]'); await settle(pg, 80);
    ok(await pressed(pg, '#nfo-cat') === 'all' && await n(pg, '.ds-nfo-card') === 5, 'Show all categories works');
    // sort
    await pg.selectOption('#nfo-sort', 'newest'); await settle(pg, 80);
    const od = await pg.$$eval('.ds-nfo-card', a => a.map(c => c.querySelectorAll('.ds-nfo-dates b')[0].textContent));
    const ot = od.map(s => Date.parse(s + ' UTC'));
    ok(ot.every((t, i) => i === 0 || t <= ot[i - 1]), 'Newest first sorts by open date, latest first (' + od + ')');
    await pg.selectOption('#nfo-sort', 'min'); await settle(pg, 80);
    const mins = await pg.$$eval('.ds-nfo-card .ds-nfo-kv b', a => a.filter((e, i) => i % 2 === 0).map(e => +e.textContent.replace(/[₹,]/g, '')));
    ok(mins.every((m, i) => i === 0 || m >= mins[i - 1]) && mins.length === 5, 'Minimum amount sorts low to high (' + mins + ')');
    ok(/sort=min/.test(pg.url()), 'sort is in the URL');
    // search
    await pg.fill('#nfo-q', 'kotak'); await settle(pg, 300);
    ok(await n(pg, '.ds-nfo-card') === 1 && /Kotak/.test(await txt(pg, '.ds-nfo-nm')), 'search "kotak" in Open now: 1 card');
    ok(/matching “kotak”/.test(await txt(pg, '#nfo-count')) && /q=kotak/.test(pg.url()), 'count line and URL carry the search');
    await pg.fill('#nfo-q', 'zzqq'); await settle(pg, 300);
    ok(/No NFO matches “zzqq”/.test(await txt(pg, '#nfo-empty')), 'no match: empty state names the search');
    await pg.click('#nfo-empty [data-act="clear-q"]'); await settle(pg, 100);
    ok(await n(pg, '.ds-nfo-card') === 5 && await pg.inputValue('#nfo-q') === '', 'Clear search restores the list');
    await pg.fill('#nfo-q', 'nippon'); await settle(pg, 300);
    ok(await n(pg, '.ds-nfo-card') === 3, 'search by fund house: 3 open Nippon India offers (' + await n(pg, '.ds-nfo-card') + ')');
    ok(await pg.isVisible('#nfo-reset'), 'Reset filters shows');
    await pg.click('#nfo-reset'); await settle(pg, 100);
    ok(await n(pg, '.ds-nfo-card') === 5 && await pg.isHidden('#nfo-reset') && !/\?/.test(pg.url()), 'Reset clears the state and the URL');
    await pg.close();
    // deep link
    pg = await open('mf-nfo.html?status=closed&cat=Debt&sort=min&q=index');
    ok(await pressed(pg, '#nfo-status') === 'closed' && await pressed(pg, '#nfo-cat') === 'Debt' && await pg.inputValue('#nfo-sort') === 'min' && await pg.inputValue('#nfo-q') === 'index', 'deep link restores status, category, sort and search');
    const dl = items.filter(x => st(x) === 'closed' && x.cat === 'Debt' && /index/i.test(x.n + x.sub + x.cat)).length;
    ok(await n(pg, '.ds-nfo-card') === dl && dl > 0, 'deep link list has ' + dl + ' cards');
    await pg.close();
    // other dates: before anything opens, and after everything closed
    pg = await open('mf-nfo.html', { date: '2026-11-18T10:00:00+05:30' });
    ok(await pressed(pg, '#nfo-status') === 'open' && await n(pg, '.ds-nfo-card') > 0, '18 Nov: some offers are open, page opens on Open now');
    await pg.click('#nfo-status button[data-v="upcoming"]'); await settle(pg, 80);
    const upc = await pg.$$eval('.ds-nfo-card .ds-nfo-cd b', a => a.map(e => e.textContent));
    ok(upc.length > 0 && upc.every(t => /^Opens (tomorrow|in \d+ days)$/.test(t)), 'upcoming countdown reads "Opens in N days" (' + upc.slice(0, 2) + ')');
    ok(await pg.$$eval('.ds-nfo-card a.ds-btn-p', a => a.length > 0 && a.every(e => /Open account/.test(e.textContent))), 'upcoming cards offer Open account (apply opens later)');
    ok(await pg.$$eval('.ds-nfo-card .ds-nfo-track > i', a => a.every(i => i.style.width === '0%')), 'upcoming bars are empty');
    await pg.close();
    pg = await open('mf-nfo.html', { date: '2027-02-01T10:00:00+05:30' });
    ok(await pressed(pg, '#nfo-status') === 'closed' && await n(pg, '.ds-nfo-card') === 22, 'when everything has closed the page opens on Closed (22)');
    ok(/Closed on \d\d \w{3} 2026/.test(await txt(pg, '.ds-nfo-cd b')), 'old closes show the date ("Closed on ...")');
    await pg.close();
    pg = await open('mf-nfo.html', { date: '2026-11-01T10:00:00+05:30' });
    ok(await pressed(pg, '#nfo-status') === 'upcoming', 'before any offer opens the page opens on Upcoming');
    await pg.close();
    // logo fallback
    pg = await open('mf-nfo.html', { noImages: true, wait: 600 });
    ok(await n(pg, '.ds-nfo-card .lg') === 5 && await n(pg, '.ds-nfo-card img') === 0, 'AMC logos that fail fall back to initials');
    await pg.close();
    for (const theme of ['light', 'dark']) for (const w of [390, 1280]) {
      pg = await open('mf-nfo.html', { w, h: 844, theme });
      const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const tap = await pg.$$eval('.ds-nfo-card .ds-btn, #nfo-sort, #nfo-q', a => a.map(e => Math.round(e.getBoundingClientRect().height)));
      ok(ov <= 0 && tap.every(h => h >= 44), `${w} ${theme}: no sideways scroll (${ov}), buttons and fields 44px or more (${[...new Set(tap)]})`);
      await pg.close();
    }
  }

  /* ============================================================ A TO Z */
  if (want === 'all' || want === 'az') {
    console.log('\n== A to Z');
    const az = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'data_tools', 'az.json'), 'utf8'));
    const LET = 'abcdefghijklmnopqrstuvwxyz'.split('').concat(['others']);
    const cnt = (k, l) => (az[k][l] ? az[k][l].items.length : 0);
    const total = k => LET.reduce((s, l) => s + cnt(k, l), 0);
    const fmtn = x => x.toLocaleString('en-IN');
    ok(total('stock') === 5956 && total('etf') === 374, 'data: 5,956 stocks and 374 ETFs');
    // every page: strip, counts, list, no errors
    let pages = 0;
    for (const k of ['stock', 'etf']) {
      const pre = k === 'stock' ? 'stocks-list' : 'etf-list';
      const files = [pre].concat(LET.filter(l => cnt(k, l)).map(l => pre + '-' + l));
      for (const f of files) {
        const l = f === pre ? '' : f.slice(pre.length + 1);
        const pg = await open(f + '.html', { wait: 120 });
        pages++;
        const exp = l ? cnt(k, l) : total(k);
        const info = await pg.evaluate(() => {
          const cells = [...document.querySelectorAll('#az-strip li > *')];
          return { cells: cells.map(c => [c.querySelector('b').textContent, c.querySelector('small').textContent, c.tagName, c.getAttribute('aria-current'), c.getAttribute('aria-disabled')]),
                   items: document.querySelectorAll('#az-list li').length, h1: document.querySelector('h1').textContent, nh1: document.querySelectorAll('h1').length,
                   count: document.querySelector('#az-count').textContent, ids: [...document.querySelectorAll('[id]')].map(e => e.id), root: document.querySelector('#az-root').dataset.mode };
        });
        const enabled = info.cells.filter(c => c[2] === 'A').length - 1;
        const dis = info.cells.filter(c => c[4] === 'true').length;
        let good = info.nh1 === 1 && info.cells.length === 28 && enabled === LET.filter(x => cnt(k, x)).length && dis === 27 - enabled;
        good = good && info.cells.every(c => c[2] === 'SPAN' ? c[1] === '0' : (c[0] === 'All' ? c[1] === fmtn(total(k)) : c[1] === fmtn(cnt(k, c[0] === 'Others' ? 'others' : c[0].toLowerCase()))));
        const cur = info.cells.filter(c => c[3] === 'page').map(c => c[0]);
        good = good && cur.length === 1 && cur[0] === (l ? (l === 'others' ? 'Others' : l.toUpperCase()) : 'All');
        const want = info.root === 'chunk' ? 120 : exp;
        good = good && info.items === want && new Set(info.ids).size === info.ids.length && pg.errs.length === 0;
        ok(good, `${f}: strip 28 cells (${enabled} letters on, ${dis} off), current "${cur}", ${info.items}/${want} names in markup, ids unique, no errors${pg.errs.length ? ' ' + pg.errs[0] : ''}`);
        await pg.close();
      }
    }
    ok(pages === 27 + 19 + 2, 'checked all 48 pages (' + pages + ')');

    // letter page behaviour: stocks starting with S (the biggest letter)
    let pg = await open('stocks-list-s.html');
    const names = await pg.$$eval('#az-list li', a => a.map(li => [li.querySelector('.n').textContent, (li.querySelector('.s') || {}).textContent || '', li.querySelector('a').getAttribute('href')]));
    ok(names.length === 811, 'letter S has 811 names in the page');
    ok(names.every(x => /^stock-.*\.html$|^https:\/\/www\.indiabullssecurities\.com\/stock\//.test(x[2])), 'every name links to its stock page (local file or live site)');
    ok(names.filter(x => x[1]).length > 780, 'symbols shown where known (' + names.filter(x => x[1]).length + ' of 811)');
    const sorted = names.map(x => x[0].toLowerCase());
    ok(sorted.every((t, i) => i === 0 || sorted[i - 1] <= t), 'names are in alphabetical order');
    // search timing and results
    const ms = await pg.evaluate(() => new Promise(res => {
      const q = document.getElementById('az-q'), t0 = performance.now();
      q.value = 'a'; q.dispatchEvent(new Event('input', { bubbles: true }));
      const iv = setInterval(() => { if (/match/.test(document.getElementById('az-count').textContent)) { clearInterval(iv); res(performance.now() - t0); } }, 5);
    }));
    ok(ms < 400, 'search "a" over the biggest letter answers in ' + Math.round(ms) + ' ms (debounce included)');
    const items1 = await n(pg, '#az-list li');
    ok(items1 === 300 && await pg.isVisible('#az-more') && /Showing 300 of \d+/.test(await txt(pg, '#az-count')), 'a broad search renders in chunks of 300 (' + items1 + ') with a Show more button');
    await pg.click('#az-more'); await settle(pg, 60);
    ok(await n(pg, '#az-list li') === 600, 'Show more adds 300');
    await pg.fill('#az-q', 'power'); await settle(pg, 300);
    const pn = await pg.$$eval('#az-list li .n', a => a.map(e => e.textContent.toLowerCase()));
    const expPower = names.filter(x => (x[0] + ' ' + x[1]).toLowerCase().includes('power')).length;
    ok(pn.length === expPower && pn.length > 0 && /match/.test(await txt(pg, '#az-count')), 'search "power": ' + pn.length + ' of 811, count line updates (' + await txt(pg, '#az-count') + ')');
    ok(/\?q=power/.test(pg.url()), 'search is in the URL');
    await pg.fill('#az-q', 'zzqq'); await settle(pg, 300);
    ok(await pg.isVisible('#az-empty') && /No stocks match “zzqq”/.test(await txt(pg, '#az-empty')), 'no match: empty state');
    const all = await pg.$('#az-empty a.ds-btn-s');
    ok(all && /stocks-list\.html\?q=zzqq$/.test(await all.getAttribute('href')), 'empty state offers Search all stocks on the full list (' + (all && await all.getAttribute('href')) + ')');
    await pg.click('#az-empty [data-act="clear"]'); await settle(pg, 100);
    ok(await n(pg, '#az-list li') === 811 && await pg.inputValue('#az-q') === '' && /^811 stocks$/.test(await txt(pg, '#az-count')), 'Clear search restores all 811 names');
    // ranking: an exact symbol comes first
    const sym = names.find(x => x[1] && x[1].length >= 3)[1];
    await pg.fill('#az-q', sym.toLowerCase()); await settle(pg, 300);
    ok(await pg.$eval('#az-list li .s', e => e.textContent) === sym, 'an exact symbol match ranks first (' + sym + ')');
    // punctuation tolerant: "s s power" finds "S & S Power Switchgear"
    await pg.fill('#az-q', 'ss power'); await settle(pg, 300);
    ok((await pg.$$eval('#az-list li .n', a => a.map(e => e.textContent))).some(t => /S & S Power/.test(t)), 'search ignores spaces and punctuation ("ss power" finds S & S Power Switchgear)');
    await pg.close();
    // deep link
    pg = await open('stocks-list-s.html?q=power');
    ok(await pg.inputValue('#az-q') === 'power' && await n(pg, '#az-list li') === expPower, 'deep link ?q=power fills the box and filters');
    await pg.close();

    // letter strip behaviour
    pg = await open('stocks-list-m.html');
    ok(await pg.$eval('#az-strip', e => getComputedStyle(e).position === 'sticky'), 'letter strip is sticky');
    await pg.evaluate(() => window.scrollTo(0, 1400)); await settle(pg, 100);
    const top = await pg.$eval('#az-strip', e => Math.round(e.getBoundingClientRect().top));
    ok(top >= 62 && top <= 66, 'strip sits under the header after scrolling (top ' + top + ')');
    await pg.evaluate(() => window.scrollTo(0, 0));
    await pg.focus('#az-strip a[data-l="m"]'); await pg.keyboard.press('ArrowRight');
    ok(await pg.evaluate(() => document.activeElement.getAttribute('data-l')) === 'n', 'ArrowRight moves to the next letter');
    await pg.keyboard.press('ArrowLeft'); await pg.keyboard.press('ArrowLeft');
    ok(await pg.evaluate(() => document.activeElement.getAttribute('data-l')) === 'l', 'ArrowLeft moves back');
    await pg.keyboard.press('s');
    ok(await pg.evaluate(() => document.activeElement.getAttribute('data-l')) === 's', 'pressing a letter jumps to it');
    await pg.keyboard.press('End');
    ok(await pg.evaluate(() => document.activeElement.getAttribute('data-l')) === 'others', 'End goes to Others');
    await pg.keyboard.press('Home');
    ok(await pg.evaluate(() => /All/.test(document.activeElement.textContent)), 'Home goes to All');
    await pg.keyboard.press('Home'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(400);
    ok(/stocks-list-a\.html/.test(pg.url()), 'Enter on a letter opens its page (' + pg.url().split('/').pop() + ')');
    await pg.close();
    // disabled letters are not links
    pg = await open('etf-list.html');
    ok(await n(pg, '#az-strip a') === 20 && await n(pg, '#az-strip span[aria-disabled="true"]') === 8, 'ETF strip: 19 letters plus All are links, 8 empty letters are disabled');
    ok(await pg.$$eval('#az-list .ds-az-g', a => a.length) === 19 && await n(pg, '#az-list li') === 374, 'ETF root: 19 letter groups, 374 ETFs');
    await pg.fill('#az-q', 'gold'); await settle(pg, 300);
    const gold = await pg.$$eval('#az-list li .n', a => a.map(e => e.textContent));
    ok(gold.length > 5 && gold.every(t => /gold/i.test(t)), 'ETF search "gold": ' + gold.length + ' ETFs, flat list');
    ok(await n(pg, '#az-list .ds-az-g') === 0, 'search results drop the letter headings');
    await pg.close();

    // switcher keeps the letter when it can
    pg = await open('stocks-list-a.html');
    const sw = await pg.$$eval('.ds-az-sw a', a => a.map(x => [x.textContent.replace(/\s+/g, ' ').trim(), x.getAttribute('href'), x.getAttribute('aria-current')]));
    ok(sw[0][0] === 'Stocks 5,956' && sw[0][2] === 'page' && sw[1][0] === 'ETFs 374' && /etf-list-a\.html$/.test(sw[1][1]), 'switcher: Stocks (current) and ETFs, keeps letter A (' + JSON.stringify(sw) + ')');
    await pg.close();
    pg = await open('stocks-list-f.html');
    ok(/etf-list\.html$/.test(await pg.$eval('.ds-az-sw a:nth-child(2)', e => e.getAttribute('href'))), 'switcher falls back to the ETF root when ETFs have no such letter');
    await pg.close();
    pg = await open('etf-list-m.html');
    ok(/stocks-list-m\.html$/.test(await pg.$eval('.ds-az-sw a:nth-child(1)', e => e.getAttribute('href'))), 'ETF page switches back to Stocks M');
    await pg.close();

    // stocks root: chunked
    pg = await open('stocks-list.html', { wait: 500 });
    ok(await n(pg, '#az-list li') === 120 && await pg.isVisible('#az-more') && /Showing 120 of 5,956/.test(await txt(pg, '#az-count')), 'stocks root: 120 names in the markup, Show more for the rest');
    ok(await n(pg, '#az-list .ds-az-g') === 1 && /^A 594 stocks$/.test(await txt(pg, '.ds-az-lh')), 'letter heading with its total count (A 594 stocks)');
    const t0 = Date.now();
    for (let i = 0; i < 3; i++) { await pg.click('#az-more'); await settle(pg, 30); }
    ok(await n(pg, '#az-list li') === 1020 && /Showing 1,020 of 5,956/.test(await txt(pg, '#az-count')), 'three clicks add 900 names (1,020 shown)');
    const heads = await pg.$$eval('.ds-az-lh span', a => a.map(e => e.textContent));
    ok(heads.join('') === 'ABCD'.slice(0, heads.length) && heads.length >= 2, 'groups continue in letter order (' + heads + ')');
    ok(await pg.$$eval('#az-list .ds-az-g', a => a.every(g => g.querySelectorAll('li').length > 0)), 'no empty letter group');
    await pg.fill('#az-q', 'reliance'); await settle(pg, 300);
    const rel = await pg.$$eval('#az-list li .n', a => a.map(e => e.textContent));
    ok(rel.length >= 3 && rel.some(t => /Reliance Industries/.test(t)), 'search across all 5,956 names finds Reliance Industries (' + rel.length + ' results)');
    await pg.fill('#az-q', 'tcs'); await settle(pg, 300);
    ok(await pg.$eval('#az-list li', e => /Tata Consultancy/.test(e.querySelector('.n').textContent) && e.querySelector('.s').textContent === 'TCS'), 'search "tcs": Tata Consultancy Services first, symbol TCS');
    ok(await pg.$eval('#az-list li a', e => /^stock-tata-consultancy-serv.*\.html$/.test(e.getAttribute('href'))), 'the result links to the local stock page');
    await pg.fill('#az-q', ''); await settle(pg, 300);
    ok(await n(pg, '#az-list li') === 120, 'clearing the search restores the first 120');
    // ext links: the five stocks without a local page link to the live site
    await pg.fill('#az-q', 'sanco industries'); await settle(pg, 300);
    ok(await pg.$$eval('#az-list li a', a => a.some(x => /^https:\/\/www\.indiabullssecurities\.com\/stock\/sanco-industries-ltd$/.test(x.href) && x.rel === 'noopener')), 'a stock without a local page links to the live site');
    await pg.close();
    pg = await open('stocks-list.html?q=infosys', { wait: 500 });
    ok(await pg.inputValue('#az-q') === 'infosys' && await n(pg, '#az-list li') >= 1, 'root deep link ?q=infosys works (' + await n(pg, '#az-list li') + ' results)');
    await pg.close();

    // back to top
    pg = await open('stocks-list-s.html', { h: 700 });
    ok(await pg.$eval('#az-top', e => getComputedStyle(e).visibility) === 'hidden', 'floating back to top is hidden at the top');
    await pg.evaluate(() => window.scrollTo(0, 3000)); await settle(pg, 250);
    ok(await pg.$eval('#az-top', e => getComputedStyle(e).visibility) === 'visible', 'floating back to top appears after scrolling');
    const bt = await pg.$eval('#az-top', e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(innerHeight - r.bottom)]; });
    ok(bt[0] >= 40 && bt[2] >= 20, 'button is 40px or more and clear of the bottom edge (' + bt + ')');
    await pg.click('#az-top'); await settle(pg, 500);
    ok(await pg.evaluate(() => scrollY) === 0 && await pg.evaluate(() => document.activeElement.tagName) === 'H1', 'back to top scrolls up and moves focus to the heading');
    await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await settle(pg, 150);
    await pg.click('#az-btt'); await settle(pg, 500);
    ok(await pg.evaluate(() => scrollY) === 0, 'the Back to top link below the list works too');
    await pg.close();

    // phone and desktop, both themes
    for (const theme of ['light', 'dark']) for (const [w, f] of [[390, 'stocks-list-s'], [1280, 'stocks-list-s'], [390, 'stocks-list'], [1280, 'etf-list']]) {
      pg = await open(f + '.html', { w, h: 844, theme, wait: 400 });
      const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const strip = await pg.$eval('#az-strip ul', e => [e.scrollWidth, e.clientWidth]);
      const rows = await pg.$$eval('#az-list a.ds-az-i', a => a.slice(0, 40).map(e => Math.round(e.getBoundingClientRect().height)));
      ok(ov <= 0 && rows.every(h => h >= 44), `${f} ${w} ${theme}: no sideways page scroll (${ov}), name rows 44px or more; strip ${strip[0]} in ${strip[1]}`);
      if (w === 1280) ok(strip[0] <= strip[1] + 1, `${f} 1280 ${theme}: all 28 letters fit without scrolling`);
      await pg.close();
    }
  }

  console.log(`\n${passes} passed, ${fails} failed`);
  console.log(fails ? 'FAILED' : 'ALL PASSED');
  await b.close();
  process.exit(fails ? 1 : 0);
})();
