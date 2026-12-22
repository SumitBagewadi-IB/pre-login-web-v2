/* NFO page: status (open, upcoming, closed) is worked out from the dates and today's date in IST, so it never goes stale.
   Status segments, category chips, search, sort, a progress bar between the open and close dates, a countdown, deep-linkable state.
   Data: the JSON in #nfo-data. Item: n name, href fund page, cat, sub, min first investment (₹), o open date, c close date, amc, lg AMC logo. */
(function () {
  'use strict';
  var root = document.getElementById('nfo-root');
  if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var ONBOARD = root.getAttribute('data-onboard') || '#';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var STATUS = ['open', 'upcoming', 'closed', 'all'];
  var SLAB = { open: 'Open now', upcoming: 'Upcoming', closed: 'Closed', all: 'all' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dnum(s) { var p = String(s).split('-'); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }
  function fmt(n) { var d = new Date(n * 864e5); return pad(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function inr(n) { return Number(n).toLocaleString('en-IN'); }
  function plural(n, a, b) { return n === 1 ? a : b; }
  function today() {
    try { return dnum(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())); }
    catch (e) { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  }
  function ini(name) { var w = String(name).replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : (w[0] || '??').charAt(1))).toUpperCase(); }

  var T = today(), RAW;
  try { RAW = JSON.parse($('#nfo-data').textContent); } catch (e) { RAW = null; }
  if (!RAW) {
    $('#nfo-grid').innerHTML = '';
    var fe = $('#nfo-empty'); fe.hidden = false;
    fe.innerHTML = '<b>We could not load the offers</b><p>Reload the page to try again.</p><div class="ds-actions"><button type="button" class="ds-btn ds-btn-p" onclick="location.reload()">Reload the page</button></div>';
    return;
  }
  var ITEMS = RAW.map(function (x, i) {
    var o = dnum(x.o), c = dnum(x.c);
    return { i: i, n: x.n, href: x.href, cat: x.cat, sub: x.sub, min: x.min, od: o, cd: c, amc: x.amc, lg: x.lg, st: T < o ? 'upcoming' : T > c ? 'closed' : 'open',
             hay: (x.n + ' ' + (x.amc || '') + ' ' + x.cat + ' ' + x.sub).toLowerCase() };
  });
  var N = { open: 0, upcoming: 0, closed: 0 };
  ITEMS.forEach(function (x) { N[x.st]++; });
  var CATS = $$('#nfo-cat button').map(function (b) { return b.getAttribute('data-v'); });

  /* ---------- state (query string): status, cat, q, sort. The default view is the most useful one: open now, else upcoming, else closed. ---------- */
  var DEF = { st: N.open ? 'open' : N.upcoming ? 'upcoming' : 'closed', cat: 'all', q: '', sort: 'closing' };
  var S = readURL();
  function copy(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function readURL() {
    var s = copy(DEF), p;
    try { p = new URLSearchParams(location.search); } catch (e) { return s; }
    var st = p.get('status'); if (STATUS.indexOf(st) > -1) s.st = st;
    var c = p.get('cat'); if (c && CATS.indexOf(c) > -1) s.cat = c;
    var so = p.get('sort'); if (so === 'closing' || so === 'newest' || so === 'min') s.sort = so;
    var q = p.get('q'); if (q) s.q = q.trim().slice(0, 60);
    return s;
  }
  function writeURL() {
    var p = [];
    function add(k, v) { p.push(k + '=' + encodeURIComponent(v)); }
    if (S.st !== DEF.st) add('status', S.st);
    if (S.cat !== 'all') add('cat', S.cat);
    if (S.sort !== 'closing') add('sort', S.sort);
    if (S.q) add('q', S.q);
    try { history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : '') + location.hash); } catch (e) { /* embedded browsers can block it */ }
  }
  function isDefault() { for (var k in DEF) if (S[k] !== DEF[k]) return false; return true; }

  /* ---------- filtering and sorting ---------- */
  function match(x, o) {
    if (o.st !== 'all' && x.st !== o.st) return false;
    if (o.cat !== 'all' && x.cat !== o.cat) return false;
    var toks = o.q ? o.q.toLowerCase().split(/\s+/) : [];
    for (var i = 0; i < toks.length; i++) if (x.hay.indexOf(toks[i]) < 0) return false;
    return true;
  }
  var SORT = {
    closing: function (a, b) { var ac = a.st === 'closed', bc = b.st === 'closed'; if (ac !== bc) return ac ? 1 : -1; return (ac ? b.cd - a.cd : a.cd - b.cd) || a.od - b.od || a.n.localeCompare(b.n); },
    newest: function (a, b) { return b.od - a.od || b.cd - a.cd || a.n.localeCompare(b.n); },
    min: function (a, b) { return a.min - b.min || SORT.closing(a, b); }
  };
  function count(over) { var o = copy(S); for (var k in over) o[k] = over[k]; return ITEMS.filter(function (x) { return match(x, o); }).length; }

  /* ---------- markup ---------- */
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  function when(x) {
    var d;
    if (x.st === 'open') { d = x.cd - T; return d === 0 ? 'Closes today' : d === 1 ? 'Closes tomorrow' : 'Closes in ' + d + ' days'; }
    if (x.st === 'upcoming') { d = x.od - T; return d === 1 ? 'Opens tomorrow' : 'Opens in ' + d + ' days'; }
    d = T - x.cd; return d === 1 ? 'Closed yesterday' : d <= 30 ? 'Closed ' + d + ' days ago' : 'Closed on ' + fmt(x.cd);
  }
  function card(x) {
    var total = x.cd - x.od + 1, day = Math.min(Math.max(T - x.od + 1, 0), total), pct = x.st === 'open' ? Math.round(day / total * 100) : x.st === 'closed' ? 100 : 0;
    var pill = x.st === 'open' ? '<span class="ds-chg up">Open</span>' : x.st === 'upcoming' ? '<span class="ds-chg nt">Upcoming</span>' : '<span class="ds-chg nt">Closed</span>';
    var logo = x.lg ? '<img src="' + esc(x.lg) + '" alt="" width="40" height="40" loading="lazy" data-ini="' + ini(x.amc || x.n) + '">' : '<div class="lg">' + ini(x.amc || x.n) + '</div>';
    var prog = x.st === 'open' ? '<small>Day ' + day + ' of ' + total + '</small>' : x.st === 'upcoming' ? '<small>' + total + '-day offer</small>' : '<small>' + total + '-day offer</small>';
    var apply = x.st === 'open' ? '<a class="ds-btn ds-btn-p" href="' + esc(ONBOARD) + '" data-cta="nfo-apply" rel="noopener" aria-label="Apply for ' + esc(x.n) + '">Apply</a>' :
      x.st === 'upcoming' ? '<a class="ds-btn ds-btn-p" href="' + esc(ONBOARD) + '" data-cta="nfo-open" rel="noopener" aria-label="Open an account to apply for ' + esc(x.n) + ' from ' + fmt(x.od) + '">Open account</a>' : '';
    var det = '<a class="ds-btn ds-btn-s" href="' + esc(x.href) + '" aria-label="Details of ' + esc(x.n) + '">Details</a>';
    var bar = '<div class="ds-bar ds-nfo-track' + (x.st === 'open' ? '' : ' off') + '" role="img" aria-label="' + esc(x.st === 'open' ? 'Day ' + day + ' of ' + total + ' of the offer period' : x.st === 'upcoming' ? 'Offer has not opened yet' : 'Offer period is over') + '"><i style="width:' + pct + '%"></i></div>';
    return '<article class="ds-card ds-flush ds-nfo-card" data-st="' + x.st + '">' +
      '<div class="ds-nfo-hd"><div class="ds-co">' + logo + '<div><h3 class="ds-nfo-nm">' + esc(x.n) + '</h3>' + (x.amc ? '<small>' + esc(x.amc) + '</small>' : '') + '</div></div>' + pill + '</div>' +
      '<div class="ds-tags ds-nfo-tags"><span class="ds-tag">' + esc(x.cat) + '</span><span class="ds-tag">' + esc(x.sub) + '</span></div>' +
      '<div class="ds-nfo-tl"><div class="ds-nfo-dates"><div><span>Opens</span><b>' + fmt(x.od) + '</b></div><div><span>Closes</span><b>' + fmt(x.cd) + '</b></div></div>' + bar +
      '<p class="ds-nfo-cd"><b>' + when(x) + '</b>' + prog + '</p></div>' +
      '<div class="ds-kv ds-nfo-kv"><div><span>Minimum investment</span><b>₹' + inr(x.min) + '</b></div><div><span>Offer period</span><b>' + total + ' days</b></div></div>' +
      '<div class="ds-nfo-acts">' + apply + det + '</div></article>';
  }

  /* ---------- render ---------- */
  function reveal(c, b) { if (!c || !b || c.scrollWidth <= c.clientWidth) return; var l = b.offsetLeft - 12, r = b.offsetLeft + b.offsetWidth + 12; if (l < c.scrollLeft) c.scrollLeft = l; else if (r > c.scrollLeft + c.clientWidth) c.scrollLeft = r - c.clientWidth; }
  function setOn(id, v) { $$('#' + id + ' button').forEach(function (b) { var on = b.getAttribute('data-v') === v; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); if (on) reveal(b.parentNode, b); }); }
  function setN(id, fn) { $$('#' + id + ' button').forEach(function (b) { var n = b.querySelector('[data-n]'); if (n) n.textContent = inr(fn(b.getAttribute('data-v'))); }); }
  function empty(total) {
    var el = $('#nfo-empty'), acts = [], title, text;
    if (S.q) {
      title = 'No NFO matches “' + esc(S.q) + '”'; text = 'Check the spelling, or search by fund house, for example Nippon or Kotak.';
      acts.push(['clear-q', 'Clear search', 'ds-btn-p']);
      if (S.st !== 'all') acts.push(['all', 'Show all statuses', 'ds-btn-s']);
    } else if (S.cat !== 'all') {
      title = 'No ' + S.cat.toLowerCase() + ' NFOs ' + (S.st === 'all' ? 'in the list' : S.st === 'open' ? 'open right now' : S.st === 'upcoming' ? 'coming up' : 'in the closed list');
      text = 'Other categories may have offers in this status.';
      acts.push(['all-cats', 'Show all categories', 'ds-btn-p']);
    } else {
      title = S.st === 'open' ? 'No NFOs are open right now' : S.st === 'upcoming' ? 'No upcoming NFOs yet' : 'No closed NFOs in this snapshot';
      text = S.st === 'open' ? 'An offer stays open for a short window. See what is coming up or what has just closed.' : S.st === 'upcoming' ? 'New offers appear here once the fund house announces the dates.' : 'Nothing has closed yet.';
      ['open', 'upcoming', 'closed'].forEach(function (k) { if (k !== S.st && N[k]) acts.push([k, SLAB[k] + ' (' + N[k] + ')', acts.length ? 'ds-btn-s' : 'ds-btn-p']); });
    }
    el.innerHTML = '<b>' + title + '</b><p>' + text + '</p><div class="ds-actions">' + acts.map(function (a) { return '<button type="button" class="ds-btn ' + a[2] + '" data-act="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>';
    el.hidden = false;
  }
  function render() {
    var list = ITEMS.filter(function (x) { return match(x, S); }).sort(SORT[S.sort]);
    setOn('nfo-status', S.st); setOn('nfo-cat', S.cat); $('#nfo-sort').value = S.sort;
    if ($('#nfo-q') !== document.activeElement) $('#nfo-q').value = S.q;
    setN('nfo-status', function (v) { return count({ st: v }); });
    setN('nfo-cat', function (v) { return count({ cat: v }); });
    var g = $('#nfo-grid'); g.innerHTML = list.map(card).join('');
    $('#nfo-empty').hidden = !!list.length; if (!list.length) empty(list.length);
    var n = list.length, what = S.st === 'all' ? '' : S.st === 'open' ? ' open now' : ' ' + S.st;
    $('#nfo-count').innerHTML = n ? '<b>' + n + '</b> ' + plural(n, 'NFO', 'NFOs') + what + (S.cat !== 'all' ? ' in ' + esc(S.cat.toLowerCase()) : '') + (S.q ? ' matching “' + esc(S.q) + '”' : '') : '<b>0</b> NFOs' + what;
    $('#nfo-reset').hidden = isDefault();
    writeURL();
  }

  /* ---------- events ---------- */
  function group(id, fn) { $('#' + id).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { fn(b.getAttribute('data-v')); render(); } }); }
  group('nfo-status', function (v) { S.st = v; });
  group('nfo-cat', function (v) { S.cat = v; });
  $('#nfo-sort').addEventListener('change', function () { S.sort = this.value; render(); });
  var qEl = $('#nfo-q'), qt;
  qEl.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { S.q = qEl.value.trim().slice(0, 60); render(); }, 140); });
  qEl.addEventListener('keydown', function (e) { if (e.key === 'Escape' && qEl.value) { qEl.value = ''; S.q = ''; render(); } });
  $('#nfo-reset').addEventListener('click', function () { S = copy(DEF); qEl.value = ''; render(); });
  $('#nfo-empty').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'clear-q') { S.q = ''; qEl.value = ''; } else if (a === 'all-cats') S.cat = 'all'; else S.st = a;
    render();
  });
  render();
}());
