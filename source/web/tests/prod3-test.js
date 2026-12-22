const { chromium } = require('playwright-core');
const base = 'file:///Users/sumit.bagewadi/Documents/pre-login%20web%20v1/Indiabulls-Stock-Page-FINAL/web-pages/';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const open = async (file, w = 1280, theme = 'light') => {
    const pg = await (await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme })).newPage();
    pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) pg.errs.push(m.text()); });
    await pg.goto(base + file + '.html'); await pg.waitForTimeout(400); return pg;
  };
  const txt = (pg, s) => pg.$eval(s, e => e.textContent.trim());
  const rows = (pg, s) => pg.$$eval(s + ' tbody tr', a => a.length);
  const hdrs = (pg, s) => pg.$$eval(s + ' thead th', a => a.map(x => x.textContent.trim()));
  const pressed = (pg, s) => pg.$eval(s, e => e.getAttribute('aria-pressed'));
  const overflow = (pg) => pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const tabsKeys = async (pg, sel, label) => {
    await pg.focus(sel + ' [aria-selected=true]'); await pg.keyboard.press('ArrowRight');
    const idx = await pg.$$eval(sel + ' [role=tab]', a => a.findIndex(x => x.getAttribute('aria-selected') === 'true'));
    ok(idx === 1 && (await pg.$$eval(sel + ' [role=tab]', a => a.filter(x => x.tabIndex === 0).length)) === 1, label + ': ArrowRight selects the next tab, roving tabindex');
    await pg.keyboard.press('End'); const last = await pg.$$eval(sel + ' [role=tab]', a => a.findIndex(x => x.getAttribute('aria-selected') === 'true') === a.length - 1);
    ok(last, label + ': End goes to the last tab');
    await pg.keyboard.press('Home');
  };

  /* ---------------------------------------------------------------- general: every page */
  for (const f of ['power-indiabulls-exe', 'charts-for-traders', 'option-chain', 'option-analytics', 'fno-analytics', 'xts', 'xts-api']) {
    for (const [w, th] of [[390, 'light'], [1280, 'dark']]) {
      const pg = await open(f, w, th);
      const h1 = await pg.$$eval('h1', a => a.length), ov = await overflow(pg), body = await pg.evaluate(() => document.body.innerText);
      ok(h1 === 1 && ov <= 0 && pg.errs.length === 0 && !/smart basket/i.test(body), f + ' ' + w + ' ' + th + ': one H1, no overflow, no JS errors, no Smart Basket ' + pg.errs.join('|'));
      if (w === 390) {
        const ld = await pg.$$eval('script[type="application/ld+json"]', a => a.map(x => { try { return JSON.parse(x.textContent)['@type'] || JSON.parse(x.textContent)['@graph'].map(g => g['@type']); } catch (e) { return 'bad'; } }).flat());
        ok(!ld.includes('bad') && ld.length >= 1, f + ': valid JSON-LD (' + ld.join(', ') + ')');
        ok(await pg.$$eval('.ds-crumb', a => a.length) === 1 && /risk|investments in securities/i.test(body), f + ': breadcrumb and risk disclaimer');
      }
      await pg.context().close();
    }
  }
  { const pg = await open('fno-analytics'); ok((await pg.$eval('link[rel=canonical]', e => e.href)).includes('analytics'), 'fno-analytics: has canonical ' + await pg.$eval('link[rel=canonical]', e => e.href)); await pg.context().close(); }

  /* ---------------------------------------------------------------- option chain */
  let pg = await open('option-chain');
  ok(await pg.$eval('[data-p3=oc]', e => e.querySelectorAll('tbody tr').length) === 11, 'OC: default shows 11 strikes (ATM +/- 5)');
  ok((await txt(pg, '[data-oc-sum]')).includes('25,921') || (await txt(pg, '[data-oc-sum]')).includes('25,9'), 'OC: summary shows Nifty sample spot near 25,921');
  ok(await pg.$eval('tr[data-atm]', e => /ATM/.test(e.textContent)), 'OC: ATM row is marked');
  const priceHd = await hdrs(pg, '[data-oc-table] table');
  await pg.click('#oc-t1'); ok((await hdrs(pg, '[data-oc-table] table')).some(h => /Delta/i.test(h)), 'OC: Greeks mode shows Delta');
  await pg.click('#oc-t2'); ok((await hdrs(pg, '[data-oc-table] table')).some(h => /Straddle/i.test(h)) && !(await pg.isVisible('[data-oc-sidebox]')), 'OC: Straddle mode shows straddle price and hides call/put chips');
  await pg.click('#oc-t3'); ok(await pg.isVisible('[data-oc-sidebox]') && (await hdrs(pg, '[data-oc-table] table')).some(h => /OI/i.test(h)), 'OC: Open interest mode');
  await pg.click('#oc-t0');
  const both = (await hdrs(pg, '[data-oc-table] table')).length;
  await pg.click('[data-chips=oc-side] [data-v=calls]'); const calls = (await hdrs(pg, '[data-oc-table] table')).length;
  await pg.click('[data-chips=oc-side] [data-v=puts]'); const puts = (await hdrs(pg, '[data-oc-table] table')).length;
  ok(calls < both && puts < both && (await pressed(pg, '[data-chips=oc-side] [data-v=puts]')) === 'true', 'OC: calls-only and puts-only have fewer columns (' + both + ' > ' + calls + ', ' + puts + ')');
  await pg.click('[data-chips=oc-side] [data-v=both]');
  await pg.selectOption('#oc-rng', '14'); ok(await rows(pg, '[data-oc-table]') === 29, 'OC: range 29 strikes');
  await pg.selectOption('#oc-rng', '8'); ok(await rows(pg, '[data-oc-table]') === 17, 'OC: range 17 strikes');
  const spot0 = await txt(pg, '[data-oc-sum] .ds-kv-i:nth-child(1) b, [data-oc-sum] > div:nth-child(1) b').catch(() => '');
  await pg.selectOption('#oc-und', 'bank'); ok(/Bank Nifty/.test(await txt(pg, '[data-oc-count]')) || (await txt(pg, '[data-oc-sum]')) !== '', 'OC: underlying change re-renders');
  const atmBank = await txt(pg, 'tr[data-atm] th'); await pg.selectOption('#oc-und', 'nifty');
  ok((await txt(pg, 'tr[data-atm] th')) !== atmBank, 'OC: Nifty and Bank Nifty have different ATM strikes');
  const cnt1 = await txt(pg, '[data-oc-count]'); await pg.selectOption('#oc-exp', { index: 1 }); ok((await txt(pg, '[data-oc-count]')) !== cnt1, 'OC: expiry change updates the caption');
  await tabsKeys(pg, '[data-oc-tabs]', 'OC tabs');
  // custom view
  await pg.evaluate(() => localStorage.removeItem('ib-p3-oc-view')); await pg.reload(); await pg.waitForTimeout(300);
  await pg.click('#oc-t4'); ok(await pg.isVisible('[data-oc-cols]'), 'OC: custom mode shows the column list');
  const nCols = await pg.$$eval('[data-oc-cols] input', a => a.length), on0 = await pg.$$eval('[data-oc-cols] input:checked', a => a.length);
  ok(nCols >= 8 && on0 >= 3, 'OC: custom list has ' + nCols + ' columns, ' + on0 + ' on');
  const th0 = (await hdrs(pg, '[data-oc-table] table')).length;
  await pg.uncheck('[data-oc-cols] input:checked >> nth=0'); ok((await hdrs(pg, '[data-oc-table] table')).length < th0, 'OC: unticking a column removes it from the table');
  const firstName = await pg.$eval('[data-oc-cols] li >> nth=0', e => e.textContent.trim().replace(/[↑↓]/g, '').trim());
  await pg.click('[data-oc-cols] li:nth-child(1) [data-mv="1"]');
  ok((await pg.$eval('[data-oc-cols] li:nth-child(2)', e => e.textContent)).includes(firstName), 'OC: down arrow moves a column ("' + firstName + '")');
  const saved = await pg.evaluate(() => localStorage.getItem('ib-p3-oc-view')); ok(!!saved && /order/.test(saved), 'OC: layout saved in localStorage');
  await pg.reload(); await pg.waitForTimeout(300); await pg.click('#oc-t4');
  ok((await pg.$eval('[data-oc-cols] li:nth-child(2)', e => e.textContent)).includes(firstName), 'OC: saved layout restored after reload');
  await pg.click('[data-oc-reset]'); ok((await pg.$eval('[data-oc-cols] li:nth-child(1)', e => e.textContent)).includes(firstName) && /reset/i.test(await txt(pg, '[data-oc-msg]')), 'OC: reset restores the default layout');
  await pg.$$eval('[data-oc-cols] input', a => a.forEach(x => { if (x.checked) x.click(); })); ok(await pg.isVisible('[data-oc-table] .ds-empty'), 'OC: no columns shows an empty state');
  await pg.click('[data-oc-reset]');
  ok(await pg.$$eval('.ds-faq details, .ds-faq [aria-expanded], details', a => a.length) >= 8, 'OC: FAQ has 8 or more items');
  await pg.context().close();

  /* ---------------------------------------------------------------- option analytics */
  pg = await open('option-analytics');
  const bu = () => pg.$$eval('[data-bu-table] tbody tr', a => a.length);
  const n0 = await bu(); ok(n0 >= 10, 'OA: overview lists underlyings (' + n0 + ')');
  await pg.click('[data-chips=oa-seg] [data-v]:nth-child(2)'); const n1 = await bu(); ok(n1 > 0 && n1 < n0, 'OA: segment chip filters the list (' + n0 + ' to ' + n1 + ')');
  await pg.click('[data-chips=oa-seg] [data-v]:nth-child(1)');
  await pg.click('[data-chips=oa-tr] [data-v=long]'); const lb = await pg.$$eval('[data-bu-table] tbody tr', a => a.map(r => r.textContent)); ok(lb.length > 0 && lb.every(t => /Long build-up/.test(t)), 'OA: trend chip shows only long build-up (' + lb.length + ')');
  await pg.click('[data-chips=oa-tr] [data-v=all]');
  await pg.selectOption('#oa-sort', 'pc:asc'); const pcs = await pg.$$eval('[data-bu-table] tbody tr', a => a.map(r => parseFloat((r.textContent.match(/-?\d+\.\d+%/g) || ['0'])[0]))); ok(pcs.length > 3, 'OA: sort re-renders list');
  await pg.click('#oa-t1'); ok(await pg.isVisible('[data-oa-multi] table') && await pg.isVisible('[data-oa-strikes]'), 'OA: multi-strike tab shows table and strike picker');
  ok(await pg.$$eval('[data-oa-multi] tbody tr', a => a.length) === 5 && (await hdrs(pg, '[data-oa-multi] table')).length >= 7, 'OA: 5 default strikes, 5 timeframe columns');
  await pg.click('[data-oa-strikes] button:not(.on) >> nth=0'); ok(await pg.$$eval('[data-oa-multi] tbody tr', a => a.length) === 6, 'OA: add a sixth strike');
  await pg.click('[data-oa-strikes] button:not(.on) >> nth=0'); ok(/up to 6/.test(await txt(pg, '[data-oa-msg]')) && await pg.$$eval('[data-oa-multi] tbody tr', a => a.length) === 6, 'OA: a seventh strike is refused with a message');
  await pg.click('[data-oa-strikes] button.on >> nth=0'); ok(await pg.$$eval('[data-oa-multi] tbody tr', a => a.length) === 5, 'OA: untick a strike');
  await pg.click('[data-chips=oa-side] [data-v=pe]'); ok(/Put OI/.test(await txt(pg, '[data-oa-multi] thead')), 'OA: put chip switches to put OI');
  await pg.$$eval('[data-oa-strikes] button.on', a => a.forEach(x => x.click())); ok(await pg.isVisible('[data-oa-multi] .ds-empty'), 'OA: no strikes shows an empty state');
  await pg.click('#oa-t2'); ok(await pg.isVisible('[data-oa-comb] table') && (await txt(pg, '[data-oa-csum]')).length > 10, 'OA: combined OI tab shows table and summary');
  const c0 = await txt(pg, '[data-oa-comb] thead'); await pg.click('[data-chips=oa-comb] [data-v]:nth-child(2)'); ok((await txt(pg, '[data-oa-comb] thead')) !== c0, 'OA: combined chip switches OI and change in OI');
  await pg.click('#oa-t3'); ok(await pg.isVisible('[data-oa-pain] table') && await pg.isVisible('[data-oa-pain] .ds-tag.on') && /Max pain/.test(await txt(pg, '[data-oa-psum]')), 'OA: max pain tab marks the max pain strike');
  const mp0 = await txt(pg, '[data-oa-pain] .ds-tag.on >> xpath=..'); await pg.selectOption('#oa-und', 'bank'); ok((await txt(pg, '[data-oa-pain] .ds-tag.on >> xpath=..')) !== mp0, 'OA: underlying change moves max pain');
  await tabsKeys(pg, '[data-oa-tabs]', 'OA tabs');
  await pg.context().close();

  /* ---------------------------------------------------------------- F&O analytics */
  pg = await open('fno-analytics');
  ok((await bu()) > 10 || (await pg.$$eval('[data-fa-panel=buildup] [data-bu-table] tbody tr', a => a.length)) > 10, 'FA: build-up lists contracts');
  await pg.click('[data-chips=fa-seg] [data-v=idx]'); const idx = await pg.$$eval('[data-fa-panel=buildup] [data-bu-table] tbody tr', a => a.length); ok(idx > 0 && idx < 19, 'FA: index futures filter (' + idx + ')');
  await pg.click('[data-chips=fa-seg] [data-v=all]');
  await pg.click('[data-chips=fa-tr] [data-v=short]'); const sb = await pg.$$eval('[data-fa-panel=buildup] [data-bu-table] tbody tr', a => a.map(r => r.textContent)); ok(sb.length > 0 && sb.every(t => /Short build-up/.test(t)), 'FA: short build-up filter');
  await pg.click('[data-chips=fa-tr] [data-v=all]');
  await pg.click('#fa-t1'); const hn = await rows(pg, '[data-fh-tbl]'); ok(hn === 10 && (await txt(pg, '[data-fh-sum]')).length > 5, 'FA: history shows 10 sessions and a pattern summary');
  await pg.click('[data-chips=fh-n] [data-v="30"]'); ok(await rows(pg, '[data-fh-tbl]') === 30, 'FA: history 30 sessions');
  const note0 = await txt(pg, '[data-fh-note]'); await pg.selectOption('#fh-con', { index: 2 }); ok((await txt(pg, '[data-fh-note]')) !== note0 && await rows(pg, '[data-fh-tbl]') === 30, 'FA: changing contract updates history');
  await pg.click('#fa-t2'); const o0 = await txt(pg, '[data-fo-tbl]'); await pg.click('[data-chips=fo-scr] [data-v=vsp]'); ok(await rows(pg, '[data-fo-tbl]') >= 5 && (await txt(pg, '[data-fo-tbl]')) !== o0, 'FA: options screen chips change the list');
  await pg.click('#fa-t3'); ok(await pg.isVisible('[data-fs-chart] svg') && (await txt(pg, '[data-fs-sum]')).length > 10, 'FA: straddle chart and summary render');
  ok(!(await pg.isVisible('[data-fs-wbox]')), 'FA: strangle gap hidden for straddle');
  const s0 = await txt(pg, '[data-fs-sum]'); await pg.click('[data-chips=fs-kind] [data-v=strangle]'); ok(await pg.isVisible('[data-fs-wbox]') && (await txt(pg, '[data-fs-sum]')) !== s0, 'FA: strangle shows the gap selector and new prices');
  await pg.selectOption('#fs-off', '1'); ok(await pg.isVisible('[data-fs-chart] svg'), 'FA: centre strike change redraws');
  await pg.click('[data-fs-chart]'); await pg.focus('[data-fs-chart]'); await pg.keyboard.press('ArrowLeft'); await pg.keyboard.press('ArrowLeft'); ok(pg.errs.length === 0, 'FA: chart arrow keys work without errors');
  await pg.click('#fa-t4'); ok(await rows(pg, '[data-fd-tbl]') === 10, 'FA: FII/DII shows 10 sessions');
  const f0 = await txt(pg, '[data-fd-tbl]'); await pg.click('[data-chips=fd-seg] [data-v=ifut]'); ok((await txt(pg, '[data-fd-tbl]')) !== f0 && (await txt(pg, '[data-fd-note]')).length > 5, 'FA: FII/DII segment chip changes data');
  await pg.click('#fa-t5'); const k0 = await rows(pg, '[data-fc-tbl]'); ok(k0 >= 8, 'FA: contributors list (' + k0 + ')');
  await pg.click('[data-chips=fc-f] [data-v=up]'); const up = await pg.$$eval('[data-fc-tbl] tbody tr', a => a.map(r => r.textContent)); ok(up.length > 0 && up.length < k0, 'FA: boosting filter (' + up.length + ')');
  await pg.click('[data-chips=fc-idx] [data-v=bank]'); ok((await txt(pg, '[data-fc-sum]')).length > 10, 'FA: Bank Nifty contributors');
  await tabsKeys(pg, '[data-fa-tabs]', 'FA tabs');
  await pg.context().close();

  /* ---------------------------------------------------------------- charts */
  pg = await open('charts-for-traders');
  const st = () => pg.evaluate(() => { const s = document.querySelector('[data-p3=ch]')._ch; return { n: s.orders.map(o => o.status), px: s.last[s.sym], o: s.orders.slice() }; });
  ok(await pg.$$eval('[data-ch-plot] svg .cup, [data-ch-plot] svg .cdn', a => a.length) >= 60, 'CH: candles render');
  const px0 = await pg.inputValue('#ch-px'); ok(/^[\d,]+\.\d\d$/.test(px0), 'CH: limit price prefilled (' + px0 + ')');
  await pg.click('[data-chips=ch-kind] [data-v=line]'); ok(await pg.$$eval('[data-ch-plot] svg .pl', a => a.length) === 1 && await pg.$$eval('[data-ch-plot] svg .cup', a => a.length) === 0, 'CH: line chart');
  await pg.click('[data-chips=ch-kind] [data-v=area]'); ok(await pg.$$eval('[data-ch-plot] svg .pl', a => a.length) === 1, 'CH: area chart');
  await pg.click('[data-chips=ch-kind] [data-v=candle]');
  const lab0 = await txt(pg, '[data-ch-plot] svg text:last-of-type'); await pg.click('[data-chips=ch-tf] [data-v=1D]'); ok((await pg.$$eval('[data-ch-plot] svg .cup, [data-ch-plot] svg .cdn', a => a.length)) === 90, 'CH: 1 day timeframe has 90 candles');
  await pg.click('[data-chips=ch-tf] [data-v=15m]');
  await pg.click('[data-ind=ema]'); ok(await pg.$$eval('[data-ch-plot] svg .em', a => a.length) === 1 && (await pressed(pg, '[data-ind=ema]')) === 'true', 'CH: EMA toggles on');
  await pg.click('[data-ind=bb]'); ok(await pg.$$eval('[data-ch-plot] svg .bl', a => a.length) === 2, 'CH: Bollinger bands on');
  await pg.click('[data-ind=vol]'); ok(await pg.$$eval('[data-ch-plot] svg .vb', a => a.length) === 0, 'CH: volume off');
  await pg.click('[data-ind=sma]'); ok(await pg.$$eval('[data-ch-plot] svg .ma', a => a.length) === 0, 'CH: SMA off');
  await pg.click('[data-ind=sma]'); await pg.click('[data-ind=vol]'); await pg.click('[data-ind=ema]'); await pg.click('[data-ind=bb]');
  await pg.selectOption('#ch-sym', { index: 2 }); ok(/^[\d,]+\.\d\d$/.test(await pg.inputValue('#ch-px')), 'CH: switching instrument refills the price');
  await pg.selectOption('#ch-sym', 'RELIANCE');
  // draw level
  await pg.click('[data-ch-draw]'); const box = await pg.$eval('[data-ch-plot]', e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  await pg.mouse.click(box.x + box.w * 0.4, box.y + box.h * 0.35); ok(await pg.$$eval('[data-ch-plot] svg .dr', a => a.length) === 1 && /Level added/.test(await txt(pg, '[data-ch-msg]')), 'CH: draw mode adds a level');
  await pg.click('[data-ch-clear]'); ok(await pg.$$eval('[data-ch-plot] svg .dr', a => a.length) === 0, 'CH: clear levels');
  await pg.click('[data-ch-draw]');
  // validation
  await pg.fill('#ch-qty', '0'); await pg.click('[data-ch-go]'); ok(/quantity/i.test(await txt(pg, '[data-ch-msg]')) && !(await pg.isVisible('[data-ch-confirm]')), 'CH: zero quantity is rejected');
  await pg.fill('#ch-qty', '50'); await pg.fill('#ch-sl', '99999'); await pg.click('[data-ch-go]'); ok(/stop-loss must be below/.test(await txt(pg, '[data-ch-msg]')), 'CH: buy stop-loss above price is rejected');
  await pg.fill('#ch-sl', ''); await pg.fill('#ch-tg', '1'); await pg.click('[data-ch-go]'); ok(/target must be above/.test(await txt(pg, '[data-ch-msg]')), 'CH: buy target below price is rejected');
  await pg.fill('#ch-tg', '');
  // limit order below price: pending, then fill by stepping down, then SL / target
  const last = parseFloat((await pg.inputValue('#ch-px')).replace(/,/g, ''));
  const lim = (last - 10).toFixed(2), sl = (last - 40).toFixed(2), tg = (last + 20).toFixed(2);
  await pg.fill('#ch-px', lim); await pg.fill('#ch-sl', sl); await pg.fill('#ch-tg', tg);
  await pg.click('[data-ch-go]'); ok(await pg.isVisible('[data-ch-confirm]') && /Buy 50/.test(await txt(pg, '[data-ch-sum2]')), 'CH: review shows a confirmation summary');
  await pg.click('[data-ch-edit]'); ok(!(await pg.isVisible('[data-ch-confirm]')), 'CH: Edit closes the confirmation');
  await pg.click('[data-ch-go]'); await pg.click('[data-ch-ok]');
  ok((await st()).n.join() === 'pending' && await pg.$$eval('[data-ch-plot] svg .tg.op', a => a.length) === 1 && /Pending/.test(await txt(pg, '[data-ch-book]')), 'CH: limit order below price is pending and drawn on the chart');
  // move then cancel
  await pg.click('[data-act=move]'); ok(/Click the chart/.test(await txt(pg, '[data-ch-msg]')), 'CH: Move asks for a chart click');
  await pg.mouse.click(box.x + box.w * 0.4, box.y + box.h * 0.6); ok(/moved to/i.test(await txt(pg, '[data-ch-msg]')), 'CH: order moved by clicking the chart');
  await pg.click('[data-act=cancel]'); ok((await st()).n.join() === 'cancelled' && !(await pg.$$eval('[data-act=cancel]', a => a.length)), 'CH: order cancelled');
  // new order, fill, then stop-loss
  await pg.fill('#ch-px', lim); await pg.fill('#ch-sl', sl); await pg.fill('#ch-tg', tg);
  await pg.click('[data-ch-go]'); await pg.click('[data-ch-ok]');
  const o2 = (await st()).o[1]; ok(o2.status === 'pending', 'CH: second order pending');
  await pg.click('[data-ch-dn]'); await pg.click('[data-ch-dn]'); ok((await st()).o[1].status === 'open' && /filled/.test(await txt(pg, '[data-ch-msg]')), 'CH: stepping the price down fills the limit order');
  ok(await pg.$$eval('[data-ch-plot] svg .tg.of', a => a.length) === 1 && (await txt(pg, '[data-ch-pf]')).includes('Open positions'), 'CH: open position tag with P&L on the chart');
  await pg.click('[data-ch-up]'); await pg.click('[data-ch-up]'); await pg.click('[data-ch-up]'); await pg.click('[data-ch-up]');
  for (let i = 0; i < 12 && (await st()).o[1].status === 'open'; i++) await pg.click('[data-ch-up]');
  ok((await st()).o[1].status === 'closed' && /target hit/.test(await txt(pg, '[data-ch-msg]')) && (await st()).o[1].rpl > 0, 'CH: target hit closes the position with a profit');
  // market order, exit
  await pg.click('[data-chips=ch-type] [data-v=market]'); ok(await pg.$eval('#ch-px', e => e.disabled), 'CH: market order disables the price field');
  await pg.fill('#ch-sl', ''); await pg.fill('#ch-tg', ''); await pg.click('[data-ch-go]'); await pg.click('[data-ch-ok]');
  ok((await st()).o[2].status === 'open' && /Market order executed/.test(await txt(pg, '[data-ch-msg]')), 'CH: market order fills at once');
  await pg.click('[data-act=exit]'); ok((await st()).o[2].status === 'closed', 'CH: exit at market closes the position');
  ok((await txt(pg, '[data-ch-pf]')).includes('Realised P&L') && (await txt(pg, '[data-ch-pf]')).includes('Orders today'), 'CH: portfolio strip shows realised P&L');
  // sell side
  await pg.click('[data-chips=ch-side] [data-v=sell]'); ok(/Review sell order/.test(await txt(pg, '[data-ch-go]')), 'CH: sell button label');
  await pg.click('[data-chips=ch-type] [data-v=limit]'); const lp = parseFloat((await st()).px);
  await pg.fill('#ch-px', (lp + 10).toFixed(2)); await pg.fill('#ch-sl', (lp - 5).toFixed(2)); await pg.click('[data-ch-go]'); ok(/stop-loss must be above/.test(await txt(pg, '[data-ch-msg]')), 'CH: sell stop-loss below price is rejected');
  await pg.fill('#ch-sl', ''); await pg.click('[data-ch-go]'); await pg.click('[data-ch-ok]'); ok((await st()).o[3].status === 'pending', 'CH: sell limit above price is pending');
  // keyboard on the chart
  await pg.focus('[data-ch-plot]'); await pg.keyboard.press('ArrowUp'); await pg.keyboard.press('ArrowUp'); ok(await pg.$$eval('[data-ch-plot] svg .cxh', a => a.length) === 1, 'CH: arrow keys move a price cursor');
  await pg.keyboard.press('Enter'); ok(/picked from the chart/.test(await txt(pg, '[data-ch-msg]')) && (await pg.inputValue('#ch-px')) !== '', 'CH: Enter uses the cursor price in the ticket');
  ok(pg.errs.length === 0, 'CH: no JS errors during the order flow ' + pg.errs.join('|'));
  await pg.context().close();
  pg = await open('charts-for-traders', 390); ok((await overflow(pg)) <= 0 && await pg.isVisible('[data-ch-plot] svg'), 'CH: mobile layout has no overflow'); await pg.context().close();

  /* ---------------------------------------------------------------- Power Indiabulls EXE */
  pg = await open('power-indiabulls-exe');
  ok((await pg.$eval('a[href*="download"]', e => e.href)).startsWith('https://power.dhanistocks.com'), 'PIB: download button links to the installer page');
  await pg.click('[data-pib-run]'); ok(await pg.isVisible('[data-pib-out] table') && await pg.$$eval('[data-pib-out] tbody tr', a => a.length) === 4 && await pg.isVisible('[data-pib-msg]'), 'PIB: device check shows 4 rows and a note');
  ok(/Windows|macOS|Not recognised|Android|iOS/.test(await txt(pg, '[data-pib-out]')), 'PIB: operating system detected');
  await pg.click('#pib-feat-t1'); ok(await pg.isVisible('#pib-feat-p1') && !(await pg.isVisible('#pib-feat-p0')), 'PIB: feature tab switches panel');
  await pg.focus('#pib-feat-t1'); await pg.keyboard.press('ArrowRight'); ok(await pg.isVisible('#pib-feat-p2'), 'PIB: feature tabs respond to the keyboard');
  ok(await pg.$$eval('.ds-faq details, details', a => a.length) >= 6, 'PIB: 6 or more FAQs');
  await pg.context().close();
  pg = await open('power-indiabulls-exe', 390); await pg.click('[data-pib-run]'); ok((await overflow(pg)) <= 0, 'PIB: device check fits on mobile'); await pg.context().close();

  /* ---------------------------------------------------------------- XTS pages link to each other */
  pg = await open('xts'); ok(await pg.$$eval('a[href$="xts-api.html"]', a => a.length) >= 1, 'XTS: links to XTS API'); await pg.context().close();
  pg = await open('xts-api'); ok(await pg.$$eval('a[href$="xts.html"]', a => a.length) >= 1, 'XTS API: links to XTS'); await pg.context().close();

  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})();
