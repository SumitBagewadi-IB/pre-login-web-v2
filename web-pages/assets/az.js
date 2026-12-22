/* A to Z directories (stocks and ETFs). The markup already holds the list (letter pages and the ETF root: everything; stocks root: the first names,
   the rest comes from assets/az-data.js in chunks), so the page works for crawlers and without this script. This script adds:
   search across the whole list (ranked: symbol, name start, word start, anywhere), chunked rendering, letter strip keyboard keys and back to top. */
(function () {
  'use strict';
  var root = document.getElementById('az-root');
  if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var D = root.dataset;
  var MODE = D.mode, GROUPED = D.grouped === '1', LETTER = D.letter, TOTAL = +D.total, HAVE = +D.have, CHUNK = +D.chunk || 300, NOUN = D.noun, ONE = D.one, ROOT = D.root, SITE = D.site || '';
  var list = $('#az-list'), qEl = $('#az-q'), more = $('#az-more'), empty = $('#az-empty'), countEl = $('#az-count');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inr(n) { return Number(n).toLocaleString('en-IN'); }
  function plural(n) { return n === 1 ? ONE : NOUN; }
  function hay(n, s) { return (n + ' ' + s + ' ' + n.replace(/[^A-Za-z0-9]/g, '')).toLowerCase(); }   /* "a b infra" and "abinfra" both find A B Infrabuild */
  function fileOf(slug) { return 'stock-' + slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '.html'; }
  var LABEL = { others: 'Others' };
  function lab(l) { return LABEL[l] || l.toUpperCase(); }

  /* ---------- the model: every name on the page ---------- */
  var items = [], lcount = {}, ORIG = list.innerHTML;
  if (MODE === 'chunk') {
    var Z = window.IB_AZS;
    if (Z && Z.items) {
      var k = 0;
      Z.letters.forEach(function (l, li) { lcount[l] = Z.counts[li]; for (var j = 0; j < Z.counts[li]; j++, k++) {
        var r = Z.items[k], ext = r[3];
        items.push({ n: r[0], s: r[2], l: l, ext: ext === 1, h: ext === 1 ? SITE + '/stock/' + r[1] : typeof ext === 'string' ? ext : fileOf(r[1]), t: hay(r[0], r[2]) });
      } });
    }
  } else {
    [].forEach.call(list.querySelectorAll('li'), function (li) {
      var a = li.querySelector('a'), n = li.querySelector('.n').textContent, s = li.querySelector('.s'), g = li.closest('.ds-az-g'), l = g ? g.getAttribute('data-l') : LETTER;
      items.push({ n: n, s: s ? s.textContent : '', l: l, ext: a.hasAttribute('rel'), h: a.getAttribute('href'), t: hay(n, s ? s.textContent : '') });
      lcount[l] = (lcount[l] || 0) + 1;
    });
  }
  var READY = items.length >= TOTAL;   /* false only if the data file failed to load: the markup list stays and search is limited to it */
  if (!READY && MODE === 'chunk') { /* fall back to the names in the markup */
    items = []; [].forEach.call(list.querySelectorAll('li'), function (li) {
      var a = li.querySelector('a'), n = li.querySelector('.n').textContent, s = li.querySelector('.s'), g = li.closest('.ds-az-g');
      items.push({ n: n, s: s ? s.textContent : '', l: g ? g.getAttribute('data-l') : LETTER, ext: a.hasAttribute('rel'), h: a.getAttribute('href'), t: hay(n, s ? s.textContent : '') });
    });
  }

  /* ---------- markup ---------- */
  function li(x) { return '<li><a class="ds-az-i" href="' + esc(x.h) + '"' + (x.ext ? ' rel="noopener"' : '') + '><span class="n">' + esc(x.n) + '</span>' + (x.s ? '<span class="s">' + esc(x.s) + '</span>' : '') + '</a></li>'; }
  function section(l) {
    var n = lcount[l] || 0;
    return '<section class="ds-az-g" data-l="' + l + '"><h3 class="ds-az-lh" id="az-g-' + l + '"><span>' + lab(l) + '</span> <small>' + inr(n) + ' ' + plural(n) + '</small></h3><ul class="ds-az-grid"></ul></section>';
  }

  /* ---------- the view ---------- */
  var Q = '', view = { m: items, n: HAVE, flat: false, ul: null };
  function addChunk() {
    var end = Math.min(view.m.length, view.n + CHUNK), i, html = '';
    if (view.flat || !GROUPED) {
      if (!view.ul) { list.innerHTML = '<ul class="ds-az-grid"></ul>'; view.ul = list.firstChild; }
      for (i = view.n; i < end; i++) html += li(view.m[i]);
      view.ul.insertAdjacentHTML('beforeend', html);
    } else {
      var last = list.lastElementChild, cl = last ? last.getAttribute('data-l') : null, ul = last ? last.querySelector('ul') : null;
      for (i = view.n; i < end; i++) {
        var x = view.m[i];
        if (x.l !== cl) { if (ul && html) ul.insertAdjacentHTML('beforeend', html); html = ''; list.insertAdjacentHTML('beforeend', section(x.l)); last = list.lastElementChild; ul = last.querySelector('ul'); cl = x.l; }
        html += li(x);
      }
      if (ul && html) ul.insertAdjacentHTML('beforeend', html);
    }
    view.n = end;
  }
  function score(x, q, toks) {
    var n = x.n.toLowerCase();
    if (x.s && x.s.toLowerCase() === q) return 0;
    if (n.indexOf(q) === 0) return 1;
    if (n.indexOf(' ' + q) > -1) return 2;
    return 3;
  }
  function find(q) {
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean), qq = toks.join(' '), out = [];
    for (var i = 0; i < items.length; i++) {
      var x = items[i], ok = true;
      for (var j = 0; j < toks.length; j++) if (x.t.indexOf(toks[j]) < 0) { ok = false; break; }
      if (ok) out.push({ x: x, s: score(x, qq, toks), i: i });
    }
    out.sort(function (a, b) { return a.s - b.s || a.i - b.i; });
    return out.map(function (o) { return o.x; });
  }
  function ui() {
    var m = view.m.length, shown = view.n, q = Q;
    if (!q) countEl.textContent = (shown < TOTAL ? 'Showing ' + inr(shown) + ' of ' + inr(TOTAL) : inr(TOTAL)) + ' ' + plural(TOTAL);
    else if (!m) countEl.textContent = '0 ' + NOUN;
    else countEl.textContent = (shown < m ? 'Showing ' + inr(shown) + ' of ' + inr(m) + ' ' + NOUN + ' that match' : inr(m) + ' ' + plural(m) + ' ' + (m === 1 ? 'matches' : 'match')) + ' “' + q + '”';
    var left = m - shown; more.hidden = left <= 0;
    if (left > 0) more.innerHTML = 'Show ' + inr(Math.min(CHUNK, left)) + ' more <span class="ds-az-left">(' + inr(left) + ' left)</span>';
    if (!q || m) { empty.hidden = true; list.hidden = false; return; }
    list.hidden = true; empty.hidden = false;
    var acts = '<button type="button" class="ds-btn ds-btn-p" data-act="clear">Clear search</button>';
    if (LETTER) acts += '<a class="ds-btn ds-btn-s" href="' + esc(ROOT + '?q=' + encodeURIComponent(q)) + '">Search all ' + NOUN + '</a>';
    empty.innerHTML = '<b>No ' + NOUN + ' match “' + esc(q) + '”</b><p>' + (LETTER ? 'This page lists ' + NOUN + ' that start with ' + (LETTER === 'others' ? 'a number or symbol' : '‘' + lab(LETTER) + '’') + '. Try the full list, or the symbol.' : 'Check the spelling, or try the symbol.') + '</p><div class="ds-actions">' + acts + '</div>';
  }
  function apply(q, keepFocus) {
    Q = q;
    if (!q) { list.innerHTML = ORIG; view = { m: items, n: HAVE, flat: false, ul: null }; }
    else { view = { m: find(q), n: 0, flat: true, ul: null }; list.innerHTML = ''; addChunk(); }
    ui();
    try { history.replaceState(null, '', location.pathname + (q ? '?q=' + encodeURIComponent(q) : '') + location.hash); } catch (e) { /* embedded browsers can block it */ }
  }

  var qt;
  qEl.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { var q = qEl.value.trim().replace(/\s+/g, ' ').slice(0, 60); if (q !== Q) apply(q); }, 120); });
  qEl.addEventListener('keydown', function (e) { if (e.key === 'Escape' && qEl.value) { qEl.value = ''; apply(''); } });
  more.addEventListener('click', function () { var before = view.n; addChunk(); ui(); var els = list.querySelectorAll('li a'); if (els[before]) els[before].focus({ preventScroll: true }); });
  empty.addEventListener('click', function (e) { if (e.target.closest('[data-act="clear"]')) { qEl.value = ''; apply(''); qEl.focus(); } });

  /* deep link: ?q=term */
  var q0 = ''; try { q0 = (new URLSearchParams(location.search).get('q') || '').trim().replace(/\s+/g, ' ').slice(0, 60); } catch (e) { /* old browser */ }
  if (q0) { qEl.value = q0; apply(q0); } else { if (MODE === 'chunk' && !READY) { more.hidden = true; } else ui(); }

  /* ---------- letter strip: arrow keys, Home, End, and a letter key jumps to that letter ---------- */
  var strip = document.getElementById('az-strip');
  if (strip) {
    var links = function () { return [].slice.call(strip.querySelectorAll('a')); };
    strip.addEventListener('keydown', function (e) {
      var ls = links(), i = ls.indexOf(document.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? ls.length - 1 : -1;
      if (n < 0 && /^[a-z0-9]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var key = e.key.toLowerCase(), hit = ls.filter(function (a) { var l = a.getAttribute('data-l'); return l && (l === key || (l === 'others' && /\d/.test(key))); })[0];
        if (hit) { e.preventDefault(); hit.focus(); } return;
      }
      if (n < 0) return; e.preventDefault(); ls[Math.max(0, Math.min(ls.length - 1, n))].focus();
    });
    var box = strip.querySelector('ul'), cur = strip.querySelector('[aria-current]');
    if (cur && box.scrollWidth > box.clientWidth) box.scrollLeft = Math.max(0, cur.offsetLeft - (box.clientWidth - cur.offsetWidth) / 2);
  }

  /* ---------- back to top ---------- */
  var topBtn = $('#az-top'), reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function toTop() {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var h = document.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  topBtn.addEventListener('click', toTop);
  $('#az-btt').addEventListener('click', function (e) { e.preventDefault(); toTop(); });
  var tick = false;
  function onScroll() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; topBtn.classList.toggle('on', window.scrollY > 900); }); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
}());
