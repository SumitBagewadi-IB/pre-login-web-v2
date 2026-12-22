/* misc.js: awards, contact, account deletion, order types and research disclosure pages. No dependencies. Works with site.js (tabs, chips, slider pairs). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var live = $('#msc-live');
  function say(t) { if (!live) return; live.textContent = t; clearTimeout(say.t); say.t = setTimeout(function () { live.textContent = ''; }, 2200); }

  /* ---------- copy buttons ---------- */
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : no(); } catch (e) { no(e); } document.body.removeChild(ta);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var lab = $('.ds-msc-cl', b), old = lab ? lab.textContent : '';
    var done = function (ok) { if (lab) lab.textContent = ok ? 'Copied' : 'Copy failed'; say(ok ? 'Copied to clipboard' : 'Copy failed'); setTimeout(function () { if (lab) lab.textContent = old; }, 1800); };
    copyText(b.getAttribute('data-copy')).then(function () { done(true); }, function () { done(false); });
  });

  /* ---------- print, page jump ---------- */
  $$('[data-msc-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
  $$('[data-msc-jump]').forEach(function (s) { s.addEventListener('change', function () { if (s.value) location.href = s.value; }); });

  /* ---------- awards: year filter and details dialog ---------- */
  var grid = $('#aw-grid');
  if (grid) {
    var cards = $$('.ds-msc-aw', grid), cnt = $('#aw-count'), emp = $('#aw-empty');
    var showYear = function (y) {
      var n = 0;
      cards.forEach(function (c) { var on = c.dataset.year === y; c.hidden = !on; if (on) n++; });
      grid.hidden = n === 0; grid.setAttribute('data-n', n);
      if (emp) emp.hidden = n !== 0;
      if (cnt) cnt.textContent = n + (n === 1 ? ' recognition in ' : ' recognitions in ') + y;
    };
    document.addEventListener('chipchange', function (e) { if (e.detail.group === 'aw-year') showYear(e.detail.value); });
    var sel = $('[data-chips="aw-year"] [aria-pressed="true"]'); if (sel) showYear(sel.dataset.v);
    var dlg = $('#aw-dlg'), last = null;
    var open = function (id, btn) {
      var c = cards.filter(function (x) { return x.dataset.id === id; })[0]; if (!c || !dlg) return;
      $('#aw-dlg-img').src = $('.ds-msc-awimg', c).src; $('#aw-dlg-img').alt = $('.ds-msc-awimg', c).alt;
      $('#aw-dlg-t').textContent = $('h3', c).textContent; $('#aw-dlg-p').textContent = $('.ds-msc-awt', c).textContent;
      $('#aw-dlg-y').textContent = c.dataset.year; $('#aw-dlg-d').textContent = $('time', c).textContent;
      last = btn; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      var x = $('[data-aw-close]', dlg); if (x) x.focus();
    };
    grid.addEventListener('click', function (e) { var b = e.target.closest('[data-aw-open]'); if (b) open(b.dataset.awOpen, b); });
    if (dlg) {
      dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-aw-close]')) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); } });
      dlg.addEventListener('close', function () { if (last) last.focus(); });
    }
  }

  /* ---------- contact: branch search and city filter ---------- */
  var bg = $('#br-grid');
  if (bg) {
    var bcards = $$('.ds-msc-br', bg), bq = $('#br-q'), bc = $('#br-count'), be = $('#br-empty');
    var city = function () { var b = $('[data-chips="br-city"] [aria-pressed="true"]'); return b ? b.dataset.v : 'all'; };
    var applyB = function () {
      var q = bq.value.toLowerCase().split(/\s+/).filter(Boolean), c = city(), n = 0;
      bcards.forEach(function (x) {
        var on = (c === 'all' || x.dataset.city === c) && q.every(function (t) { return x.dataset.q.indexOf(t) > -1; });
        x.hidden = !on; if (on) n++;
      });
      bc.textContent = 'Showing ' + n + ' of ' + bcards.length + ' offices';
      be.hidden = n !== 0; bg.hidden = n === 0;
    };
    bq.addEventListener('input', applyB);
    document.addEventListener('chipchange', function (e) { if (e.detail.group === 'br-city') applyB(); });
    $('#br-clear').addEventListener('click', function () {
      bq.value = ''; $$('[data-chips="br-city"] button').forEach(function (b) { var on = b.dataset.v === 'all'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
      applyB(); bq.focus();
    });
  }

  /* ---------- account deletion: self-check list ---------- */
  var ck = $$('[data-msc-chk="ad"]');
  if (ck.length) {
    var prog = $('#ad-prog'), bar = $('#ad-bar'), ver = $('#ad-verdict');
    var upd = function () {
      var n = ck.filter(function (c) { return c.checked; }).length;
      prog.textContent = n + ' of ' + ck.length + ' confirmed'; bar.style.width = (n / ck.length * 100) + '%';
      ver.classList.toggle('ok', n === ck.length);
      ver.textContent = n === ck.length ? 'You are ready to apply in the app.' : '';
    };
    ck.forEach(function (c) { c.addEventListener('change', upd); }); upd();
  }

  /* ---------- research terms: search the clauses ---------- */
  var tq = $('#tm-q');
  if (tq) {
    var items = $$('[data-msc-item]'), tc = $('#tm-count'), te = $('#tm-empty');
    var applyT = function () {
      var ts = tq.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
      items.forEach(function (li) { var on = ts.every(function (t) { return li.dataset.q.indexOf(t) > -1; }); li.hidden = !on; if (on) n++; });
      tc.textContent = ts.length ? 'Showing ' + n + ' of ' + items.length + ' clauses' : 'Showing all ' + items.length + ' clauses';
      te.hidden = n !== 0;
    };
    tq.addEventListener('input', applyT);
    $('#tm-clear').addEventListener('click', function () { tq.value = ''; applyT(); tq.focus(); });
    if (location.hash) { var h = $(location.hash); if (h && h.scrollIntoView) setTimeout(function () { h.scrollIntoView(); }, 0); }
  }

  /* ---------- order types: order simulator (sample prices, no market data) ---------- */
  var sim = $('[data-msc-sim]');
  if (sim) {
    var num = function (id) { var v = parseFloat(String($('#' + id).value).replace(/[^0-9.]/g, '')); return isNaN(v) ? 0 : v; };
    var chip = function (g) { var b = $('[data-chips="' + g + '"] [aria-pressed="true"]'); return b ? b.dataset.v : null; };
    var rs = function (v) { return '₹' + v; };
    var DEF = { sell: { trg: 95, lim: 94, limit: 105 }, buy: { trg: 105, lim: 106, limit: 95 } };
    var setv = function (id, v) { var i = $('#' + id), r = $('.ds-range[data-for="' + id + '"]'); i.value = v; if (r) r.value = v; };
    var T = { market: 'Market order', limit: 'Limit order', sl: 'Stop-loss limit (SL) order', slm: 'Stop-loss market (SL-M) order' };
    var out = { state: $('#ot-state'), title: $('#ot-title'), text: $('#ot-text'), steps: $('#ot-steps'), hint: $('#ot-hint') };
    var lab = $('label[for="ot-lim"]');
    var reset = function () {
      var t = chip('ot-type'), s = chip('ot-side'), d = DEF[s];
      setv('ot-trg', d.trg); setv('ot-lim', t === 'limit' ? d.limit : d.lim);
      if (lab) lab.textContent = 'Limit price';
    };
    var show = function () {
      var t = chip('ot-type');
      $$('[data-show]', sim).forEach(function (x) { x.hidden = x.dataset.show.split(' ').indexOf(t) < 0; });
    };
    var run = function () {
      var t = chip('ot-type'), s = chip('ot-side'), p = num('ot-ltp'), tr = num('ot-trg'), li = num('ot-lim'), buy = s === 'buy', sd = buy ? 'buy' : 'sell';
      var st = 'Waiting', steps = [], txt = '', hint = '';
      if (t === 'market') {
        st = 'Executes now';
        txt = 'The order is matched straight away with the best available ' + (buy ? 'sell' : 'buy') + ' offers, near ' + rs(p) + '. The final price can be slightly different.';
        steps = ['You place the ' + sd + ' order.', 'It goes to the exchange at once.', 'It fills at the best available price.'];
      } else if (t === 'limit') {
        var ok = buy ? p <= li : p >= li;
        if (ok) {
          st = 'Executes now';
          txt = 'The price now (' + rs(p) + ') is ' + (buy ? 'at or below' : 'at or above') + ' your limit of ' + rs(li) + ', so the order can fill at ' + rs(li) + ' or better.';
          steps = ['You place the ' + sd + ' limit order at ' + rs(li) + '.', 'The market is already at a price you accept.', 'It fills at ' + rs(li) + ' or better.'];
        } else {
          st = 'Waits';
          txt = 'The order stays open. It fills only when the price ' + (buy ? 'falls to ' : 'rises to ') + rs(li) + (buy ? ' or lower.' : ' or higher.') + ' It may not execute at all.';
          steps = ['You place the ' + sd + ' limit order at ' + rs(li) + '.', 'Price now is ' + rs(p) + ', which is ' + (buy ? 'above' : 'below') + ' your limit.', 'The order waits in the order book.'];
        }
      } else {
        var hit = buy ? p >= tr : p <= tr;
        var kind = t === 'slm' ? 'a market ' + sd + ' order' : 'a ' + sd + ' limit order at ' + rs(li);
        if (!hit) {
          st = 'Waiting for the trigger';
          txt = 'Nothing is sent to the exchange yet. When the price ' + (buy ? 'rises to ' : 'falls to ') + rs(tr) + ', ' + kind + ' is placed. Price now is ' + rs(p) + ', ' + Math.abs(p - tr) + (buy ? ' below' : ' above') + ' the trigger.';
          steps = ['You place the ' + (t === 'slm' ? 'SL-M' : 'SL') + ' order with trigger ' + rs(tr) + '.', 'It is held by the system until the trigger is reached.', 'Then ' + kind + ' is placed.'];
        } else if (t === 'slm') {
          st = 'Triggered';
          txt = 'The trigger ' + rs(tr) + ' is reached, so a market ' + sd + ' order is sent. It fills at the best available price, which can be worse than ' + rs(tr) + ' in a fast move.';
          steps = ['Price now is ' + rs(p) + ', past your trigger of ' + rs(tr) + '.', 'A market ' + sd + ' order is placed.', 'It fills at the best available price.'];
        } else {
          var can = buy ? p <= li : p >= li;
          st = 'Triggered';
          txt = 'The trigger ' + rs(tr) + ' is reached, so a ' + sd + ' limit order at ' + rs(li) + ' is placed. ' + (can ? 'The price now allows it to fill at ' + rs(li) + ' or better.' : 'Price now (' + rs(p) + ') is ' + (buy ? 'above' : 'below') + ' your limit, so it waits and may not fill.');
          steps = ['Price now is ' + rs(p) + ', past your trigger of ' + rs(tr) + '.', 'A ' + sd + ' limit order at ' + rs(li) + ' is placed.', can ? 'It can fill at ' + rs(li) + ' or better.' : 'It waits and may not execute.'];
        }
        if (hit) hint = 'A stop-loss trigger is normally set on the far side of the price now. Your platform may reject a trigger that is already reached.';
        else if (t === 'sl' && (buy ? li < tr : li > tr)) hint = 'For a ' + sd + ' stop-loss, the limit price is normally ' + (buy ? 'at or above' : 'at or below') + ' the trigger price.';
      }
      out.state.textContent = st; out.title.textContent = T[t]; out.text.textContent = txt; out.hint.textContent = hint;
      out.steps.innerHTML = ''; steps.forEach(function (x) { var l = document.createElement('li'); l.textContent = x; out.steps.appendChild(l); });
    };
    document.addEventListener('chipchange', function (e) { if (e.detail.group === 'ot-type' || e.detail.group === 'ot-side') { show(); reset(); run(); } });
    document.addEventListener('ibchange', function (e) { if (sim.contains(e.target)) run(); });
    show(); reset(); run();
  }
})();
