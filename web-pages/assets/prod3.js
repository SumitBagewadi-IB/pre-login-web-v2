/* pages_prod3: option chain, option analytics, F&O analytics, chart trading and PIB device check.
   Everything here runs on SAMPLE data generated in the browser (deterministic, seeded). Nothing is a market quote.
   Sections: 1 engine, 2 option chain, 3 buildup tables, 4 option analytics, 5 F&O analytics, 6 chart trading, 7 PIB device check. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n, d) { return Number(n).toLocaleString('en-IN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var sg = function (n, d) { return (n > 0 ? '+' : n < 0 ? '-' : '') + fmt(Math.abs(n), d); };
  var cc = function (n) { return n > 0 ? 'ds-pos' : n < 0 ? 'ds-neg' : ''; };
  var rs = function (n, d) { return (n < 0 ? '-' : '') + '₹' + fmt(Math.abs(n), d); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { var u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  var chip = function (g) { var b = $('[data-chips="' + g + '"] [aria-pressed="true"]'); return b ? b.dataset.v : null; };
  var onChip = function (prefix, fn) { document.addEventListener('chipchange', function (e) { if (e.detail.group.indexOf(prefix) === 0) fn(e.detail.group, e.detail.value); }); };
  var chg = function (p, d) { var c = p > 0 ? 'up' : p < 0 ? 'dn' : 'nt', a = p > 0 ? '▲ ' : p < 0 ? '▼ ' : ''; return '<span class="ds-chg ' + c + '">' + a + fmt(Math.abs(p), d == null ? 2 : d) + '%</span>'; };
  var sig = function (t, c) { return '<span class="ds-sig ' + c + '">' + t + '</span>'; };

  /* in-card tab list with roving focus; cb(index, button) */
  function tablist(el, cb) {
    var btns = $$('[role=tab]', el);
    function pick(b, focus) {
      btns.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
      if (focus) b.focus(); cb(btns.indexOf(b), b);
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('[role=tab]'); if (b) pick(b); });
    el.addEventListener('keydown', function (e) {
      var i = btns.indexOf(document.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : -1;
      if (n < 0) return; e.preventDefault(); pick(btns[(n + btns.length) % btns.length], true);
    });
    var cur = btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0] || btns[0];
    cb(btns.indexOf(cur), cur);
    return pick;
  }

  /* =================================================================== 1. engine */
  var UND = {
    nifty: { name: 'Nifty 50', short: 'NIFTY', spot: 25921.2, step: 50, iv: 0.125, oi: 3.4e6 },
    bank: { name: 'Bank Nifty', short: 'BANKNIFTY', spot: 59184.35, step: 100, iv: 0.15, oi: 1.5e6 },
    fin: { name: 'Fin Nifty', short: 'FINNIFTY', spot: 27640.8, step: 50, iv: 0.14, oi: 5e5 }
  };
  var EXP = [{ l: '15 Dec 2026', d: 5 }, { l: '22 Dec 2026', d: 12 }, { l: '29 Dec 2026', d: 19 }];
  var R = 0.065;
  function ncdf(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
  function npdf(x) { return 0.3989423 * Math.exp(-x * x / 2); }
  function bs(S, K, T, v, call) {
    var sq = v * Math.sqrt(T), d1 = (Math.log(S / K) + (R + v * v / 2) * T) / sq, d2 = d1 - sq, df = Math.exp(-R * T);
    var p = call ? S * ncdf(d1) - K * df * ncdf(d2) : K * df * ncdf(-d2) - S * ncdf(-d1);
    return {
      p: Math.max(p, 0.05), delta: call ? ncdf(d1) : ncdf(d1) - 1, gamma: npdf(d1) / (S * sq),
      theta: (-(S * npdf(d1) * v) / (2 * Math.sqrt(T)) - (call ? 1 : -1) * R * K * df * ncdf(call ? d2 : -d2)) / 365, vega: S * npdf(d1) * Math.sqrt(T) / 100
    };
  }
  var r05 = function (x) { return Math.max(0.05, Math.round(x / 0.05) * 0.05); };
  function classify(p, o) {
    if (p >= 0 && o >= 0) return { k: 'long', t: 'Long build-up', c: 'up' };
    if (p < 0 && o >= 0) return { k: 'short', t: 'Short build-up', c: 'dn' };
    if (p >= 0 && o < 0) return { k: 'cover', t: 'Short covering', c: 'up' };
    return { k: 'unwind', t: 'Long unwinding', c: 'dn' };
  }
  var cacheC = {};
  function chain(uk, ei) {
    var key = uk + ei; if (cacheC[key]) return cacheC[key];
    var U = UND[uk], T = EXP[ei].d / 365, r = rng(hash('chain' + key)), atm = Math.round(U.spot / U.step) * U.step, rows = [], i;
    for (i = -14; i <= 14; i++) {
      var K = atm + i * U.step, m = Math.log(K / U.spot), term = 1 + 0.08 * (EXP[ei].d / 20);
      var ivc = (U.iv * (1 + 55 * m * m - 1.1 * m) + (r() - 0.5) * 0.004) * term, ivp = ivc + 0.002 + (r() - 0.5) * 0.002;
      var c = bs(U.spot, K, T, ivc, true), p = bs(U.spot, K, T, ivp, false);
      var near = Math.exp(-Math.pow((K - U.spot) / (U.step * 9), 2)), round = K % (U.step * 4) === 0 ? 1.45 : 1;
      var coiB = U.oi * Math.exp(-Math.pow((K - U.spot - U.step * 3) / (U.step * 8), 2)) * (0.55 + r() * 0.9) * round;
      var poiB = U.oi * Math.exp(-Math.pow((K - U.spot + U.step * 3) / (U.step * 8), 2)) * (0.55 + r() * 0.9) * round;
      var mk = function (b, g, iv, oi) {
        var o = Math.round(oi / 25) * 25, co = Math.round(o * (r() - 0.38) * 0.35 / 25) * 25, pc = (r() - 0.5) * 36;
        return { ltp: r05(b.p), iv: iv, oi: o, coi: co, vol: Math.round(o * (0.4 + r() * 1.5) * (0.3 + near) / 25) * 25, pc: pc, bu: classify(pc, co), delta: b.delta, gamma: b.gamma, theta: b.theta, vega: b.vega };
      };
      rows.push({ k: K, i: i, ce: mk(c, 0, ivc, coiB), pe: mk(p, 0, ivp, poiB) });
    }
    var tc = 0, tp = 0, best = 1e30, mp = atm, hiC = rows[0], hiP = rows[0];
    rows.forEach(function (x) { tc += x.ce.oi; tp += x.pe.oi; if (x.ce.oi > hiC.ce.oi && x.k >= atm) hiC = x; if (x.pe.oi > hiP.pe.oi && x.k <= atm) hiP = x; });
    var pain = rows.map(function (x) {
      var v = 0; rows.forEach(function (y) { v += y.ce.oi * Math.max(0, x.k - y.k) + y.pe.oi * Math.max(0, y.k - x.k); });
      if (v < best) { best = v; mp = x.k; } return { k: x.k, v: v };
    });
    var a = rows[14];
    var d = { u: U, uk: uk, ei: ei, rows: rows, atm: atm, spot: U.spot, tc: tc, tp: tp, pcr: tp / tc, mp: mp, pain: pain, strad: a.ce.ltp + a.pe.ltp, res: hiC.k, sup: hiP.k, days: EXP[ei].d, exp: EXP[ei].l };
    cacheC[key] = d; return d;
  }
  function fillSelects(root, pf) {
    var u = $('#' + pf + '-und', root), e = $('#' + pf + '-exp', root);
    if (u && !u.options.length) u.innerHTML = Object.keys(UND).map(function (k) { return '<option value="' + k + '">' + UND[k].name + '</option>'; }).join('');
    if (e && !e.options.length) e.innerHTML = EXP.map(function (x, i) { return '<option value="' + i + '">'+ x.l + '</option>'; }).join('');
  }
  var kvHtml = function (items) { return items.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); };

  /* =================================================================== 2. option chain */
  var MET = {
    ltp: { l: 'LTP', v: function (c) { return fmt(c.ltp, 2); } },
    iv: { l: 'IV (%)', v: function (c) { return fmt(c.iv * 100, 1); } },
    vol: { l: 'Volume', v: function (c) { return fmt(c.vol); } },
    coi: { l: 'Chg in OI', v: function (c) { return '<span class="' + cc(c.coi) + '">' + sg(c.coi) + '</span>'; } },
    oi: { l: 'OI', v: function (c) { return fmt(c.oi); }, bar: 1 },
    trend: { l: 'Trend', v: function (c) { return sig(c.bu.t, c.bu.c); }, left: 1 },
    delta: { l: 'Delta', v: function (c) { return fmt(c.delta, 2); } },
    gamma: { l: 'Gamma', v: function (c) { return fmt(c.gamma, 4); } },
    theta: { l: 'Theta', v: function (c) { return fmt(c.theta, 2); } },
    vega: { l: 'Vega', v: function (c) { return fmt(c.vega, 2); } }
  };
  var MODES = {
    price: ['ltp', 'iv', 'vol', 'coi', 'oi', 'trend'],
    greeks: ['ltp', 'iv', 'delta', 'gamma', 'theta', 'vega'],
    oi: ['coi', 'oi']
  };
  var INTRO = {
    price: 'Track how positions are built or exited using price and open interest. Trend reads long build-up, short build-up, short covering or long unwinding.',
    greeks: 'Understand how an option price behaves. Delta, Gamma, Theta and Vega show the risk, and implied volatility (IV) shows what the market expects.',
    straddle: 'Evaluate volatility strategies with combined premium. See the ATM straddle price, the breakeven range and a strike-by-strike comparison.',
    oi: 'Read open interest across strikes. Bars show call and put OI by strike, and Chg in OI shows what was added or closed this session.',
    custom: 'Pick the columns you want and set their order. The first column sits next to the strike. Your layout is saved on this device.'
  };
  var OCKEY = 'ib-p3-oc-view';
  var CUSTOM_ALL = ['ltp', 'iv', 'vol', 'coi', 'oi', 'trend', 'delta', 'gamma', 'theta', 'vega'];
  var CUSTOM_DEF = { order: ['ltp', 'iv', 'oi', 'coi', 'vol', 'delta', 'trend', 'gamma', 'theta', 'vega'], on: { ltp: 1, iv: 1, oi: 1, coi: 1, vol: 1, delta: 1, trend: 0, gamma: 0, theta: 0, vega: 0 } };

  function sideHead(mets, cls) { return mets.map(function (m) { return '<th scope="col" class="' + cls + (MET[m].left ? ' l' : '') + '">' + MET[m].l + '</th>'; }).join(''); }
  function chainTable(d, mets, side, n) {
    var calls = mets.slice().reverse(), puts = mets, rows = d.rows.filter(function (x) { return Math.abs(x.i) <= n; });
    var showC = side !== 'puts', showP = side !== 'calls', mx = { ce: 1, pe: 1 };
    rows.forEach(function (x) { mx.ce = Math.max(mx.ce, x.ce.oi); mx.pe = Math.max(mx.pe, x.pe.oi); });
    var h = '<div class="ds-tw ds-p3-oc"><table><caption class="ds-sr">Sample option chain for ' + esc(d.u.name) + ', expiry ' + d.exp + '</caption><thead><tr>';
    if (showC) h += '<th scope="colgroup" colspan="' + calls.length + '" class="g">Calls</th>';
    h += '<th scope="col" rowspan="2" class="k">Strike</th>';
    if (showP) h += '<th scope="colgroup" colspan="' + puts.length + '" class="g">Puts</th>';
    h += '</tr><tr>' + (showC ? sideHead(calls, 'ce') : '') + (showP ? sideHead(puts, 'pe') : '') + '</tr></thead><tbody>';
    rows.forEach(function (x) {
      var atm = x.i === 0, cell = function (side, ms) {
        return ms.map(function (m) {
          var c = x[side], cls = (MET[m].left ? 'l ' : '') + ((side === 'ce' ? x.k < d.spot : x.k > d.spot) ? 'itm ' : '') + (MET[m].bar ? 'ds-cellbar' : ''),
            st = MET[m].bar ? ' style="--w:' + Math.round(c.oi / mx[side] * 100) + '%"' : '';
          return '<td class="' + cls.trim() + '"' + st + '>' + MET[m].v(c) + '</td>';
        }).join('');
      };
      h += '<tr' + (atm ? ' class="hl" data-atm="1"' : '') + '>' + (showC ? cell('ce', calls) : '') + '<th scope="row" class="k">' + fmt(x.k) + (atm ? ' <span class="ds-tag on">ATM</span>' : '') + '</th>' + (showP ? cell('pe', puts) : '') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }
  function straddleTable(d, n) {
    var rows = d.rows.filter(function (x) { return Math.abs(x.i) <= n; });
    var h = '<div class="ds-tw ds-p3-oc"><table><caption class="ds-sr">Sample straddle prices by strike for ' + esc(d.u.name) + ', expiry ' + d.exp + '</caption><thead><tr><th scope="col" class="l">Strike</th><th scope="col">Call LTP</th><th scope="col">Put LTP</th><th scope="col">Straddle price</th><th scope="col">Lower breakeven</th><th scope="col">Upper breakeven</th><th scope="col">Move needed</th></tr></thead><tbody>';
    rows.forEach(function (x) {
      var s = x.ce.ltp + x.pe.ltp;
      h += '<tr' + (x.i === 0 ? ' class="hl" data-atm="1"' : '') + '><th scope="row">' + fmt(x.k) + (x.i === 0 ? ' <span class="ds-tag on">ATM</span>' : '') + '</th><td>' + fmt(x.ce.ltp, 2) + '</td><td>' + fmt(x.pe.ltp, 2) + '</td><td>' + fmt(s, 2) + '</td><td>' + fmt(x.k - s, 2) + '</td><td>' + fmt(x.k + s, 2) + '</td><td>±' + fmt(s / d.spot * 100, 2) + '%</td></tr>';
    });
    return h + '</tbody></table></div>';
  }
  function initOC(root) {
    var pf = 'oc', host = $('[data-oc-table]', root), sum = $('[data-oc-sum]', root), intro = $('[data-oc-intro]', root), cust = $('[data-oc-custom]', root),
      sideBox = $('[data-oc-sidebox]', root), mode = 'price', side = 'both';
    fillSelects(root, pf);
    var load = function () { try { var j = JSON.parse(localStorage.getItem(OCKEY)); if (j && j.order && j.on) return j; } catch (e) { } return JSON.parse(JSON.stringify(CUSTOM_DEF)); };
    var view = load();
    function custList() {
      $('[data-oc-cols]', root).innerHTML = view.order.map(function (m, i) {
        return '<li><label class="ds-p3-ck"><input type="checkbox" value="' + m + '"' + (view.on[m] ? ' checked' : '') + '><span>' + MET[m].l.replace(' (%)', '') + '</span></label>' +
          '<span class="ds-p3-mv"><button type="button" class="ds-icon-btn" data-mv="-1" data-m="' + m + '" aria-label="Move ' + MET[m].l + ' up"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" class="ds-icon-btn" data-mv="1" data-m="' + m + '" aria-label="Move ' + MET[m].l + ' down"' + (i === view.order.length - 1 ? ' disabled' : '') + '>↓</button></span></li>';
      }).join('');
    }
    function save(msg) { try { localStorage.setItem(OCKEY, JSON.stringify(view)); } catch (e) { } var m = $('[data-oc-msg]', root); if (m) m.textContent = msg || 'Layout saved on this device.'; }
    function render() {
      var d = chain($('#oc-und', root).value, +$('#oc-exp', root).value), n = +$('#oc-rng', root).value, html;
      sum.innerHTML = kvHtml([['Spot (sample)', fmt(d.spot, 2)], ['ATM strike', fmt(d.atm)], ['Put-call ratio (OI)', fmt(d.pcr, 2)], ['Max pain', fmt(d.mp)],
        ['ATM straddle price', fmt(d.strad, 2)], ['Breakeven range', fmt(d.atm - d.strad) + ' to ' + fmt(d.atm + d.strad)], ['Highest call OI', fmt(d.res)], ['Highest put OI', fmt(d.sup)]]);
      intro.textContent = INTRO[mode];
      cust.hidden = mode !== 'custom'; sideBox.hidden = mode === 'straddle';
      if (mode === 'straddle') html = straddleTable(d, n);
      else {
        var mets = mode === 'custom' ? view.order.filter(function (m) { return view.on[m]; }) : MODES[mode];
        html = mets.length ? chainTable(d, mets, side, n) : '<div class="ds-empty">Choose at least one column.</div>';
      }
      host.innerHTML = html;
      var w = $('.ds-tw', host), a = $('tr[data-atm] .k', host);
      if (w && a && w.scrollWidth > w.clientWidth) w.scrollLeft = a.offsetLeft - (w.clientWidth - a.offsetWidth) / 2;
      var cnt = $('[data-oc-count]', root); if (cnt) cnt.textContent = (n * 2 + 1) + ' strikes shown around ' + fmt(d.atm) + ', expiry ' + d.exp + ' (' + d.days + ' days)';
    }
    tablist($('[data-oc-tabs]', root), function (i, b) { mode = b.dataset.v; render(); });
    ['#oc-und', '#oc-exp', '#oc-rng'].forEach(function (s) { $(s, root).addEventListener('change', render); });
    onChip('oc-side', function (g, v) { side = v; render(); });
    custList();
    cust.addEventListener('change', function (e) { var c = e.target.closest('input[type=checkbox]'); if (!c) return; view.on[c.value] = c.checked ? 1 : 0; save(); render(); });
    cust.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mv]'), r = e.target.closest('[data-oc-reset]');
      if (b) { var i = view.order.indexOf(b.dataset.m), j = i + (+b.dataset.mv); if (j < 0 || j >= view.order.length) return; var t = view.order[i]; view.order[i] = view.order[j]; view.order[j] = t; custList(); save(); render(); var nb = $('[data-m="' + b.dataset.m + '"][data-mv="' + b.dataset.mv + '"]', root); if (nb && !nb.disabled) nb.focus(); else { var any = $('[data-m="' + b.dataset.m + '"]:not(:disabled)', root); if (any) any.focus(); } }
      if (r) { view = JSON.parse(JSON.stringify(CUSTOM_DEF)); custList(); save('Layout reset to default.'); render(); }
    });
    render();
  }

  /* =================================================================== 3. build-up tables (instruments) */
  var UNI = [['Nifty 50', 'idx', 25921.2], ['Bank Nifty', 'idx', 59184.35], ['Fin Nifty', 'idx', 27640.8], ['Reliance Industries', 'stk', 1334.7], ['HDFC Bank', 'stk', 1005.4], ['ICICI Bank', 'stk', 1388.2],
    ['State Bank of India', 'stk', 842.1], ['Tata Consultancy Services', 'stk', 2664.6], ['Infosys', 'stk', 1221.9], ['Tech Mahindra', 'stk', 963.05], ['HCL Technologies', 'stk', 1512], ['Dr Reddys Laboratories', 'stk', 1437],
    ['JSW Steel', 'stk', 1346.9], ['Bajaj Finance', 'stk', 1087.9], ['Sun Pharma', 'stk', 1915], ['NTPC', 'stk', 328.75], ['Titan Company', 'stk', 4668.4], ['Axis Bank', 'stk', 1260.8], ['Asian Paints', 'stk', 2395.6]];
  var INST = UNI.map(function (u) {
    var r = rng(hash('inst' + u[0])), idx = u[1] === 'idx', pc = (r() - 0.45) * 5.2, oc = (r() - 0.42) * 13;
    return { n: u[0], t: u[1], px: u[2], pc: Math.round(pc * 100) / 100, oi: Math.round((idx ? 9e6 : 1.5e6) * (0.3 + r() * 2.4) / 25) * 25, oc: Math.round(oc * 100) / 100,
      vol: Math.round((idx ? 6e6 : 9e5) * (0.4 + r() * 2) / 25) * 25, part: Math.round((0.6 + r() * 2.4) * 10) / 10, bu: classify(pc, oc), mon: 'DEC' };
  });
  function buRows(list, cols) {
    return list.map(function (x) {
      var c = { name: '<th scope="row">' + esc(x.n) + (cols.fut ? '<small>' + (x.t === 'idx' ? 'Index' : 'Stock') + ' future, ' + x.mon + '</small>' : '') + '</th>', px: '<td>' + fmt(x.px, 2) + '</td>', pc: '<td>' + chg(x.pc) + '</td>',
        oi: '<td>' + fmt(x.oi) + '</td>', oc: '<td><span class="' + cc(x.oc) + '">' + sg(x.oc, 2) + '%</span></td>', vol: '<td>' + fmt(x.vol) + '</td>',
        part: '<td class="ds-p3-part"><span class="ds-p3-pn">' + fmt(x.part, 1) + '×</span><span class="ds-bar"><i style="width:' + Math.round(clamp(x.part / 3, 0.04, 1) * 100) + '%"></i></span></td>', bu: '<td class="l">' + sig(x.bu.t, x.bu.c) + '</td>' };
      return '<tr>' + cols.keys.map(function (k) { return c[k]; }).join('') + '</tr>';
    }).join('');
  }
  function initBU(root, pf, fut) {
    var host = $('[data-bu-table]', root), cnt = $('[data-bu-n]', root), sortEl = $('#' + pf + '-sort', root), q = $('#' + pf + '-q', root);
    var cols = fut ? { fut: 1, keys: ['name', 'px', 'pc', 'oi', 'oc', 'vol', 'part', 'bu'], heads: [['Contract', 1], ['Price', 0], ['Price chg', 0], ['OI', 0], ['OI chg', 0], ['Volume', 0], ['Participation', 0], ['Build-up', 1]] }
      : { keys: ['name', 'px', 'pc', 'oi', 'oc', 'bu'], heads: [['Underlying', 1], ['Price', 0], ['Price chg', 0], ['OI', 0], ['OI chg', 0], ['Trend', 1]] };
    function render() {
      var seg = fut ? chip(pf + '-seg') : 'all', tr = chip(pf + '-tr'), s = sortEl.value.split(':'), t = q ? q.value.trim().toLowerCase() : '';
      var list = INST.filter(function (x) { return (seg === 'all' || x.t === seg) && (tr === 'all' || x.bu.k === tr) && (!t || x.n.toLowerCase().indexOf(t) > -1); });
      list.sort(function (a, b) { var k = s[0], dir = s[1] === 'asc' ? 1 : -1; return ((a[k] > b[k]) - (a[k] < b[k])) * dir; });
      cnt.textContent = list.length;
      if (!list.length) { host.innerHTML = '<div class="ds-empty">Nothing matches. Choose another build-up type.</div>'; return; }
      host.innerHTML = '<div class="ds-tw"><table><caption class="ds-sr">Sample open interest build-up</caption><thead><tr>' + cols.heads.map(function (h, i) { return '<th scope="col"' + (h[1] && i ? ' class="l"' : '') + '>' + h[0] + '</th>'; }).join('') + '</tr></thead><tbody>' + buRows(list, cols) + '</tbody></table></div>';
    }
    sortEl.addEventListener('change', render); if (q) q.addEventListener('input', render);
    onChip(pf + '-', render); render();
  }

  /* =================================================================== 4. option analytics */
  function initOA(root) {
    var pf = 'oa', ctl = $('[data-oa-ctl]', root), panels = {}, tab = 0, picked = null, side = 'ce', comb = 'oi';
    $$('[data-oa-panel]', root).forEach(function (p) { panels[p.dataset.oaPanel] = p; });
    fillSelects(root, pf);
    var D = function () { return chain($('#oa-und', root).value, +$('#oa-exp', root).value); };
    var TF = [['5 min', 0.06], ['15 min', 0.15], ['30 min', 0.27], ['1 hour', 0.42], ['Day', 1]];
    function strikeButtons(d) {
      var box = $('[data-oa-strikes]', root), rows = d.rows.filter(function (x) { return Math.abs(x.i) <= 5; });
      if (!picked || picked.u !== d.uk + d.ei) picked = { u: d.uk + d.ei, s: [-2, -1, 0, 1, 2] };
      box.innerHTML = rows.map(function (x) { var on = picked.s.indexOf(x.i) > -1; return '<button type="button" data-i="' + x.i + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '>' + fmt(x.k) + '</button>'; }).join('');
    }
    function multi() {
      var d = D(), rows = d.rows.filter(function (x) { return picked.s.indexOf(x.i) > -1; }).sort(function (a, b) { return a.k - b.k; });
      var mx = 1; rows.forEach(function (x) { mx = Math.max(mx, x[side].oi); });
      var h = '<div class="ds-tw"><table><caption class="ds-sr">Sample multi-strike open interest change by timeframe</caption><thead><tr><th scope="col">Strike</th><th scope="col">' + (side === 'ce' ? 'Call' : 'Put') + ' OI</th>' + TF.map(function (t) { return '<th scope="col">' + t[0] + '</th>'; }).join('') + '<th scope="col" class="l">Status</th></tr></thead><tbody>';
      rows.forEach(function (x) {
        var c = x[side], r = rng(hash('ms' + d.uk + d.ei + x.k + side));
        h += '<tr><th scope="row">' + fmt(x.k) + '</th><td class="ds-cellbar" style="--w:' + Math.round(c.oi / mx * 100) + '%">' + fmt(c.oi) + '</td>';
        TF.forEach(function (t) { var v = Math.round(c.coi * t[1] * (0.8 + r() * 0.4) / 25) * 25; h += '<td><span class="' + cc(v) + '">' + sg(v) + '</span></td>'; });
        var up = c.coi >= 0; h += '<td class="l">' + sig((side === 'ce' ? 'Resistance ' : 'Support ') + (up ? 'defended' : 'under attack'), up ? 'up' : 'dn') + '</td></tr>';
      });
      $('[data-oa-multi]', root).innerHTML = rows.length ? h + '</tbody></table></div>' : '<div class="ds-empty">Pick at least one strike to compare.</div>';
    }
    function combined() {
      var d = D(), rows = d.rows.filter(function (x) { return Math.abs(x.i) <= 8; }), key = comb === 'oi' ? 'oi' : 'coi', tc = 0, tp = 0;
      var h = '<div class="ds-tw"><table><caption class="ds-sr">Sample combined call and put open interest by strike</caption><thead><tr><th scope="col">Strike</th><th scope="col">Call ' + (key === 'oi' ? 'OI' : 'chg in OI') + '</th><th scope="col">Put ' + (key === 'oi' ? 'OI' : 'chg in OI') + '</th><th scope="col">Combined</th><th scope="col" class="l">Calls and puts</th><th scope="col" class="l">Balance</th></tr></thead><tbody>';
      rows.forEach(function (x) {
        var c = x.ce[key], p = x.pe[key], t = c + p, ca = Math.abs(c), pa = Math.abs(p), sh = ca + pa ? Math.round(ca / (ca + pa) * 100) : 50; tc += c; tp += p;
        var bal = Math.abs(sh - 50) < 8 ? ['Balanced', 'nt'] : sh > 50 ? ['Call OI higher', 'nt'] : ['Put OI higher', 'nt'];
        var f = function (v) { return key === 'oi' ? fmt(v) : '<span class="' + cc(v) + '">' + sg(v) + '</span>'; };
        h += '<tr' + (x.i === 0 ? ' class="hl"' : '') + '><th scope="row">' + fmt(x.k) + '</th><td>' + f(c) + '</td><td>' + f(p) + '</td><td>' + f(t) + '</td><td class="l"><span class="ds-split" role="img" aria-label="Calls ' + sh + ' percent, puts ' + (100 - sh) + ' percent"><i style="width:' + sh + '%"></i><i style="width:' + (100 - sh) + '%"></i></span></td><td class="l">' + bal[0] + '</td></tr>';
      });
      var pcr = key === 'oi' ? tp / tc : null;
      $('[data-oa-csum]', root).innerHTML = kvHtml([['Call ' + (key === 'oi' ? 'OI' : 'chg in OI'), key === 'oi' ? fmt(tc) : '<span class="' + cc(tc) + '">' + sg(tc) + '</span>'], ['Put ' + (key === 'oi' ? 'OI' : 'chg in OI'), key === 'oi' ? fmt(tp) : '<span class="' + cc(tp) + '">' + sg(tp) + '</span>'],
        ['Combined', key === 'oi' ? fmt(tc + tp) : '<span class="' + cc(tc + tp) + '">' + sg(tc + tp) + '</span>'], [key === 'oi' ? 'Put-call ratio (OI)' : 'Put share of change', key === 'oi' ? fmt(pcr, 2) : fmt(Math.abs(tp) / ((Math.abs(tc) + Math.abs(tp)) || 1) * 100, 0) + '%']]);
      $('[data-oa-comb]', root).innerHTML = h + '</tbody></table></div>';
    }
    function pain() {
      var d = D(), rows = d.pain.filter(function (x) { return Math.abs(x.k - d.atm) <= d.u.step * 10; }), mx = 1, mn = 1e30;
      rows.forEach(function (x) { mx = Math.max(mx, x.v); mn = Math.min(mn, x.v); });
      var dist = d.mp - d.spot;
      $('[data-oa-psum]', root).innerHTML = kvHtml([['Max pain strike', fmt(d.mp)], ['Spot (sample)', fmt(d.spot, 2)], ['Distance from spot', sg(dist, 0) + ' points (' + sg(dist / d.spot * 100, 2) + '%)'], ['Days to expiry', d.days]]);
      var h = '<div class="ds-tw"><table><caption class="ds-sr">Sample payout to option buyers at each expiry price</caption><thead><tr><th scope="col">Expiry price</th><th scope="col">Payout to buyers (₹ Cr)</th><th scope="col" class="l">Relative payout</th></tr></thead><tbody>';
      rows.forEach(function (x) {
        var cr = x.v * 1 / 1e7;
        h += '<tr' + (x.k === d.mp ? ' class="hl"' : '') + '><th scope="row">' + fmt(x.k) + (x.k === d.mp ? ' <span class="ds-tag on">Max pain</span>' : '') + '</th><td>' + fmt(cr, 1) + '</td><td class="l"><span class="ds-bar" role="img" aria-label="' + Math.round(x.v / mx * 100) + ' percent of the highest payout"><i style="width:' + Math.max(3, Math.round(x.v / mx * 100)) + '%"></i></span></td></tr>';
      });
      $('[data-oa-pain]', root).innerHTML = h + '</tbody></table></div>';
    }
    function refresh() {
      ctl.hidden = tab === 0; var d = D(); strikeButtons(d);
      if (tab === 1) multi(); if (tab === 2) combined(); if (tab === 3) pain();
    }
    tablist($('[data-oa-tabs]', root), function (i) { tab = i; $$('[data-oa-panel]', root).forEach(function (p, j) { p.hidden = j !== i; }); refresh(); });
    ['#oa-und', '#oa-exp'].forEach(function (s) { $(s, root).addEventListener('change', function () { picked = null; refresh(); }); });
    $('[data-oa-strikes]', root).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var i = +b.dataset.i, at = picked.s.indexOf(i), msg = $('[data-oa-msg]', root);
      if (at > -1) { picked.s.splice(at, 1); msg.textContent = picked.s.length + ' of 6 strikes selected.'; }
      else if (picked.s.length >= 6) { msg.textContent = 'You can compare up to 6 strikes. Remove one to add another.'; return; }
      else { picked.s.push(i); msg.textContent = picked.s.length + ' of 6 strikes selected.'; }
      b.setAttribute('aria-pressed', at < 0); b.classList.toggle('on', at < 0); multi();
    });
    onChip('oa-side', function (g, v) { side = v; multi(); });
    onChip('oa-comb', function (g, v) { comb = v; combined(); });
    initBU(panels.overview, 'oa', false);
  }

  /* =================================================================== 5. F&O analytics */
  var DATES = (function () { var o = [], d = new Date(Date.UTC(2026, 11, 10)); while (o.length < 40) { var w = d.getUTCDay(); if (w && w < 6) o.push(new Date(d)); d = new Date(d.getTime() - 864e5); } return o; })();
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var dlab = function (d) { return ('0' + d.getUTCDate()).slice(-2) + ' ' + MON[d.getUTCMonth()]; };

  function lineChart(host, cfg) {
    /* cfg: {a:[...], b:[...]|null, labels:[], fmtA, fmtB, aria} ; line a (accent, left axis), b (dashed muted, right axis) */
    var W = Math.max(260, host.clientWidth || 320), H = W < 480 ? 220 : 280, pl = 8, pr = 52, pt = 12, pb = 24, n = cfg.a.length;
    var rangeOf = function (v) { var lo = Math.min.apply(0, v), hi = Math.max.apply(0, v), p = (hi - lo) * 0.1 || 1; return [lo - p, hi + p]; };
    var ra = rangeOf(cfg.a), rb = cfg.b ? rangeOf(cfg.b) : null, x = function (i) { return pl + (W - pl - pr) * i / (n - 1); };
    var ya = function (v) { return pt + (H - pt - pb) * (1 - (v - ra[0]) / (ra[1] - ra[0])); }, yb = function (v) { return pt + (H - pt - pb) * (1 - (v - rb[0]) / (rb[1] - rb[0])); };
    var s = '<svg class="ds-p3-svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">';
    for (var g = 0; g <= 4; g++) { var gy = pt + (H - pt - pb) * g / 4; s += '<line class="gl" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + gy + '" y2="' + gy + '"/><text x="' + (W - pr + 6) + '" y="' + (gy + 4) + '">' + cfg.fmtA(ra[1] - (ra[1] - ra[0]) * g / 4) + '</text>'; }
    var tk = W < 480 ? [0, Math.round(n / 2), n - 1] : [0, Math.round(n / 4), Math.round(n / 2), Math.round(n * 3 / 4), n - 1];
    tk.forEach(function (i, j) { s += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="' + (j === 0 ? 'start' : j === tk.length - 1 ? 'end' : 'middle') + '">' + cfg.labels[i] + '</text>'; });
    if (rb) s += '<path class="lb" d="' + cfg.b.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + yb(v).toFixed(1); }).join('') + '"/>';
    s += '<path class="la" d="' + cfg.a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + ya(v).toFixed(1); }).join('') + '"/>';
    s += '<line class="cx" x1="0" x2="0" y1="' + pt + '" y2="' + (H - pb) + '" visibility="hidden"/><circle class="cd" r="4" cx="0" cy="0" visibility="hidden"/></svg>';
    host.innerHTML = s + '<div class="ds-p3-tip" role="status" aria-live="polite" hidden></div>';
    var svg = $('svg', host), tip = $('.ds-p3-tip', host), cx = $('.cx', svg), cd = $('.cd', svg), cur = n - 1;
    function show(i) {
      cur = clamp(i, 0, n - 1); var px = x(cur); cx.setAttribute('x1', px); cx.setAttribute('x2', px); cx.setAttribute('visibility', 'visible');
      cd.setAttribute('cx', px); cd.setAttribute('cy', ya(cfg.a[cur])); cd.setAttribute('visibility', 'visible');
      tip.hidden = false; tip.innerHTML = '<b>' + cfg.labels[cur] + '</b> ' + cfg.fmtA(cfg.a[cur], 1) + (cfg.b ? ' <span>· ' + cfg.nameB + ' ' + cfg.fmtB(cfg.b[cur]) + '</span>' : '');
    }
    host.tabIndex = 0; host.setAttribute('role', 'img'); host.setAttribute('aria-label', cfg.aria);
    host.onpointermove = function (e) { var r = svg.getBoundingClientRect(), f = (e.clientX - r.left) / r.width * W; show(Math.round((f - pl) / (W - pl - pr) * (n - 1))); };
    host.onpointerleave = function () { cx.setAttribute('visibility', 'hidden'); cd.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    host.onkeydown = function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); } else if (e.key === 'Escape') host.onpointerleave(); };
    host.onfocus = function () { show(cur); };
  }

  function initFA(root) {
    var panels = {};
    $$('[data-fa-panel]', root).forEach(function (p) { panels[p.dataset.faPanel] = p; });
    var names = ['buildup', 'history', 'options', 'straddle', 'fiidii', 'contrib'], tab = 0;
    var rendered = {};
    initBU(panels.buildup, 'fa', true);

    /* historical build-up */
    var CON = ['Nifty 50', 'Bank Nifty', 'Reliance Industries', 'HDFC Bank', 'State Bank of India', 'Tata Consultancy Services', 'Infosys'];
    var hs = $('#fh-con', root); hs.innerHTML = CON.map(function (c) { return '<option>' + c + '</option>'; }).join('');
    function hist() {
      var nm = hs.value, n = +chip('fh-n'), r = rng(hash('hist' + nm)), base = UNI.filter(function (u) { return u[0] === nm; })[0][2], oi = 1e6 * (1 + r()), px = base, out = [];
      for (var i = 0; i < 41; i++) { var pc = gauss(r) * 0.9, oc = (r() - 0.45) * 9; px = px * (1 + pc / 100); oi = oi * (1 + oc / 100); out.push({ px: px, pc: pc, oc: oc, oi: oi }); }
      var sess = out.slice(1).map(function (x, i) { return { d: DATES[39 - i] , px: x.px, pc: x.pc, oc: x.oc, oi: x.oi, bu: classify(x.pc, x.oc), nx: i < 39 ? out[i + 2].pc : null }; });
      sess = sess.slice(-n).reverse(); // newest first
      var lastPx = base; var scale = lastPx / sess[0].px; // scale so the newest close equals the sample price
      var cnt = { long: 0, short: 0, cover: 0, unwind: 0 }, nx = { long: [0, 0], short: [0, 0], cover: [0, 0], unwind: [0, 0] };
      sess.forEach(function (s, i) { s.px *= scale; cnt[s.bu.k]++; var nxt = i > 0 ? sess[i - 1] : null; if (nxt) { nx[s.bu.k][1]++; if (nxt.pc > 0) nx[s.bu.k][0]++; } });
      var TY = [['long', 'Long build-up', 'up'], ['short', 'Short build-up', 'dn'], ['cover', 'Short covering', 'up'], ['unwind', 'Long unwinding', 'dn']];
      var top = TY.slice().sort(function (a, b) { return cnt[b[0]] - cnt[a[0]]; })[0];
      var sm = '<div class="ds-tw"><table><caption class="ds-sr">Sample build-up pattern summary</caption><thead><tr><th scope="col">Pattern</th><th scope="col">Sessions</th><th scope="col" class="l">Share of sessions</th><th scope="col">Next session higher</th></tr></thead><tbody>' +
        TY.map(function (t) { var sh = Math.round(cnt[t[0]] / n * 100), p = nx[t[0]]; return '<tr><th scope="row">' + sig(t[1], t[2]) + '</th><td>' + cnt[t[0]] + '</td><td class="l"><span class="ds-bar" role="img" aria-label="' + sh + ' percent of sessions"><i style="width:' + Math.max(2, sh) + '%"></i></span></td><td>' + (p[1] ? p[0] + ' of ' + p[1] : '–') + '</td></tr>'; }).join('') + '</tbody></table></div>';
      var tb = '<div class="ds-tw"><table><caption class="ds-sr">Sample session-by-session build-up for ' + esc(nm) + '</caption><thead><tr><th scope="col">Date</th><th scope="col">Close</th><th scope="col">Price chg</th><th scope="col">OI</th><th scope="col">OI chg</th><th scope="col" class="l">Build-up</th></tr></thead><tbody>' +
        sess.map(function (s) { return '<tr><th scope="row">' + dlab(s.d) + '</th><td>' + fmt(s.px, 2) + '</td><td>' + chg(s.pc) + '</td><td>' + fmt(Math.round(s.oi / 25) * 25) + '</td><td><span class="' + cc(s.oc) + '">' + sg(s.oc, 2) + '%</span></td><td class="l">' + sig(s.bu.t, s.bu.c) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      $('[data-fh-note]', root).textContent = nm + ' showed ' + top[1].toLowerCase() + ' most often in the last ' + n + ' sessions (' + cnt[top[0]] + ' of ' + n + '). This is a pattern count on sample data, not a forecast.';
      $('[data-fh-sum]', root).innerHTML = sm; $('[data-fh-tbl]', root).innerHTML = tb;
    }
    hs.addEventListener('change', hist); onChip('fh-', hist);

    /* options activity */
    function opts() {
      var scr = chip('fo-scr'), all = [];
      ['nifty', 'bank'].forEach(function (uk) { var d = chain(uk, 0); d.rows.filter(function (x) { return Math.abs(x.i) <= 6; }).forEach(function (x) { ['ce', 'pe'].forEach(function (s) { var c = x[s], r = rng(hash('act' + uk + x.k + s)); all.push({ n: d.u.short + ' ' + fmt(x.k) + ' ' + s.toUpperCase(), ltp: c.ltp, pc: c.pc, vol: c.vol, vr: Math.round((0.5 + r() * 4.5) * 10) / 10, oc: c.oi ? c.coi / c.oi * 100 : 0, bu: c.bu, oi: c.oi }); }); }); });
      var key = { act: 'vol', vsp: 'vr', oij: 'oc', prem: 'pc' }[scr], abs = scr === 'prem';
      all.sort(function (a, b) { return abs ? Math.abs(b[key]) - Math.abs(a[key]) : b[key] - a[key]; });
      var top = all.slice(0, 10);
      $('[data-fo-tbl]', root).innerHTML = '<div class="ds-tw"><table><caption class="ds-sr">Sample option contracts with notable activity</caption><thead><tr><th scope="col">Contract</th><th scope="col">LTP</th><th scope="col">Premium chg</th><th scope="col">Volume</th><th scope="col">Volume vs 5-day average</th><th scope="col">OI chg</th><th scope="col" class="l">Build-up</th></tr></thead><tbody>' +
        top.map(function (x) { return '<tr><th scope="row">' + x.n + '</th><td>' + fmt(x.ltp, 2) + '</td><td>' + chg(x.pc, 1) + '</td><td>' + fmt(x.vol) + '</td><td>' + fmt(x.vr, 1) + '×</td><td><span class="' + cc(x.oc) + '">' + sg(x.oc, 1) + '%</span></td><td class="l">' + sig(x.bu.t, x.bu.c) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    onChip('fo-', opts);

    /* straddle and strangle */
    function strad() {
      var uk = $('#fs-und', root).value, kind = chip('fs-kind'), off = +$('#fs-off', root).value, w = +$('#fs-w', root).value, U = UND[uk], atm = Math.round(U.spot / U.step) * U.step;
      $('[data-fs-wbox]', root).hidden = kind !== 'strangle';
      var kc = atm + off * U.step + (kind === 'strangle' ? w * U.step : 0), kp = atm + off * U.step - (kind === 'strangle' ? w * U.step : 0);
      var r = rng(hash('str' + uk)), N = 76, spot = [], a = [], ce = [], pe = [], px = U.spot * (1 + (r() - 0.5) * 0.004), i, lab = [];
      for (i = 0; i < N; i++) { px *= 1 + gauss(r) * 0.00045; spot.push(px); lab.push(('0' + Math.floor((555 + i * 5) / 60)).slice(-2) + ':' + ('0' + ((555 + i * 5) % 60)).slice(-2)); }
      var k = U.spot / spot[N - 1]; spot = spot.map(function (v) { return v * k; });
      spot.forEach(function (S, i) { var T = (5 - i / 76) / 365; var c = bs(S, kc, T, U.iv * 1.02, true).p, p = bs(S, kp, T, U.iv * 1.04, false).p; ce.push(c); pe.push(p); a.push(c + p); });
      var hi = Math.max.apply(0, a), lo = Math.min.apply(0, a), first = a[0], last = a[N - 1];
      $('[data-fs-sum]', root).innerHTML = kvHtml([['Combined premium', fmt(last, 2)], ['Call ' + fmt(kc) + ' CE', fmt(ce[N - 1], 2)], ['Put ' + fmt(kp) + ' PE', fmt(pe[N - 1], 2)], ['Day high', fmt(hi, 2)], ['Day low', fmt(lo, 2)], ['Change from open', '<span class="' + cc(last - first) + '">' + sg((last - first) / first * 100, 2) + '%</span>']]);
      lineChart($('[data-fs-chart]', root), { a: a, b: spot, labels: lab, fmtA: function (v, d) { return fmt(v, d == null ? 0 : 1); }, fmtB: function (v) { return fmt(v, 0); }, nameB: 'Spot', aria: 'Sample ' + kind + ' premium for ' + U.name + ', from ' + fmt(first, 1) + ' at the open to ' + fmt(last, 1) + ' at the close. Use the left and right arrow keys to read values.' });
    }
    $$('#fs-und,#fs-off,#fs-w', root).forEach(function (s) { s.addEventListener('change', strad); }); onChip('fs-', strad);
    window.addEventListener('resize', function () { if (tab === 3 && !panels.straddle.hidden) strad(); });

    /* FII and DII */
    function fii() {
      var seg = chip('fd-seg'), r = rng(hash('fii' + seg)), rows = [], f = { cash: 1, ifut: 0.55, iopt: 1.6, sfut: 0.35 }[seg], tf = 0, td = 0;
      for (var i = 0; i < 10; i++) { var fb = Math.round((9000 + r() * 6000) * f), fs = Math.round(fb * (0.8 + r() * 0.4)), db = Math.round((8000 + r() * 6000) * f), ds = Math.round(db * (0.8 + r() * 0.4)); rows.push({ d: DATES[i], fb: fb, fs: fs, fn: fb - fs, db: db, ds: ds, dn: db - ds }); tf += fb - fs; td += db - ds; }
      var side = function (n) { return n > 0 ? 'net buyers' : n < 0 ? 'net sellers' : 'flat'; };
      $('[data-fd-sum]', root).innerHTML = kvHtml([['FII net, 10 sessions', '<span class="' + cc(tf) + '">' + sg(tf) + ' Cr</span>'], ['DII net, 10 sessions', '<span class="' + cc(td) + '">' + sg(td) + ' Cr</span>'], ['FII last session', '<span class="' + cc(rows[0].fn) + '">' + sg(rows[0].fn) + ' Cr</span>'], ['DII last session', '<span class="' + cc(rows[0].dn) + '">' + sg(rows[0].dn) + ' Cr</span>']]);
      $('[data-fd-note]', root).textContent = 'Over 10 sessions FIIs were ' + side(tf) + ' and DIIs were ' + side(td) + ' in this sample. Institutional flow is context, not a signal.';
      $('[data-fd-tbl]', root).innerHTML = '<div class="ds-tw"><table><caption class="ds-sr">Sample FII and DII activity in ₹ crore</caption><thead><tr><th scope="col">Date</th><th scope="col">FII buy</th><th scope="col">FII sell</th><th scope="col">FII net</th><th scope="col">DII buy</th><th scope="col">DII sell</th><th scope="col">DII net</th></tr></thead><tbody>' +
        rows.map(function (x) { return '<tr><th scope="row">' + dlab(x.d) + '</th><td>' + fmt(x.fb) + '</td><td>' + fmt(x.fs) + '</td><td><span class="' + cc(x.fn) + '">' + sg(x.fn) + '</span></td><td>' + fmt(x.db) + '</td><td>' + fmt(x.ds) + '</td><td><span class="' + cc(x.dn) + '">' + sg(x.dn) + '</span></td></tr>'; }).join('') + '</tbody></table></div>';
    }
    onChip('fd-', fii);

    /* index contributors */
    var CS = { nifty: [['Reliance Industries', 9.1], ['HDFC Bank', 12.9], ['ICICI Bank', 8.6], ['Infosys', 5.4], ['Tata Consultancy Services', 3.9], ['State Bank of India', 3.1], ['Bajaj Finance', 2.2], ['HCL Technologies', 1.8], ['Sun Pharma', 1.7], ['Titan Company', 1.5]],
      bank: [['HDFC Bank', 28.6], ['ICICI Bank', 24.1], ['State Bank of India', 10.2], ['Axis Bank', 8.9], ['Kotak Mahindra Bank', 7.9], ['Bank of Baroda', 3.2], ['Canara Bank', 2.8], ['IndusInd Bank', 2.5], ['Punjab National Bank', 2.4], ['Federal Bank', 2.1]] };
    var CHG = { nifty: 222.3, bank: 468.4 };
    function contrib() {
      var ix = chip('fc-idx'), filt = chip('fc-f'), U = UND[ix], r = rng(hash('contrib' + ix)), rows = CS[ix].map(function (c) {
        var pc = 0.9 + gauss(r) * 1.1; return { n: c[0], w: c[1], pc: pc, pts: U.spot * c[1] / 100 * pc / 100 };
      });
      var sum = rows.reduce(function (a, x) { return a + x.pts; }, 0), oth = CHG[ix] - sum, mv = CHG[ix];
      var abs = rows.map(function (x) { return Math.abs(x.pts); }), tot = abs.reduce(function (a, b) { return a + b; }, 0) + Math.abs(oth);
      var t3 = abs.slice().sort(function (a, b) { return b - a; }).slice(0, 3).reduce(function (a, b) { return a + b; }, 0) / tot * 100;
      var mx = Math.max.apply(0, abs.concat([Math.abs(oth)]));
      var shown = rows.slice().sort(function (a, b) { return b.pts - a.pts; }).filter(function (x) { return filt === 'all' || (filt === 'up' ? x.pts > 0 : x.pts < 0); });
      $('[data-fc-sum]', root).innerHTML = kvHtml([[U.name + ' (sample)', fmt(U.spot, 2)], ['Index move', '<span class="' + cc(mv) + '">' + sg(mv, 2) + ' pts</span>'], ['Top 3 share of gross moves', fmt(t3, 0) + '%'], ['Read', t3 >= 50 ? 'Heavyweight-driven' : 'Broad-based']]);
      var bar = function (v) { return '<span class="ds-bar ds-p3-cb ' + (v >= 0 ? 'up' : 'dn') + '" role="img" aria-label="' + sg(v, 1) + ' points"><i style="width:' + Math.max(3, Math.round(Math.abs(v) / mx * 100)) + '%"></i></span>'; };
      var body = shown.map(function (x) { return '<tr><th scope="row">' + esc(x.n) + '</th><td>' + fmt(x.w, 1) + '%</td><td>' + chg(x.pc) + '</td><td><span class="' + cc(x.pts) + '">' + sg(x.pts, 1) + '</span></td><td class="l">' + bar(x.pts) + '</td></tr>'; }).join('');
      if (filt === 'all') body += '<tr><th scope="row">Other stocks</th><td>–</td><td>–</td><td><span class="' + cc(oth) + '">' + sg(oth, 1) + '</span></td><td class="l">' + bar(oth) + '</td></tr>';
      $('[data-fc-tbl]', root).innerHTML = body ? '<div class="ds-tw"><table><caption class="ds-sr">Sample stock contribution to the ' + esc(U.name) + ' move, in points</caption><thead><tr><th scope="col">Stock</th><th scope="col">Weight</th><th scope="col">Price chg</th><th scope="col">Contribution (pts)</th><th scope="col" class="l">Share of move</th></tr></thead><tbody>' + body + '</tbody></table></div>' : '<div class="ds-empty">No stocks in this group.</div>';
    }
    onChip('fc-', contrib);

    var runs = [function () { }, hist, opts, strad, fii, contrib];
    var order = ['buildup', 'history', 'options', 'straddle', 'fiidii', 'contrib'];
    tablist($('[data-fa-tabs]', root), function (i) {
      tab = i; order.forEach(function (k, j) { panels[k].hidden = j !== i; });
      if (i > 0 && !rendered[i]) { rendered[i] = 1; } if (i > 0) runs[i]();
    });
  }

  /* =================================================================== 6. chart trading */
  var SYMS = { 'NIFTY': ['Nifty 50', 25921.2, 0.0011], 'RELIANCE': ['Reliance Industries', 1334.7, 0.0016], 'HDFCBANK': ['HDFC Bank', 1005.4, 0.0015], 'TCS': ['Tata Consultancy Services', 2664.6, 0.0016] };
  var TFS = { '5m': { n: 75, per: 75, v: 1, lab: 'time' }, '15m': { n: 75, per: 25, v: 1.7, lab: 'time' }, '1h': { n: 70, per: 7, v: 3, lab: 'date' }, '1D': { n: 90, per: 1, v: 4.5, lab: 'date' } };
  function candles(sym, tf, last) {
    var S = SYMS[sym], T = TFS[tf], r = rng(hash('ch' + sym + tf)), out = [], p = S[1], v = S[2] * T.v, i;
    for (i = 0; i < T.n; i++) { var o = p, c = o * (1 + gauss(r) * v), hi = Math.max(o, c) * (1 + r() * v * 0.6), lo = Math.min(o, c) * (1 - r() * v * 0.6); out.push({ o: o, h: hi, l: lo, c: c, v: Math.round(50000 * (0.4 + r() * 1.6)) }); p = c; }
    var k = last / out[T.n - 1].c; out.forEach(function (x) { x.o *= k; x.h *= k; x.l *= k; x.c *= k; });
    out.forEach(function (x, i) {
      var back = Math.floor((T.n - 1 - i) / T.per), d = DATES[back] || DATES[DATES.length - 1], j = i - (T.n - T.per * (back + 1));
      if (T.lab === 'time') { var mins = 555 + j * (tf === '5m' ? 5 : 15), hm = ('0' + Math.floor(mins / 60)).slice(-2) + ':' + ('0' + mins % 60).slice(-2); x.t = tf === '5m' ? hm : dlab(d) + ' ' + hm; }
      else x.t = dlab(d);
    });
    return out;
  }
  var sma = function (c, n) { return c.map(function (x, i) { if (i < n - 1) return null; var s = 0; for (var j = i - n + 1; j <= i; j++) s += c[j].c; return s / n; }); };
  var ema = function (c, n) { var k = 2 / (n + 1), e = null; return c.map(function (x, i) { e = e == null ? x.c : x.c * k + e * (1 - k); return i < n - 1 ? null : e; }); };
  var boll = function (c, n) { var m = sma(c, n); return m.map(function (mu, i) { if (mu == null) return null; var s = 0; for (var j = i - n + 1; j <= i; j++) s += Math.pow(c[j].c - mu, 2); var sd = Math.sqrt(s / n); return [mu - 2 * sd, mu + 2 * sd]; }); };

  function initChart(root) {
    var host = $('[data-ch-plot]', root), st = { sym: 'RELIANCE', tf: '15m', type: 'candle', ind: { sma: 1, ema: 0, bb: 0, vol: 1 }, last: {}, cd: [], orders: [], draws: [], pick: null, lvl: null, seq: 0, draw: false, move: null, pend: null };
    Object.keys(SYMS).forEach(function (k) { st.last[k] = SYMS[k][1]; });
    var msg = $('[data-ch-msg]', root), sel = $('#ch-sym', root);
    sel.innerHTML = Object.keys(SYMS).map(function (k) { return '<option value="' + k + '">' + SYMS[k][0] + '</option>'; }).join(''); sel.value = st.sym;
    var tick = function (s) { return Math.max(0.05, Math.round(st.last[s] * 0.0005 / 0.05) * 0.05); };
    var W = 0, H = 0, PL = 8, PR = 62, PT = 10, PB = 22, VH = 0, y0 = 0, y1 = 1;
    var say = function (t, bad) { msg.textContent = t; msg.classList.toggle('ds-p3-info', !bad); };

    function load() { st.cd = candles(st.sym, st.tf, st.last[st.sym]); }
    function ords(s) { return st.orders.filter(function (o) { return o.sym === (s || st.sym); }); }
    function pnl(o) { var l = st.last[o.sym]; return (l - o.fill) * o.qty * (o.side === 'buy' ? 1 : -1); }
    function X(i) { return PL + (W - PL - PR) * (i + 0.5) / st.cd.length; }
    function Y(p) { return PT + (H - PT - PB - VH) * (1 - (p - y0) / (y1 - y0)); }
    function P(y) { return y0 + (1 - (y - PT) / (H - PT - PB - VH)) * (y1 - y0); }

    function draw() {
      W = Math.max(280, host.clientWidth || 320); H = W < 520 ? 300 : 380; VH = st.ind.vol ? Math.round(H * 0.16) : 0; var cd = st.cd, n = cd.length;
      var lo = Infinity, hi = -Infinity; cd.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
      var bb = st.ind.bb ? boll(cd, 20) : null; if (bb) bb.forEach(function (b) { if (b) { lo = Math.min(lo, b[0]); hi = Math.max(hi, b[1]); } });
      ords().forEach(function (o) { [o.price, o.fill, o.sl, o.tg].forEach(function (v) { if (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }); });
      var pad = (hi - lo) * 0.08; y0 = lo - pad; y1 = hi + pad;
      var bw = Math.max(2, Math.min(12, (W - PL - PR) / n * 0.62)), s = '<svg class="ds-p3-svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">';
      var dec = st.last[st.sym] >= 1000 ? 1 : 2;
      for (var g = 0; g <= 4; g++) { var gv = y1 - (y1 - y0) * g / 4, gy = Y(gv); s += '<line class="gl" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + gy + '" y2="' + gy + '"/><text x="' + (W - PR + 6) + '" y="' + (gy + 4) + '">' + fmt(gv, dec) + '</text>'; }
      var tk = W < 480 ? [0, Math.round(n / 2), n - 1] : [0, Math.round(n / 4), Math.round(n / 2), Math.round(n * 3 / 4), n - 1];
      tk.forEach(function (i, j) { s += '<text x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="' + (j === 0 ? 'start' : j === tk.length - 1 ? 'end' : 'middle') + '">' + cd[i].t + '</text>'; });
      if (st.ind.vol) { var mv = Math.max.apply(0, cd.map(function (c) { return c.v; })); cd.forEach(function (c, i) { var h = (VH - 4) * c.v / mv; s += '<rect class="vb" x="' + (X(i) - bw / 2) + '" y="' + (H - PB - h) + '" width="' + bw + '" height="' + h + '"/>'; }); }
      if (bb) { var up = [], dn = []; bb.forEach(function (b, i) { if (b) { up.push([X(i), Y(b[1])]); dn.push([X(i), Y(b[0])]); } }); s += '<path class="bf" d="' + up.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + dn.reverse().map(function (p) { return 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + 'Z"/>'; }
      if (st.type === 'candle') cd.forEach(function (c, i) { var up = c.c >= c.o; s += '<g class="' + (up ? 'cup' : 'cdn') + '"><line x1="' + X(i) + '" x2="' + X(i) + '" y1="' + Y(c.h) + '" y2="' + Y(c.l) + '"/><rect x="' + (X(i) - bw / 2) + '" y="' + Math.min(Y(c.o), Y(c.c)) + '" width="' + bw + '" height="' + Math.max(1, Math.abs(Y(c.o) - Y(c.c))) + '"/></g>'; });
      else {
        var d = cd.map(function (c, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(c.c).toFixed(1); }).join('');
        if (st.type === 'area') s += '<defs><linearGradient id="ch-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="f0"/><stop offset="1" class="f1"/></linearGradient></defs><path d="' + d + 'L' + X(n - 1) + ' ' + (H - PB - VH) + 'L' + X(0) + ' ' + (H - PB - VH) + 'Z" fill="url(#ch-fill)"/>';
        s += '<path class="pl" d="' + d + '"/>';
      }
      var path = function (arr, cls) { var q = ''; arr.forEach(function (v, i) { if (v != null) q += (q ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }); return '<path class="' + cls + '" d="' + q + '"/>'; };
      if (bb) { s += path(bb.map(function (b) { return b && b[1]; }), 'bl'); s += path(bb.map(function (b) { return b && b[0]; }), 'bl'); }
      if (st.ind.sma) s += path(sma(cd, 20), 'ma');
      if (st.ind.ema) s += path(ema(cd, 50), 'em');
      var tag = function (y, txt, cls) { var w = Math.min(txt.length * 6.4 + 12, W * 0.6); return '<g class="tg ' + cls + '"><rect x="' + (W - PR - w - 4) + '" y="' + (y - 9) + '" width="' + w + '" height="18" rx="4"/><text x="' + (W - PR - w + 2) + '" y="' + (y + 4) + '">' + esc(txt) + '</text></g>'; };
      var lastP = st.last[st.sym], ly = Y(lastP);
      s += '<line class="ll" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + ly + '" y2="' + ly + '"/><g class="lp"><rect x="' + (W - PR + 2) + '" y="' + (ly - 9) + '" width="' + (PR - 4) + '" height="18" rx="4"/><text x="' + (W - PR + 6) + '" y="' + (ly + 4) + '">' + fmt(lastP, dec) + '</text></g>';
      st.draws.filter(function (v) { return v.sym === st.sym; }).forEach(function (v) { s += '<line class="dr" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + Y(v.p) + '" y2="' + Y(v.p) + '"/>' + tag(Y(v.p) - 11, 'Level ' + fmt(v.p, dec), 'lv'); });
      ords().forEach(function (o) {
        var lab = o.side === 'buy' ? 'Buy' : 'Sell';
        if (o.status === 'pending') s += '<line class="od" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + Y(o.price) + '" y2="' + Y(o.price) + '"/>' + tag(Y(o.price), lab + ' limit ' + o.qty + ' @ ' + fmt(o.price, dec), 'op');
        if (o.status === 'open') {
          s += '<line class="of" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + Y(o.fill) + '" y2="' + Y(o.fill) + '"/>';
          var pn = pnl(o); s += tag(Y(o.fill), (o.side === 'buy' ? 'Long ' : 'Short ') + o.qty + ' @ ' + fmt(o.fill, dec) + '  P&L ' + sg(pn, 0), 'of' + (pn > 0 ? ' up' : pn < 0 ? ' dn' : ''));
          if (o.sl) s += '<line class="od" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + Y(o.sl) + '" y2="' + Y(o.sl) + '"/>' + tag(Y(o.sl), 'Stop-loss ' + fmt(o.sl, dec), 'op');
          if (o.tg) s += '<line class="od" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + Y(o.tg) + '" y2="' + Y(o.tg) + '"/>' + tag(Y(o.tg), 'Target ' + fmt(o.tg, dec), 'op');
        }
        if (o.fi != null && o.fi < n && (o.status === 'open' || o.status === 'closed')) { var mx = X(o.fi), my = Y(o.fill); s += '<path class="mk" d="' + (o.side === 'buy' ? 'M' + mx + ' ' + (my - 3) + 'l-5 9h10z' : 'M' + mx + ' ' + (my + 3) + 'l-5 -9h10z') + '"/>'; }
      });
      if (st.lvl != null) { var cy = Y(st.lvl); s += '<line class="cxh" x1="' + PL + '" x2="' + (W - PR) + '" y1="' + cy + '" y2="' + cy + '"/><g class="cp"><rect x="' + (W - PR + 2) + '" y="' + (cy - 9) + '" width="' + (PR - 4) + '" height="18" rx="4"/><text x="' + (W - PR + 6) + '" y="' + (cy + 4) + '">' + fmt(st.lvl, dec) + '</text></g>'; }
      host.innerHTML = s + '</svg>';
      var l = cd[n - 1]; $('[data-ch-ohlc]', root).innerHTML = kvHtml([['Open', fmt(l.o, 2)], ['High', fmt(l.h, 2)], ['Low', fmt(l.l, 2)], ['Close', fmt(l.c, 2)]]);
      host.setAttribute('aria-label', 'Sample ' + SYMS[st.sym][0] + ' ' + st.tf + ' chart. Last price ' + fmt(lastP, 2) + '. Use the up and down arrow keys to move the price level and Enter to use it in the order ticket.');
    }

    function book() {
      var open = st.orders.filter(function (o) { return o.status === 'open'; }), closed = st.orders.filter(function (o) { return o.status === 'closed'; });
      var up = open.reduce(function (a, o) { return a + pnl(o); }, 0), rp = closed.reduce(function (a, o) { return a + o.rpl; }, 0);
      $('[data-ch-pf]', root).innerHTML = kvHtml([['Open positions', open.length], ['Open P&L', '<span class="' + cc(up) + '">' + sg(up, 0) + '</span>'], ['Realised P&L', '<span class="' + cc(rp) + '">' + sg(rp, 0) + '</span>'], ['Orders today', st.orders.length]]);
      var h = $('[data-ch-book]', root);
      if (!st.orders.length) { h.innerHTML = '<div class="ds-empty">No orders yet. Review an order in the ticket to see it on the chart.</div>'; return; }
      h.innerHTML = '<div class="ds-tw"><table><caption class="ds-sr">Sample orders and positions</caption><thead><tr><th scope="col">Instrument</th><th scope="col" class="l">Order</th><th scope="col">Qty</th><th scope="col">Price</th><th scope="col">P&L</th><th scope="col" class="l">Status</th><th scope="col" class="l">Action</th></tr></thead><tbody>' +
        st.orders.slice().reverse().map(function (o) {
          var p = o.status === 'open' ? pnl(o) : o.status === 'closed' ? o.rpl : null, stt = { pending: 'Pending', open: 'Open', closed: 'Closed', cancelled: 'Cancelled' }[o.status];
          var act = o.status === 'pending' ? '<button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-act="move" data-id="' + o.id + '">Move</button> <button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-act="cancel" data-id="' + o.id + '">Cancel</button>' : o.status === 'open' ? '<button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-act="exit" data-id="' + o.id + '">Exit</button>' : '–';
          return '<tr><th scope="row">' + o.sym + '</th><td class="l">' + (o.side === 'buy' ? 'Buy' : 'Sell') + ' ' + o.type + '</td><td>' + o.qty + '</td><td>' + fmt(o.status === 'pending' ? o.price : o.fill, 2) + '</td><td>' + (p == null ? '–' : '<span class="' + cc(p) + '">' + sg(p, 0) + '</span>') + '</td><td class="l">' + stt + '</td><td class="l">' + act + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    function refresh() { draw(); book(); }

    function fill(o, px) { o.status = 'open'; o.fill = px; o.fi = st.cd.length - 1; }
    function close(o, px, why) { o.status = 'closed'; o.exit = px; o.rpl = (px - o.fill) * o.qty * (o.side === 'buy' ? 1 : -1); say((o.side === 'buy' ? 'Long ' : 'Short ') + o.sym + ' closed at ' + fmt(px, 2) + (why ? ' (' + why + ')' : '') + '. Realised P&L ' + sg(o.rpl, 0) + '.'); }
    function sweep() {
      st.orders.forEach(function (o) {
        var l = st.last[o.sym];
        if (o.status === 'pending' && ((o.side === 'buy' && l <= o.price) || (o.side === 'sell' && l >= o.price))) { fill(o, o.price); say(o.sym + ' ' + o.side + ' limit order filled at ' + fmt(o.price, 2) + '.'); }
        if (o.status === 'open') {
          if (o.sl && ((o.side === 'buy' && l <= o.sl) || (o.side === 'sell' && l >= o.sl))) close(o, o.sl, 'stop-loss hit');
          else if (o.tg && ((o.side === 'buy' && l >= o.tg) || (o.side === 'sell' && l <= o.tg))) close(o, o.tg, 'target hit');
        }
      });
    }
    function step(dir) {
      var s = st.sym, t = tick(s) * 8 * dir; st.last[s] = Math.round((st.last[s] + t) / 0.05) * 0.05;
      var c = st.cd[st.cd.length - 1]; c.c = st.last[s]; c.h = Math.max(c.h, c.c); c.l = Math.min(c.l, c.c); sweep(); refresh();
    }

    /* ticket */
    var T = { side: 'buy', type: 'limit' }, f = { price: $('#ch-px', root), qty: $('#ch-qty', root), sl: $('#ch-sl', root), tg: $('#ch-tg', root) };
    var num = function (el) { var v = parseFloat(String(el.value).replace(/,/g, '')); return isNaN(v) ? 0 : v; };
    function syncTicket() { f.price.disabled = T.type === 'market'; if (T.type === 'market') f.price.value = fmt(st.last[st.sym], 2); $('[data-ch-pxl]', root).textContent = T.type === 'market' ? 'Market price' : 'Limit price'; }
    onChip('ch-side', function (g, v) { T.side = v; $('[data-ch-go]', root).textContent = 'Review ' + v + ' order'; clearConfirm(); });
    onChip('ch-type', function (g, v) { T.type = v; syncTicket(); clearConfirm(); });
    onChip('ch-kind', function (g, v) { st.type = v; draw(); });
    onChip('ch-tf', function (g, v) { st.tf = v; load(); refresh(); });
    $$('[data-ind]', root).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.ind; st.ind[k] = st.ind[k] ? 0 : 1; b.setAttribute('aria-pressed', !!st.ind[k]); b.classList.toggle('on', !!st.ind[k]); draw(); }); });
    sel.addEventListener('change', function () { st.sym = sel.value; load(); st.lvl = null; f.price.value = fmt(st.last[st.sym], 2); syncTicket(); refresh(); });
    $('[data-ch-up]', root).addEventListener('click', function () { step(1); });
    $('[data-ch-dn]', root).addEventListener('click', function () { step(-1); });
    var dbtn = $('[data-ch-draw]', root);
    dbtn.addEventListener('click', function () { st.draw = !st.draw; dbtn.setAttribute('aria-pressed', st.draw); dbtn.classList.toggle('on', st.draw); say(st.draw ? 'Click the chart to add a horizontal level.' : ''); });
    $('[data-ch-clear]', root).addEventListener('click', function () { st.draws = st.draws.filter(function (v) { return v.sym !== st.sym; }); draw(); say('Levels cleared.'); });

    function clearConfirm() { st.pend = null; $('[data-ch-confirm]', root).hidden = true; }
    function read() {
      var qty = Math.round(num(f.qty)), px = T.type === 'market' ? st.last[st.sym] : num(f.price), sl = f.sl.value.trim() ? num(f.sl) : 0, tg = f.tg.value.trim() ? num(f.tg) : 0, b = T.side === 'buy';
      if (qty < 1) return { err: 'Enter a quantity of 1 or more.', el: f.qty };
      if (!(px > 0)) return { err: 'Enter a price greater than zero.', el: f.price };
      if (sl && (b ? sl >= px : sl <= px)) return { err: 'For a ' + T.side + ' order the stop-loss must be ' + (b ? 'below' : 'above') + ' the price.', el: f.sl };
      if (tg && (b ? tg <= px : tg >= px)) return { err: 'For a ' + T.side + ' order the target must be ' + (b ? 'above' : 'below') + ' the price.', el: f.tg };
      return { qty: qty, px: px, sl: sl, tg: tg };
    }
    $('[data-ch-go]', root).addEventListener('click', function () {
      var v = read(); if (v.err) { say(v.err, true); v.el.focus(); return; }
      st.pend = v; var c = $('[data-ch-confirm]', root); c.hidden = false;
      $('[data-ch-sum2]', root).textContent = (T.side === 'buy' ? 'Buy ' : 'Sell ') + v.qty + ' × ' + st.sym + ' at ' + (T.type === 'market' ? 'market (about ' + fmt(v.px, 2) + ')' : 'limit ' + fmt(v.px, 2)) + (v.sl ? ', stop-loss ' + fmt(v.sl, 2) : '') + (v.tg ? ', target ' + fmt(v.tg, 2) : '') + '. Sample order: nothing is sent to the exchange.';
      say(''); $('[data-ch-ok]', root).focus();
    });
    $('[data-ch-edit]', root).addEventListener('click', function () { clearConfirm(); f.qty.focus(); });
    $('[data-ch-ok]', root).addEventListener('click', function () {
      var v = st.pend; if (!v) return; var l = st.last[st.sym], b = T.side === 'buy';
      var o = { id: ++st.seq, sym: st.sym, side: T.side, type: T.type, qty: v.qty, price: v.px, sl: v.sl, tg: v.tg, status: 'pending' };
      var marketable = T.type === 'market' || (b ? v.px >= l : v.px <= l);
      st.orders.push(o);
      if (marketable) { fill(o, T.type === 'market' ? l : l); say(T.type === 'market' ? 'Market order executed at ' + fmt(l, 2) + '.' : 'Limit order was marketable and executed at ' + fmt(l, 2) + '.'); }
      else say('Limit order placed at ' + fmt(v.px, 2) + '. It fills when the price reaches it.');
      clearConfirm(); refresh();
    });
    $('[data-ch-book]', root).addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return; var o = st.orders.filter(function (x) { return x.id === +b.dataset.id; })[0]; if (!o) return;
      if (b.dataset.act === 'cancel') { o.status = 'cancelled'; say('Order cancelled.'); }
      if (b.dataset.act === 'exit') close(o, st.last[o.sym], 'exited at market');
      if (b.dataset.act === 'move') { st.move = o.id; if (o.sym !== st.sym) { st.sym = o.sym; sel.value = o.sym; load(); } say('Click the chart to set the new price for this order.'); }
      refresh();
    });

    /* chart pointer + keyboard */
    function yTo(e) { var r = host.getBoundingClientRect(); return P((e.clientY - r.top) / r.height * H); }
    var snap = function (p) { return Math.round(p / 0.05) * 0.05; };
    host.addEventListener('pointermove', function (e) { st.lvl = snap(yTo(e)); draw(); });
    host.addEventListener('pointerleave', function () { st.lvl = null; draw(); });
    function choose(p) {
      st.lvl = p;
      if (st.move) { var o = st.orders.filter(function (x) { return x.id === st.move; })[0]; st.move = null; if (o && o.status === 'pending') { o.price = p; say('Order moved to ' + fmt(p, 2) + '.'); sweep(); } refresh(); return; }
      if (st.draw) { st.draws.push({ sym: st.sym, p: p }); say('Level added at ' + fmt(p, 2) + '.'); refresh(); return; }
      T.type = 'limit'; $$('[data-chips="ch-type"] button', root).forEach(function (b) { var on = b.dataset.v === 'limit'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
      syncTicket(); f.price.value = fmt(p, 2); say('Price ' + fmt(p, 2) + ' picked from the chart. Review the order in the ticket.'); draw();
    }
    host.addEventListener('click', function (e) { choose(snap(yTo(e))); });
    host.addEventListener('keydown', function (e) {
      var s = tick(st.sym);
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); st.lvl = snap((st.lvl == null ? st.last[st.sym] : st.lvl) + (e.key === 'ArrowUp' ? s : -s)); draw(); }
      else if (e.key === 'Enter' && st.lvl != null) { e.preventDefault(); choose(st.lvl); }
      else if (e.key === 'Escape') { st.lvl = null; st.move = null; draw(); }
    });
    host.setAttribute('tabindex', '0'); host.setAttribute('role', 'img');
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { if (Math.abs((host.clientWidth || 0) - W) > 2) draw(); }); ro.observe(host); }
    load(); f.price.value = fmt(st.last[st.sym], 2); syncTicket(); refresh();
    root._ch = st;
  }

  /* =================================================================== 7. PIB device check */
  function initPIB(root) {
    var out = $('[data-pib-out]', root), btn = $('[data-pib-run]', root);
    btn.addEventListener('click', function () {
      var ua = navigator.userAgent, os, ok = null, osNote;
      var m = /Windows NT (\d+\.\d+)/.exec(ua);
      if (m) { var v = parseFloat(m[1]); os = v >= 10 ? 'Windows 10 or 11' : v >= 6.2 ? (v === 6.3 ? 'Windows 8.1' : 'Windows 8') : 'Windows 7 or older'; ok = v >= 6.2; osNote = ok ? 'Windows 8 or later is supported.' : 'Windows 8 or later is needed.'; }
      else if (/Mac OS X|Macintosh/.test(ua)) { os = 'macOS'; osNote = 'PIB EXE is built for Windows. On a Mac, use the web or mobile platform.'; ok = false; }
      else if (/Android|iPhone|iPad/.test(ua)) { os = /Android/.test(ua) ? 'Android' : 'iOS'; osNote = 'This is a phone or tablet. Use the Indiabulls Securities mobile app.'; ok = false; }
      else { os = 'Not recognised'; osNote = 'PIB EXE runs on Windows 8 or later.'; }
      var mem = navigator.deviceMemory, cores = navigator.hardwareConcurrency, con = navigator.connection && navigator.connection.downlink;
      var row = function (k, need, got, st, note) { return '<tr><th scope="row">' + k + '</th><td class="l">' + need + '</td><td class="l">' + got + '</td><td class="l"><span class="ds-tag' + (st === 'ok' ? ' on' : '') + '">' + (st === 'ok' ? 'Meets' : st === 'no' ? 'Below' : 'Cannot check') + '</span></td></tr>'; };
      out.innerHTML = '<div class="ds-tw"><table><caption class="ds-sr">Device check result</caption><thead><tr><th scope="col">Item</th><th scope="col" class="l">PIB EXE needs</th><th scope="col" class="l">This device</th><th scope="col" class="l">Result</th></tr></thead><tbody>' +
        row('Operating system', 'Windows 8 or later', os, ok == null ? 'na' : ok ? 'ok' : 'no') +
        row('Memory', '4 GB RAM', mem ? 'About ' + mem + ' GB' + (mem >= 8 ? ' or more' : '') : 'Not shared by this browser', mem ? (mem >= 4 ? 'ok' : 'no') : 'na') +
        row('Processor', 'Intel i3 or better', cores ? cores + ' logical cores' : 'Not shared by this browser', 'na') +
        row('Internet speed', '2 Mbps or more', con ? 'About ' + fmt(con, 1) + ' Mbps' : 'Not shared by this browser', con ? (con >= 2 ? 'ok' : 'no') : 'na') + '</tbody></table></div>';
      $('[data-pib-msg]', root).textContent = osNote + ' Browsers cannot read your processor model, so confirm that yourself.';
      out.hidden = false; $('[data-pib-msg]', root).hidden = false;
    });
  }

  /* =================================================================== boot */
  var r;
  if ((r = $('[data-p3=oc]'))) initOC(r);
  if ((r = $('[data-p3=oa]'))) initOA(r);
  if ((r = $('[data-p3=fa]'))) initFA(r);
  if ((r = $('[data-p3=ch]'))) initChart(r);
  if ((r = $('[data-p3=pib]'))) initPIB(r);
})();
