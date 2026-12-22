/* Mutual fund screener: data and configuration for screener.js. Data: window.IB_MF (assets/tools-mf-data.js), window.IB_LOCAL.mf (assets/scr-local.js). */
(function () {
  'use strict';
  var D = window.IB_MF, root = document.getElementById('mfs'); if (!D || !root || !window.IBScreener) return;
  var esc = IBScreener.esc, nf = IBScreener.nf, ONB = root.dataset.onboard, CMP = root.dataset.cmp;
  var LOC = (window.IB_LOCAL || {}).mf || { missing: [], over: {} }, miss = {}; LOC.missing.forEach(function (s) { miss[s] = 1; });
  var LIVE = 'https://www.indiabullssecurities.com/mutual-fund/';
  var href = function (r) { return miss[r.sl] ? LIVE + r.sl : (LOC.over[r.sl] || 'mf-' + r.sl + '.html'); };
  var rows = D.rows.map(function (a) {
    var r = {}; D.keys.forEach(function (k, i) { r[k] = a[i]; });
    r.idx = /\b(index|nifty|sensex)\b/i.test(r.n); r.rtv = r.rt || 0; r.elss = /ELSS/i.test(r.sub || ''); return r;
  });
  var RISK = { 'Low': 'Low', 'Low To Moderate': 'Low to moderate', 'Moderate': 'Moderate', 'Moderately High': 'Moderately high', 'High': 'High', 'Very High': 'Very high' };
  var sub = function (s) { return String(s).replace(/^(Sectoral|Thematic)-/, '$1 · '); };
  var pct = function (v) { return v == null ? '–' : (v > 0 ? '+' : '') + v.toFixed(2) + '%'; };
  var sign = function (v) { return v == null ? '' : v > 0 ? ' up' : v < 0 ? ' dn' : ''; };
  var size = function (v) { return v == null ? '–' : '₹' + (v >= 100 ? nf(Math.round(v)) : v.toFixed(1)) + ' Cr'; };
  function ret(k, ck) {
    return function (r) { var v = r[k], c = r[ck]; return '<b class="ds-scr-v' + sign(v) + '">' + pct(v) + '</b>' + (v != null && c != null ? '<small title="Category average">Cat. ' + pct(c) + '</small>' : ''); };
  }
  var tab = function (a, b) { return function (r) { return a(r) + b(r); }; };

  IBScreener.init({
    root: 'mfs', rows: rows, key: function (r) { return r.sl; }, label: function (r) { return r.n; }, noun: 'funds', page: 20,
    placeholder: 'Search fund or fund house', caption: 'Mutual fund screener results', sort: 'aum',
    hay: function (r) { return r.n + ' ' + r.amc + ' ' + r.cat + ' ' + r.sub; },
    note: root.dataset.note,
    compare: { key: 'ib-cmp-mf', max: 4, href: CMP, title: 'Compare funds' },
    sorts: [
      { id: 'aum', label: 'Fund size: largest first', get: function (r) { return r.aum; }, dir: -1 },
      { id: 'rt', label: 'Rating: highest first', get: function (r) { return r.rt; }, dir: -1 },
      { id: 'r1', label: '1-year return: highest first', get: function (r) { return r.r1; }, dir: -1 },
      { id: 'r3', label: '3-year return: highest first', get: function (r) { return r.r3; }, dir: -1 },
      { id: 'r5', label: '5-year return: highest first', get: function (r) { return r.r5; }, dir: -1 },
      { id: 'er', label: 'Expense ratio: lowest first', get: function (r) { return r.er; }, dir: 1 },
      { id: 'ms', label: 'Minimum SIP: lowest first', get: function (r) { return r.ms; }, dir: 1 },
      { id: 'name', label: 'Name: A to Z', get: function (r) { return r.n; }, dir: 1 }
    ],
    presets: [
      { id: 'all', label: 'All funds' },
      { id: 'eq', label: 'Equity', set: { cat: ['Equity'] } },
      { id: 'debt', label: 'Debt', set: { cat: ['Debt'] } },
      { id: 'hyb', label: 'Hybrid', set: { cat: ['Hybrid'] } },
      { id: 'idx', label: 'Index funds', set: { opt: ['idx'] } },
      { id: 'elss', label: 'Tax saving (ELSS)', set: { cat: ['Equity|ELSS - Tax Saver'] } },
      { id: 'top', label: 'Top rated (4 stars and above)', set: { rt: [5, 4] } },
      { id: 'low', label: 'Low cost (up to 0.5%)', set: { er: 0.5 } },
      { id: 'sip', label: 'SIP from ₹100', set: { ms: 100 } }
    ],
    facets: [
      { id: 'cat', type: 'tree', label: 'Category', open: true, order: ['Equity', 'Debt', 'Hybrid', 'Commodities'], cat: function (r) { return r.cat; }, sub: function (r) { return r.sub; }, fmtSub: sub },
      { id: 'risk', type: 'check', label: 'Risk', chip: 'Risk', open: true, order: ['Low', 'Low To Moderate', 'Moderate', 'Moderately High', 'High', 'Very High'], get: function (r) { return r.rk; }, fmt: function (v) { return RISK[v] || v; } },
      { id: 'rt', type: 'check', label: 'Rating', chip: 'Rating', order: [5, 4, 3, 2, 1, 0], get: function (r) { return r.rtv; }, fmt: function (v) { return Number(v) ? v + ' star' + (v > 1 ? 's' : '') : 'Not rated'; } },
      { id: 'r1', type: 'choice', label: '1-year return', mode: 'min', get: function (r) { return r.r1; }, options: [[null, 'Any'], [0, 'Above 0%'], [10, 'Above 10%'], [20, 'Above 20%']], chip: function (v) { return '1Y return above ' + v + '%'; } },
      { id: 'r3', type: 'choice', label: '3-year return', mode: 'min', get: function (r) { return r.r3; }, options: [[null, 'Any'], [8, 'Above 8%'], [12, 'Above 12%'], [15, 'Above 15%'], [20, 'Above 20%']], chip: function (v) { return '3Y return above ' + v + '%'; } },
      { id: 'r5', type: 'choice', label: '5-year return', mode: 'min', get: function (r) { return r.r5; }, options: [[null, 'Any'], [10, 'Above 10%'], [15, 'Above 15%'], [20, 'Above 20%']], chip: function (v) { return '5Y return above ' + v + '%'; } },
      { id: 'aum', type: 'choice', label: 'Fund size', mode: 'min', get: function (r) { return r.aum; }, options: [[null, 'Any'], [100, '₹100 Cr+'], [500, '₹500 Cr+'], [1000, '₹1,000 Cr+'], [5000, '₹5,000 Cr+'], [10000, '₹10,000 Cr+']], chip: function (v) { return 'Fund size ₹' + nf(v) + ' Cr+'; } },
      { id: 'er', type: 'choice', label: 'Expense ratio', mode: 'max', get: function (r) { return r.er; }, options: [[null, 'Any'], [0.5, 'Up to 0.5%'], [1, 'Up to 1%'], [1.5, 'Up to 1.5%'], [2, 'Up to 2%']], chip: function (v) { return 'Expense up to ' + v + '%'; } },
      { id: 'ms', type: 'choice', label: 'Minimum SIP', mode: 'max', get: function (r) { return r.ms; }, options: [[null, 'Any'], [100, 'Up to ₹100'], [500, 'Up to ₹500'], [1000, 'Up to ₹1,000']], chip: function (v) { return 'Min SIP up to ₹' + nf(v); } },
      { id: 'opt', type: 'toggle', label: 'More options', items: [
        { id: 'sip', label: 'SIP available', test: function (r) { return !!r.sip; } },
        { id: 'idx', label: 'Index funds only', test: function (r) { return r.idx; } },
        { id: 'elss', label: 'Tax saving (ELSS)', test: function (r) { return r.elss; } },
        { id: 'nolock', label: 'No lock-in', test: function (r) { return r.lock === '0'; } }] },
      { id: 'amc', type: 'check', label: 'Fund house', chip: 'Fund house', search: 'Search fund house', limit: 8, get: function (r) { return r.amc; } }
    ],
    columns: [
      { id: 'name', label: 'Fund', sort: 'name', cell: function (r) { return '<a class="ds-scr-n" href="' + esc(href(r)) + '">' + esc(r.n) + '</a><small>' + esc(r.amc) + ' · ' + esc(sub(r.sub || r.cat)) + '</small>'; } },
      { id: 'rate', label: 'Rating, risk', sort: 'rt', cell: function (r) {
        return (r.rt ? '<span class="ds-scr-stars" style="--v:' + r.rt + '" role="img" aria-label="' + r.rt + ' out of 5 stars">★★★★★</span>' : '<span class="ds-scr-nr">Not rated</span>') + '<small>' + esc(RISK[r.rk] || r.rk || 'n/a') + '<span class="ds-scr-rk"> risk</span></small>'; } },
      { id: 'r1', label: '1Y', sort: 'r1', l: '1 yr', cls: 'num', cell: ret('r1', 'c1') },
      { id: 'r3', label: '3Y', sort: 'r3', l: '3 yr p.a.', cls: 'num', cell: ret('r3', 'c3') },
      { id: 'r5', label: '5Y', sort: 'r5', l: '5 yr p.a.', cls: 'num', cell: ret('r5', 'c5') },
      { id: 'size', label: 'Fund size', sort: 'aum', l: 'Fund size', cls: 'num', cell: function (r) { return '<b>' + size(r.aum) + '</b>'; } },
      { id: 'exp', label: 'Expense', sort: 'er', l: 'Expense ratio', cls: 'num', cell: function (r) { return '<b>' + (r.er == null ? '–' : r.er.toFixed(2) + '%') + '</b>'; } },
      { id: 'sip', label: '', l: 'Minimum SIP', cell: function (r) { return '<b>' + (r.sip && r.ms ? '₹' + nf(r.ms) : 'No SIP') + '</b>'; } },
      { id: 'act', label: '', cell: function (r) {
        return '<a class="ds-btn ds-btn-s ds-btn-sm" href="' + esc(ONB) + '" data-cta="mf-screener-row" aria-label="' + (r.sip ? 'Start a SIP in ' : 'Invest in ') + esc(r.n) + '">' + (r.sip ? 'Start SIP' : 'Invest') + '</a><small>' + (r.sip && r.ms ? 'from ₹' + nf(r.ms) : 'Lump sum') + '</small>'; } }
    ]
  });
})();
