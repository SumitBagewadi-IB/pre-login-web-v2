/* IPO dashboard: status tabs, filters, sortable table that becomes cards, detail drawer, allotment helper, calculators, calendar, listing tracker.
   All data is sample data embedded by pages_ipod.py (#ipod-data). Dates are relative to the fixed sample date in the data (asof). */
(function () {
  'use strict';
  var root = document.getElementById('ipd'), dataEl = document.getElementById('ipod-data'); if (!root || !dataEl) return;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var D = JSON.parse(dataEl.textContent), I = D.ipos, LOGIN = D.login, ONB = D.onboard, ASOF = D.asof;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var dt = function (iso) { return new Date(iso + 'T00:00:00'); };
  var fd = function (iso) { var d = dt(iso); return d.getDate() + ' ' + MON[d.getMonth()]; };
  var fdw = function (iso) { var d = dt(iso); return WD[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; };
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var x2 = function (n) { return n.toFixed(2) + 'x'; };
  var pc = function (v) { return (v > 0 ? '+' : '') + v.toFixed(1) + '%'; };
  var sgn = function (v) { return v > 0 ? 'up' : v < 0 ? 'dn' : ''; };
  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15c-1.5 1-2 4-2 6 2 0 5-.5 6-2"/><path d="M9 15l-3-3c2-6 7-9 15-9 0 8-3 13-9 15z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    allot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'
  };
  I.forEach(function (i) {
    i.min = i.hi * i.lot; i.closing = i.status === 'open' && i.close === ASOF; i.byId = 1;
  });
  var byId = {}; I.forEach(function (i) { byId[i.id] = i; });
  var alerts = []; try { alerts = JSON.parse(localStorage.getItem('ib-ipo-alerts') || '[]'); } catch (e) {}

  /* ---------- small UI helpers ---------- */
  var live = $('#ipd-live'), toastEl = $('#ipd-toast'), tT;
  function say(msg) {
    live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30);
    toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove('on'); }, 2800);
  }
  var lastFocus = null;
  function openLayer(ov, panel, focusSel) {
    lastFocus = document.activeElement; ov.hidden = false; document.documentElement.classList.add('ds-scr-lock');
    requestAnimationFrame(function () { ov.classList.add('on'); var f = focusSel ? $(focusSel, panel) : null; (f || panel).focus(); });
  }
  function closeLayer(ov) {
    if (ov.hidden) return; ov.classList.remove('on'); document.documentElement.classList.remove('ds-scr-lock');
    setTimeout(function () { ov.hidden = true; }, 200); if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function trap(panel, ov, e) {
    if (e.key === 'Escape') { e.preventDefault(); closeLayer(ov); return; }
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled]),input,select,[tabindex="0"]', panel).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === panel)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }

  /* ---------- summary numbers ---------- */
  function kpis() {
    var open = I.filter(function (i) { return i.status === 'open'; });
    var set = function (k, v) { var el = $('[data-k="' + k + '"]'); if (el) el.textContent = v; };
    set('open', open.length); set('upcoming', I.filter(function (i) { return i.status === 'upcoming'; }).length);
    set('closing', open.filter(function (i) { return i.closing; }).length); set('high', open.filter(function (i) { return i.sub.tot >= 10; }).length);
    ['open', 'upcoming', 'allotment', 'listed'].forEach(function (k) { $('[data-count="' + k + '"]').textContent = I.filter(function (i) { return i.status === k; }).length; });
    $('[data-count="all"]').textContent = I.length;
  }

  /* ---------- table and cards ---------- */
  var S = { status: 'open', seg: 'all', high: false, closing: false, q: '', sort: 'sub', rev: false, view: 'table' };
  var SORTS = [['sub', 'Subscription', -1, function (i) { return i.sub.tot; }], ['close', 'Closing soonest', 1, function (i) { return i.close; }], ['open', 'Opening soonest', 1, function (i) { return i.open; }],
               ['min', 'Lowest minimum', 1, function (i) { return i.min; }], ['size', 'Largest issue', -1, function (i) { return i.size; }], ['name', 'Name A to Z', 1, function (i) { return i.name; }]];
  var DEFAULT_SORT = { open: 'sub', upcoming: 'open', allotment: 'sub', listed: 'sub', all: 'close' };
  var sortSel = $('#ipd-sort'); sortSel.innerHTML = SORTS.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('');
  var res = $('.ds-ipd-res', root), head = $('.ds-ipd-h', root), body = $('.ds-ipd-body', root), countEl = $('.ds-ipd-count', root), emptyEl = $('#ipd-empty'), clearBtn = $('#ipd-clear');
  var COLS = [['name', 'Company', 'name'], ['dates', 'Offer window', 'close'], ['price', 'Price band', 'min'], ['sub', 'Subscription', 'sub'], ['size', 'Issue size', 'size'], ['cons', 'Broker views <i class="ds-scr-smp">Sample</i>', null], ['act', '<span class="ds-sr">Action</span>', null]];
  head.innerHTML = COLS.map(function (c) { return '<div class="ds-ipd-hc ds-ipd-c-' + c[0] + '" role="columnheader"' + (c[2] ? ' aria-sort="none"' : '') + '>' + (c[2] ? '<button type="button" class="ds-scr-sb" data-sort="' + c[2] + '"><span>' + c[1] + '</span><i class="ds-scr-ar" aria-hidden="true"></i></button>' : '<span>' + c[1] + '</span>') + '</div>'; }).join('');

  function list() {
    var q = S.q.toLowerCase(), s = SORTS.filter(function (x) { return x[0] === S.sort; })[0], dir = s[2] * (S.rev ? -1 : 1);
    return I.filter(function (i) {
      if (S.status !== 'all' && i.status !== S.status) return false;
      if (S.seg !== 'all' && i.seg !== S.seg) return false;
      if (S.high && i.sub.tot < 10) return false;
      if (S.closing && !i.closing) return false;
      if (q && (i.name + ' ' + i.sector).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { var x = s[3](a), y = s[3](b); return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir || a.name.localeCompare(b.name); });
  }
  function tagsOf(i) {
    return '<span class="ds-tag">' + i.seg + '</span>' + (i.closing ? '<span class="ds-tag on">Closes today</span>' : '') + (i.status === 'allotment' ? '<span class="ds-tag on">Allotment out</span>' : '') + (i.status === 'listed' ? '<span class="ds-tag">Listed</span>' : '');
  }
  function action(i) {
    if (i.status === 'open') return '<a class="ds-btn ds-btn-p ds-btn-sm" href="' + esc(LOGIN) + '" rel="noopener" data-cta="ipo-dashboard-apply" aria-label="Apply for ' + esc(i.name) + '">Apply</a><button type="button" class="ds-ipd-dl" data-open="' + i.id + '">Details</button>';
    if (i.status === 'allotment') return '<button type="button" class="ds-btn ds-btn-p ds-btn-sm" data-allot="' + i.id + '">Check allotment</button><button type="button" class="ds-ipd-dl" data-open="' + i.id + '">Details</button>';
    if (i.status === 'upcoming') { var on = alerts.indexOf(i.id) > -1; return '<button type="button" class="ds-btn ds-btn-s ds-btn-sm ds-ipd-al' + (on ? ' on' : '') + '" data-alert="' + i.id + '" aria-pressed="' + on + '">' + (on ? 'Alert on' : 'Set alert') + '</button><button type="button" class="ds-ipd-dl" data-open="' + i.id + '">Details</button>'; }
    return '<button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-open="' + i.id + '">Details</button>';
  }
  function consBar(i, full) {
    var c = i.cons, t = (c.apply + c.neutral + c.avoid) || 1, txt = c.apply + ' apply · ' + c.neutral + ' neutral' + (c.avoid ? ' · ' + c.avoid + ' avoid' : '');
    return '<b>' + (full ? txt : c.apply + ' of ' + t + ' apply') + '</b><div class="ds-ipd-cb" role="img" aria-label="' + txt + ' (of ' + t + ' brokers)"><i class="a" style="width:' + c.apply / t * 100 + '%"></i><i class="n" style="width:' + c.neutral / t * 100 + '%"></i><i class="v" style="width:' + c.avoid / t * 100 + '%"></i></div>';
  }
  function days(a, b) { return Math.round((dt(b) - dt(a)) / 864e5); }
  function when(i) {
    if (i.status === 'open') if (i.closing) return 'Closes today, 5 pm'; var k = days(ASOF, i.close); return 'Closes in ' + k + ' day' + (k > 1 ? 's' : '');
    if (i.status === 'upcoming') { var n = days(ASOF, i.open); return 'Opens in ' + n + ' day' + (n > 1 ? 's' : ''); }
    if (i.status === 'allotment') return 'Allotment out · lists ' + fd(i.list);
    return 'Listed ' + fd(i.list);
  }
  function subCells(i) {
    return '<div class="ds-ipd-sc"><span><em>Retail</em>' + i.sub.rii.toFixed(1) + 'x</span><span><em>NII</em>' + i.sub.nii.toFixed(1) + 'x</span><span><em>QIB</em>' + i.sub.qib.toFixed(1) + 'x</span></div>';
  }
  function row(i) {
    return '<div class="ds-ipd-r" role="row" data-id="' + i.id + '">' +
      '<div class="ds-ipd-c ds-ipd-c-name" role="rowheader"><button type="button" class="ds-ipd-nm" data-open="' + i.id + '">' + esc(i.name) + '</button><div class="ds-ipd-tg">' + tagsOf(i) + '</div><small>' + esc(i.sector) + '</small></div>' +
      '<div class="ds-ipd-c ds-ipd-c-dates" role="cell" data-l="Offer window"><b>' + fd(i.open) + ' – ' + fd(i.close) + '</b><small>' + when(i) + '</small></div>' +
      '<div class="ds-ipd-c ds-ipd-c-price" role="cell" data-l="Price band"><b>₹' + i.lo + ' – ₹' + i.hi + '</b><small>1 lot: ' + inr(i.min) + ' · ' + i.lot.toLocaleString('en-IN') + ' shares</small></div>' +
      '<div class="ds-ipd-c ds-ipd-c-sub" role="cell" data-l="Subscription">' + (i.sub.tot > 0 ? '<b>' + x2(i.sub.tot) + '</b>' + subCells(i) : '<b class="ds-ipd-na">Not open yet</b><small>Opens ' + fd(i.open) + '</small>') + '</div>' +
      '<div class="ds-ipd-c ds-ipd-c-size" role="cell" data-l="Issue size"><b>₹' + i.size.toLocaleString('en-IN') + ' Cr</b><small>' + i.fresh + '% fresh · ' + (100 - i.fresh) + '% OFS</small></div>' +
      '<div class="ds-ipd-c ds-ipd-c-cons" role="cell" data-l="Broker views (sample)">' + consBar(i) + '</div>' +
      '<div class="ds-ipd-c ds-ipd-c-act" role="cell">' + action(i) + '</div></div>';
  }
  var mq = window.matchMedia('(max-width:1279px)');
  function layout() { res.classList.toggle('is-cards', mq.matches || S.view === 'cards'); }
  function render() {
    var l = list(); layout();
    body.innerHTML = l.map(row).join(''); res.hidden = !l.length; emptyEl.hidden = !!l.length;
    var filtered = S.seg !== 'all' || S.high || S.closing || S.q; clearBtn.hidden = !filtered;
    countEl.innerHTML = '<b>' + l.length + '</b> of ' + (S.status === 'all' ? I.length : I.filter(function (i) { return i.status === S.status; }).length) + ' IPOs';
    sortSel.value = S.sort;
    $$('.ds-ipd-hc[aria-sort]', head).forEach(function (hc) { var on = $('button', hc).dataset.sort === S.sort, s = SORTS.filter(function (x) { return x[0] === S.sort; })[0], dir = s[2] * (S.rev ? -1 : 1); hc.setAttribute('aria-sort', !on ? 'none' : dir < 0 ? 'descending' : 'ascending'); });
    $$('.ds-ipd-tabs [role=tab]').forEach(function (t) { var on = t.dataset.status === S.status; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    res.setAttribute('aria-labelledby', 'ipd-t-' + S.status);
    var kon = { open: S.status === 'open' && !S.high && !S.closing && S.seg === 'all' && !S.q, upcoming: S.status === 'upcoming' && !S.high && !S.closing, closing: S.status === 'open' && S.closing, high: S.status === 'open' && S.high };
    $$('[data-kpi]').forEach(function (b) { b.setAttribute('aria-pressed', !!kon[b.dataset.kpi]); });
  }
  function resetFilters() { S.seg = 'all'; S.high = S.closing = false; S.q = ''; $('#ipd-q').value = ''; $$('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); }); setChip('ipd-seg', 'all'); render(); }
  function setChip(g, v) { $$('[data-chips="' + g + '"] button').forEach(function (b) { var on = b.dataset.v === v; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); }); }
  function setStatus(s) { S.status = s; S.sort = DEFAULT_SORT[s]; S.rev = false; render(); }

  /* tabs */
  var tabs = $('.ds-ipd-tabs');
  tabs.addEventListener('click', function (e) { var t = e.target.closest('[role=tab]'); if (t) setStatus(t.dataset.status); });
  tabs.addEventListener('keydown', function (e) {
    var ts = $$('[role=tab]', tabs), i = ts.indexOf(document.activeElement); if (i < 0) return;
    var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? ts.length - 1 : -1; if (n < 0) return;
    e.preventDefault(); n = (n + ts.length) % ts.length; ts[n].focus(); setStatus(ts[n].dataset.status);
  });
  body.addEventListener('click', function (e) { var r = e.target.closest('.ds-ipd-r'); if (r && !e.target.closest('a,button,input,select')) openDrawer(r.dataset.id); });
  function preset(status, f) {
    S.status = status; S.sort = DEFAULT_SORT[status]; S.rev = false; resetFilters();
    ['high', 'closing'].forEach(function (k) { var on = f === k; S[k] = on; var b = $('[data-chip="' + k + '"]'); b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
    render();
  }
  function toList() { var d = $('#dashboard'); if (d) d.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
  $$('[data-kpi]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.kpi; preset(k === 'upcoming' ? 'upcoming' : 'open', k === 'high' || k === 'closing' ? k : null); toList(); }); });
  /* filters */
  document.addEventListener('chipchange', function (e) { if (e.detail.group === 'ipd-seg') { S.seg = e.detail.value; render(); } if (e.detail.group === 'ipd-view') { S.view = e.detail.value; render(); } });
  $$('[data-chip]').forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); S[b.dataset.chip] = on; render(); }); });
  var qT; $('#ipd-q').addEventListener('input', function (e) { clearTimeout(qT); qT = setTimeout(function () { S.q = e.target.value.trim(); render(); }, 120); });
  sortSel.addEventListener('change', function () { S.sort = sortSel.value; S.rev = false; render(); });
  head.addEventListener('click', function (e) { var b = e.target.closest('.ds-scr-sb'); if (!b) return; if (S.sort === b.dataset.sort) S.rev = !S.rev; else { S.sort = b.dataset.sort; S.rev = false; } render(); });
  clearBtn.addEventListener('click', resetFilters); $('#ipd-empty-clear').addEventListener('click', function () { resetFilters(); });
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(layout);

  /* ---------- drawer ---------- */
  var dOv = $('#ipd-drawer-ov'), dPanel = $('#ipd-drawer');
  function timeline(i) {
    var ev = [['Issue opens', i.open], ['Issue closes (5 pm)', i.close], ['Allotment finalised', i.allot], ['Unused money unblocked, shares credited', i.credit], ['Listing on NSE and BSE', i.list]];
    return '<ol class="ds-ipd-tl">' + ev.map(function (e) { var st = e[1] < ASOF ? 'done' : e[1] === ASOF ? 'now' : 'next'; return '<li class="' + st + '"><span>' + e[0] + '</span><b>' + fdw(e[1]) + (st === 'now' ? ' · today' : '') + '</b></li>'; }).join('') + '</ol>';
  }
  function bars(i) {
    if (!i.sub.tot) return '<p class="ds-p">Bidding has not started. Subscription by category appears once the issue opens on ' + fd(i.open) + '.</p>';
    var mx = Math.max(i.sub.qib, i.sub.nii, i.sub.rii, 1);
    return [['QIB (institutions)', i.sub.qib], ['NII (HNIs)', i.sub.nii], ['Retail individuals', i.sub.rii]].map(function (r) { return '<div class="ds-ipd-pr"><div><span>' + r[0] + '</span><b>' + x2(r[1]) + '</b></div><div class="ds-bar" aria-hidden="true"><i style="width:' + (r[1] / mx * 100).toFixed(1) + '%"></i></div></div>'; }).join('');
  }
  function val(i) {
    var mx = Math.max(i.pe, i.peer);
    return '<div class="ds-ipd-pr"><div><span>This IPO (P/E)</span><b>' + i.pe + 'x</b></div><div class="ds-bar" aria-hidden="true"><i style="width:' + (i.pe / mx * 100).toFixed(1) + '%"></i></div></div><div class="ds-ipd-pr"><div><span>Listed peers (average P/E)</span><b>' + i.peer + 'x</b></div><div class="ds-bar" aria-hidden="true"><i class="g" style="width:' + (i.peer / mx * 100).toFixed(1) + '%"></i></div></div>' +
      '<p class="ds-note">' + (i.pe < i.peer ? 'Priced below the peer average.' : 'Priced above the peer average.') + ' Valuation is one input. Read the offer document.</p>';
  }
  function openDrawer(id) {
    var i = byId[id]; if (!i) return;
    var apply = i.status === 'open' ? '<a class="ds-btn ds-btn-p ds-btn-block" href="' + esc(LOGIN) + '" rel="noopener" data-cta="ipo-dashboard-drawer-apply">Apply in your Indiabulls account</a>' : '';
    var li = i.listPrice ? '<p class="ds-p ds-ipd-lp">Listed at <b>' + inr(i.listPrice) + '</b> on ' + fd(i.list) + ', <b class="ds-scr-v ' + sgn(i.listPrice - i.hi) + '">' + pc((i.listPrice / i.hi - 1) * 100) + '</b> against the upper price band of ' + inr(i.hi) + '.</p>' : '';
    dPanel.innerHTML = '<div class="ds-ipd-dh"><div><h2 id="ipd-dr-t" class="ds-h3" style="margin:0">' + esc(i.name) + '</h2><div class="ds-ipd-tg">' + tagsOf(i) + '<span class="ds-tag">' + esc(i.sector) + '</span></div></div>' +
      '<button type="button" class="ds-icon-btn" data-close aria-label="Close details">' + ICON.x + '</button></div><div class="ds-ipd-db">' + li +
      '<div class="ds-kv"><div><span>Price band</span><b>₹' + i.lo + ' – ₹' + i.hi + '</b></div><div><span>Lot size</span><b>' + i.lot.toLocaleString('en-IN') + ' shares</b></div><div><span>Minimum investment</span><b>' + inr(i.min) + '</b></div>' +
      '<div><span>Issue size</span><b>₹' + i.size.toLocaleString('en-IN') + ' Cr</b></div><div><span>Fresh issue and OFS</span><b>' + i.fresh + '% / ' + (100 - i.fresh) + '%</b></div><div><span>Registrar</span><b>' + esc(D.registrars[i.reg].name) + '</b></div></div>' +
      '<h3 class="ds-ipd-h3">Key dates</h3>' + timeline(i) +
      '<h3 class="ds-ipd-h3">Subscription' + (i.sub.tot ? ': ' + x2(i.sub.tot) + ' in total' : '') + ' <span class="ds-tag">Sample</span></h3>' + bars(i) +
      '<h3 class="ds-ipd-h3">Valuation against listed peers <span class="ds-tag">Sample</span></h3>' + val(i) +
      '<h3 class="ds-ipd-h3">Broker views <span class="ds-tag">Sample</span></h3>' + consBar(i, true) +
      '</div><div class="ds-ipd-df">' + apply + '<div class="ds-ipd-dfr"><button type="button" class="ds-btn ds-btn-s" data-allot="' + i.id + '">Check allotment</button><a class="ds-btn ds-btn-s" href="' + esc(D.sebi) + '" rel="noopener" target="_blank">Offer document</a></div>' +
      (i.status === 'open' ? '' : '<a class="ds-btn ds-btn-p ds-btn-block" href="' + esc(ONB) + '" data-cta="ipo-dashboard-drawer-open">Open a free account</a>') + '</div>';
    openLayer(dOv, dPanel, '[data-close]');
  }
  dOv.addEventListener('click', function (e) { if (e.target === dOv || e.target.closest('[data-close]')) closeLayer(dOv); });
  dPanel.addEventListener('keydown', function (e) { trap(dPanel, dOv, e); });
  dPanel.addEventListener('click', function (e) { var a = e.target.closest('[data-allot]'); if (a) { closeLayer(dOv); setTimeout(function () { openAllot(a.dataset.allot); }, 220); } });

  /* ---------- allotment helper ---------- */
  var mOv = $('#ipd-modal-ov'), mPanel = $('#ipd-modal'), alSel = $('#ipd-al-ipo'), pan = $('#ipd-pan'), out = $('#ipd-al-out');
  var optHtml = function (arr) { return arr.map(function (i) { return '<option value="' + i.id + '">' + esc(i.name) + ' (' + i.seg + ', ₹' + i.hi + ')</option>'; }).join(''); };
  alSel.innerHTML = optHtml(I.filter(function (i) { return i.status === 'allotment'; }).concat(I.filter(function (i) { return i.status === 'listed'; }), I.filter(function (i) { return i.status === 'open'; }), I.filter(function (i) { return i.status === 'upcoming'; })));
  function openAllot(id) { if (id && byId[id]) alSel.value = id; out.innerHTML = ''; pan.value = ''; openLayer(mOv, mPanel, '#ipd-al-ipo'); }
  function checkAllot() {
    var p = pan.value.trim().toUpperCase(), i = byId[alSel.value], r = D.registrars[i.reg];
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(p)) { out.innerHTML = '<p class="ds-msg">That PAN does not look right. It has 5 letters, 4 digits and 1 letter, like ABCDE1234F.</p>'; pan.setAttribute('aria-invalid', 'true'); pan.focus(); return; }
    pan.removeAttribute('aria-invalid');
    var done = i.status === 'allotment' || i.status === 'listed';
    out.innerHTML = '<div class="ds-ipd-ok"><p><b>' + esc(i.name) + '</b> uses <b>' + esc(r.name) + '</b> as its registrar.</p><p>' + (done ? 'The basis of allotment is out. Enter your PAN on the registrar’s page to see your result.' : 'Allotment is expected on ' + fdw(i.allot) + '. You can check on the registrar’s page from then.') + '</p>' +
      '<div class="ds-actions" style="margin:12px 0 0"><a class="ds-btn ds-btn-p" href="' + esc(r.url) + '" rel="noopener" target="_blank">Open ' + esc(r.name) + '</a><a class="ds-btn ds-btn-s" href="' + esc(LOGIN) + '" rel="noopener">Log in to Indiabulls</a></div>' +
      '<p class="ds-note">If you applied through Indiabulls Securities, the result also shows in your account. This helper does not check allotment itself.</p></div>';
  }
  $('#ipd-al-go').addEventListener('click', checkAllot); pan.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); checkAllot(); } });
  pan.addEventListener('input', function () { pan.value = pan.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
  mOv.addEventListener('click', function (e) { if (e.target === mOv || e.target.closest('[data-close]')) closeLayer(mOv); });
  mPanel.addEventListener('keydown', function (e) { trap(mPanel, mOv, e); });

  /* ---------- delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o && (root.contains(o) || $('#ipd-cal').contains(o) || $('#ipd-news').contains(o))) { openDrawer(o.dataset.open); return; }
    var a = e.target.closest('[data-allot]'); if (a && !dPanel.contains(a)) { e.preventDefault(); openAllot(a.dataset.allot || null); return; }
    var al = e.target.closest('[data-alert]');
    if (al) { var id = al.dataset.alert, k = alerts.indexOf(id); if (k > -1) alerts.splice(k, 1); else alerts.push(id); try { localStorage.setItem('ib-ipo-alerts', JSON.stringify(alerts)); } catch (x) {} say(k > -1 ? 'Alert removed for ' + byId[id].name + '.' : 'Alert set for ' + byId[id].name + '. This is a demo: alerts start when the live feed is connected.'); render(); return; }
    var p = e.target.closest('[data-preset]'); if (p) { S.status = 'open'; S.sort = 'sub'; S.rev = false; resetFilters(); return; }
    var sg = e.target.closest('[data-seg]'); if (sg) { S.status = 'all'; S.sort = 'close'; S.rev = false; resetFilters(); S.seg = sg.dataset.seg; setChip('ipd-seg', S.seg); render(); }
  });

  /* ---------- calculators ---------- */
  var cTabs = $('#ipd-ctabs'), calc = $('#ipd-calc');
  var live3 = I.filter(function (i) { return i.status === 'open' || i.status === 'upcoming'; });
  $('#ipd-lot-ipo').innerHTML = optHtml(live3); $('#ipd-gain-ipo').innerHTML = optHtml(live3);
  var num = function (el) { var v = parseFloat(String(el.value).replace(/[^0-9.\-]/g, '')); return isNaN(v) ? 0 : v; };
  var o = function (k) { return $('[data-o="' + k + '"]', calc); };
  function lots() {
    var i = byId[$('#ipd-lot-ipo').value], n = Math.max(1, Math.round(num($('#ipd-lots')))), sh = i.lot * n, amt = sh * i.hi, cat = amt <= 200000 ? 'Retail' : amt <= 1000000 ? 'sNII (₹2 lakh to ₹10 lakh)' : 'bNII (above ₹10 lakh)';
    o('shares').textContent = sh.toLocaleString('en-IN'); o('amount').textContent = inr(amt); o('cat').textContent = cat;
    var mx = Math.floor(200000 / i.min);
    o('limit').textContent = mx < 1 ? 'One lot of this IPO costs ' + inr(i.min) + ', above the ₹2 lakh retail limit, so an application is in the non-institutional category.' : 'At the upper price band you can bid up to ' + mx + ' lot' + (mx > 1 ? 's' : '') + ' (' + inr(mx * i.min) + ') as a retail investor. The amount is blocked in your bank account, not debited, until allotment.';
  }
  var pr = $('#ipd-pct'), prr = $('#ipd-pct-r');
  function gain() {
    var i = byId[$('#ipd-gain-ipo').value], p = num(pr), lp = i.hi * (1 + p / 100), g = (lp - i.hi) * i.lot, net = g > 0 ? g * 0.8 : g, f = function (v) { return (v > 0 ? '+' : v < 0 ? '-' : '') + inr(Math.abs(v)); };
    o('lp').textContent = inr(lp); o('gross').textContent = f(g); o('net').textContent = f(net);
  }
  pr.addEventListener('input', function () { var v = num(pr); if (v >= -50 && v <= 100) prr.value = v; gain(); });
  pr.addEventListener('blur', function () { var v = Math.min(100, Math.max(-50, num(pr))); pr.value = v; prr.value = v; gain(); });
  prr.addEventListener('input', function () { pr.value = prr.value; gain(); });
  $('#ipd-gain-ipo').addEventListener('change', gain); $('#ipd-lot-ipo').addEventListener('change', lots);
  document.addEventListener('ibchange', function (e) { if (calc.contains(e.target)) lots(); });
  function ctab(k) { $$('[role=tab]', cTabs).forEach(function (t) { var on = t.id === 'ipd-ct-' + k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); $('#ipd-cp-lot').hidden = k !== 'lot'; $('#ipd-cp-gain').hidden = k !== 'gain'; }
  cTabs.addEventListener('click', function (e) { var t = e.target.closest('[role=tab]'); if (t) ctab(t.id.replace('ipd-ct-', '')); });
  cTabs.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var k = $('#ipd-ct-lot').getAttribute('aria-selected') === 'true' ? 'gain' : 'lot'; ctab(k); $('#ipd-ct-' + k).focus(); } });

  /* ---------- calendar, tracker, news ---------- */
  (function () {
    var ev = {}, end = new Date(dt(ASOF).getTime() + 7 * 864e5), iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
    I.forEach(function (i) { [['open', 'Opens', i.open], ['close', 'Closes', i.close], ['allot', 'Allotment', i.allot], ['list', 'Lists', i.list]].forEach(function (e) { if (e[2] >= ASOF && e[2] <= iso(end)) (ev[e[2]] = ev[e[2]] || []).push({ t: e[0], l: e[1], i: i }); }); });
    var rank = { open: 0, close: 1, allot: 2, list: 3 }; Object.keys(ev).forEach(function (k) { ev[k].sort(function (a, b) { return rank[a.t] - rank[b.t]; }); });
    var out = [];
    for (var n = 0; n < 7; n++) {
      var d = iso(new Date(dt(ASOF).getTime() + n * 864e5)), dd = dt(d), wk = dd.getDay() === 0 || dd.getDay() === 6, es = ev[d] || [];
      out.push('<div class="ds-ipd-day' + (d === ASOF ? ' is-today' : '') + (wk ? ' is-off' : '') + '" role="listitem"><h3><span>' + WD[dd.getDay()] + '</span><small>' + dd.getDate() + ' ' + MON[dd.getMonth()] + '</small>' + (d === ASOF ? '<i class="ds-tag on">Today</i>' : '') + '</h3>' +
        (es.length ? '<ul>' + es.map(function (e) { return '<li><span class="ds-ipd-ev">' + ICON[e.t] + e.l + '</span><button type="button" data-open="' + e.i.id + '">' + esc(e.i.name) + '</button></li>'; }).join('') + '</ul>' : '<p class="ds-ipd-none">' + (wk ? 'Weekend, markets closed' : 'No IPO events') + '</p>') + '</div>');
    }
    $('#ipd-cal').innerHTML = out.join('');
    var P = D.perf, tot = 0;
    $('#ipd-perf').innerHTML = P.map(function (p) {
      var lg = (p.list / p.issue - 1) * 100, og = (p.cmp / p.issue - 1) * 100; tot += lg;
      return '<tr><th scope="row"><b>' + esc(p.name) + '</b> <span class="ds-tag">' + p.seg + '</span></th><td class="hm">' + fd(p.date) + '</td><td>' + inr(p.issue) + '</td><td class="hm">' + inr(p.list) + '</td><td>' + inr(p.cmp) + '</td><td><b class="ds-scr-v ' + sgn(lg) + '">' + pc(lg) + '</b></td><td class="hm"><b class="ds-scr-v ' + sgn(og) + '">' + pc(og) + '</b></td></tr>';
    }).join('');
    $('#ipd-perf-note').textContent = 'Average listing gain across these ' + P.length + ' IPOs: ' + pc(tot / P.length) + ' (sample). Listing gain is listing price against issue price. Overall gain is current price against issue price. Past listings do not predict future ones.';
    $('#ipd-news').innerHTML = D.news.map(function (n) { return '<li><small>' + esc(n.when) + ' · ' + esc(n.kind) + '</small>' + (n.id ? '<button type="button" data-open="' + n.id + '">' + esc(n.title) + '</button>' : '<span>' + esc(n.title) + '</span>') + '</li>'; }).join('');
  })();

  /* ---------- alert sign-up ---------- */
  $('#ipd-alert').addEventListener('submit', function (e) {
    e.preventDefault(); var inp = $('#ipd-alert-in'), v = inp.value.trim(), m = $('#ipd-alert-msg'), d = v.replace(/\D/g, '');
    if (d.length > 10 && d.slice(0, 2) === '91') d = d.slice(2);
    var okMobile = /^[6-9]\d{9}$/.test(d), okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!okMobile && !okMail) { m.textContent = 'Enter a 10-digit mobile number or a valid email.'; m.className = 'ds-ipd-am err'; inp.setAttribute('aria-invalid', 'true'); return; }
    inp.removeAttribute('aria-invalid'); m.className = 'ds-ipd-am'; m.textContent = 'Thanks. You are on the list. This is a demo: alerts start when the live IPO feed is connected.'; inp.value = '';
  });

  kpis(); render(); lots(); gain(); root.classList.add('is-ready');
})();
