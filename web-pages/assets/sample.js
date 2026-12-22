/* Deterministic SAMPLE data for stock pages and the stock screener.
   Nothing here is real market data. The same stock always gets the same numbers, so the stock page, the screener and the peers
   table agree with each other. Every place that shows these numbers must label them "Sample".
   API (window.IBSample):
     asOf                     '2026-12-10' (last trading day of the sample series)
     hash(str) -> uint32      rng(seed) -> () => [0,1)      gauss(rng) -> N(0,1)
     days(n)  -> ['2021-..', ... asOf]  n trading days (Mon-Fri) ending asOf, oldest first
     series(slug, close, cap) -> number[1300]  daily closes, oldest first, the last one equals `close` (cap: 0 large, 1 mid, 2 small)
     intraday(slug, prevClose, close) -> number[76]  5-minute points 9:15 to 15:30, last = close
     profile(slug, close, cap, sector, mcapCr) -> { r1d, r1w, r1m, r3m, r6m, r1y, r3y, r5y, w52h, w52l, pe, pb, eps, roe, roce, divYield, bookValue, faceValue, de, salesGrowth, profitGrowth, beta, avgVol }
     price(slug) -> a sample price for a stock with no snapshot (20 to 4,000)
   Both profile() and series() are cached per slug. */
(function () {
  'use strict';
  var N = 1300, ASOF = '2026-12-10', VOL = [0.0125, 0.0165, 0.021];
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { var u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  function days(n) {
    var out = [], d = new Date(ASOF + 'T00:00:00Z');
    while (out.length < n) { var w = d.getUTCDay(); if (w !== 0 && w !== 6) out.push(d.toISOString().slice(0, 10)); d = new Date(d.getTime() - 864e5); }
    return out.reverse();
  }
  var cacheS = {}, cacheP = {};
  function series(slug, close, cap) {
    var k = slug + '|' + close; if (cacheS[k]) return cacheS[k];
    var r = rng(hash(slug + ':px')), vol = VOL[cap] || 0.017, drift = 0.00025 + (r() - 0.35) * 0.0008, lr = 0, path = [0], i;
    for (i = 1; i < N; i++) { lr += drift + vol * gauss(r) * (1 + 0.5 * Math.sin(i / 90 + r())); path.push(lr); }
    var sc = Math.log(close) - path[N - 1], out = new Array(N);
    for (i = 0; i < N; i++) out[i] = Math.round(Math.exp(path[i] + sc) * 100) / 100;
    out[N - 1] = close; cacheS[k] = out; return out;
  }
  function intraday(slug, prev, close) {
    var r = rng(hash(slug + ':id')), n = 76, out = [prev * (1 + (r() - 0.5) * 0.004)], v = out[0], i;
    var vol = Math.max(Math.abs(close - prev) / prev / 6, 0.0012), tgt = Math.log(close);
    for (i = 1; i < n - 1; i++) { var left = n - 1 - i; v = Math.exp(Math.log(v) + (tgt - Math.log(v)) / left * 0.6 + vol * gauss(r)); out.push(Math.round(v * 100) / 100); }
    out.push(close); return out;
  }
  function price(slug) { var r = rng(hash(slug + ':p0')); return Math.round(Math.exp(Math.log(20) + r() * (Math.log(4000) - Math.log(20))) * 100) / 100; }
  function pick(sector, table, fallback) { var s = String(sector || '').toLowerCase(); for (var i = 0; i < table.length; i++) if (s.indexOf(table[i][0]) > -1) return table[i][1]; return fallback; }
  var PE = [['bank', [8, 22]], ['financ', [10, 32]], ['insur', [14, 45]], ['it', [18, 36]], ['software', [18, 36]], ['pharma', [18, 40]], ['health', [22, 50]], ['fmcg', [30, 62]], ['consumer', [28, 60]],
            ['auto', [14, 34]], ['refiner', [8, 18]], ['oil', [7, 18]], ['power', [10, 28]], ['metal', [6, 16]], ['steel', [6, 16]], ['cement', [16, 38]], ['real', [18, 60]], ['telecom', [20, 55]], ['chemical', [16, 44]]];
  function profile(slug, close, cap, sector, mcap) {
    var k = slug + '|' + close; if (cacheP[k]) return cacheP[k];
    var s = series(slug, close, cap), L = s.length - 1, r = rng(hash(slug + ':f')), at = function (b) { return s[Math.max(0, L - b)]; };
    var ret = function (b) { return Math.round((close / at(b) - 1) * 10000) / 100; };
    var w = s.slice(L - 251), hi = Math.max.apply(null, w), lo = Math.min.apply(null, w);
    var pr = pick(sector, PE, [12, 38]), pe = pr[0] + r() * (pr[1] - pr[0]), fin = /bank|financ|insur/i.test(sector || '');
    var pb = fin ? 0.8 + r() * 3.2 : 1 + r() * 9, roe = fin ? 8 + r() * 10 : 6 + r() * 20;
    var p = {
      r1d: Math.round((close / at(1) - 1) * 10000) / 100, r1w: ret(5), r1m: ret(21), r3m: ret(63), r6m: ret(126), r1y: ret(252), r3y: ret(756), r5y: ret(1259),
      w52h: hi, w52l: lo, pe: Math.round(pe * 10) / 10, pb: Math.round(pb * 10) / 10, eps: Math.round(close / pe * 100) / 100, roe: Math.round(roe * 10) / 10,
      roce: Math.round((roe * (0.8 + r() * 0.5)) * 10) / 10, divYield: r() < (cap === 0 ? 0.75 : 0.5) ? Math.round((0.2 + r() * 3) * 100) / 100 : 0, bookValue: Math.round(close / pb * 100) / 100,
      faceValue: [1, 2, 5, 10][Math.floor(r() * 4)], de: fin ? null : Math.round(r() * 150) / 100, salesGrowth: Math.round((r() * 28 - 4) * 10) / 10, profitGrowth: Math.round((r() * 50 - 12) * 10) / 10,
      beta: Math.round((0.6 + r() * 1.0) * 100) / 100, avgVol: Math.round(Math.exp(Math.log(20000) + r() * (Math.log(9e6) - Math.log(20000))))
    };
    cacheP[k] = p; return p;
  }
  window.IBSample = { asOf: ASOF, hash: hash, rng: rng, gauss: gauss, days: days, series: series, intraday: intraday, profile: profile, price: price, N: N };
})();
