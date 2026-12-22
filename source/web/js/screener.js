/* Screener engine for the fund and stock screeners.
   Filters (tree, check, choice, toggle, range), quick presets, search, sort, active-filter chips, a table on wide screens that becomes
   cards on narrow ones, load more, shareable URL state, a compare tray and a full-screen filter sheet on phones.
   Each screener calls IBScreener.init(config) from its own file (mfs.js, sts.js). No dependencies. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var nf = function (n, d) { return Number(n).toLocaleString('en-IN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var svg = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var I = { chev: svg('<path d="m6 9 6 6 6-6"/>'), x: svg('<path d="M6 6l12 12M18 6 6 18"/>'), search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'), filt: svg('<path d="M4 6h16M7 12h10M10 18h4"/>'), link: svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>') };

  function init(cfg) {
    var root = document.getElementById(cfg.root); if (!root) return;
    var rows = cfg.rows, PAGE = cfg.page || 20, N = rows.length, byKey = {}, mq = window.matchMedia('(max-width:1024px)');
    rows.forEach(function (r) { byKey[cfg.key(r)] = r; });
    var S = { q: '', sort: cfg.sort, rev: false, shown: PAGE, f: {}, cmp: [] }, cur = [], lastFocus = null, toastT, qT, rT;
    var sortBy = {}; cfg.sorts.forEach(function (s) { sortBy[s.id] = s; });
    cfg.facets.forEach(function (f) {
      S.f[f.id] = f.type === 'choice' ? null : f.type === 'range' ? { min: null, max: null } : new Set();
      if (f.type === 'tree') {
        f._subs = {}; rows.forEach(function (r) { var c = f.cat(r), s = f.sub(r), a = f._subs[c] = f._subs[c] || []; if (a.indexOf(s) < 0) a.push(s); });
        Object.keys(f._subs).forEach(function (c) { f._subs[c].sort(); }); f._cats = (f.order || Object.keys(f._subs)).filter(function (c) { return f._subs[c]; });
      } else if (f.type === 'check') {
        var seen = {}; rows.forEach(function (r) { seen[String(f.get(r))] = 1; });
        var lab = function (v) { return f.fmt ? f.fmt(v) : v; };
        f._vals = f.order ? f.order.map(String).filter(function (v) { return seen[v]; }) : Object.keys(seen).sort(function (a, b) { return String(lab(a)).localeCompare(String(lab(b))); });
      } else if (f.type === 'toggle') { f.byId = {}; f.items.forEach(function (i) { f.byId[i.id] = i; }); }
    });

    /* ---------- compare store ---------- */
    function loadCmp() { if (!cfg.compare) return []; try { return JSON.parse(localStorage.getItem(cfg.compare.key) || '[]').filter(function (k) { return byKey[k]; }).slice(0, cfg.compare.max); } catch (e) { return []; } }
    function saveCmp() { try { localStorage.setItem(cfg.compare.key, JSON.stringify(S.cmp)); } catch (e) {} }
    S.cmp = loadCmp();

    /* ---------- skeleton ---------- */
    var cols = cfg.columns;
    root.innerHTML =
      '<div class="ds-scr-grid">' +
      '<aside class="ds-scr-f" id="' + cfg.root + '-f" aria-label="Filters"><div class="ds-scr-fh"><h2 class="ds-scr-ft">Filters <span class="ds-scr-fn" hidden></span></h2><button type="button" class="ds-link ds-scr-fr" hidden>Reset all</button><button type="button" class="ds-icon-btn ds-scr-fx" aria-label="Close filters">' + I.x + '</button></div>' +
      '<div class="ds-scr-fb"></div><div class="ds-scr-ff"><button type="button" class="ds-btn ds-btn-s ds-scr-fr2">Reset</button><button type="button" class="ds-btn ds-btn-p ds-scr-fs">Show results</button></div></aside>' +
      '<div class="ds-scr-main">' +
      '<div class="ds-scr-tb"><div class="ds-search ds-scr-q">' + I.search + '<input type="search" id="' + cfg.root + '-q" placeholder="' + esc(cfg.placeholder) + '" aria-label="' + esc(cfg.placeholder) + '" autocomplete="off" spellcheck="false"></div>' +
      '<button type="button" class="ds-btn ds-btn-s ds-scr-fbtn" aria-haspopup="dialog" aria-controls="' + cfg.root + '-f">' + I.filt + '<span>Filters</span><span class="ds-scr-fbn" hidden></span></button>' +
      '<label class="ds-scr-sort"><span class="ds-sr">Sort by</span><select class="ds-sel" id="' + cfg.root + '-s">' + cfg.sorts.map(function (s) { return '<option value="' + s.id + '">' + esc(s.label) + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="ds-scr-pre" role="group" aria-label="Quick filters"></div>' +
      '<div class="ds-scr-st"><p class="ds-scr-count" role="status" aria-live="polite"></p><div class="ds-scr-act" aria-label="Applied filters"></div><div class="ds-scr-tools"><button type="button" class="ds-scr-lk ds-scr-share">' + I.link + '<span>Copy link</span></button></div></div>' +
      '<div class="ds-scr-res" role="table" aria-label="' + esc(cfg.caption) + '"><div class="ds-scr-h" role="row"></div><div class="ds-scr-body" role="rowgroup"></div></div>' +
      '<div class="ds-scr-more"></div>' +
      '<div class="ds-scr-empty" hidden></div>' +
      (cfg.note ? '<p class="ds-note ds-scr-note">' + cfg.note + '</p>' : '') +
      '</div></div>' +
      (cfg.compare ? '<div class="ds-scr-tray" role="region" aria-label="' + esc(cfg.compare.title) + '" hidden><div class="ds-wrap ds-scr-tin"><p class="ds-scr-tl"><b data-n>0</b> of ' + cfg.compare.max + ' selected</p><ul class="ds-scr-tc"></ul><div class="ds-scr-ta"><button type="button" class="ds-link ds-scr-tclear">Clear</button><span class="ds-scr-tgo"></span></div></div></div>' : '') +
      '<div class="ds-scr-toast ds-sr" role="status" aria-live="polite"></div>';

    var fEl = $('.ds-scr-f', root), fb = $('.ds-scr-fb', root), qIn = $('.ds-scr-q input', root), sSel = $('.ds-scr-sort select', root), pre = $('.ds-scr-pre', root),
        count = $('.ds-scr-count', root), act = $('.ds-scr-act', root), head = $('.ds-scr-h', root), body = $('.ds-scr-body', root), more = $('.ds-scr-more', root),
        empty = $('.ds-scr-empty', root), fBtn = $('.ds-scr-fbtn', root), fBadge = $('.ds-scr-fbn', root), tray = $('.ds-scr-tray', root), toast = $('.ds-scr-toast', root),
        fN = $('.ds-scr-fn', root), fReset = $('.ds-scr-fr', root), fShow = $('.ds-scr-fs', root), res = $('.ds-scr-res', root);

    /* ---------- filter panel ---------- */
    var gid = 0;
    function group(f, inner) {
      var id = cfg.root + '-g' + (gid++), isOpen = f.open === true;
      return '<section class="ds-scr-g" data-f="' + f.id + '"><h3 class="ds-scr-gt"><button type="button" class="ds-scr-gh" aria-expanded="' + isOpen + '" aria-controls="' + id + '"><span>' + esc(f.label) + '</span><span class="ds-scr-gb" hidden></span>' + I.chev + '</button></h3>' +
        '<div class="ds-scr-gbody" id="' + id + '" role="group" aria-label="' + esc(f.label) + '"' + (isOpen ? '' : ' hidden') + '>' + inner + '</div></section>';
    }
    function box(attr, label, n, cls) { return '<label class="ds-scr-o' + (cls || '') + '"><input type="checkbox" ' + attr + '><span class="ds-scr-bx"></span><span class="ds-scr-ol">' + label + '</span><em class="ds-scr-on" data-n>' + (n == null ? '' : n) + '</em></label>'; }
    function buildFacets() {
      var h = '';
      cfg.facets.forEach(function (f) {
        var inner = '';
        if (f.type === 'tree') {
          f._cats.forEach(function (c) {
            inner += '<div class="ds-scr-tcat" data-c="' + esc(c) + '"><div class="ds-scr-trow">' + box('data-cat="' + esc(c) + '"', esc(c)) + '<button type="button" class="ds-scr-ex" aria-expanded="false" aria-label="Show ' + esc(c) + ' categories">' + I.chev + '</button></div><div class="ds-scr-sub" hidden>' +
              f._subs[c].map(function (s) { return box('data-sub="' + esc(c + '|' + s) + '"', esc(f.fmtSub ? f.fmtSub(s) : s)); }).join('') + '</div></div>';
          });
        } else if (f.type === 'check') {
          if (f.search) inner += '<div class="ds-scr-fsr ds-search">' + I.search + '<input type="search" placeholder="' + esc(f.search) + '" aria-label="' + esc(f.search) + '" autocomplete="off"></div>';
          inner += '<div class="ds-scr-list">' + f._vals.map(function (v, i) { return box('data-v="' + esc(v) + '"', esc(f.fmt ? f.fmt(v) : v), null, f.limit && i >= f.limit ? ' ds-scr-x' : ''); }).join('') + '</div>';
          if (f.limit && f._vals.length > f.limit) inner += '<button type="button" class="ds-scr-all ds-link" data-all aria-expanded="false">Show all ' + f._vals.length + '</button>';
        } else if (f.type === 'choice') {
          inner += '<div class="ds-scr-cs" role="group" aria-label="' + esc(f.label) + '">' + f.options.map(function (o) { return '<button type="button" class="ds-scr-pill" data-v="' + (o[0] == null ? '' : o[0]) + '" aria-pressed="false">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
        } else if (f.type === 'toggle') {
          inner += f.items.map(function (i) { return box('data-t="' + i.id + '"', esc(i.label)); }).join('');
        } else if (f.type === 'range') {
          inner += '<div class="ds-scr-rg"><label><span class="ds-sr">Minimum ' + esc(f.label) + '</span><span class="ds-in"><span>' + (f.pre || '') + '</span><input type="text" inputmode="decimal" data-r="min" placeholder="Min" autocomplete="off"></span></label><span class="ds-scr-to" aria-hidden="true">to</span><label><span class="ds-sr">Maximum ' + esc(f.label) + '</span><span class="ds-in"><span>' + (f.pre || '') + '</span><input type="text" inputmode="decimal" data-r="max" placeholder="Max" autocomplete="off"></span></label></div>';
        }
        h += group(f, inner);
      });
      fb.innerHTML = h;
      $$('.ds-scr-g', fb).forEach(function (g) { g._f = cfg.facets.filter(function (f) { return f.id === g.dataset.f; })[0]; });
    }

    /* ---------- state tests ---------- */
    function tokens(q) { return q.toLowerCase().split(/\s+/).filter(Boolean); }
    function hay(r) { return r._h || (r._h = String(cfg.hay(r)).toLowerCase()); }
    function facetPass(f, r) {
      var v = S.f[f.id];
      switch (f.type) {
        case 'tree': return !v.size || v.has(f.cat(r) + '|' + f.sub(r));
        case 'check': return !v.size || v.has(String(f.get(r)));
        case 'toggle': var ok = true; v.forEach(function (id) { if (!f.byId[id].test(r)) ok = false; }); return ok;
        case 'choice': if (v == null) return true; var x = f.get(r); if (x == null) return false; return f.mode === 'max' ? x <= v : x >= v;
        case 'range': if (v.min == null && v.max == null) return true; var y = f.get(r); if (y == null) return false; return (v.min == null || y >= v.min) && (v.max == null || y <= v.max);
      }
      return true;
    }
    function pass(r, skip) {
      if (S.q) { var h = hay(r), t = tokens(S.q); for (var i = 0; i < t.length; i++) if (h.indexOf(t[i]) < 0) return false; }
      for (var j = 0; j < cfg.facets.length; j++) { var f = cfg.facets[j]; if (f.id !== skip && !facetPass(f, r)) return false; }
      return true;
    }
    function sorted(list) {
      var s = sortBy[S.sort] || cfg.sorts[0], dir = (s.dir || 1) * (S.rev ? -1 : 1);
      return list.slice().sort(function (a, b) {
        var x = s.get(a), y = s.get(b), xn = x == null || x !== x, yn = y == null || y !== y;
        if (xn || yn) return xn && yn ? 0 : xn ? 1 : -1;
        if (typeof x === 'string') return dir * x.localeCompare(y);
        return dir * (x - y) || String(cfg.label(a)).localeCompare(String(cfg.label(b)));
      });
    }
    function activeFacetCount(f) { var v = S.f[f.id]; return f.type === 'choice' ? (v == null ? 0 : 1) : f.type === 'range' ? ((v.min != null || v.max != null) ? 1 : 0) : v.size; }

    /* ---------- sync panel with state ---------- */
    function syncFacets() {
      var total = 0;
      cfg.facets.forEach(function (f) {
        var g = $('.ds-scr-g[data-f="' + f.id + '"]', fb), v = S.f[f.id], base = null;
        var cnt = function () { return base || (base = rows.filter(function (r) { return pass(r, f.id); })); };
        if (f.type === 'tree') {
          var cs = {}, ss = {}; cnt().forEach(function (r) { var c = f.cat(r), k = c + '|' + f.sub(r); cs[c] = (cs[c] || 0) + 1; ss[k] = (ss[k] || 0) + 1; });
          f._cats.forEach(function (c) {
            var all = f._subs[c], sel = all.filter(function (s) { return v.has(c + '|' + s); }).length, cb = $('input[data-cat="' + c + '"]', g);
            cb.checked = sel === all.length; cb.indeterminate = sel > 0 && sel < all.length; $('[data-n]', cb.closest('label')).textContent = cs[c] || 0; cb.closest('label').classList.toggle('is-zero', !cs[c] && !sel);
            all.forEach(function (s) { var k = c + '|' + s, sb = $('input[data-sub="' + k.replace(/"/g, '\\"') + '"]', g); sb.checked = v.has(k); $('[data-n]', sb.closest('label')).textContent = ss[k] || 0; sb.closest('label').classList.toggle('is-zero', !ss[k] && !v.has(k)); });
            if (sel > 0) { var tc = $('.ds-scr-tcat[data-c="' + c + '"]', g); $('.ds-scr-sub', tc).hidden = false; $('.ds-scr-ex', tc).setAttribute('aria-expanded', 'true'); }
          });
        } else if (f.type === 'check') {
          var m = {}; cnt().forEach(function (r) { var k = String(f.get(r)); m[k] = (m[k] || 0) + 1; });
          $$('input[data-v]', g).forEach(function (cb) { var k = cb.dataset.v; cb.checked = v.has(k); $('[data-n]', cb.closest('label')).textContent = m[k] || 0; cb.closest('label').classList.toggle('is-zero', !m[k] && !v.has(k)); });
        } else if (f.type === 'toggle') {
          f.items.forEach(function (i) { var cb = $('input[data-t="' + i.id + '"]', g), n = cnt().filter(i.test).length; cb.checked = v.has(i.id); $('[data-n]', cb.closest('label')).textContent = n; cb.closest('label').classList.toggle('is-zero', !n && !v.has(i.id)); });
        } else if (f.type === 'choice') {
          $$('.ds-scr-pill', g).forEach(function (b) { var on = (b.dataset.v === '' ? v == null : v != null && Number(b.dataset.v) === v); b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
        } else if (f.type === 'range') {
          ['min', 'max'].forEach(function (k) { var inp = $('input[data-r="' + k + '"]', g); if (document.activeElement !== inp && !inp._t) inp.value = v[k] == null ? '' : v[k]; });
        }
        var n = activeFacetCount(f), badge = $('.ds-scr-gb', g); badge.hidden = !n; badge.textContent = n || ''; total += n ? 1 : 0;
      });
      fN.hidden = !total; fN.textContent = total || ''; fBadge.hidden = !total; fBadge.textContent = total || ''; fReset.hidden = !(total || S.q);
    }

    /* ---------- active chips and presets ---------- */
    function active() {
      var out = [];
      if (S.q) out.push({ label: 'Search: “' + S.q + '”', rm: function () { S.q = ''; qIn.value = ''; } });
      cfg.facets.forEach(function (f) {
        var v = S.f[f.id];
        if (f.type === 'tree') {
          Object.keys(f._subs).forEach(function (c) {
            var sel = f._subs[c].filter(function (s) { return v.has(c + '|' + s); }); if (!sel.length) return;
            if (sel.length === f._subs[c].length) out.push({ label: c + ' (all)', rm: function () { f._subs[c].forEach(function (s) { v.delete(c + '|' + s); }); } });
            else sel.forEach(function (s) { out.push({ label: c + ' · ' + (f.fmtSub ? f.fmtSub(s) : s), rm: function () { v.delete(c + '|' + s); } }); });
          });
        } else if (f.type === 'check') { v.forEach(function (x) { out.push({ label: (f.chip ? f.chip + ': ' : '') + (f.fmt ? f.fmt(x) : x), rm: function () { v.delete(x); } }); });
        } else if (f.type === 'toggle') { v.forEach(function (id) { out.push({ label: f.byId[id].label, rm: function () { v.delete(id); } }); });
        } else if (f.type === 'choice' && v != null) { out.push({ label: f.chip(v), rm: function () { S.f[f.id] = null; } });
        } else if (f.type === 'range' && (v.min != null || v.max != null)) { out.push({ label: f.chip(v), rm: function () { v.min = v.max = null; } }); }
      });
      return out;
    }
    function snap() { var o = { q: S.q, f: {} }; cfg.facets.forEach(function (f) { var v = S.f[f.id]; o.f[f.id] = v instanceof Set ? new Set(v) : v && typeof v === 'object' ? { min: v.min, max: v.max } : v; }); return o; }
    function restore(o) {   /* in place: the remove-chip closures hold these same Set and range objects */
      S.q = o.q; qIn.value = o.q;
      cfg.facets.forEach(function (f) { var v = S.f[f.id], w = o.f[f.id]; if (v instanceof Set) { v.clear(); w.forEach(function (x) { v.add(x); }); } else if (f.type === 'range') { v.min = w.min; v.max = w.max; } else S.f[f.id] = w; });
    }
    function presetOn(p) {
      return Object.keys(p.set).every(function (id) {
        var f = cfg.facets.filter(function (x) { return x.id === id; })[0], v = S.f[id], want = p.set[id];
        if (f.type === 'choice') return v === want;
        if (f.type === 'tree') return expandTree(f, want).every(function (k) { return v.has(k); });
        return want.every(function (x) { return v.has(String(x)); });
      });
    }
    function expandTree(f, keys) { var out = []; keys.forEach(function (k) { if (k.indexOf('|') > -1) out.push(k); else (f._subs[k] || []).forEach(function (s) { out.push(k + '|' + s); }); }); return out; }
    function applyPreset(p) {
      var on = presetOn(p);
      Object.keys(p.set).forEach(function (id) {
        var f = cfg.facets.filter(function (x) { return x.id === id; })[0], want = p.set[id];
        if (f.type === 'choice') S.f[id] = on ? null : want;
        else if (f.type === 'tree') expandTree(f, want).forEach(function (k) { on ? S.f[id].delete(k) : S.f[id].add(k); });
        else want.forEach(function (x) { on ? S.f[id].delete(String(x)) : S.f[id].add(String(x)); });
      });
    }
    function buildPresets() {
      pre.innerHTML = cfg.presets.map(function (p) { return '<button type="button" class="ds-scr-pill" data-p="' + p.id + '" aria-pressed="false">' + esc(p.label) + '</button>'; }).join('');
    }
    function syncPresets() {
      var none = !active().length;
      $$('.ds-scr-pill', pre).forEach(function (b) {
        var p = cfg.presets.filter(function (x) { return x.id === b.dataset.p; })[0], on = p.set ? presetOn(p) : none;
        b.setAttribute('aria-pressed', on); b.classList.toggle('on', on);
      });
    }

    /* ---------- table ---------- */
    function headHtml() {
      var h = cfg.compare ? '<div class="ds-scr-hc ds-scr-c-ck" role="columnheader"><span class="ds-sr">Compare</span></div>' : '';
      cols.forEach(function (c) {
        h += '<div class="ds-scr-hc ds-scr-c-' + c.id + (c.cls ? ' ' + c.cls : '') + '" role="columnheader"' + (c.sort ? ' aria-sort="none"' : '') + '>' +
          (c.sort ? '<button type="button" class="ds-scr-sb" data-sort="' + c.sort + '"><span>' + c.label + '</span><i class="ds-scr-ar" aria-hidden="true"></i></button>' : '<span>' + c.label + '</span>') + '</div>';
      });
      head.innerHTML = h;
    }
    function rowHtml(r) {
      var k = cfg.key(r), has = S.cmp.indexOf(k) > -1;
      var h = '<div class="ds-scr-r" role="row" data-k="' + esc(k) + '">';
      if (cfg.compare) h += '<div class="ds-scr-c ds-scr-c-ck" role="cell"><label class="ds-scr-ck"><input type="checkbox" data-cmp="' + esc(k) + '" aria-label="Compare ' + esc(cfg.label(r)) + '"' + (has ? ' checked' : '') + '><span class="ds-scr-bx"></span></label></div>';
      cols.forEach(function (c) { h += '<div class="ds-scr-c ds-scr-c-' + c.id + (c.cls ? ' ' + c.cls : '') + '" role="' + (c.id === 'name' ? 'rowheader' : 'cell') + '"' + (c.l ? ' data-l="' + esc(c.l) + '"' : '') + '>' + c.cell(r) + '</div>'; });
      return h + '</div>';
    }
    function syncHead() {
      $$('.ds-scr-hc[aria-sort]', head).forEach(function (hc) {
        var b = $('button', hc), on = b.dataset.sort === S.sort, s = sortBy[S.sort], dir = on ? (s.dir || 1) * (S.rev ? -1 : 1) : 0;
        hc.setAttribute('aria-sort', !on ? 'none' : dir < 0 ? 'descending' : 'ascending'); hc.classList.toggle('on', on);
      });
    }

    /* ---------- render ---------- */
    function say(msg) { toast.textContent = ''; setTimeout(function () { toast.textContent = msg; }, 30); showToast(msg); }
    var vt;
    function showToast(msg) {
      var t = $('.ds-scr-tt', root); if (!t) { t = document.createElement('div'); t.className = 'ds-scr-tt'; t.setAttribute('aria-hidden', 'true'); root.appendChild(t); }
      t.textContent = msg; t.classList.add('on'); clearTimeout(vt); vt = setTimeout(function () { t.classList.remove('on'); }, 2600);
    }
    function render(opts) {
      opts = opts || {};
      cur = sorted(rows.filter(function (r) { return pass(r); }));
      var n = cur.length, shown = Math.min(S.shown, n);
      body.innerHTML = cur.slice(0, shown).map(rowHtml).join('');
      var chips = active();
      count.innerHTML = n === N ? '<b>' + nf(N) + '</b> ' + cfg.noun : '<b>' + nf(n) + '</b> of ' + nf(N) + ' ' + cfg.noun;
      act.innerHTML = chips.map(function (c, i) { return '<button type="button" class="ds-scr-ch" data-i="' + i + '" aria-label="Remove filter ' + esc(c.label) + '"><span>' + esc(c.label) + '</span>' + I.x + '</button>'; }).join('') +
        (chips.length > 1 ? '<button type="button" class="ds-scr-clr" data-clear>Clear all</button>' : '');
      act._chips = chips;
      res.hidden = !n; head.hidden = !n; fShow.textContent = n ? 'Show ' + nf(n) + ' ' + cfg.noun : 'No ' + cfg.noun + ' match';
      fShow.disabled = !n;
      more.innerHTML = n > shown ? '<button type="button" class="ds-btn ds-btn-s ds-scr-moreb">Show ' + Math.min(PAGE, n - shown) + ' more</button><span class="ds-scr-ml">' + nf(shown) + ' of ' + nf(n) + ' shown</span>' : (n ? '<span class="ds-scr-ml">All ' + nf(n) + ' ' + cfg.noun + ' shown</span>' : '');
      if (!n) emptyState(chips); else empty.hidden = true;
      sSel.value = S.sort; syncHead(); syncFacets(); syncPresets(); trayRender(); urlSync();
      if (opts.afterRender) opts.afterRender();
    }
    function emptyState(chips) {
      var base = snap(), sug = [];
      chips.forEach(function (c) { c.rm(); var n = rows.filter(function (r) { return pass(r); }).length; restore(base); if (n) sug.push({ c: c, n: n }); });
      sug.sort(function (a, b) { return b.n - a.n; });
      empty.innerHTML = '<h3>No ' + cfg.noun + ' match these filters</h3><p>Try removing one of these:</p><div class="ds-scr-sg">' +
        sug.slice(0, 3).map(function (s) { return '<button type="button" class="ds-scr-pill" data-sg="' + chips.indexOf(s.c) + '">Remove ' + esc(s.c.label) + '<em>' + nf(s.n) + '</em></button>'; }).join('') + '</div><button type="button" class="ds-btn ds-btn-s" data-clear>Reset all filters</button>';
      empty.hidden = false;
    }
    function changed() { S.shown = PAGE; render(); }
    function resetAll() { S.q = ''; qIn.value = ''; cfg.facets.forEach(function (f) { S.f[f.id] = f.type === 'choice' ? null : f.type === 'range' ? { min: null, max: null } : new Set(); }); changed(); }

    /* ---------- compare tray ---------- */
    function trayRender() {
      if (!cfg.compare) return;
      var n = S.cmp.length; tray.hidden = !n; document.body.classList.toggle('ds-has-tray', !!n);
      $('[data-n]', tray).textContent = n;
      $('.ds-scr-tc', tray).innerHTML = S.cmp.map(function (k) { return '<li><span>' + esc(cfg.label(byKey[k])) + '</span><button type="button" data-rmc="' + esc(k) + '" aria-label="Remove ' + esc(cfg.label(byKey[k])) + ' from compare">' + I.x + '</button></li>'; }).join('');
      $('.ds-scr-tgo', tray).innerHTML = n >= 2 ? '<a class="ds-btn ds-btn-p" href="' + esc(cfg.compare.href + '?ids=' + S.cmp.join(',')) + '">Compare ' + n + '</a>' : '<span class="ds-btn ds-btn-p is-off" aria-disabled="true">Pick 2 or more</span>';
    }
    function toggleCmp(k, on, cb) {
      var i = S.cmp.indexOf(k);
      if (on && i < 0) { if (S.cmp.length >= cfg.compare.max) { if (cb) cb.checked = false; say('You can compare up to ' + cfg.compare.max + ' ' + cfg.noun + ' at a time. Remove one first.'); return; } S.cmp.push(k); }
      if (!on && i > -1) S.cmp.splice(i, 1);
      saveCmp(); trayRender();
      $$('input[data-cmp]', body).forEach(function (x) { x.checked = S.cmp.indexOf(x.dataset.cmp) > -1; });
    }

    /* ---------- URL state ---------- */
    function treeEnc(f, set) { var out = []; Object.keys(f._subs).forEach(function (c) { var sel = f._subs[c].filter(function (s) { return set.has(c + '|' + s); }); if (sel.length === f._subs[c].length) out.push(c); else sel.forEach(function (s) { out.push(c + '|' + s); }); }); return out.join('~'); }
    function urlSync() {
      var p = new URLSearchParams();
      if (S.q) p.set('q', S.q);
      if (S.sort !== cfg.sort || S.rev) p.set('sort', S.sort + (S.rev ? '~' : ''));
      cfg.facets.forEach(function (f) {
        var v = S.f[f.id];
        if (f.type === 'choice') { if (v != null) p.set(f.id, v); }
        else if (f.type === 'range') { if (v.min != null || v.max != null) p.set(f.id, (v.min == null ? '' : v.min) + '~' + (v.max == null ? '' : v.max)); }
        else if (v.size) p.set(f.id, f.type === 'tree' ? treeEnc(f, v) : Array.from(v).join('~'));
      });
      var qs = p.toString(); try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch (e) {}
    }
    function urlLoad() {
      var p = new URLSearchParams(location.search);
      if (p.get('q')) { S.q = p.get('q'); qIn.value = S.q; }
      if (p.get('sort')) { var s = p.get('sort'); S.rev = /~$/.test(s); s = s.replace(/~$/, ''); if (sortBy[s]) S.sort = s; }
      cfg.facets.forEach(function (f) {
        var raw = p.get(f.id); if (raw == null) return;
        if (f.type === 'choice') { var n = Number(raw); if (!isNaN(n)) S.f[f.id] = n; }
        else if (f.type === 'range') { var a = raw.split('~'); S.f[f.id] = { min: a[0] === '' ? null : Number(a[0]), max: a[1] === '' || a[1] == null ? null : Number(a[1]) }; }
        else if (f.type === 'tree') expandTree(f, raw.split('~')).forEach(function (k) { S.f[f.id].add(k); });
        else raw.split('~').forEach(function (x) { if (x) S.f[f.id].add(x); });
      });
    }

    /* ---------- filter sheet (phones and tablets) ---------- */
    function openSheet() {
      lastFocus = document.activeElement; fEl.classList.add('is-open'); fEl.setAttribute('role', 'dialog'); fEl.setAttribute('aria-modal', 'true'); document.documentElement.classList.add('ds-scr-lock');
      setTimeout(function () { $('.ds-scr-fx', fEl).focus(); }, 60);
    }
    function closeSheet() {
      if (!fEl.classList.contains('is-open')) return; fEl.classList.remove('is-open'); fEl.removeAttribute('role'); fEl.removeAttribute('aria-modal'); document.documentElement.classList.remove('ds-scr-lock');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    fBtn.addEventListener('click', openSheet); $('.ds-scr-fx', fEl).addEventListener('click', closeSheet); fShow.addEventListener('click', closeSheet);
    fEl.addEventListener('keydown', function (e) {
      if (!fEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('button:not([disabled]),input,a[href],select', fEl).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () { if (!mq.matches) closeSheet(); });

    /* ---------- events ---------- */
    fb.addEventListener('click', function (e) {
      var gh = e.target.closest('.ds-scr-gh');
      if (gh) { var open = gh.getAttribute('aria-expanded') === 'true'; gh.setAttribute('aria-expanded', !open); document.getElementById(gh.getAttribute('aria-controls')).hidden = open; return; }
      var ex = e.target.closest('.ds-scr-ex');
      if (ex) { var sub = $('.ds-scr-sub', ex.closest('.ds-scr-tcat')), o = ex.getAttribute('aria-expanded') === 'true'; ex.setAttribute('aria-expanded', !o); sub.hidden = o; return; }
      var pill = e.target.closest('.ds-scr-cs .ds-scr-pill');
      if (pill) { var f = pill.closest('.ds-scr-g')._f, val = pill.dataset.v === '' ? null : Number(pill.dataset.v); S.f[f.id] = (S.f[f.id] === val ? null : val); changed(); return; }
      var all = e.target.closest('[data-all]');
      if (all) { var g = all.closest('.ds-scr-g'), f2 = g._f, ex2 = all.getAttribute('aria-expanded') === 'true'; all.setAttribute('aria-expanded', !ex2); g.dataset.all = ex2 ? '' : '1'; g.classList.toggle('is-all', !ex2); all.textContent = ex2 ? 'Show all ' + f2._vals.length : 'Show fewer'; }
    });
    fb.addEventListener('change', function (e) {
      var cb = e.target; if (cb.type !== 'checkbox') return; var g = cb.closest('.ds-scr-g'), f = g._f, v = S.f[f.id];
      if (cb.dataset.cat) { f._subs[cb.dataset.cat].forEach(function (s) { cb.checked ? v.add(cb.dataset.cat + '|' + s) : v.delete(cb.dataset.cat + '|' + s); }); }
      else if (cb.dataset.sub) { cb.checked ? v.add(cb.dataset.sub) : v.delete(cb.dataset.sub); }
      else if (cb.dataset.t) { cb.checked ? v.add(cb.dataset.t) : v.delete(cb.dataset.t); }
      else if (cb.dataset.v != null) { cb.checked ? v.add(cb.dataset.v) : v.delete(cb.dataset.v); }
      changed();
    });
    fb.addEventListener('input', function (e) {
      var inp = e.target;
      if (inp.dataset.r) { var g = inp.closest('.ds-scr-g'), f = g._f, v = S.f[f.id], raw = inp.value; clearTimeout(inp._t); inp._t = setTimeout(function () { inp._t = null; var a = parseFloat(String(raw).replace(/[,₹\s]/g, '')); v[inp.dataset.r] = isNaN(a) ? null : a; if (v.min != null && v.max != null && v.min > v.max) { var t = v.min; v.min = v.max; v.max = t; } changed(); }, 280); return; }
      if (inp.type === 'search') { var q = inp.value.toLowerCase(), g2 = inp.closest('.ds-scr-g'); $$('.ds-scr-o', g2).forEach(function (l) { l.hidden = q && $('.ds-scr-ol', l).textContent.toLowerCase().indexOf(q) < 0; }); g2.classList.toggle('is-all', !!q || g2.dataset.all === '1'); }
    });
    fb.addEventListener('focusout', function (e) { if (e.target.dataset && e.target.dataset.r) syncFacets(); });
    pre.addEventListener('click', function (e) {
      var b = e.target.closest('.ds-scr-pill'); if (!b) return; var p = cfg.presets.filter(function (x) { return x.id === b.dataset.p; })[0];
      if (!p.set) { resetAll(); return; } applyPreset(p); changed();
    });
    qIn.addEventListener('input', function () { clearTimeout(qT); qT = setTimeout(function () { S.q = qIn.value.trim(); changed(); }, 140); });
    qIn.addEventListener('keydown', function (e) { if (e.key === 'Escape' && qIn.value) { qIn.value = ''; S.q = ''; changed(); } });
    sSel.addEventListener('change', function () { S.sort = sSel.value; S.rev = false; changed(); });
    head.addEventListener('click', function (e) { var b = e.target.closest('.ds-scr-sb'); if (!b) return; var id = b.dataset.sort; if (S.sort === id) S.rev = !S.rev; else { S.sort = id; S.rev = false; } changed(); });
    act.addEventListener('click', function (e) {
      if (e.target.closest('[data-clear]')) { resetAll(); return; }
      var b = e.target.closest('.ds-scr-ch'); if (!b) return; act._chips[Number(b.dataset.i)].rm(); changed();
    });
    empty.addEventListener('click', function (e) {
      if (e.target.closest('[data-clear]')) { resetAll(); return; }
      var b = e.target.closest('[data-sg]'); if (!b) return; act._chips[Number(b.dataset.sg)].rm(); changed();
    });
    more.addEventListener('click', function (e) {
      if (!e.target.closest('.ds-scr-moreb')) return;
      var from = Math.min(S.shown, cur.length); S.shown += PAGE; var to = Math.min(S.shown, cur.length);
      body.insertAdjacentHTML('beforeend', cur.slice(from, to).map(rowHtml).join(''));
      more.innerHTML = cur.length > to ? '<button type="button" class="ds-btn ds-btn-s ds-scr-moreb">Show ' + Math.min(PAGE, cur.length - to) + ' more</button><span class="ds-scr-ml">' + nf(to) + ' of ' + nf(cur.length) + ' shown</span>' : '<span class="ds-scr-ml">All ' + nf(cur.length) + ' ' + cfg.noun + ' shown</span>';
      var nr = $$('.ds-scr-r', body)[from]; if (nr) { var a = $('a', nr); if (a) a.focus({ preventScroll: false }); }
      say(nf(to - from) + ' more ' + cfg.noun + ' loaded.'); urlSync();
    });
    body.addEventListener('change', function (e) { var cb = e.target.closest('input[data-cmp]'); if (cb) toggleCmp(cb.dataset.cmp, cb.checked, cb); });
    fReset.addEventListener('click', resetAll); $('.ds-scr-fr2', fEl).addEventListener('click', resetAll);
    $('.ds-scr-share', root).addEventListener('click', function () {
      var u = location.href, ok = function () { say('Link copied. It opens this exact list.'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, function () { say(u); }); else say(u);
    });
    if (cfg.compare) tray.addEventListener('click', function (e) {
      if (e.target.closest('.ds-scr-tclear')) { S.cmp = []; saveCmp(); trayRender(); $$('input[data-cmp]', body).forEach(function (x) { x.checked = false; }); return; }
      var b = e.target.closest('[data-rmc]'); if (b) toggleCmp(b.dataset.rmc, false);
    });

    /* ---------- go ---------- */
    head.hidden = false; buildFacets(); buildPresets(); headHtml(); urlLoad(); render();
    $$('.ds-scr-g', fb).forEach(function (g) { var f = g._f; if (activeFacetCount(f)) { var b = $('.ds-scr-gh', g); b.setAttribute('aria-expanded', 'true'); document.getElementById(b.getAttribute('aria-controls')).hidden = false; } });
    root.classList.add('is-ready');
    return { state: S, render: render };
  }
  window.IBScreener = { init: init, esc: esc, nf: nf };
})();
