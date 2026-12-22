/* Corporate actions page: a dated list with sticky date headings, filters (period, range, type, search), load more, expandable details and .ics export.
   Data: assets/ca-data.js (window.IB_CAD). The whole state lives in the query string (when, range, from, to, type, q), so every view can be shared.
   Row: 0 name, 1 symbol, 2 stock page href, 3 slug, 4 logo file, 5 market cap class, 6 types (primary first), 7 amount or ratio, 8 rights premium,
        9 record date, 10 ex-date (board meetings: meeting date), 11 announced, 12 text, 13 dividend kind, 14 per share or per unit. */
(function () {
  'use strict';
  var root = document.getElementById('ca-root');
  if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var D = window.IB_CAD;
  var SITE = root.getAttribute('data-site') || '';
  var PAGE = 24, ICS_MAX = 300, LOGO = 'https://image.ibullssecurities.com/company-logos/80/';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var TYPES = ['all', 'dividend', 'split', 'bonus', 'rights', 'buyback', 'board'];
  var LAB = { dividend: 'Dividend', bonus: 'Bonus', rights: 'Rights', board: 'Board meeting', buyback: 'Buyback', split: 'Split' };
  var PLU = { all: 'actions', dividend: 'dividends', bonus: 'bonus issues', rights: 'rights issues', board: 'board meetings', buyback: 'buybacks', split: 'splits' };
  var ICON = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4m8-4v4M12 13v4m-2-2h4"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dnum(s) { var p = String(s).split('-'); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }   /* a calendar day as a whole number, no time zones */
  function ymd(n) { var d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function fmt(n) { var d = new Date(n * 864e5); return pad(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function fmtS(n) { var d = new Date(n * 864e5); return pad(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()]; }
  function fmtW(n) { return WD[new Date(n * 864e5).getUTCDay()] + ', ' + fmt(n); }
  function inr(n) { return Number(n).toLocaleString('en-IN'); }
  function amt(v) { var n = parseFloat(v); if (isNaN(n)) return esc(v); return n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 4 }); }
  function plural(n, a, b) { return n === 1 ? a : b; }
  function validDay(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && ymd(dnum(s)) === s; }
  function today() {   /* the market day in IST, whatever the time zone of the device */
    try { return dnum(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())); }
    catch (e) { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  }

  if (!D || !D.rows) {
    $('#ca-list').innerHTML = '';
    var fe = $('#ca-empty'); fe.hidden = false;
    fe.innerHTML = '<b>We could not load the list</b><p>Check your connection and try again.</p><div class="ds-actions"><button type="button" class="ds-btn ds-btn-p" onclick="location.reload()">Reload the page</button></div>';
    $('#ca-sum').hidden = true;
    return;
  }

  /* ---------- data ---------- */
  var ROWS = D.rows.map(function (r, i) {
    return { i: i, name: r[0], sym: r[1], href: r[2], slug: r[3], logo: r[4], mc: r[5], types: r[6], val: r[7], prem: r[8], rd: r[9], an: r[11], txt: r[12], dk: r[13], un: r[14],
             day: dnum(r[10]), hay: (r[0] + ' ' + r[1]).toLowerCase() };
  });
  var T = today(), MINDAY = Infinity, MAXDAY = -Infinity;
  ROWS.forEach(function (r) { MINDAY = Math.min(MINDAY, r.day); MAXDAY = Math.max(MAXDAY, r.day); });
  var HAS_UP = ROWS.some(function (r) { return r.day >= T; });
  var EXROWS = ROWS.filter(function (r) { return r.types[0] !== 'board'; });
  var NEXT = EXROWS.filter(function (r) { return r.day >= T; }).sort(function (a, b) { return a.day - b.day || a.name.localeCompare(b.name); }).slice(0, 3);
  var LASTEX = EXROWS.reduce(function (m, r) { return Math.max(m, r.day); }, -Infinity);
  var PRI = { dividend: 0, bonus: 1, rights: 2 };

  /* ---------- state (query string) ---------- */
  var DEF = { when: HAS_UP ? 'up' : 'past', range: 'any', from: '', to: '', type: 'all', q: '' };
  var S = readURL();
  function copy(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function readURL() {
    var s = copy(DEF), p;
    try { p = new URLSearchParams(location.search); } catch (e) { return s; }
    var w = p.get('when'); if (w === 'up' || w === 'past' || w === 'all') s.when = w;
    var rg = p.get('range'); if (rg === '7' || rg === '15' || rg === '30' || rg === 'custom') s.range = rg;
    if (validDay(p.get('from'))) { s.from = p.get('from'); s.range = 'custom'; }
    if (validDay(p.get('to'))) { s.to = p.get('to'); s.range = 'custom'; }
    if (s.range === 'custom' && !w) s.when = 'all';
    var ty = p.get('type'); if (TYPES.indexOf(ty) > -1) s.type = ty;
    var q = p.get('q'); if (q) s.q = q.trim().slice(0, 60);
    return s;
  }
  function writeURL() {
    var p = [];
    function add(k, v) { p.push(k + '=' + encodeURIComponent(v)); }
    if (S.when !== DEF.when) add('when', S.when);
    if (S.range !== 'any') add('range', S.range);
    if (S.range === 'custom') { if (S.from) add('from', S.from); if (S.to) add('to', S.to); }
    if (S.type !== 'all') add('type', S.type);
    if (S.q) add('q', S.q);
    try { history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : '') + location.hash); } catch (e) { /* some embedded browsers block it */ }
  }
  function isDefault() { for (var k in DEF) if (S[k] !== DEF[k]) return false; return true; }

  /* ---------- filtering ---------- */
  function windowOf(s) {
    var lo = -Infinity, hi = Infinity;
    if (s.when === 'up') lo = T; else if (s.when === 'past') hi = T - 1;
    if (s.range === 'custom') {
      if (s.from) lo = Math.max(lo, dnum(s.from));
      if (s.to) hi = Math.min(hi, dnum(s.to));
    } else if (s.range !== 'any') {
      var n = +s.range;
      if (s.when === 'up') hi = Math.min(hi, T + n);
      else if (s.when === 'past') lo = Math.max(lo, T - n);
      else { lo = T - n; hi = T + n; }
    }
    return [lo, hi];
  }
  function rank(r) { if (r.types.indexOf('split') > -1) return 3; if (r.types.indexOf('buyback') > -1) return 4; return r.types[0] in PRI ? PRI[r.types[0]] : 5; }
  function cmp(a, b) { return (S.when === 'past' ? b.day - a.day : a.day - b.day) || rank(a) - rank(b) || a.name.localeCompare(b.name); }
  function compute() {
    var w = windowOf(S), toks = S.q ? S.q.toLowerCase().split(/\s+/) : [], counts = { all: 0 };
    TYPES.forEach(function (t) { counts[t] = 0; });
    var base = ROWS.filter(function (r) {
      if (r.day < w[0] || r.day > w[1]) return false;
      for (var i = 0; i < toks.length; i++) if (r.hay.indexOf(toks[i]) < 0) return false;
      return true;
    });
    base.forEach(function (r) { counts.all++; r.types.forEach(function (t) { counts[t]++; }); });
    var list = (S.type === 'all' ? base.slice() : base.filter(function (r) { return r.types.indexOf(S.type) > -1; })).sort(cmp);
    return { base: base, list: list, counts: counts, win: w };
  }

  /* ---------- markup ---------- */
  function ini(name) {
    var w = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : (w[0] || '??').charAt(1))).toUpperCase();
  }
  function logo(r) {
    var i = ini(r.name);
    return r.logo ? '<img src="' + LOGO + esc(r.logo) + '" alt="" width="40" height="40" loading="lazy" data-ini="' + i + '">' : '<div class="lg">' + i + '</div>';
  }
  function ratio(v) { var p = String(v || '').split(':'); return p.length === 2 ? p[0] + ' new for ' + p[1] + ' held' : ''; }
  function facts(r) {
    var k = r.types[0], f = [];
    var rd = r.rd ? fmt(dnum(r.rd)) : '–';
    if (k === 'dividend') {
      f.push([r.dk ? r.dk.charAt(0).toUpperCase() + r.dk.slice(1) + ' dividend' : 'Dividend', r.val ? '₹' + amt(r.val) : '–', 'per ' + r.un]);
      f.push(['Record date', rd]); f.push(['Ex-date', fmt(r.day)]);
    } else if (k === 'bonus') {
      f.push(['Bonus ratio', esc(r.val || '–'), ratio(r.val)]); f.push(['Record date', rd]); f.push(['Ex-date', fmt(r.day)]);
    } else if (k === 'rights') {
      f.push(['Rights ratio', esc(r.val || '–'), ratio(r.val)]);
      f.push(['Premium', r.prem > 0 ? '₹' + amt(r.prem) : 'At par', r.prem > 0 ? 'per share' : 'issue price = face value']);
      f.push(['Record date', rd]); f.push(['Ex-date', fmt(r.day)]);
    } else {
      f.push(['Meeting date', fmt(r.day)]); f.push(['Announced', fmt(dnum(r.an))]);
    }
    return '<div class="ds-kv ds-ca-kv" data-c="' + f.length + '">' + f.map(function (x) {
      return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b>' + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function badges(r) {
    var out = [], t = r.types;
    ['split', 'buyback'].forEach(function (k) { if (t.indexOf(k) > -1) out.push(k); });
    if (out.indexOf(t[0]) < 0) out.push(t[0]);
    return out.map(function (k) { return '<span class="ds-tag">' + LAB[k] + '</span>'; }).join('');
  }
  function more(r) {
    var meta = [['Announced', fmt(dnum(r.an))]];
    if (r.mc) meta.push(['Company size', r.mc]);
    if (r.sym) meta.push(['Symbol', esc(r.sym)]);
    return '<p class="ds-ca-txt">' + esc(r.txt || 'No further details were published.') + '</p>' +
      '<dl class="ds-ca-meta">' + meta.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
      (r.href ? '<a class="ds-link ds-arrow" href="' + esc(r.href) + '">View ' + esc(r.sym || r.name) + ' stock page</a>' : '');
  }
  function cardHTML(r) {
    var nm = r.href ? '<a href="' + esc(r.href) + '">' + esc(r.name) + '</a>' : '<b>' + esc(r.name) + '</b>';
    var meta = [r.sym, r.mc].filter(Boolean).join(' · ');
    var peek = r.types[0] === 'board' ? '<p class="ds-ca-desc">' + esc(r.txt) + '</p>' : '';
    return '<article class="ds-card ds-flush ds-ca-item" data-i="' + r.i + '">' +
      '<div class="ds-ca-hd"><div class="ds-co">' + logo(r) + '<div>' + nm + '<div class="ds-ca-sub"><small>' + esc(meta) + '</small><span class="ds-ca-tags">' + badges(r) + '</span></div></div></div></div>' +
      facts(r) + peek +
      '<div class="ds-ca-more" id="ca-m-' + r.i + '" hidden>' + more(r) + '</div>' +
      '<div class="ds-ca-foot"><button type="button" data-tg aria-expanded="false" aria-controls="ca-m-' + r.i + '"><span>Details</span>' + ICON.chev + '</button>' +
      '<button type="button" data-ics="' + r.i + '">' + ICON.cal + '<span>Add to calendar</span></button></div></article>';
  }
  function relText(n) { var d = n - T; return d === 0 ? 'today' : d === 1 ? 'tomorrow' : d === -1 ? 'yesterday' : d > 0 ? 'in ' + d + ' days' : (-d) + ' days ago'; }
  function dayHead(n, count) {
    var d = new Date(n * 864e5), tag = n === T ? 'Today' : n === T + 1 ? 'Tomorrow' : n === T - 1 ? 'Yesterday' : '';
    return '<h3 class="ds-ca-dh"><span class="w">' + WD[d.getUTCDay()] + '</span> <span class="d">' + pad(d.getUTCDate()) + '</span> <span class="m">' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + '</span>' +
      (tag ? ' <span class="ds-tag on">' + tag + '</span>' : (Math.abs(n - T) > 1 ? ' <span class="r">' + relText(n) + '</span>' : '')) +
      '<span class="c">' + count + ' ' + plural(count, 'action', 'actions') + '</span></h3>';
  }

  /* ---------- the list (grouped by day, added in pages) ---------- */
  var cur = { list: [], n: 0, lastDay: null, box: null, dayCount: {} };
  function resetList(list) {
    cur.list = list; cur.n = 0; cur.lastDay = null; cur.box = null; cur.dayCount = {};
    list.forEach(function (r) { cur.dayCount[r.day] = (cur.dayCount[r.day] || 0) + 1; });
    $('#ca-list').innerHTML = '';
  }
  function addPage() {
    var el = $('#ca-list'), end = Math.min(cur.list.length, cur.n + PAGE), pieces = [], i;
    for (i = cur.n; i < end; i++) {
      var r = cur.list[i], p = pieces[pieces.length - 1];
      if (!p || p.day !== r.day) { p = { day: r.day, html: '' }; pieces.push(p); }
      p.html += cardHTML(r);
    }
    pieces.forEach(function (p, k) {
      if (k === 0 && cur.box && cur.lastDay === p.day) cur.box.insertAdjacentHTML('beforeend', p.html);
      else {
        el.insertAdjacentHTML('beforeend', '<section class="ds-ca-day" data-day="' + p.day + '">' + dayHead(p.day, cur.dayCount[p.day]) + '<div class="ds-ca-items">' + p.html + '</div></section>');
        cur.box = el.lastElementChild.querySelector('.ds-ca-items');
      }
      cur.lastDay = p.day;
    });
    cur.n = end;
  }

  /* ---------- summary strip ---------- */
  function nextItem(r) {
    var k = r.types[0], what = k === 'dividend' ? 'Dividend ₹' + amt(r.val) + ' per ' + r.un : k === 'bonus' ? 'Bonus ' + esc(r.val) + ' (' + ratio(r.val) + ')' : 'Rights ' + esc(r.val) + ' (' + ratio(r.val) + ')';
    var inner = '<span class="dt">' + fmtW(r.day).replace(/ \d{4}$/, '') + ' · ' + relText(r.day) + '</span><b>' + esc(r.name) + '</b><span class="tp">' + what + '</span>';
    return '<li>' + (r.href ? '<a class="ds-ca-nx" href="' + esc(r.href) + '">' + inner + '</a>' : '<div class="ds-ca-nx">' + inner + '</div>') + '</li>';
  }
  function renderSummary(R) {
    var n = R.base.length, prim = { dividend: 0, bonus: 0, rights: 0, board: 0 }, lo = Infinity, hi = -Infinity;
    R.base.forEach(function (r) { prim[r.types[0]]++; lo = Math.min(lo, r.day); hi = Math.max(hi, r.day); });
    var when = !n ? 'Try a wider date range or clear the search' : lo === hi ? 'on ' + fmt(lo) : 'from ' + (new Date(lo * 864e5).getUTCFullYear() === new Date(hi * 864e5).getUTCFullYear() ? fmtS(lo) : fmt(lo)) + ' to ' + fmt(hi);
    var stat = function (k, l) { return '<li><b>' + inr(prim[k]) + '</b><span>' + l + '</span></li>'; };
    var nx = NEXT.length ? '<ul>' + NEXT.map(nextItem).join('') + '</ul>' :
      '<p class="ds-ca-nonext">No ex-dates after today in this snapshot. The last one was on ' + (LASTEX > -Infinity ? fmt(LASTEX) : '–') + '.</p>';
    $('#ca-sum').innerHTML =
      '<div class="ds-ca-top"><h3 class="ds-ca-hl">' + inr(n) + ' ' + plural(n, 'action', 'actions') + '<small>' + when + '</small></h3>' +
      '<ul class="ds-ca-stats" aria-label="Actions by type">' + stat('dividend', 'Dividends') + stat('bonus', 'Bonus') + stat('rights', 'Rights') + stat('board', 'Board meetings') + '</ul></div>' +
      '<div class="ds-ca-next"><p class="ds-ca-nl">Next ex-dates</p>' + nx + '</div>';
  }

  /* ---------- controls and counts ---------- */
  function reveal(c, b) { if (!c || !b || c.scrollWidth <= c.clientWidth) return; var l = b.offsetLeft - 12, r = b.offsetLeft + b.offsetWidth + 12; if (l < c.scrollLeft) c.scrollLeft = l; else if (r > c.scrollLeft + c.clientWidth) c.scrollLeft = r - c.clientWidth; }
  function setOn(group, value) {
    $$('#' + group + ' button').forEach(function (b) { var on = b.getAttribute('data-v') === value; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); if (on) reveal(b.parentNode, b); });
  }
  function syncControls() {
    setOn('ca-when', S.when); setOn('ca-range', S.range); setOn('ca-type', S.type);
    var dates = $('#ca-dates'), custom = S.range === 'custom';
    dates.hidden = !custom;
    if (custom) { $('#ca-from').value = S.from; $('#ca-to').value = S.to; }
    if ($('#ca-q') !== document.activeElement) $('#ca-q').value = S.q;
  }
  function renderChips(R) {
    $$('#ca-type button').forEach(function (b) {
      var c = R.counts[b.getAttribute('data-v')]; var n = b.querySelector('[data-n]'); if (n) n.textContent = inr(c);
    });
  }
  var NOTE = {
    split: 'Splits appear here as the board meetings that will consider one. The terms are final only after the board and shareholders approve.',
    buyback: 'Buybacks appear here as the board meetings that will consider one. The terms are final only after the board approves.'
  };
  function renderBar(R) {
    var total = R.list.length, shown = cur.n;
    $('#ca-count').innerHTML = total ? (shown < total ? 'Showing <b>' + inr(shown) + '</b> of <b>' + inr(total) + '</b> ' + PLU[S.type] : '<b>' + inr(total) + '</b> ' + plural(total, PLU[S.type].replace(/s$/, ''), PLU[S.type])) : '<b>0</b> ' + PLU[S.type];
    $('#ca-reset').hidden = isDefault();
    var ics = $('#ca-ics'); ics.hidden = !total;
    ics.textContent = total > ICS_MAX ? 'Add first ' + ICS_MAX + ' to calendar' : 'Add all to calendar';
    var more = $('#ca-more'); more.hidden = shown >= total;
    if (shown < total) more.innerHTML = 'Load more <span class="ds-ca-left">(' + inr(total - shown) + ' left)</span>';
    var notes = [];
    if (NOTE[S.type]) notes.push(NOTE[S.type]);
    if (!HAS_UP && S.when === 'past' && S.range === 'any') notes.push('Nothing is scheduled after today in this snapshot, so the list opens on Past. The latest date in it is ' + fmt(MAXDAY) + '.');
    var tn = $('#ca-tnote'); tn.hidden = !notes.length; tn.textContent = notes.join(' ');
  }
  function emptyState(R) {
    var el = $('#ca-empty'), acts = [], title, text;
    var dateNarrow = S.when !== 'all' || S.range !== 'any';
    if (!R.base.length) {
      if (S.q) { title = 'No match for “' + esc(S.q) + '”'; text = 'No company or symbol matches in this date range. Check the spelling, or try the symbol.'; acts.push(['clear-q', 'Clear search', 'ds-btn-s']); }
      else if (S.when === 'up' && !HAS_UP) { title = 'No upcoming actions in this snapshot'; text = 'The list ends on ' + fmt(MAXDAY) + '. Past actions are still available.'; }
      else { title = 'No corporate actions in this range'; text = 'Nothing is listed for these dates. Try a wider range or another period.'; }
      if (dateNarrow) acts.push(['all-dates', 'Show all dates', S.q ? 'ds-btn-s' : 'ds-btn-p']);
      if (S.when === 'up') acts.push(['past', 'Show past actions', 'ds-btn-s']);
    } else {
      var nm = PLU[S.type];
      title = 'No ' + nm + ' in this range';
      text = inr(R.base.length) + ' other ' + plural(R.base.length, 'action is', 'actions are') + ' listed for these dates.';
      acts.push(['all-types', 'Show all types', 'ds-btn-p']);
      if (dateNarrow) acts.push(['all-dates', 'Show all dates', 'ds-btn-s']);
    }
    el.innerHTML = '<b>' + title + '</b><p>' + text + '</p><div class="ds-actions">' + acts.map(function (a) { return '<button type="button" class="ds-btn ' + a[2] + '" data-act="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>';
    el.hidden = false;
  }
  function render() {
    var R = compute();
    syncControls(); renderChips(R); renderSummary(R);
    resetList(R.list); $('#ca-empty').hidden = true;
    if (R.list.length) addPage(); else emptyState(R);
    renderBar(R); cur.R = R; writeURL();
  }

  /* ---------- calendar (.ics) ---------- */
  function icsText(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) {
    var enc = window.TextEncoder ? new TextEncoder() : null, out = '', part = '', bytes = 0, ch, b;
    for (var i = 0; i < line.length; i++) {
      ch = line.charAt(i); if (ch >= '\ud800' && ch <= '\udbff') { ch += line.charAt(++i); }
      b = enc ? enc.encode(ch).length : ch.length;
      if (bytes + b > 75) { out += part + '\r\n'; part = ' '; bytes = 1; }
      part += ch; bytes += b;
    }
    return out + part;
  }
  function eventLines(r, stamp) {
    var k = r.types[0], who = r.sym || r.name, sum, desc = [];
    if (k === 'dividend') sum = 'Ex-dividend: ' + who + ', ₹' + amt(r.val) + ' per ' + r.un;
    else if (k === 'bonus') sum = 'Ex-bonus: ' + who + ', ' + r.val + ' bonus issue';
    else if (k === 'rights') sum = 'Ex-rights: ' + who + ', ' + r.val + ' rights issue';
    else sum = 'Board meeting: ' + who + (r.types.indexOf('buyback') > -1 ? ' (buyback on the agenda)' : r.types.indexOf('split') > -1 ? ' (split on the agenda)' : '');
    desc.push(r.name + (r.sym ? ' (' + r.sym + ')' : ''));
    if (k === 'bonus' || k === 'rights') desc.push('Ratio ' + r.val + ': ' + ratio(r.val) + '.');
    if (k === 'rights' && r.prem > 0) desc.push('Premium ₹' + amt(r.prem) + ' per share.');
    if (k !== 'board') { desc.push('Record date: ' + (r.rd ? fmt(dnum(r.rd)) : 'not given') + '.'); desc.push('Buy before the ex-date to be eligible.'); }
    desc.push('Announced: ' + fmt(dnum(r.an)) + '.');
    if (r.slug) desc.push('Details: ' + SITE + '/stock/' + r.slug);
    desc.push('Source: BSE and NSE announcements, snapshot ' + (D.asof || '') + '. Check the company announcement before you act.');
    var L = ['BEGIN:VEVENT', 'UID:ca-' + r.i + '-' + ymd(r.day) + '@indiabullssecurities.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ymd(r.day).replace(/-/g, ''), 'DTEND;VALUE=DATE:' + ymd(r.day + 1).replace(/-/g, ''),
             'SUMMARY:' + icsText(sum), 'DESCRIPTION:' + icsText(desc.join('\n')), 'TRANSP:TRANSPARENT'];
    if (r.slug) L.push('URL:' + SITE + '/stock/' + r.slug);
    L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText(sum + ' is tomorrow'), 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT');   /* 9 am the day before */
    return L;
  }
  function buildICS(rows) {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Indiabulls Securities//Corporate actions//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Corporate actions'];
    rows.forEach(function (r) { L = L.concat(eventLines(r, stamp)); });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  function save(name, text) {
    var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 800);
  }
  function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function say(msg) { $('#ca-live').textContent = ''; setTimeout(function () { $('#ca-live').textContent = msg; }, 30); }
  function flash(btn, text) {
    var label = btn.querySelector('span') || btn, old = label.textContent;
    btn.classList.add('done'); label.textContent = text; var ic = btn.querySelector('svg'); if (ic) ic.outerHTML = ICON.ok;
    setTimeout(function () { btn.classList.remove('done'); label.textContent = old; var i2 = btn.querySelector('svg'); if (i2 && btn.hasAttribute('data-ics')) i2.outerHTML = ICON.cal; }, 2200);
  }

  /* ---------- events ---------- */
  function group(id, fn) {
    $('#' + id).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { fn(b.getAttribute('data-v')); } });
  }
  group('ca-when', function (v) { S.when = v; render(); });
  group('ca-range', function (v) {
    S.range = v;
    if (v === 'custom') {
      if (S.when !== 'all') S.when = 'all';
      if (!S.from && !S.to) { S.from = ymd(Math.max(MINDAY, T - 14)); S.to = ymd(Math.min(MAXDAY, T + 14)); if (S.from > S.to) { S.from = ymd(MINDAY); S.to = ymd(MAXDAY); } }
    } else { S.from = ''; S.to = ''; }
    render();
  });
  group('ca-type', function (v) { S.type = v; render(); });
  var hint = $('#ca-hint'), fromEl = $('#ca-from'), toEl = $('#ca-to');
  fromEl.min = toEl.min = ymd(MINDAY); fromEl.max = toEl.max = ymd(MAXDAY);
  hint.textContent = 'This snapshot covers ' + fmt(MINDAY) + ' to ' + fmt(MAXDAY) + '.';
  function dates() {
    var f = validDay(fromEl.value) ? fromEl.value : '', t = validDay(toEl.value) ? toEl.value : '';
    if (f && t && f > t) { var x = f; f = t; t = x; }
    S.from = f; S.to = t; render();
  }
  fromEl.addEventListener('change', dates); toEl.addEventListener('change', dates);
  var qEl = $('#ca-q'), qt;
  qEl.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { S.q = qEl.value.trim().slice(0, 60); render(); }, 140); });
  qEl.addEventListener('keydown', function (e) { if (e.key === 'Escape' && qEl.value) { qEl.value = ''; S.q = ''; render(); } });
  $('#ca-reset').addEventListener('click', function () { S = copy(DEF); qEl.value = ''; render(); });
  $('#ca-more').addEventListener('click', function () {
    var before = cur.n; addPage(); renderBar(cur.R);
    var first = $$('.ds-ca-item')[before]; if (first) { var f = first.querySelector('a, button'); if (f) f.focus({ preventScroll: true }); }
    say('Showing ' + cur.n + ' of ' + cur.list.length + ' ' + PLU[S.type]);
  });
  $('#ca-ics').addEventListener('click', function () {
    var rows = cur.list.slice(0, ICS_MAX).sort(function (a, b) { return a.day - b.day; });
    if (!rows.length) return;
    var lo = rows[0].day, hi = rows[rows.length - 1].day;
    save('corporate-actions-' + ymd(lo) + (hi > lo ? '-to-' + ymd(hi) : '') + '.ics', buildICS(rows));
    flash(this, 'Downloaded'); say('Calendar file downloaded with ' + rows.length + ' ' + plural(rows.length, 'action', 'actions') + '.');
  });
  root.addEventListener('click', function (e) {
    var tg = e.target.closest('[data-tg]');
    if (tg) { var open = tg.getAttribute('aria-expanded') !== 'true'; tg.setAttribute('aria-expanded', open ? 'true' : 'false'); document.getElementById(tg.getAttribute('aria-controls')).hidden = !open; return; }
    var ic = e.target.closest('[data-ics]');
    if (ic) {
      var r = ROWS[+ic.getAttribute('data-ics')];
      save(slugify(r.sym || r.name) + '-' + r.types[0] + '-' + ymd(r.day) + '.ics', buildICS([r]));
      flash(ic, 'Downloaded'); say('Calendar file downloaded for ' + r.name + ' on ' + fmt(r.day) + '.'); return;
    }
    var ac = e.target.closest('[data-act]');
    if (!ac) return;
    var a = ac.getAttribute('data-act');
    if (a === 'clear-q') { S.q = ''; qEl.value = ''; }
    else if (a === 'all-dates') { S.when = 'all'; S.range = 'any'; S.from = ''; S.to = ''; }
    else if (a === 'all-types') S.type = 'all';
    else if (a === 'past') { S.when = 'past'; if (S.range === 'custom') { S.range = 'any'; S.from = ''; S.to = ''; } }
    render();
  });

  syncControls();
  render();
}());
