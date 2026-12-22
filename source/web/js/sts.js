/* Stock screener: configuration for screener.js. Data: window.IB_SS (assets/tools-ss-data.js, last-session open, high, low, close and market cap).
   1-year return, P/E, dividend yield and ROE are SAMPLE values from window.IBSample and are labelled as such everywhere. */
(function () {
  'use strict';
  var D = window.IB_SS, root = document.getElementById('sts'); if (!D || !root || !window.IBScreener || !window.IBSample) return;
  var esc = IBScreener.esc, nf = IBScreener.nf, ONB = root.dataset.onboard;
  var LOC = (window.IB_LOCAL || {}).st || { missing: [], over: {} }, miss = {}; LOC.missing.forEach(function (s) { miss[s] = 1; });
  var href = function (r) { return miss[r.sl] ? 'https://www.indiabullssecurities.com/stock/' + r.sl : (LOC.over[r.sl] || 'stock-' + r.sl + '.html'); };
  var CAP = ['Large cap', 'Mid cap', 'Small cap'];
  var rows = D.rows.map(function (a) {
    var r = { n: a[0], tk: a[1], sl: a[2], sec: a[3], cap: a[4], c: a[5], o: a[6], h: a[7], l: a[8], m: a[9], fno: a[10], mtf: a[11] };
    r.mv = r.o ? (r.c / r.o - 1) * 100 : null;
    var p = IBSample.profile(r.sl, r.c, r.cap, r.sec, r.m); r.y1 = p.r1y; r.pe = p.pe; r.dy = p.divYield; r.roe = p.roe; return r;
  });
  var px = function (v) { return '₹' + nf(v, 2); };
  var mcap = function (m) { return m >= 1e5 ? '<span class="ds-scr-mls">₹' + (m / 1e5).toFixed(2) + ' L Cr</span><span class="ds-scr-mll">₹' + (m / 1e5).toFixed(2) + ' lakh Cr</span>' : '₹' + nf(Math.round(m)) + ' Cr'; };
  var pct = function (v) { return v == null ? '–' : (v > 0 ? '+' : '') + v.toFixed(2) + '%'; };
  var sign = function (v) { return v == null ? '' : v > 0 ? ' up' : v < 0 ? ' dn' : ''; };
  var SMP = '<i class="ds-scr-smp">Sample</i>';
  function logo(r) {
    var ini = r.n.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
    return '<img class="ds-scr-lg" src="https://image.ibullssecurities.com/company-logos/80/' + esc(r.tk.toLowerCase()) + '.webp" alt="" width="32" height="32" loading="lazy" data-ini="' + esc(ini) + '">';
  }

  IBScreener.init({
    root: 'sts', rows: rows, key: function (r) { return r.sl; }, label: function (r) { return r.n; }, noun: 'stocks', page: 25,
    placeholder: 'Search company or symbol', caption: 'Stock screener results', sort: 'mcap', note: root.dataset.note,
    hay: function (r) { return r.n + ' ' + r.tk + ' ' + r.sec; },
    sorts: [
      { id: 'mcap', label: 'Market cap: largest first', get: function (r) { return r.m; }, dir: -1 },
      { id: 'price', label: 'Price: highest first', get: function (r) { return r.c; }, dir: -1 },
      { id: 'mv', label: 'Day move: biggest gain first', get: function (r) { return r.mv; }, dir: -1 },
      { id: 'mvd', label: 'Day move: biggest fall first', get: function (r) { return r.mv; }, dir: 1 },
      { id: 'y1', label: '1-year return (sample): highest first', get: function (r) { return r.y1; }, dir: -1 },
      { id: 'pe', label: 'P/E (sample): lowest first', get: function (r) { return r.pe; }, dir: 1 },
      { id: 'dy', label: 'Dividend yield (sample): highest first', get: function (r) { return r.dy; }, dir: -1 },
      { id: 'name', label: 'Name: A to Z', get: function (r) { return r.n; }, dir: 1 }
    ],
    presets: [
      { id: 'all', label: 'All stocks' },
      { id: 'lc', label: 'Large cap', set: { cap: [0] } }, { id: 'mc', label: 'Mid cap', set: { cap: [1] } }, { id: 'sc', label: 'Small cap', set: { cap: [2] } },
      { id: 'fno', label: 'F&O stocks', set: { trade: ['fno'] } }, { id: 'mtf', label: 'MTF eligible', set: { trade: ['mtf'] } },
      { id: 'bank', label: 'Banks', set: { sec: ['Banks'] } }, { id: 'it', label: 'IT', set: { sec: ['IT - Software'] } },
      { id: 'up', label: 'Up vs open', set: { move: ['up'] } }
    ],
    facets: [
      { id: 'cap', type: 'check', label: 'Market cap class', chip: 'Class', open: true, order: [0, 1, 2], get: function (r) { return r.cap; }, fmt: function (v) { return CAP[Number(v)]; } },
      { id: 'trade', type: 'toggle', label: 'Trading', open: true, items: [
        { id: 'fno', label: 'F&O available', test: function (r) { return !!r.fno; } }, { id: 'mtf', label: 'MTF eligible', test: function (r) { return !!r.mtf; } }] },
      { id: 'move', type: 'toggle', label: 'Day move (close vs open)', items: [
        { id: 'up', label: 'Up vs open', test: function (r) { return r.mv > 0; } }, { id: 'down', label: 'Down vs open', test: function (r) { return r.mv < 0; } }] },
      { id: 'sec', type: 'check', label: 'Sector', chip: 'Sector', search: 'Search sector', limit: 8, get: function (r) { return r.sec; } },
      { id: 'price', type: 'range', label: 'Price', pre: '₹', get: function (r) { return r.c; }, chip: function (v) { return 'Price ' + (v.min != null ? '₹' + nf(v.min) : '') + (v.min != null && v.max != null ? ' to ' : v.max != null ? 'up to ' : ' and above') + (v.max != null ? '₹' + nf(v.max) : ''); } },
      { id: 'mcapf', type: 'choice', label: 'Market cap', mode: 'min', get: function (r) { return r.m; }, options: [[null, 'Any'], [1000, '₹1,000 Cr+'], [10000, '₹10,000 Cr+'], [50000, '₹50,000 Cr+'], [100000, '₹1 lakh Cr+']], chip: function (v) { return 'Market cap ₹' + nf(v) + ' Cr+'; } },
      { id: 'pe', type: 'choice', label: 'P/E (sample)', mode: 'max', get: function (r) { return r.pe; }, options: [[null, 'Any'], [10, 'Up to 10'], [20, 'Up to 20'], [30, 'Up to 30'], [40, 'Up to 40']], chip: function (v) { return 'P/E up to ' + v + ' (sample)'; } },
      { id: 'dy', type: 'choice', label: 'Dividend yield (sample)', mode: 'min', get: function (r) { return r.dy; }, options: [[null, 'Any'], [1, '1%+'], [2, '2%+'], [3, '3%+']], chip: function (v) { return 'Dividend yield ' + v + '%+ (sample)'; } },
      { id: 'y1', type: 'choice', label: '1-year return (sample)', mode: 'min', get: function (r) { return r.y1; }, options: [[null, 'Any'], [0, 'Above 0%'], [20, 'Above 20%'], [50, 'Above 50%']], chip: function (v) { return '1Y return above ' + v + '% (sample)'; } },
      { id: 'roe', type: 'choice', label: 'ROE (sample)', mode: 'min', get: function (r) { return r.roe; }, options: [[null, 'Any'], [10, 'Above 10%'], [15, 'Above 15%'], [20, 'Above 20%']], chip: function (v) { return 'ROE above ' + v + '% (sample)'; } }
    ],
    columns: [
      { id: 'name', label: 'Stock', sort: 'name', cell: function (r) {
        return '<div class="ds-scr-nm">' + logo(r) + '<div><a class="ds-scr-n" href="' + esc(href(r)) + '">' + esc(r.n) + '</a><small>' + esc(r.tk) + ' · ' + CAP[r.cap] + (r.fno ? ' · F&amp;O' : '') + (r.mtf ? ' · MTF' : '') + '</small></div></div>'; } },
      { id: 'price', label: 'Close', sort: 'price', l: 'Close', cls: 'num', cell: function (r) { return '<b>' + px(r.c) + '</b>'; } },
      { id: 'move', label: 'Vs open', sort: 'mv', l: 'Vs open', cls: 'num', cell: function (r) { return '<b class="ds-scr-v' + sign(r.mv) + '">' + pct(r.mv) + '</b>'; } },
      { id: 'mcap', label: 'Market cap', sort: 'mcap', l: 'Market cap', cls: 'num', cell: function (r) { return '<b>' + mcap(r.m) + '</b>'; } },
      { id: 'sector', label: 'Sector', l: 'Sector', cell: function (r) { return esc(r.sec); } },
      { id: 'y1', label: '1Y ' + SMP, sort: 'y1', l: '1Y return (sample)', cls: 'num', cell: function (r) { return '<b class="ds-scr-v' + sign(r.y1) + '">' + pct(r.y1) + '</b>'; } },
      { id: 'pe', label: 'P/E ' + SMP, sort: 'pe', l: 'P/E (sample)', cls: 'num', cell: function (r) { return '<b>' + r.pe.toFixed(1) + '</b>'; } },
      { id: 'yld', label: 'Yield ' + SMP, sort: 'dy', l: 'Yield (sample)', cls: 'num', cell: function (r) { return '<b>' + (r.dy ? r.dy.toFixed(2) + '%' : '–') + '</b>'; } },
      { id: 'act', label: '', cell: function (r) { return '<a class="ds-btn ds-btn-s ds-btn-sm" href="' + esc(ONB) + '" data-cta="stock-screener-row" aria-label="Trade ' + esc(r.n) + '">Trade</a>'; } }
    ]
  });
})();
