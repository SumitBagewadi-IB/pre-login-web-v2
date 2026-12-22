/* Mutual fund comparison: pick up to 4 schemes and compare them side by side. Data: window.IB_MF, window.IB_LOCAL.mf. Selection comes from ?ids=, then from the screener's compare tray (localStorage ib-cmp-mf). */
(function () {
  'use strict';
  var D = window.IB_MF, root = document.getElementById('mfc'); if (!D || !root) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var nf = function (n, d) { return Number(n).toLocaleString('en-IN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var ONB = root.dataset.onboard, SCR = root.dataset.scr, KEY = 'ib-cmp-mf', MAX = 4;
  var LOC = (window.IB_LOCAL || {}).mf || { missing: [], over: {} }, miss = {}; LOC.missing.forEach(function (s) { miss[s] = 1; });
  var href = function (r) { return miss[r.sl] ? 'https://www.indiabullssecurities.com/mutual-fund/' + r.sl : (LOC.over[r.sl] || 'mf-' + r.sl + '.html'); };
  var rows = D.rows.map(function (a) { var r = {}; D.keys.forEach(function (k, i) { r[k] = a[i]; }); r._h = (r.n + ' ' + r.amc + ' ' + r.sub + ' ' + r.cat).toLowerCase(); return r; });
  var by = {}; rows.forEach(function (r) { by[r.sl] = r; });
  var RISK = { 'Low': 'Low', 'Low To Moderate': 'Low to moderate', 'Moderate': 'Moderate', 'Moderately High': 'Moderately high', 'High': 'High', 'Very High': 'Very high' };
  var sub = function (s) { return String(s || '').replace(/^(Sectoral|Thematic)-/, '$1 · '); };
  var pct = function (v) { return v == null ? '–' : (v > 0 ? '+' : '') + v.toFixed(2) + '%'; };
  var sgn = function (v) { return v == null ? '' : v > 0 ? 'up' : v < 0 ? 'dn' : ''; };
  var size = function (v) { return v == null ? '–' : '₹' + (v >= 100 ? nf(Math.round(v)) : v.toFixed(1)) + ' Cr'; };
  var stars = function (r) { return r.rt ? '<span class="ds-scr-stars" style="--v:' + r.rt + '" role="img" aria-label="' + r.rt + ' out of 5 stars">★★★★★</span>' : '<span class="ds-scr-nr">Not rated</span>'; };

  var sel = [], diff = false;
  function load() {
    var q = new URLSearchParams(location.search).get('ids'), a = q ? q.split(',') : null;
    if (!a) { try { a = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { a = []; } }
    sel = a.filter(function (s, i) { return by[s] && a.indexOf(s) === i; }).slice(0, MAX);
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(sel)); } catch (e) {}
    try { history.replaceState(null, '', location.pathname + (sel.length ? '?ids=' + sel.join(',') : '') + location.hash); } catch (e) {}
  }

  /* ---------- skeleton ---------- */
  root.innerHTML =
    '<div class="ds-cmp-add"><label class="ds-cmp-lbl" for="mfc-q">Add a fund <span>(up to 4)</span></label>' +
    '<div class="ds-search ds-cmp-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="mfc-q" type="search" placeholder="Search a fund or fund house" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="mfc-lb" aria-autocomplete="list"></div>' +
    '<div class="ds-cmp-lb" id="mfc-lb" role="listbox" aria-label="Matching funds" hidden></div></div>' +
    '<div class="ds-cmp-sug"><span>Quick start</span><div class="ds-cmp-sugl"></div></div>' +
    '<div class="ds-cmp-slots" aria-label="Selected funds"></div><p class="ds-scr-ml ds-cmp-msg" role="status" aria-live="polite"></p>' +
    '<div class="ds-cmp-out" hidden>' +
    '<div class="ds-cmp-bar"><label class="ds-scr-o"><input type="checkbox" id="mfc-diff"><span class="ds-scr-bx"></span><span class="ds-scr-ol">Show only differences</span></label><div class="ds-cmp-bt"><button type="button" class="ds-scr-lk" id="mfc-copy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span>Copy link</span></button><button type="button" class="ds-scr-lk" id="mfc-clear"><span>Clear all</span></button></div></div>' +
    '<div class="ds-cmp-ret"></div><div class="ds-tw ds-cmp-tw"><table class="ds-cmp-t"><caption class="ds-sr">Mutual fund comparison</caption><thead></thead><tbody></tbody></table></div>' +
    '<div class="ds-cmp-ov"></div></div>' +
    '<div class="ds-scr-empty ds-cmp-empty" hidden><h3>Pick at least 2 funds to compare</h3><p>Search above, use a quick start, or choose funds in the screener.</p><a class="ds-btn ds-btn-s" href="' + esc(SCR) + '">Browse the fund screener</a></div>';
  var q = $('#mfc-q'), lb = $('#mfc-lb'), slots = $('.ds-cmp-slots', root), out = $('.ds-cmp-out', root), thead = $('thead', root), tbody = $('tbody', root), msg = $('.ds-cmp-msg', root), emptyEl = $('.ds-cmp-empty', root), li = -1, shownL = [];

  /* ---------- search to add ---------- */
  function say(t) { msg.textContent = ''; setTimeout(function () { msg.textContent = t; }, 30); }
  function matches(v) {
    var t = v.toLowerCase().split(/\s+/).filter(Boolean); if (!t.length) return [];
    return rows.filter(function (r) { return sel.indexOf(r.sl) < 0 && t.every(function (x) { return r._h.indexOf(x) > -1; }); })
      .sort(function (a, b) { var as = a.n.toLowerCase().indexOf(t[0]) === 0 ? 0 : 1, bs = b.n.toLowerCase().indexOf(t[0]) === 0 ? 0 : 1; return as - bs || (b.aum || 0) - (a.aum || 0); }).slice(0, 8);
  }
  function showList() {
    shownL = matches(q.value); li = -1;
    if (!q.value.trim()) { lb.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
    lb.innerHTML = shownL.length ? shownL.map(function (r, i) { return '<button type="button" role="option" id="mfc-o' + i + '" aria-selected="false" data-s="' + esc(r.sl) + '"><b>' + esc(r.n) + '</b><small>' + esc(r.amc) + ' · ' + esc(sub(r.sub || r.cat)) + '</small></button>'; }).join('') : '<p class="ds-sn">No funds match “' + esc(q.value) + '”.</p>';
    lb.hidden = false; q.setAttribute('aria-expanded', 'true');
  }
  function add(s) {
    if (sel.indexOf(s) > -1) return;
    if (sel.length >= MAX) { say('You can compare up to 4 funds. Remove one to add another.'); return; }
    sel.push(s); q.value = ''; lb.hidden = true; q.setAttribute('aria-expanded', 'false'); save(); render(); say(by[s].n + ' added.');
  }
  q.addEventListener('input', showList);
  q.addEventListener('keydown', function (e) {
    var os = $$('[role=option]', lb);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (!os.length) return; e.preventDefault(); li = (li + (e.key === 'ArrowDown' ? 1 : -1) + os.length) % os.length; os.forEach(function (o, i) { o.setAttribute('aria-selected', i === li); }); q.setAttribute('aria-activedescendant', os[li].id); os[li].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { var t = os[li < 0 ? 0 : li]; if (t) { e.preventDefault(); add(t.dataset.s); } }
    else if (e.key === 'Escape') { if (!lb.hidden) { lb.hidden = true; q.setAttribute('aria-expanded', 'false'); } else q.value = ''; }
  });
  lb.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) { add(b.dataset.s); q.focus(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.ds-cmp-add')) { lb.hidden = true; q.setAttribute('aria-expanded', 'false'); } });

  /* quick starts: the three largest funds of a few popular categories */
  var sugg = [['Large Cap', 'Top 3 large cap funds'], ['Flexi Cap', 'Top 3 flexi cap funds'], ['Mid Cap', 'Top 3 mid cap funds'], ['ELSS - Tax Saver', 'Top 3 tax saving funds'], ['Aggressive Hybrid', 'Top 3 hybrid funds'], ['Liquid', 'Top 3 liquid funds']];
  $('.ds-cmp-sugl', root).innerHTML = sugg.map(function (s, i) { return '<button type="button" class="ds-scr-pill" data-g="' + i + '">' + esc(s[1]) + '</button>'; }).join('');
  $('.ds-cmp-sugl', root).addEventListener('click', function (e) {
    var b = e.target.closest('[data-g]'); if (!b) return; var g = sugg[Number(b.dataset.g)][0];
    sel = rows.filter(function (r) { return r.sub === g && r.aum; }).sort(function (a, c) { return c.aum - a.aum; }).slice(0, 3).map(function (r) { return r.sl; }); save(); render(); out.scrollIntoView && slots.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- rendering ---------- */
  var best = function (vals, hi) { var f = vals.filter(function (v) { return v != null && !isNaN(v); }); if (f.length < 2) return null; var m = hi ? Math.max.apply(null, f) : Math.min.apply(null, f); return f.filter(function (v) { return v === m; }).length === f.length ? null : m; };
  function rowDefs(F) {
    var num = function (k, fmt, hi) { return { l: k.l, v: F.map(function (r) { return r[k.k]; }), fmt: function (v, r) { return fmt(v, r); }, hi: hi, cls: k.cls }; };
    return [
      { g: 'Overview', rows: [
        { l: 'Category', v: F.map(function (r) { return r.cat + ' · ' + sub(r.sub); }), t: 1 },
        { l: 'Fund house', v: F.map(function (r) { return r.amc; }), t: 1 },
        { l: 'Plan', v: F.map(function (r) { return (r.pl || 'Regular') + ' · ' + (r.op || 'Growth'); }), t: 1 },
        { l: 'NAV', v: F.map(function (r) { return r.nav == null ? null : '₹' + nf(r.nav, 2) + (r.nd ? ' (' + r.nd.slice(8) + '/' + r.nd.slice(5, 7) + ')' : ''); }), t: 1 },
        { l: 'Fund size', v: F.map(function (r) { return r.aum; }), fmt: size, hi: true },
        { l: 'Risk', v: F.map(function (r) { return RISK[r.rk] || r.rk; }), t: 1 },
        { l: 'Rating', v: F.map(function (r) { return r.rt || 0; }), fmtR: function (v, r) { return stars(r); }, hi: true },
        { l: 'Fund manager', v: F.map(function (r) { return r.fm; }), t: 1 }] },
      { g: 'Returns', note: 'Annualised for 3 years and more. The grey line is the average of all funds in the same category.', rows: [
        { l: '6 months', v: F.map(function (r) { return r.r6; }), fmt: pct, hi: true, ret: 1 },
        { l: '1 year', v: F.map(function (r) { return r.r1; }), fmt: pct, hi: true, ret: 1, cat: 'c1' },
        { l: '3 years', v: F.map(function (r) { return r.r3; }), fmt: pct, hi: true, ret: 1, cat: 'c3' },
        { l: '5 years', v: F.map(function (r) { return r.r5; }), fmt: pct, hi: true, ret: 1, cat: 'c5' },
        { l: 'Since launch', v: F.map(function (r) { return r.rl; }), fmt: pct, hi: true, ret: 1 }] },
      { g: 'Cost and investing', rows: [
        { l: 'Expense ratio', v: F.map(function (r) { return r.er; }), fmt: function (v) { return v == null ? '–' : v.toFixed(2) + '%'; }, hi: false },
        { l: 'Exit load', v: F.map(function (r) { return r.el; }), t: 1 },
        { l: 'Minimum SIP', v: F.map(function (r) { return r.sip ? r.ms : null; }), fmt: function (v) { return v == null ? 'No SIP' : '₹' + nf(v); }, hi: false },
        { l: 'Minimum lump sum', v: F.map(function (r) { return r.ml == null ? null : Number(r.ml); }), fmt: function (v) { return v == null ? '–' : '₹' + nf(v); }, hi: false },
        { l: 'Lock-in', v: F.map(function (r) { return r.lock === '0' ? 'None' : r.lock ? r.lock + ' years' : null; }), t: 1 }] },
      { g: 'About the fund', rows: [{ l: 'Objective', v: F.map(function (r) { return r.obj; }), t: 1, long: 1 }] }
    ];
  }
  function cell(row, i, F) {
    var v = row.v[i], r = F[i], h = '';
    if (row.fmtR) return row.fmtR(v, r) + '<small>' + (r.rt ? r.rt + ' of 5' : '') + '</small>';
    if (row.t) return v == null || v === '' ? '<span class="ds-scr-nr">–</span>' : esc(v);
    var bst = best(row.v, row.hi); var cls = row.ret ? ' ds-scr-v ' + sgn(v) : '';
    h = '<b class="' + cls + '">' + row.fmt(v, r) + '</b>';
    if (bst != null && v === bst) h += '<span class="ds-cmp-best">Best</span>';
    if (row.cat && r[row.cat] != null && v != null) h += '<small>Cat. ' + pct(r[row.cat]) + '</small>';
    return h;
  }
  function render() {
    var F = sel.map(function (s) { return by[s]; });
    emptyEl.hidden = F.length >= 2; out.hidden = F.length < 2;
    var h = '';
    for (var i = 0; i < MAX; i++) {
      var r = F[i];
      h += r ? '<div class="ds-cmp-slot"><button type="button" class="ds-cmp-x" data-rm="' + esc(r.sl) + '" aria-label="Remove ' + esc(r.n) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><a class="ds-scr-n" href="' + esc(href(r)) + '">' + esc(r.n) + '</a><small>' + esc(r.amc) + ' · ' + esc(sub(r.sub || r.cat)) + '</small><div class="ds-cmp-sr">' + stars(r) + '<small>' + esc(RISK[r.rk] || '') + ' risk</small></div><a class="ds-btn ds-btn-s ds-btn-sm" href="' + esc(ONB) + '" data-cta="mf-compare">' + (r.sip ? 'Start SIP' : 'Invest') + '</a></div>'
        : '<button type="button" class="ds-cmp-slot ds-cmp-empty-slot" data-focus><span aria-hidden="true">+</span>Add a fund</button>';
    }
    slots.innerHTML = h; slots.dataset.n = F.length;
    if (F.length < 2) { thead.innerHTML = tbody.innerHTML = ''; $('.ds-cmp-ret', root).innerHTML = $('.ds-cmp-ov', root).innerHTML = ''; return; }
    thead.innerHTML = '<tr><th scope="col" class="ds-cmp-c0"><span class="ds-sr">Detail</span></th>' + F.map(function (r) { return '<th scope="col"><a href="' + esc(href(r)) + '">' + esc(r.n) + '</a></th>'; }).join('') + '</tr>';
    var b = '';
    rowDefs(F).forEach(function (g) {
      b += '<tr class="ds-cmp-gh"><th scope="colgroup" colspan="' + (F.length + 1) + '">' + g.g + (g.note ? '<small>' + g.note + '</small>' : '') + '</th></tr>';
      g.rows.forEach(function (row) {
        var cells = F.map(function (r, i) { return cell(row, i, F); }), same = row.v.every(function (v) { return String(v) === String(row.v[0]); });
        if (diff && same) return;
        b += '<tr class="ds-cmp-r' + (same ? ' same' : '') + (row.long ? ' long' : '') + '"><th scope="row" class="ds-cmp-c0">' + row.l + '</th>' + cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      });
    });
    tbody.innerHTML = b; $('.ds-cmp-t', root).style.setProperty('--n', F.length);
    renderBars(F); renderOverlap(F);
  }
  function renderBars(F) {
    var per = [['1 year', 'r1'], ['3 years a year', 'r3'], ['5 years a year', 'r5']], h = '';
    per.forEach(function (p) {
      var vals = F.map(function (r) { return r[p[1]]; }), mx = Math.max.apply(null, vals.filter(function (v) { return v != null; }).map(Math.abs).concat([1])), top = best(vals, true);
      h += '<div class="ds-cmp-rb"><h3>' + p[0].replace(' a year', '') + '</h3>' + F.map(function (r, i) {
        var v = vals[i], w = v == null ? 0 : Math.abs(v) / mx * 100;
        return '<div class="ds-cmp-rr"><span class="ds-cmp-rn">' + esc(r.n.replace(/ (Fund|Scheme)$/i, '')) + '</span><div class="ds-cmp-rbar' + (v != null && v < 0 ? ' neg' : '') + (top != null && v === top ? ' top' : '') + '" role="img" aria-label="' + esc(r.n) + ' ' + pct(v) + '"><i style="width:' + w.toFixed(1) + '%"></i></div><b class="ds-scr-v ' + sgn(v) + '">' + pct(v) + '</b></div>';
      }).join('') + '</div>';
    });
    $('.ds-cmp-ret', root).innerHTML = '<div class="ds-cmp-card"><h2 class="ds-h3">Returns at a glance</h2><div class="ds-cmp-rg">' + h + '</div><p class="ds-note">Annualised for 3 and 5 years. The highest return in each period is marked in green.</p></div>';
  }
  function renderOverlap(F) {
    var H = window.IBSample ? window.IBSample.hash : function (s) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0; return x; };
    var ov = function (a, b) { var base = a.sub === b.sub ? 48 : a.cat === b.cat ? 18 : 6, spread = a.sub === b.sub ? 30 : a.cat === b.cat ? 18 : 8, k = [a.sl, b.sl].sort().join('|'); return Math.round(base + (H(k) % 1000) / 1000 * spread); };
    var h = '<div class="ds-cmp-card"><h2 class="ds-h3">Portfolio overlap <span class="ds-tag">Sample</span></h2><p class="ds-sub" style="margin:-4px 0 12px">Share of holdings two funds have in common. Illustrative until a holdings feed is connected.</p><div class="ds-tw"><table><caption class="ds-sr">Portfolio overlap between the selected funds</caption><thead><tr><th scope="col"><span class="ds-sr">Fund</span></th>' +
      F.map(function (r) { return '<th scope="col">' + esc(r.n.replace(/ (Fund|Scheme)$/i, '')) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      F.map(function (a) { return '<tr><th scope="row">' + esc(a.n.replace(/ (Fund|Scheme)$/i, '')) + '</th>' + F.map(function (b) { return a === b ? '<td class="ds-cmp-self">–</td>' : '<td><div class="ds-bar" aria-hidden="true"><i style="width:' + ov(a, b) + '%"></i></div>' + ov(a, b) + '%</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="ds-note">High overlap means you would own much the same stocks twice.</p></div>';
    $('.ds-cmp-ov', root).innerHTML = h;
  }

  /* ---------- events ---------- */
  slots.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-rm]'); if (rm) { var n = by[rm.dataset.rm].n; sel = sel.filter(function (s) { return s !== rm.dataset.rm; }); save(); render(); say(n + ' removed.'); return; }
    if (e.target.closest('[data-focus]')) q.focus();
  });
  $('#mfc-diff', root).addEventListener('change', function (e) { diff = e.target.checked; render(); });
  $('#mfc-clear', root).addEventListener('click', function () { sel = []; save(); render(); say('All funds removed.'); });
  $('#mfc-copy', root).addEventListener('click', function () {
    var u = location.href, ok = function () { say('Link copied. It opens this comparison.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, function () { say(u); }); else say(u);
  });
  load(); save(); render(); root.classList.add('is-ready');
})();
