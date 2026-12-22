/* Stock details page and option-chain page: the SAMPLE-data side (js/stockpage.js).
   The server renders only what is real (name, symbol, sector, last-session open/high/low/close, market cap, peers) and puts it in
   data-* attributes on #sx. Everything below is drawn here from window.IBSample (js/sample.js), and every block it fills sits under a
   heading carrying the "Sample" tag. The real close is always the last point of the sample series; on 1D the real open, high and low
   are the limits of the sample day. Colours come from CSS tokens only (see css/stock.css), so a theme change needs no redraw. */
(function () {
  'use strict';
  var S = window.IBSample, root = document.getElementById('sx');
  if (!S || !root) return;
  var D = root.dataset, PAGE = D.page;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* ---------- small helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;'; }); }
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function inr(x, d) {                                   /* Indian digit grouping: 1,23,456.78 */
    var neg = x < 0, p = Math.abs(x).toFixed(d || 0).split('.'), ip = p[0];
    if (ip.length > 3) ip = ip.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + ip.slice(-3);
    return (neg ? '-' : '') + ip + (p[1] ? '.' + p[1] : '');
  }
  function px(x) { return '₹' + inr(x, 2); }
  function crv(x) { return x >= 1e5 ? '₹' + (x / 1e5).toFixed(2) + ' lakh Cr' : '₹' + inr(Math.round(x)) + ' Cr'; }
  function sgn(v, d, unit) {                             /* +1.23% , -0.40% , 0.00% */
    d = d == null ? 2 : d; var t = Math.abs(v).toFixed(d), z = !(+t);
    return (z ? '' : v > 0 ? '+' : '-') + t + (unit == null ? '%' : unit);
  }
  function tone(v, d) { var t = +Math.abs(v).toFixed(d == null ? 2 : d); return !t ? '' : v > 0 ? 'ds-pos' : 'ds-neg'; }
  function chip(v, unit, d) {                            /* tinted change chip with the arrow, never blank */
    d = d == null ? 2 : d; var t = Math.abs(v).toFixed(d), z = !(+t), c = z ? 'nt' : v > 0 ? 'up' : 'dn';
    return '<span class="ds-chg ' + c + '">' + (z ? '' : v > 0 ? '▲ ' : '▼ ') + t + (unit || '%') + '</span>';
  }
  function parse(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function iso(d) { return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); }
  function addDays(d, n) { return new Date(d.getTime() + n * 864e5); }
  function fd(isoStr, wd) { var d = parse(isoStr); return (wd ? DOW[d.getUTCDay()] + ' ' : '') + pad2(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function fdate(d, wd) { return fd(iso(d), wd); }
  function th2(long, short, cls) { return '<th scope="col"' + (cls ? ' class="' + cls + '"' : '') + '><span class="hm">' + long + '</span><span class="ds-sp-mi">' + short + '</span></th>'; }
  function kvh(items) { return '<div class="ds-kv">' + items.map(function (i) { return '<div><span>' + i[0] + '</span><b>' + i[1] + '</b></div>'; }).join('') + '</div>'; }
  function fill(el, html) { if (!el) return; el.classList.remove('ds-sk', 'ds-sp-ph'); el.innerHTML = html; }
  function setF(key, html) { $$('[data-f="' + key + '"]').forEach(function (e) { e.innerHTML = html; e.classList.remove('ds-sk'); }); }

  /* ---------- the sample model ---------- */
  var REAL = D.close != null && D.close !== '';          /* a snapshot row exists: close, open, high, low and market cap are real */
  var seed = D.slug, cap = +D.cap || 0, sector = D.sector || '', kind = D.kind || 'equity', NAME = D.name || '';
  var close = REAL ? +D.close : S.price(seed), open = REAL ? +D.open : null, dHigh = REAL ? +D.high : null, dLow = REAL ? +D.low : null;
  var ser = S.series(seed, close, cap), L = ser.length - 1, ALLD = S.days(ser.length), ASOF = S.asOf;
  var prof = S.profile(seed, close, cap, sector, +D.mcap || 0);
  var mcapCr = REAL ? +D.mcap : Math.round(Math.exp(Math.log(60) + S.rng(S.hash(seed + ':mc'))() * (Math.log(8000) - Math.log(60))));
  var isFin = /bank|financ|insur/i.test(sector);
  var NIFTY = S.series('nifty-50', 25921.2, 0);
  function nret(b) { var l = NIFTY.length - 1; return Math.round((NIFTY[l] / NIFTY[Math.max(0, l - b)] - 1) * 10000) / 100; }
  function stepSd(v) {
    var n = v.length - 1, m = 0, q = 0, i, x;
    for (i = 1; i <= n; i++) { x = Math.log(v[i] / v[i - 1]); m += x; q += x * x; }
    m /= n; return Math.sqrt(Math.max(0, q / n - m * m)) || 0.001;
  }
  var dailySd = stepSd(ser.slice(L - 120));

  /* the sample day (1D): five-minute points from 9:15 to 3:30 */
  function dayPath() {
    var n = 76, v, ref, refl, i;
    if (REAL) {                                           /* anchored to the real session: opens at the open, touches the real high and low, ends at the close */
      var hi = Math.max(dHigh, open, close), lo = Math.min(dLow, open, close), rg = S.rng(S.hash(seed + ':d1')), range = hi - lo;
      v = [];
      if (!(range > 0)) { for (i = 0; i < n; i++) v.push(close); }
      else {
        var lowFirst = rg() < 0.5, i1 = 8 + Math.floor(rg() * 26), i2 = Math.min(68, i1 + 12 + Math.floor(rg() * 24)), sd = Math.max(range / close / 14, 0.0007) * close;
        var wp = [[0, open], [i1, lowFirst ? lo : hi], [i2, lowFirst ? hi : lo], [n - 1, close]], sg, k;
        v.length = n;
        for (sg = 0; sg < 3; sg++) {                      /* a bridged random walk between two waypoints: noise is zero at both ends */
          var a = wp[sg][0], b = wp[sg + 1][0], va = wp[sg][1], vb = wp[sg + 1][1], m = b - a, acc = 0, ws = [0];
          for (k = 1; k <= m; k++) { acc += S.gauss(rg); ws.push(acc); }
          for (k = 0; k <= m; k++) v[a + k] = clamp(va + (vb - va) * k / m + sd * (ws[k] - k / m * ws[m]), lo, hi);
        }
      }
      v = v.map(r2); v[0] = open; v[n - 1] = close; ref = open; refl = 'Open';
    } else {
      ref = ser[L - 1]; refl = 'Prev close'; v = S.intraday(seed, ref, close).slice();
    }
    return { v: v, ref: ref, refl: refl };
  }
  function tmStr(i) { var m = 555 + 5 * i, h = Math.floor(m / 60), mm = m % 60; return (h > 12 ? h - 12 : h) + ':' + pad2(mm) + ' ' + (h >= 12 ? 'PM' : 'AM'); }
  var WTIMES = ['9:15 AM', '10:15 AM', '11:15 AM', '12:15 PM', '1:15 PM', '2:15 PM', '3:30 PM'];
  function weekPath() {                                   /* last 5 sessions, six sample points per session, each session ends on its daily close */
    var v = [ser[L - 5]], d = [ALLD[L - 4]], t = [WTIMES[0]], rg = S.rng(S.hash(seed + ':wk')), sd = dailySd * 0.9 / Math.sqrt(6), day, k;
    for (day = 4; day >= 0; day--) {
      var a = ser[L - day - 1], b = ser[L - day], w = [0], acc = 0, la = Math.log(a), lb = Math.log(b);
      for (k = 1; k <= 6; k++) { acc += S.gauss(rg); w.push(acc); }
      for (k = 1; k <= 6; k++) { v.push(k === 6 ? b : r2(Math.exp(la + (lb - la) * k / 6 + sd * (w[k] - k / 6 * w[6])))); d.push(ALLD[L - day]); t.push(WTIMES[k]); }
    }
    return { v: v, d: d, t: t };
  }

  var PER = {
    '1d': { days: 0, bucket: 3, name: REAL ? 'since open' : 'since previous close', ax: 't' },
    '1w': { days: 5, bucket: 2, name: 'in the past week', ax: 'dm' }, '1m': { days: 21, bucket: 1, name: 'in the past month', ax: 'dm' },
    '3m': { days: 63, bucket: 3, name: 'in the past 3 months', ax: 'dm' }, '6m': { days: 126, bucket: 5, name: 'in the past 6 months', ax: 'my' },
    '1y': { days: 252, bucket: 5, name: 'in the past year', ax: 'my' }, '3y': { days: 756, bucket: 21, name: 'in the past 3 years', ax: 'my' },
    '5y': { days: 1259, bucket: 21, name: 'in the past 5 years', ax: 'my' }, 'all': { days: L, bucket: 22, name: 'since ' + fd(ALLD[0]), ax: 'my' }
  };
  var pcache = {};
  function period(id) {
    if (pcache[id]) return pcache[id];
    var m = PER[id], P = { id: id, bucket: m.bucket, name: m.name, ax: m.ax }, i0;
    if (id === '1d') { var dp = dayPath(); P.v = dp.v; P.ref = dp.ref; P.refl = dp.refl; P.base = dp.ref; P.date = function () { return ASOF; }; P.time = tmStr; }
    else if (id === '1w') { var wk = weekPath(); P.v = wk.v; P.base = wk.v[0]; P.date = function (i) { return wk.d[i]; }; P.time = function (i) { return wk.t[i]; }; }
    else { i0 = Math.max(0, L - m.days); P.v = ser.slice(i0); P.base = P.v[0]; P.date = function (i) { return ALLD[i0 + i]; }; P.time = function () { return ''; }; }
    return (pcache[id] = P);
  }
  function candles(P, b) {                                /* candles derived from the series: wicks are deterministic jitter around the bucket's extremes */
    var key = 'c' + b; if (P[key]) return P[key];
    var v = P.v, n = v.length, rg = S.rng(S.hash(seed + ':cn:' + P.id)), sd = stepSd(v), out = [], i, j, k;
    for (i = 1; i < n; i += b) {
      j = Math.min(n - 1, i + b - 1);
      var o = v[i - 1], c = v[j], hi = Math.max(o, c), lo = Math.min(o, c), w1 = Math.abs(S.gauss(rg)) * 0.5 * sd * c, w2 = Math.abs(S.gauss(rg)) * 0.5 * sd * c;
      for (k = i; k <= j; k++) { if (v[k] > hi) hi = v[k]; if (v[k] < lo) lo = v[k]; }
      out.push({ o: o, h: hi + w1, l: lo - w2, c: c, a: i, z: j });
    }
    if (REAL) {
      if (P.id === '1d') out.forEach(function (x) { x.h = Math.min(x.h, dHigh); x.l = Math.max(x.l, dLow); x.h = Math.max(x.h, x.o, x.c); x.l = Math.min(x.l, x.o, x.c); });
      else if (P.ax !== 't' && P.id !== '1w') {            /* the last bar holds the real session */
        var q = out[out.length - 1], h2 = 0, l2 = Infinity;
        for (k = q.a - 1; k < q.z; k++) { if (P.v[k] > h2) h2 = P.v[k]; if (P.v[k] < l2) l2 = P.v[k]; }
        if (q.a === q.z) { q.o = open; q.h = dHigh; q.l = dLow; } else { q.h = Math.max(h2, dHigh); q.l = Math.min(l2, dLow); }
        q.c = close;
      }
    }
    return (P[key] = out);
  }
  function niceTicks(lo, hi, n) {
    var raw = (hi - lo) / n, mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / mag, step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag, t = [], v;
    for (v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) t.push(+v.toFixed(8));
    return { t: t, step: step };
  }

  /* ---------- header: sample price when there is no snapshot ---------- */
  var elPrice = $('#sx-price');
  if (elPrice) {
    elPrice.textContent = px(close); elPrice.classList.remove('ds-sk');
    var pch = $('#sx-pchg'); if (pch) { pch.className = 'ds-chg ' + (prof.r1d > 0 ? 'up' : prof.r1d < 0 ? 'dn' : 'nt'); pch.textContent = (prof.r1d > 0 ? '▲ ' : prof.r1d < 0 ? '▼ ' : '') + Math.abs(prof.r1d).toFixed(2) + '%'; }
  }

  if (PAGE === 'oc') { chain(); return; }                /* the option-chain page has no chart or statistics */

  /* ---------- the price chart ---------- */
  var plot = $('#sx-plot'), svg = $('#sx-svg'), hit = $('#sx-hit'), tip = $('#sx-tip'), chartEl = $('#sx-chart'), chipEl = $('#sx-chip'), retTx = $('#sx-rettx');
  var C = { per: '1d', mode: 'line', g: null, idx: -1, w: 0 };

  function xlab(P, i, date, tm) {                          /* x-axis label for a data index */
    if (P.ax === 't') return tm;
    var d = parse(date), y = String(d.getUTCFullYear()).slice(2);
    return P.ax === 'dm' ? pad2(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()] : MON[d.getUTCMonth()] + " '" + y;
  }
  function render(anim) {
    var P = period(C.per), W = plot.clientWidth, H = plot.clientHeight;
    if (!W || !H) return;
    C.w = W;
    var cand = C.mode === 'candle', cs = cand ? candles(P, P.bucket) : null, n = cand ? cs.length : P.v.length, i;
    var lo = Infinity, hi = -Infinity;
    if (cand) for (i = 0; i < n; i++) { if (cs[i].l < lo) lo = cs[i].l; if (cs[i].h > hi) hi = cs[i].h; }
    else for (i = 0; i < n; i++) { if (P.v[i] < lo) lo = P.v[i]; if (P.v[i] > hi) hi = P.v[i]; }
    var dmin = lo, dmax = hi;
    if (P.ref != null) { lo = Math.min(lo, P.ref); hi = Math.max(hi, P.ref); }
    var span = hi - lo;
    if (span < 1e-9) { var pd = Math.abs(hi) * 0.005 || 0.5; lo -= pd; hi += pd; span = hi - lo; }
    lo -= span * 0.12; hi += span * 0.17;
    var tk = niceTicks(lo, hi, H < 280 ? 4 : 5), dec = Math.max(0, -Math.floor(Math.log(tk.step) / Math.LN10 + 1e-9));
    var labs = tk.t.map(function (v) { return inr(v, dec); });
    var padR = Math.round(10 + 6.2 * Math.max.apply(null, labs.map(function (s) { return s.length; }))), padL = 2, padT = 6, padB = 22;
    var pw = W - padL - padR, ph = H - padT - padB, step = n > 1 ? pw / (n - 1) : pw, cw = pw / n, yb = padT + ph;
    function y(v) { return padT + (hi - v) / (hi - lo) * ph; }
    function xi(j) { return cand ? padL + (j + 0.5) * cw : padL + j * step; }
    var last = P.v[P.v.length - 1], chg = last - P.base, dir = Math.abs(chg / P.base * 100) < 0.005 ? 'nt' : chg > 0 ? 'up' : 'dn';
    chartEl.className = 'ds-sp-chart ds-sp-' + dir;

    var s = '<defs><pattern id="sx-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" class="ds-sp-dot"/></pattern>' +
      '<linearGradient id="sx-fade" gradientUnits="userSpaceOnUse" x1="0" y1="' + y(dmax).toFixed(1) + '" x2="0" y2="' + yb + '"><stop offset="0" class="ds-sp-f0"/><stop offset="1" class="ds-sp-f1"/></linearGradient></defs>';
    var line = '', area = '';
    if (!cand) {
      for (i = 0; i < n; i++) line += (i ? 'L' : 'M') + xi(i).toFixed(1) + ',' + y(P.v[i]).toFixed(1);
      area = 'M' + xi(0).toFixed(1) + ',' + yb + 'L' + line.slice(1) + 'L' + xi(n - 1).toFixed(1) + ',' + yb + 'Z';
      s += '<g class="ds-sp-fillg"><path d="' + area + '" fill="url(#sx-dots)"/><path d="' + area + '" fill="url(#sx-fade)"/></g>';
    }
    tk.t.forEach(function (v, k) { var yy = y(v); s += '<line class="ds-sp-grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '"/><text class="ds-sp-t" x="' + (W - 2) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end">' + labs[k] + '</text>'; });
    for (i = 0; i < 5; i++) {                              /* five x labels, the first and last aligned inwards so nothing is clipped */
      var ix = Math.round(i * (n - 1) / 4), di = cand ? cs[ix].z : ix, tx = xi(ix);
      s += '<text class="ds-sp-t" x="' + tx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + (i === 0 ? 'start' : i === 4 ? 'end' : 'middle') + '">' + xlab(P, di, P.date(di), P.time(di)) + '</text>';
    }
    if (P.ref != null) {
      var yr = y(P.ref);
      s += '<line class="ds-sp-ref" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + yr.toFixed(1) + '" y2="' + yr.toFixed(1) + '"/><text class="ds-sp-t ds-sp-rl" x="' + (W - padR - 4) + '" y="' + (last >= P.ref ? yr + 14 : yr - 5).toFixed(1) + '" text-anchor="end">' + P.refl + ' ' + inr(P.ref, 2) + '</text>';
    }
    var imax = 0, imin = 0;
    if (cand) for (i = 0; i < n; i++) { if (cs[i].h > cs[imax].h) imax = i; if (cs[i].l < cs[imin].l) imin = i; }
    else for (i = 0; i < n; i++) { if (P.v[i] > P.v[imax]) imax = i; if (P.v[i] < P.v[imin]) imin = i; }
    if (cand) {
      var bw = clamp(cw * 0.62, 1.5, 14);
      s += '<g class="ds-sp-cds">';
      cs.forEach(function (c, j) {
        var x = xi(j), up = c.c >= c.o, y1 = y(Math.max(c.o, c.c)), y2 = y(Math.min(c.o, c.c)), k = up ? 'ds-sp-cu' : 'ds-sp-cd';
        s += '<line class="' + k + '" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + y(c.h).toFixed(1) + '" y2="' + y(c.l).toFixed(1) + '"/><rect class="' + k + '" x="' + (x - bw / 2).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, y2 - y1).toFixed(1) + '"/>';
      });
      s += '</g>';
    } else {
      s += '<path class="ds-sp-line" pathLength="1" d="' + line + '"/>';
    }
    function mk(x, yy, txt, above) {
      var ty = above ? yy - 9 : yy + 17;
      if (above && ty < 12) ty = yy + 17;
      if (!above && ty > yb - 2) ty = yy - 9;
      var anc = x < 84 ? 'start' : x > W - padR - 84 ? 'end' : 'middle', tx = anc === 'start' ? x - 2 : anc === 'end' ? x + 2 : x;
      return '<circle class="ds-sp-mkd" cx="' + x.toFixed(1) + '" cy="' + yy.toFixed(1) + '" r="3"/><text class="ds-sp-mk" x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="' + anc + '">' + txt + '</text>';
    }
    if (dmax > dmin) s += mk(xi(imax), y(dmax), 'High ' + px(dmax), true) + mk(xi(imin), y(dmin), 'Low ' + px(dmin), false);
    if (!cand) s += '<circle class="ds-sp-last" cx="' + xi(n - 1).toFixed(1) + '" cy="' + y(last).toFixed(1) + '" r="3.5"/>';
    s += '<g id="sx-cur" visibility="hidden"><line class="ds-sp-cx" y1="' + padT + '" y2="' + yb + '" x1="0" x2="0"/><circle class="ds-sp-cp" r="4.5" cx="0" cy="0"/></g>';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'ds-sp-svg' + (anim ? ' ds-sp-anim' : ''));
    svg.innerHTML = s;
    plot.classList.remove('ds-sk');
    svg.setAttribute('aria-label', 'Sample ' + (cand ? 'candlestick' : 'line') + ' chart for ' + NAME + ', ' + PERL[C.per] + ': from ' + px(P.base) + ' to ' + px(last) + ', ' + sgn(chg / P.base * 100) + ', high ' + px(dmax) + ', low ' + px(dmin) + '. Sample data.');
    C.g = { P: P, cs: cs, n: n, cand: cand, xi: xi, y: y, padL: padL, pw: pw, ph: ph, padT: padT, yb: yb, W: W, H: H, step: step, cw: cw };
    hit.setAttribute('aria-valuemax', n - 1);
    var keep = C.idx;
    C.idx = -1; if (keep >= 0 && keep < n) cursor(keep, true);
    updateRet(P);
  }
  var PERL = { '1d': '1 day', '1w': '1 week', '1m': '1 month', '3m': '3 months', '6m': '6 months', '1y': '1 year', '3y': '3 years', '5y': '5 years', all: 'full history' };
  function updateRet(P) {
    var last = P.v[P.v.length - 1], ch = last - P.base, pc = ch / P.base * 100, c = Math.abs(pc) < 0.005 ? 'nt' : ch > 0 ? 'up' : 'dn';
    chipEl.className = 'ds-chg ' + c; chipEl.textContent = (c === 'up' ? '▲ ' : c === 'dn' ? '▼ ' : '') + Math.abs(pc).toFixed(2) + '%';
    retTx.textContent = (ch >= 0 ? '+' : '-') + px(Math.abs(ch)) + ' ' + P.name;
  }
  function dateLabel(P, i) { var t = P.time(i); return fd(P.date(i), true) + (t ? ', ' + t : ''); }
  function rangeLabel(P, a, z) {
    var d1 = P.date(a), d2 = P.date(z);
    if (P.ax === 't') return fd(d2, true) + ', ' + P.time(a - 1) + ' to ' + P.time(z);
    if (P.id === '1w') return d1 === d2 ? fd(d2, true) + ', ' + P.time(a - 1) + ' to ' + P.time(z) : dateLabel(P, a - 1) + ' to ' + dateLabel(P, z);
    return a === z ? fd(d2, true) : fd(P.date(a), false) + ' to ' + fd(d2, false);
  }
  function cursor(i, quiet) {
    var g = C.g; if (!g) return;
    i = clamp(Math.round(i), 0, g.n - 1); if (i === C.idx && !quiet) return;
    C.idx = i;
    var P = g.P, x = g.xi(i), price, dstr, o, h, l, c1;
    if (g.cand) { var c = g.cs[i]; price = c.c; dstr = rangeLabel(P, c.a, c.z); o = c.o; h = c.h; l = c.l; }
    else { price = P.v[i]; dstr = dateLabel(P, i); if (i > 0) { c1 = candles(P, 1)[i - 1]; o = c1.o; h = c1.h; l = c1.l; } }
    var ch = price - P.base, pc = ch / P.base * 100, cur = $('#sx-cur');
    cur.setAttribute('visibility', 'visible');
    var ln = cur.firstChild, dot = cur.lastChild;
    ln.setAttribute('x1', x.toFixed(1)); ln.setAttribute('x2', x.toFixed(1));
    dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', g.y(price).toFixed(1));
    dot.setAttribute('visibility', g.cand ? 'hidden' : 'visible');
    tip.innerHTML = '<div class="ds-sp-td">' + dstr + '</div><div class="ds-sp-tp">' + px(price) + ' <span class="' + tone(pc) + '">' + sgn(pc) + '</span></div><div class="ds-sp-tm">from the start of the range</div>' +
      (o != null ? '<div class="ds-sp-to"><span>Open<b>' + inr(o, 2) + '</b></span><span>High<b>' + inr(h, 2) + '</b></span><span>Low<b>' + inr(l, 2) + '</b></span><span>Close<b>' + inr(price, 2) + '</b></span></div>' : '');
    tip.hidden = false;
    var tw = tip.offsetWidth, left = x > g.W / 2 ? x - tw - 14 : x + 14;
    tip.style.transform = 'translate(' + Math.round(clamp(left, 0, g.W - tw)) + 'px,8px)';
    hit.setAttribute('aria-valuenow', i);
    hit.setAttribute('aria-valuetext', dstr + ': ' + px(price) + ', ' + sgn(pc) + ' from the start of the range');
  }
  function uncursor() {
    C.idx = -1; tip.hidden = true;
    var cur = $('#sx-cur'); if (cur) cur.setAttribute('visibility', 'hidden');
  }
  function idxAt(clientX) {
    var g = C.g, x = clientX - hit.getBoundingClientRect().left;
    return clamp(g.cand ? Math.floor((x - g.padL) / g.cw) : Math.round((x - g.padL) / g.step), 0, g.n - 1);
  }
  var down = false;
  hit.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' && !down) return; cursor(idxAt(e.clientX)); });
  hit.addEventListener('pointerdown', function (e) { down = true; if (e.pointerType === 'touch') { try { hit.setPointerCapture(e.pointerId); } catch (x) {} } cursor(idxAt(e.clientX)); });
  hit.addEventListener('pointerup', function (e) { down = false; if (e.pointerType !== 'touch') return; });
  hit.addEventListener('pointercancel', function () { down = false; uncursor(); });
  hit.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch' && document.activeElement !== hit) uncursor(); });
  document.addEventListener('pointerdown', function (e) { if (C.idx >= 0 && !plot.contains(e.target)) uncursor(); });
  hit.addEventListener('focus', function () { if (C.g) cursor(C.idx >= 0 ? C.idx : C.g.n - 1); });
  hit.addEventListener('blur', uncursor);
  hit.addEventListener('keydown', function (e) {
    var g = C.g; if (!g) return;
    var i = C.idx < 0 ? g.n - 1 : C.idx, k = e.key, big = Math.max(1, Math.round(g.n / 10));
    if (k === 'ArrowLeft' || k === 'ArrowDown') i -= e.shiftKey ? big : 1;
    else if (k === 'ArrowRight' || k === 'ArrowUp') i += e.shiftKey ? big : 1;
    else if (k === 'PageDown') i -= big; else if (k === 'PageUp') i += big;
    else if (k === 'Home') i = 0; else if (k === 'End') i = g.n - 1;
    else if (k === 'Escape') { uncursor(); return; } else return;
    e.preventDefault(); cursor(i);
  });
  function press(group, btn) { $$('button', group).forEach(function (b) { var on = b === btn; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); }); }
  $('#sx-per').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.dataset.p === C.per) return; press(this, b); C.per = b.dataset.p; uncursor(); render(true); });
  $('#sx-mode').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.dataset.m === C.mode) return; press(this, b); C.mode = b.dataset.m; uncursor(); render(true); });
  if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== C.w) render(false); }).observe(plot);
  else window.addEventListener('resize', function () { if (plot.clientWidth !== C.w) render(false); });
  document.addEventListener('ibtheme', function () { if (C.g) render(false); });
  render(true);

  /* ---------- peers: sample P/E (and the sector average used in Quick read) ---------- */
  var peerPE = [];
  $$('td[data-pe]').forEach(function (td) {
    var a = td.dataset.pe.split('|'), pr = S.profile(a[0], +a[1], +a[2], sector, 0);
    td.textContent = pr.pe.toFixed(1); peerPE.push(pr.pe);
  });
  var secPE = peerPE.length ? peerPE.reduce(function (x, y) { return x + y; }, 0) / peerPE.length : null;

  /* ---------- key statistics ---------- */
  var h52 = Math.max(prof.w52h, REAL ? dHigh : 0), l52 = Math.min(prof.w52l, REAL ? dLow : Infinity);
  var dayP = period('1d').v, dayHi = REAL ? dHigh : Math.max.apply(null, dayP), dayLo = REAL ? dLow : Math.min.apply(null, dayP);
  function rbar(label, lo, hi, last) {
    var pos = hi > lo ? clamp((last - lo) / (hi - lo) * 100, 0, 100) : 50;
    return '<div><div class="t"><span>' + label + '</span><b>' + px(lo) + ' – ' + px(hi) + '</b></div><div class="ds-rng"><div class="ds-bar" role="img" aria-label="' + label + ': ' + pos.toFixed(0) + '% of the way from the low to the high"><i style="width:' + pos.toFixed(0) + '%"></i></div><div class="ds-rl"><span>' + px(lo) + '</span><span>' + px(hi) + '</span></div></div></div>';
  }
  function qcard(label, val, per, ctx) { return '<div class="ds-card ds-sp-qc"><span>' + label + '</span><b>' + val + (per ? ' <small>' + per + '</small>' : '') + '</b><p>' + ctx + '</p></div>'; }
  var FYLAB = (function () { var d = parse(ASOF), fy = d.getUTCMonth() >= 3 ? d.getUTCFullYear() : d.getUTCFullYear() - 1; return 'FY' + String(fy).slice(2); })();
  (function () {
    var el = $('[data-sp-blk="stats"]'); if (!el) return;
    var items = [];
    if (!REAL && kind === 'equity') items.push(['Market cap', crv(mcapCr)]);
    items.push(['Average volume', inr(prof.avgVol)]);
    if (kind === 'equity') {
      items.push(['P/E ratio (TTM)', prof.pe.toFixed(1)], ['P/B ratio', prof.pb.toFixed(1)], ['EPS (TTM)', px(prof.eps)], ['ROE', prof.roe.toFixed(1) + '%'], ['ROCE', prof.roce.toFixed(1) + '%'],
        ['Dividend yield', prof.divYield.toFixed(2) + '%'], ['Book value', px(prof.bookValue)], ['Face value', '₹' + prof.faceValue], ['Debt to equity', prof.de == null ? '–' : prof.de.toFixed(2)]);
      if (secPE != null) items.push(['Sector P/E', secPE.toFixed(1)]);
    }
    if (kind !== 'debt') items.push(['Beta', prof.beta.toFixed(2)]);
    var bars = rbar('52-week range', l52, h52, close) + (REAL ? '' : rbar('Day range', dayLo, dayHi, close));
    var dh = (close / h52 - 1) * 100, dl = (close / l52 - 1) * 100;
    var html = '<div class="ds-card">' + kvh(items) + '<div class="ds-rows" style="margin-top:24px">' + bars + '</div>' +
      '<p class="ds-sp-dist"><b class="' + tone(dh) + '">' + (dh < -0.005 ? '▼ ' : '') + Math.abs(dh).toFixed(1) + '% below</b> the 52-week high · <b class="' + tone(dl) + '">' + (dl > 0.005 ? '▲ ' : '') + Math.abs(dl).toFixed(1) + '% above</b> the 52-week low</p></div>';
    if (kind === 'equity') {
      var pe = prof.pe, ctx = secPE == null ? 'Sample ratio' : Math.abs(pe / secPE - 1) < 0.005 ? 'In line with the sector average (' + secPE.toFixed(1) + ')' : Math.abs((pe / secPE - 1) * 100).toFixed(0) + '% ' + (pe > secPE ? 'above' : 'below') + ' sector average (' + secPE.toFixed(1) + ')';
      html += '<h3 class="ds-h3">Quick read</h3><div class="ds-sp-qr">' +
        qcard('P/E ratio', pe.toFixed(2), 'TTM', ctx) +
        qcard('Dividend yield', prof.divYield.toFixed(2) + '%', FYLAB, prof.divYield > 0 ? px(close * prof.divYield / 100) + ' per share' : 'No dividend in the sample') +
        qcard('Debt to equity', prof.de == null ? '–' : prof.de.toFixed(2) + '×', prof.de == null ? '' : FYLAB, prof.de == null ? 'Not used for banks and finance companies' : 'Consolidated') + '</div>';
    }
    fill(el, html);
  })();

  /* ---------- performance against Nifty 50 ---------- */
  (function () {
    var el = $('[data-sp-blk="perf"]'); if (!el) return;
    var rows = [['1D', 1, prof.r1d], ['1W', 5, prof.r1w], ['1M', 21, prof.r1m], ['3M', 63, prof.r3m], ['6M', 126, prof.r6m], ['1Y', 252, prof.r1y], ['3Y', 756, prof.r3y], ['5Y', 1259, prof.r5y]], beat = 0;
    var body = rows.map(function (r) {
      var a = r[2], b = nret(r[1]), m = Math.max(Math.abs(a), Math.abs(b), 0.01);
      if (a > b) beat++;
      function bar(v, k) { var w = Math.abs(v) / m * 50; return '<i class="' + k + '"><u class="' + (v < 0 ? 'neg' : 'pos') + '" style="left:' + (v >= 0 ? 50 : 50 - w).toFixed(1) + '%;width:' + w.toFixed(1) + '%"></u></i>'; }
      return '<tr><th scope="row">' + r[0] + '</th><td class="' + tone(a) + '">' + sgn(a) + '</td><td class="' + tone(b) + '">' + sgn(b) + '</td><td class="ds-sp-cmp"><div class="ds-sp-dv" aria-hidden="true">' + bar(a, 's') + bar(b, 'n') + '</div></td></tr>';
    }).join('');
    fill(el, '<div class="ds-tw"><table><caption class="ds-sr">Sample returns of the stock and of a sample Nifty 50 series</caption><thead><tr><th scope="col">Period</th><th scope="col">Stock</th><th scope="col">Nifty 50</th><th scope="col" class="l"><span class="hm">Stock against Nifty 50</span><span class="ds-sp-mi">Compared</span></th></tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<p class="ds-sp-sum">Ahead of the sample Nifty 50 in ' + beat + ' of ' + rows.length + ' periods. Top bar: the stock. Lower bar: Nifty 50.</p>');
  })();

  /* ---------- financials (annual and quarterly) ---------- */
  var finA, finQ, hold;
  (function () {
    var rg = S.rng(S.hash(seed + ':fin')), shares = mcapCr / close, profit0 = mcapCr / prof.pe, m0 = isFin ? 0.12 + rg() * 0.12 : 0.04 + rg() * 0.2, rev0 = profit0 / m0;
    var sg = prof.salesGrowth / 100, pg = prof.profitGrowth / 100, k, rev = [rev0], pro = [profit0];
    for (k = 0; k < 5; k++) {                              /* index 0 is the latest year; growth of year k is applied backwards */
      var g1 = k === 0 ? sg : -0.03 + rg() * 0.24, g2 = k === 0 ? pg : g1 + (rg() - 0.5) * 0.3;
      rev.push(rev[k] / (1 + g1)); pro.push(pro[k] / (1 + Math.max(-0.4, g2)));
    }
    for (k = 0; k < rev.length; k++) pro[k] = clamp(pro[k], rev[k] * 0.01, rev[k] * 0.42);
    var fyN = +FYLAB.slice(2);
    finA = [];
    for (k = 0; k < 5; k++) finA.push({ lab: 'FY' + (fyN - k), rev: rev[k], pro: pro[k], eps: pro[k] / shares, mar: pro[k] / rev[k] * 100, g: (rev[k] / rev[k + 1] - 1) * 100, pg: (pro[k] / pro[k + 1] - 1) * 100 });
    /* quarters: the last 12 quarters, newest first; the oldest four are only the base for the year-on-year growth */
    var qd = addDays(parse(ASOF), -45), qm = [2, 5, 8, 11], y = qd.getUTCFullYear(), mi = 3;
    while (mi >= 0 && Date.UTC(y, qm[mi] + 1, 0) > qd.getTime()) mi--;
    if (mi < 0) { mi = 3; y--; }
    var seas = { 2: 1.04, 5: 0.97, 8: 1, 11: 1.01 }, labs = [], mm = mi, yy = y;
    for (k = 0; k < 12; k++) { labs.push(MON[qm[mm]] + " '" + String(yy).slice(2)); mm--; if (mm < 0) { mm = 3; yy--; } }
    var qrev = [], qpro = [], base = rev[1] / 4, gq = [];
    for (k = 11; k >= 8; k--) { qrev[k] = base * (0.92 + rg() * 0.16) * seas[qm[(mi - k % 4 + 8) % 4]]; }
    for (k = 7; k >= 0; k--) { gq[k] = sg + (rg() - 0.5) * 0.06; qrev[k] = qrev[k + 4] * (1 + gq[k]); }
    for (k = 0; k < 12; k++) qpro[k] = qrev[k] * clamp(m0 * (0.85 + rg() * 0.3), 0.01, 0.45);
    finQ = [];
    for (k = 0; k < 8; k++) finQ.push({ lab: labs[k], rev: qrev[k], pro: qpro[k], eps: qpro[k] / shares, mar: qpro[k] / qrev[k] * 100, g: (qrev[k] / qrev[k + 4] - 1) * 100, pg: (qpro[k] / qpro[k + 4] - 1) * 100 });

    /* shareholding for the last four quarters (same quarter labels) */
    var hr = S.rng(S.hash(seed + ':hold')), prom = (cap === 0 ? 38 : 28) + hr() * (cap === 0 ? 34 : 40), fii = 3 + hr() * (cap === 0 ? 24 : 12), dii = 3 + hr() * (cap === 0 ? 18 : 8), tot = prom + fii + dii;
    if (tot > 96) { var f = 96 / tot; prom *= f; fii *= f; dii *= f; }
    hold = [];
    for (k = 0; k < 4; k++) {
      hold.push({ lab: labs[k], p: r2(prom), f: r2(fii), d: r2(dii), u: r2(100 - r2(prom) - r2(fii) - r2(dii)) });
      prom += hr() < 0.35 ? 0 : (hr() - 0.5) * 0.9; fii += (hr() - 0.5) * 2.4; dii += (hr() - 0.5) * 1.8;
      prom = clamp(prom, 5, 90); fii = clamp(fii, 1, 40); dii = clamp(dii, 1, 40);
    }
  })();
  function finPanel(rows, qtr) {
    var dec = rows[0].rev >= 1000 ? 0 : 1;
    function cr(x) { return inr(x, dec); }
    var mx = Math.max.apply(null, rows.map(function (r) { return r.rev; })), ord = rows.slice().reverse();
    function strip(r) {
      return '<div><span><i class="ds-sp-sw r"></i>Revenue</span><b>₹' + cr(r.rev) + ' Cr</b><small class="' + tone(r.g) + '">' + sgn(r.g, 1) + ' growth</small></div>' +
        '<div><span><i class="ds-sp-sw p"></i>Profit</span><b>₹' + cr(r.pro) + ' Cr</b><small class="' + tone(r.pg) + '">' + sgn(r.pg, 1) + ' growth</small></div>' +
        '<div><span>Net margin</span><b>' + r.mar.toFixed(1) + '%</b><small>' + r.lab + '</small></div>';
    }
    var cols = ord.map(function (r, j) {
      var last = j === ord.length - 1, lab = qtr ? '<span>' + r.lab.slice(0, 3) + "</span><span>'" + r.lab.slice(-2) + '</span>' : '<span>' + r.lab + '</span>';
      return '<button type="button" class="ds-sp-col" data-i="' + (rows.length - 1 - j) + '" aria-pressed="' + last + '" aria-label="' + r.lab + ': revenue ₹' + cr(r.rev) + ' crore, profit ₹' + cr(r.pro) + ' crore"><span class="ds-sp-pair"><i class="r" style="height:' + Math.max(2, r.rev / mx * 100).toFixed(1) + '%"></i><i class="p" style="height:' + Math.max(2, r.pro / mx * 100).toFixed(1) + '%"></i></span>' + lab + '</button>';
    }).join('');
    var tb = rows.map(function (r) {
      return '<tr><th scope="row">' + r.lab + '</th><td>' + cr(r.rev) + '</td><td>' + cr(r.pro) + '</td><td class="hm">' + inr(r.eps, 2) + '</td><td class="hm">' + r.mar.toFixed(1) + '%</td><td class="' + tone(r.g, 1) + '">' + sgn(r.g, 1) + '</td></tr>';
    }).join('');
    return '<div class="ds-card"><div class="ds-sp-strip" aria-live="polite">' + strip(rows[0]) + '</div><div class="ds-sp-bars" role="group" aria-label="' + (qtr ? 'Revenue and profit by quarter' : 'Revenue and profit by year') + ', select one to see its figures" style="--n:' + rows.length + '">' + cols + '</div></div>' +
      '<div class="ds-tw" style="margin-top:16px"><table><caption class="ds-sr">Sample ' + (qtr ? 'quarterly' : 'annual') + ' revenue, profit, EPS, margin and growth in rupees crore</caption><thead><tr><th scope="col">' + (qtr ? 'Quarter' : 'Year') + '</th>' +
      th2('Revenue (₹ Cr)', 'Revenue') + th2('Profit (₹ Cr)', 'Profit') + '<th scope="col" class="hm">EPS (₹)</th><th scope="col" class="hm">Net margin</th>' + th2(qtr ? 'Revenue growth (YoY)' : 'Revenue growth', 'Growth') + '</tr></thead><tbody>' + tb + '</tbody></table></div>';
  }
  [['a', finA, false], ['q', finQ, true]].forEach(function (x) {
    var el = $('[data-sp-fin="' + x[0] + '"]'); if (!el) return;
    el.innerHTML = finPanel(x[1], x[2]);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.ds-sp-col'); if (!b) return;
      $$('.ds-sp-col', el).forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      var r = x[1][+b.dataset.i], dec = x[1][0].rev >= 1000 ? 0 : 1;
      $('.ds-sp-strip', el).innerHTML = '<div><span><i class="ds-sp-sw r"></i>Revenue</span><b>₹' + inr(r.rev, dec) + ' Cr</b><small class="' + tone(r.g) + '">' + sgn(r.g, 1) + ' growth</small></div>' +
        '<div><span><i class="ds-sp-sw p"></i>Profit</span><b>₹' + inr(r.pro, dec) + ' Cr</b><small class="' + tone(r.pg) + '">' + sgn(r.pg, 1) + ' growth</small></div><div><span>Net margin</span><b>' + r.mar.toFixed(1) + '%</b><small>' + r.lab + '</small></div>';
    });
  });

  /* ---------- shareholding ---------- */
  (function () {
    var el = $('[data-sp-blk="hold"]'); if (!el) return;
    var q = hold[0], pq = hold[1], rowsD = [['Promoters', 'p', 'a'], ['FII', 'f', 'b'], ['DII', 'd', 'c'], ['Public', 'u', 'e']];
    var stack = rowsD.map(function (r) { return '<i class="' + r[2] + '" style="width:' + q[r[1]] + '%"></i>'; }).join('');
    var leg = rowsD.map(function (r) { return '<li><i class="' + r[2] + '"></i>' + r[0] + '<b>' + q[r[1]].toFixed(2) + '%</b></li>'; }).join('');
    var body = rowsD.map(function (r) {
      var dlt = r2(q[r[1]] - pq[r[1]]);
      return '<tr><th scope="row">' + r[0] + '</th><td>' + q[r[1]].toFixed(2) + '%</td><td>' + hold[1][r[1]].toFixed(2) + '%</td><td class="hm">' + hold[2][r[1]].toFixed(2) + '%</td><td class="hm">' + hold[3][r[1]].toFixed(2) + '%</td><td>' + chip(dlt, ' pp') + '</td></tr>';
    }).join('');
    fill(el, '<div class="ds-card"><div class="ds-sp-stack" role="img" aria-label="Sample shareholding in ' + q.lab + ': promoters ' + q.p + '%, FII ' + q.f + '%, DII ' + q.d + '%, public ' + q.u + '%">' + stack + '</div><ul class="ds-sp-leg">' + leg + '</ul></div>' +
      '<div class="ds-tw" style="margin-top:16px"><table><caption class="ds-sr">Sample shareholding pattern for the last four quarters</caption><thead><tr><th scope="col">Holder</th><th scope="col">' + q.lab + '</th><th scope="col">' + hold[1].lab + '</th><th scope="col" class="hm">' + hold[2].lab + '</th><th scope="col" class="hm">' + hold[3].lab + '</th>' + th2('Change in ' + q.lab, 'Change') + '</tr></thead><tbody>' + body + '</tbody></table></div>');
  })();

  /* ---------- F&O panel ---------- */
  function lotSize(price) { var q = 700000 / price; return Math.max(1, q < 10 ? Math.round(q) : q < 100 ? Math.round(q / 5) * 5 : q < 1000 ? Math.round(q / 25) * 25 : Math.round(q / 100) * 100); }
  function expiries(n) {                                  /* monthly expiries on the last Tuesday of the month, from the sample date on */
    var out = [], d0 = parse(ASOF), y = d0.getUTCFullYear(), m = d0.getUTCMonth();
    while (out.length < n) {
      var last = new Date(Date.UTC(y, m + 1, 0)), e = addDays(last, -((last.getUTCDay() - 2 + 7) % 7));
      if (e.getTime() >= d0.getTime()) out.push(e);
      if (++m > 11) { m = 0; y++; }
    }
    return out;
  }
  var lot = lotSize(close), exps = expiries(3);
  setF('lot', inr(lot)); setF('exp', fdate(exps[0])); setF('cv', '₹' + inr(Math.round(lot * close)));

  /* ---------- news and events ---------- */
  (function () {
    var el = $('[data-sp-blk="news"]'); if (!el) return;
    var n = esc(NAME), sec = sector ? esc(sector) : 'broader market';
    var heads = kind === 'fund' ? [['Trading volume in ' + n + ' picks up this week', 'Markets'], ['The fund house publishes its latest factsheet', 'Fund'], ['Index changes: what they mean for ' + n, 'Index'], ['Tracking difference of ' + n + ' stays narrow', 'Fund'], ['Investors add to ' + n + ' through SIPs', 'Flows']] :
      kind === 'debt' ? [['Interest payment schedule for ' + n, 'Debt'], ['Credit rating review for the issuer', 'Rating'], ['Trading in ' + n + ' picks up as yields move', 'Markets'], ['What a change in interest rates means for ' + n, 'Rates'], ['Issuer shares an update with debt investors', 'Company']] :
      [[n + ' to announce quarterly results', 'Results'], ['Brokerages update their view on ' + n + ' after the latest quarter', 'Analyst views'], [n + ' shares move with the ' + sec + ' sector', 'Markets'], ['Board of ' + n + ' to meet on a dividend proposal', 'Company'], ['Block deal activity seen in ' + n, 'Markets']];
    var news = '<ul class="ds-sp-news">' + heads.map(function (h, i) { return '<li><b>' + h[0] + '</b><small>Sample headline · ' + fd(ALLD[L - i]) + ' · ' + h[1] + '</small></li>'; }).join('') + '</ul>';
    var d0 = parse(ASOF), ev = [];
    if (kind === 'equity') {
      ev.push([addDays(d0, 36), 'Board meeting', 'Results for the quarter ending Dec ' + d0.getUTCFullYear(), '', true]);
      if (prof.divYield > 0) ev.push([addDays(d0, 21), 'Dividend ex-date', 'Interim dividend', px(r2(close * prof.divYield / 200)) + ' per share', true]);
      ev.push([addDays(d0, -35), 'Results announced', 'Quarter ending Sep ' + d0.getUTCFullYear(), '', false]);
      ev.push([addDays(d0, -150), 'Annual general meeting', 'Shareholders’ meeting', '', false]);
    } else {
      ev.push([addDays(d0, 30), 'Update', kind === 'debt' ? 'Interest payment date' : 'Fund factsheet', '', true]);
      ev.push([addDays(d0, -30), 'Update', kind === 'debt' ? 'Last interest payment' : 'Last factsheet', '', false]);
    }
    var evh = ev.map(function (e) {
      return '<div class="ds-row"><div class="ds-date"><b>' + pad2(e[0].getUTCDate()) + '</b><small>' + MON[e[0].getUTCMonth()] + '</small></div><div class="ds-main"><b>' + e[1] + '</b><small>' + e[2] + ' · ' + fdate(e[0]) + '</small></div><div class="ds-end">' + (e[3] ? '<b>' + e[3] + '</b>' : '') + (e[4] ? '<span class="ds-tag on">Upcoming</span>' : '') + '</div></div>';
    }).join('');
    fill(el, '<h3 class="ds-h3" style="margin-top:0">News</h3><div class="ds-card ds-flush">' + news + '</div><h3 class="ds-h3">Events and dividends</h3>' + evh);
  })();

  /* ---------- FAQ answers (sample) ---------- */
  var q0 = hold[0];
  setF('pe', prof.pe.toFixed(1)); setF('eps', px(prof.eps)); setF('w52h', px(h52)); setF('w52l', px(l52));
  setF('r1y', sgn(prof.r1y)); setF('r5y', sgn(prof.r5y)); setF('n1y', sgn(nret(252)));
  setF('dy', prof.divYield > 0 ? prof.divYield.toFixed(2) + '%' : '0.00% (no dividend)');
  setF('hp', q0.p.toFixed(2) + '%'); setF('hf', q0.f.toFixed(2) + '%'); setF('hd', q0.d.toFixed(2) + '%'); setF('hpub', q0.u.toFixed(2) + '%');

  /* ---------- in-page navigation: mark the section in view ---------- */
  (function () {
    var nav = $('.ds-sp-nav'); if (!nav || !window.IntersectionObserver) return;
    var links = $$('a', nav), map = {};
    links.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) map[t.id] = a; });
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { links.forEach(function (a) { a.removeAttribute('aria-current'); }); map[en.target.id].setAttribute('aria-current', 'location'); } });
    }, { rootMargin: '-96px 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  })();

  /* =====================================================================================================================
     Option chain page: a sample chain of 11 strikes around the money, built from the spot price (real close if known).
     ===================================================================================================================== */
  function chain() {
    var el = $('[data-sp-blk="chain"]'); if (!el) return;
    var spot = close, stepK = spot < 250 ? 5 : spot < 1000 ? 10 : spot < 2500 ? 25 : spot < 5000 ? 50 : 100, atm = Math.round(spot / stepK) * stepK;
    var ex = expiries(3), lotz = lotSize(spot), st = { e: 0 };
    function cdf(x) {                                      /* normal CDF (Abramowitz and Stegun 26.2.17) */
      var k = 1 / (1 + 0.2316419 * Math.abs(x)), p = 1 - Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * k * (0.31938153 + k * (-0.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429))));
      return x >= 0 ? p : 1 - p;
    }
    function bs(K, T, iv, call) {
      var r = 0.065, d1 = (Math.log(spot / K) + (r + iv * iv / 2) * T) / (iv * Math.sqrt(T)), d2 = d1 - iv * Math.sqrt(T), pv = K * Math.exp(-r * T);
      var v = call ? spot * cdf(d1) - pv * cdf(d2) : pv * cdf(-d2) - spot * cdf(-d1);
      return Math.max(0.05, Math.round(v / 0.05) * 0.05);
    }
    function rowsFor(ei) {
      var T = Math.max(1, (ex[ei].getTime() - parse(ASOF).getTime()) / 864e5) / 365, rg = S.rng(S.hash(seed + ':oc' + ei)), ivb = 0.2 + S.rng(S.hash(seed + ':iv'))() * 0.2, fac = [1, 0.55, 0.25][ei], sc = (700 + rg() * 1800) * fac, out = [], k;
      for (k = -5; k <= 5; k++) {
        var K = atm + k * stepK, m = (K - spot) / spot, iv = Math.max(0.08, ivb * (1 + 1.6 * m * m - 0.5 * m) + (rg() - 0.5) * 0.01), bell = Math.exp(-Math.pow(k / 3.2, 2)), base = sc * (0.3 + 0.7 * bell);
        var coi = Math.round(base * (k >= 0 ? 1.3 : 0.7) * (0.6 + rg() * 0.8)), poi = Math.round(base * (k <= 0 ? 1.3 : 0.7) * (0.6 + rg() * 0.8));
        out.push({ k: K, iv: iv * 100, c: bs(K, T, iv, true), p: bs(K, T, iv, false), coi: coi, poi: poi, cch: Math.round(coi * (-0.16 + rg() * 0.5)), pch: Math.round(poi * (-0.16 + rg() * 0.5)), atm: k === 0 });
      }
      return out;
    }
    function oi(v, mx) { return '<td class="ds-cellbar" style="--w:' + (v / mx * 100).toFixed(0) + '%;--tint:color-mix(in srgb,var(--mut) 20%,transparent)">' + inr(v) + '</td>'; }
    function chg(v) { return '<td class="hm ' + tone(v, 0) + '">' + (v > 0 ? '+' : '') + inr(v) + '</td>'; }
    function draw() {
      var rows = rowsFor(st.e), mx = Math.max.apply(null, rows.map(function (r) { return Math.max(r.coi, r.poi); })), tc = 0, tp = 0, best = null;
      rows.forEach(function (r) { tc += r.coi; tp += r.poi; });
      rows.forEach(function (x) { var pain = 0; rows.forEach(function (y) { pain += y.coi * Math.max(0, x.k - y.k) + y.poi * Math.max(0, y.k - x.k); }); if (!best || pain < best.p) best = { k: x.k, p: pain }; });
      var pcr = tp / tc;
      var tb = rows.map(function (r) {
        var ci = r.k < spot ? ' itm' : '', pi = r.k > spot ? ' itm' : '';
        return '<tr' + (r.atm ? ' class="hl"' : '') + '>' + oi(r.coi, mx).replace('class="ds-cellbar"', 'class="ds-cellbar' + ci + '"') + chg(r.cch).replace('class="hm ', 'class="hm' + ci + ' ') +
          '<td class="hm' + ci + '">' + r.iv.toFixed(1) + '</td><td class="' + ci.trim() + '">' + inr(r.c, 2) + '</td><th scope="row">' + inr(r.k) + (r.atm ? ' <span class="ds-tag on">ATM</span>' : '') + '</th><td class="' + pi.trim() + '">' + inr(r.p, 2) + '</td>' +
          '<td class="hm' + pi + '">' + r.iv.toFixed(1) + '</td>' + chg(r.pch).replace('class="hm ', 'class="hm' + pi + ' ') + oi(r.poi, mx).replace('class="ds-cellbar"', 'class="ds-cellbar' + pi + '"') + '</tr>';
      }).join('');
      $('#sx-chain-sum').innerHTML = kvh([[REAL ? 'Spot price (last close)' : 'Spot price (sample)', px(spot)], ['At-the-money strike', inr(atm)], ['Put-call ratio (OI)', pcr.toFixed(2)], ['Max pain', inr(best.k)], ['Lot size (sample)', inr(lotz)], ['Days to expiry', Math.round((ex[st.e].getTime() - parse(ASOF).getTime()) / 864e5)]]);
      $('#sx-chain-tb').innerHTML = '<table><caption class="ds-sr">Sample option chain for ' + esc(NAME) + ' expiring ' + fdate(ex[st.e]) + '</caption><thead>' +
        '<tr><th scope="colgroup" colspan="4" class="ds-sp-gh hm">Calls</th><th scope="colgroup" colspan="2" class="ds-sp-gh ds-sp-m">Calls</th><th scope="col" rowspan="2" class="ds-sp-gh">Strike</th><th scope="colgroup" colspan="2" class="ds-sp-gh ds-sp-m">Puts</th><th scope="colgroup" colspan="4" class="ds-sp-gh hm">Puts</th></tr>' +
        '<tr><th scope="col">OI</th><th scope="col" class="hm">Chg in OI</th><th scope="col" class="hm">IV</th><th scope="col">LTP</th><th scope="col">LTP</th><th scope="col" class="hm">IV</th><th scope="col" class="hm">Chg in OI</th><th scope="col">OI</th></tr></thead><tbody>' + tb + '</tbody></table>';
    }
    var opts = ex.map(function (e, i) { return '<option value="' + i + '">' + fdate(e) + (i === 0 ? ' (nearest)' : '') + '</option>'; }).join('');
    fill(el, '<div class="ds-card"><div class="ds-sp-ochd"><label for="sx-exp">Expiry</label><select id="sx-exp" class="ds-sel">' + opts + '</select></div><div id="sx-chain-sum" aria-live="polite" style="margin-top:20px"></div></div><div class="ds-tw ds-sp-oc" id="sx-chain-tb" style="margin-top:16px"></div>' +
      '<p class="ds-sp-sum">Shaded cells are in the money. The highlighted row is the at-the-money strike. OI is in contracts.</p>');
    $('#sx-exp').addEventListener('change', function () { st.e = +this.value; draw(); });
    draw();
  }
})();
