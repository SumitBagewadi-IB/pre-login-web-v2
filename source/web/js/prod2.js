/* pages_prod2: filters, bond cash-flow calculator, Stock SIP estimator and price-averaging example, MTF cost estimator and
   eligibility check. No dependencies. Slider and number pairs and chips are wired by site.js; this file only reads them. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n, d) { return n.toLocaleString('en-IN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var rs = function (n, d) { return (n < 0 ? '-' : '') + '₹' + fmt(Math.abs(n), d); };
  var pct = function (n, d) { return fmt(n, d === undefined ? 2 : d) + '%'; };
  var num = function (el) { var v = parseFloat(String(el && el.value || '').replace(/[^0-9.]/g, '')); return isNaN(v) ? 0 : v; };
  var chip = function (g) { var b = $('[data-chips="' + g + '"] [aria-pressed="true"]'); return b ? b.dataset.v : null; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var out = function (root, k, v, cls) {
    var el = $('[data-out=' + k + ']', root); if (!el) return;
    el.textContent = v;
    if (cls !== undefined) { el.classList.remove('ds-pos', 'ds-neg'); if (cls) el.classList.add(cls); }
  };
  var bar = function (root, a, b) {
    var el = $('[data-out=bar]', root); if (!el) return;
    var t = a + b || 1, pa = Math.max(0, Math.min(100, a / t * 100));
    el.children[0].style.width = pa.toFixed(1) + '%'; el.children[1].style.width = (100 - pa).toFixed(1) + '%';
    el.setAttribute('aria-label', Math.round(pa) + '% and ' + Math.round(100 - pa) + '%');
  };
  var watch = function (root, fn) {
    root.addEventListener('ibchange', fn); root.addEventListener('input', fn);
    document.addEventListener('chipchange', function (e) { if ($('[data-chips="' + e.detail.group + '"]', root)) fn(); });
    fn();
  };

  /* ---------- list filter: search + one chip group over [data-p2i] items ---------- */
  $$('[data-p2="filter"]').forEach(function (root) {
    var q = $('[data-p2q]', root), empty = $('[data-p2e]', root), cnt = $('[data-p2n]', root), groups = $$('[data-chips]', root).map(function (g) { return g.dataset.chips; });
    var apply = function () {
      var t = q ? q.value.trim().toLowerCase() : '', n = 0;
      $$('[data-p2i]', root).forEach(function (el) {
        var ok = !t || (el.dataset.text || '').indexOf(t) > -1;
        if (ok) groups.forEach(function (g) { var v = chip(g); if (v && v !== 'all' && (el.dataset.kind || '').split('|').indexOf(v) < 0) ok = false; });
        el.hidden = !ok; if (ok) n++;
      });
      if (cnt) cnt.textContent = n;
      if (empty) empty.hidden = n > 0;
    };
    if (q) q.addEventListener('input', apply);
    document.addEventListener('chipchange', function (e) { if (groups.indexOf(e.detail.group) > -1) apply(); });
    apply();
  });

  /* ---------- bond cash-flow calculator ---------- */
  var bd = $('[data-p2=bond]');
  if (bd) watch(bd, function () {
    var F = num($('#bd-face')), c = num($('#bd-cpn')), y = Math.max(1, Math.round(num($('#bd-yrs')))), p = num($('#bd-px')), f = chip('bd-freq') === '2' ? 2 : 1;
    var price = F * p / 100, cpy = F * c / 100, n = y * f, cp = cpy / f, tot = cpy * y;
    if (!(F > 0) || !(price > 0)) { out(bd, 'msg', 'Enter a face value and a price to see the cash flows.'); return; }
    var pv = function (r) { var s = 0, t; for (t = 1; t <= n; t++) s += cp / Math.pow(1 + r, t); return s + F / Math.pow(1 + r, n); };
    var lo = -0.5, hi = 1, mid, i;
    for (i = 0; i < 80; i++) { mid = (lo + hi) / 2; if (pv(mid) > price) lo = mid; else hi = mid; }
    var ytm = mid * f * 100, cy = cpy / price * 100;
    out(bd, 'pay', rs(price)); out(bd, 'cpy', rs(cpy)); out(bd, 'tot', rs(tot)); out(bd, 'face', rs(F));
    out(bd, 'cy', pct(cy)); out(bd, 'ytm', pct(ytm));
    var gain = tot + F - price;
    out(bd, 'msg', 'You pay ' + rs(price) + ' and get back ' + rs(tot + F) + ' by maturity, in ' + y + (y === 1 ? ' year' : ' years') + '. That is ' + (gain >= 0 ? 'a gain of ' : 'a loss of ') + rs(Math.abs(gain)) + ' before tax and charges. ' +
      (p < 100 ? 'You pay less than the face value, so the yield to maturity is above the coupon.' : p > 100 ? 'You pay more than the face value, so the yield to maturity is below the coupon.' : 'You pay the face value, so the yield equals the coupon.'));
    var rows = '', k, lab;
    for (k = 1; k <= n; k++) {
      lab = f === 1 ? 'Year ' + k : 'Year ' + Math.ceil(k / 2) + (k % 2 ? ', first half' : ', second half');
      rows += '<tr><th scope="row">' + lab + '</th><td>' + rs(cp, 2) + '</td><td>' + (k === n ? rs(F) : '–') + '</td><td>' + rs(cp + (k === n ? F : 0), 2) + '</td></tr>';
    }
    $('[data-out=sched]', bd).innerHTML = rows;
  });

  /* ---------- Stock SIP estimator ---------- */
  var sp = $('[data-p2=sip]');
  if (sp) watch(sp, function () {
    var a0 = num($('#ss-amt')), n = parseInt(chip('ss-freq') || '12', 10), y = Math.max(1, Math.round(num($('#ss-yrs')))), r = num($('#ss-ret')) / 100, st = num($('#ss-step')) / 100;
    var rp = Math.pow(1 + r, 1 / n) - 1, inv = 0, val = 0, cnt = n * y, k, amt = a0, last = 0;
    for (k = 0; k < cnt; k++) {
      if (k > 0 && k % n === 0) amt = amt * (1 + st);
      val = (val + amt) * (1 + rp); inv += amt;
      if (k >= cnt - n) last += amt;
    }
    var gain = val - inv;
    out(sp, 'inv', rs(Math.round(inv))); out(sp, 'val', rs(Math.round(val))); out(sp, 'gain', rs(Math.round(gain)), gain > 0 ? 'ds-pos' : gain < 0 ? 'ds-neg' : '');
    out(sp, 'mult', inv ? fmt(val / inv, 2) + 'x' : '–'); out(sp, 'cnt', fmt(cnt)); out(sp, 'last', rs(Math.round(last)));
    bar(sp, inv, Math.max(0, gain));
    out(sp, 'msg', 'Investing ' + rs(a0) + ' ' + ({ 12: 'every month', 52: 'every week', 250: 'every trading day' }[n]) + (st ? ', raised ' + fmt(st * 100, 0) + '% each year,' : '') + ' for ' + y + (y === 1 ? ' year' : ' years') +
      ' puts in ' + rs(Math.round(inv)) + '. At a steady ' + fmt(r * 100, 1) + '% a year that would grow to about ' + rs(Math.round(val)) + '.');
  });

  /* ---------- price-averaging example ---------- */
  var rc = $('[data-p2=rca]');
  if (rc) {
    var prices = [100, 90, 80, 95, 110, 105], months = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'];
    watch(rc, function () {
      var amtMode = chip('rc-mode') !== 'qty', inv = 0, sh = 0, rows = '', i, a, q;
      for (i = 0; i < prices.length; i++) {
        a = amtMode ? 5000 : 50 * prices[i]; q = a / prices[i]; inv += a; sh += q;
        rows += '<tr><th scope="row">' + months[i] + '</th><td>' + rs(prices[i]) + '</td><td>' + rs(a) + '</td><td>' + fmt(q, 2) + '</td></tr>';
      }
      var pavg = prices.reduce(function (x, y) { return x + y; }, 0) / prices.length, avg = inv / sh;
      $('[data-out=rows]', rc).innerHTML = rows;
      out(rc, 'rule', amtMode ? 'Amount based: you invest ₹5,000 every month. The shares you get change with the price.' : 'Quantity based: you buy 50 shares every month. The amount you pay changes with the price.');
      out(rc, 'inv', rs(inv)); out(rc, 'sh', fmt(sh, 2)); out(rc, 'avg', rs(avg, 2)); out(rc, 'pavg', rs(pavg, 2));
      out(rc, 'msg', amtMode ? 'Your average cost is ' + rs(pavg - avg, 2) + ' a share below the plain average of the prices, because the fixed amount bought more shares when the price was low.' : 'Your average cost equals the plain average of the prices, because you buy the same number of shares every time.');
    });
  }

  /* ---------- MTF estimator ---------- */
  var mt = $('[data-p2=mtf]');
  if (mt) watch(mt, function () {
    var V = num($('#mt-val')), m = Math.min(100, Math.max(25, num($('#mt-mar')))), d = Math.max(1, num($('#mt-days'))), mv = num($('#mt-mv')) / 100, up = chip('mt-dir') !== 'down';
    var pay = V * m / 100, fund = V - pay, ipd = fund * 0.14 / 365, intr = ipd * d, be = V ? intr / V * 100 : 0;
    out(mt, 'pay', rs(Math.round(pay))); out(mt, 'fund', rs(Math.round(fund))); out(mt, 'lev', pay ? fmt(V / pay, 1) + 'x' : '–');
    out(mt, 'ipd', rs(ipd, 2)); out(mt, 'int', rs(intr, 2)); out(mt, 'be', fund ? 'A rise of ' + pct(be) : 'None, no loan');
    bar(mt, pay, fund);
    var pl = V * mv * (up ? 1 : -1), net = pl - intr, ror = pay ? net / pay * 100 : 0, full = mv * 100 * (up ? 1 : -1);
    out(mt, 'scen', 'If the price ' + (up ? 'rises ' : 'falls ') + fmt(mv * 100, 0) + '%');
    out(mt, 'pl', rs(Math.round(pl)), pl > 0 ? 'ds-pos' : pl < 0 ? 'ds-neg' : '');
    out(mt, 'net', rs(Math.round(net)), net > 0 ? 'ds-pos' : net < 0 ? 'ds-neg' : '');
    out(mt, 'ror', (ror > 0 ? '+' : '') + pct(ror, 1), ror > 0 ? 'ds-pos' : ror < 0 ? 'ds-neg' : '');
    out(mt, 'full', (full > 0 ? '+' : '') + pct(full, 1) + ' on your money', full > 0 ? 'ds-pos' : full < 0 ? 'ds-neg' : '');
    out(mt, 'msg', m >= 100 ? 'At 100% margin you pay the full value, so nothing is borrowed and no interest is charged.' :
      (up ? 'A ' + fmt(mv * 100, 0) + '% rise gives ' + rs(Math.round(pl)) + ' on the shares, and interest takes ' + rs(Math.round(intr)) + '. ' : 'A ' + fmt(mv * 100, 0) + '% fall costs ' + rs(Math.round(-pl)) + ' on the shares, and interest adds ' + rs(Math.round(intr)) + '. ') +
      'Your return on the ' + rs(Math.round(pay)) + ' you put in is ' + (ror > 0 ? '+' : '') + pct(ror, 1) + ', against ' + (full > 0 ? '+' : '') + pct(full, 1) + ' if you had paid in full.');
  });

  /* ---------- MTF eligibility check (real snapshot, js/tools-ss-data.js) ---------- */
  var el = $('[data-p2=elig]');
  if (el && window.IB_SS) {
    var rows = window.IB_SS.rows, list = $('[data-p2-list]', el), more = $('[data-p2-more]', el), q = $('[data-p2q]', el), empty = $('[data-p2e]', el), cnt = $('[data-p2n]', el), shown = 8, CAPS = ['Large cap', 'Mid cap', 'Small cap'];
    var yes = rows.filter(function (r) { return r[11]; }).length;
    out(el, 'elcount', fmt(yes) + ' of ' + fmt(rows.length) + ' stocks in the snapshot are MTF eligible.'); out(el, 'asof', window.IB_SS.asof);
    var run = function (reset) {
      if (reset) shown = 8;
      var t = q.value.trim().toLowerCase(), st = chip('el-st'), cp = chip('el-cap');
      var hit = rows.filter(function (r) {
        if (t && (r[0] + ' ' + r[1]).toLowerCase().indexOf(t) < 0) return false;
        if (st === 'yes' && !r[11]) return false; if (st === 'no' && r[11]) return false;
        if (cp && cp !== 'all' && String(r[4]) !== cp) return false;
        return true;
      });
      cnt.textContent = fmt(hit.length);
      list.innerHTML = hit.slice(0, shown).map(function (r) {
        return '<li><a href="stock-' + esc(r[2]) + '.html"><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + ' · NSE · ' + esc(r[3]) + '</small></a><span class="ds-tag hm">' + CAPS[r[4]] + '</span>' +
          '<span class="ds-tag' + (r[11] ? ' on' : '') + '">' + (r[11] ? 'MTF eligible' : 'Not on MTF list') + '</span></li>';
      }).join('');
      empty.hidden = hit.length > 0; list.hidden = !hit.length;
      more.hidden = hit.length <= shown; more.textContent = 'Show more (' + fmt(hit.length - shown) + ' left)';
    };
    q.addEventListener('input', function () { run(true); });
    document.addEventListener('chipchange', function (e) { if (e.detail.group === 'el-st' || e.detail.group === 'el-cap') run(true); });
    more.addEventListener('click', function () { shown += 8; run(false); });
    run(true);
  }
})();
