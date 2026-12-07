// Hugh Do – tương tác phía trình duyệt
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Sáng / tối ----------
  function syncToggles() {
    var t = root.dataset.theme || 'light';
    document.querySelectorAll('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)); });
  }
  document.querySelectorAll('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      root.dataset.theme = b.dataset.themeSet;
      try { localStorage.setItem('hd-theme', b.dataset.themeSet); } catch (e) {}
      syncToggles();
    });
  });
  syncToggles();
  // Công tắc Sakuga: bật = tối
  var themeSw = document.querySelectorAll('sakuga-toggle[data-theme-toggle]');
  function syncSw() { themeSw.forEach(function (t) { t.toggleAttribute('checked', root.dataset.theme === 'dark'); }); }
  themeSw.forEach(function (t) {
    t.addEventListener('change', function () {
      root.dataset.theme = t.hasAttribute('checked') ? 'dark' : 'light';
      try { localStorage.setItem('hd-theme', root.dataset.theme); } catch (e) {}
      syncSw(); syncToggles();
      if (window.hdTint) window.hdTint();
    });
  });
  syncSw();

  // ---------- Trang chủ (desktop): con trỏ vẽ chữ H ----------
  var art = document.getElementById('art');
  if (art) {
    var pts = [[84,305],[84,189],[153,150.2],[153,273.5],[326,273.5],[326,205.2],[394,243.5],[394,366.5],[326,404.8],[326,336.5],[153,336.5],[153,459.8],[84,421],[84,305]];
    var seg = [], total = 0;
    for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]); seg.push(l); total += l; }
    var gH = document.getElementById('art-h'), gD = document.getElementById('art-d'), stroke = document.getElementById('art-path'),
        marks = document.getElementById('art-marks'), cur = document.getElementById('art-cursor'), raf = 0;
    var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
    function frame(p, mo, sp) {
      var left = p * total, k = 0;
      while (k < seg.length - 1 && left > seg[k]) { left -= seg[k]; k++; }
      var f = seg[k] ? Math.min(1, left / seg[k]) : 0;
      var x = pts[k][0] + (pts[k+1][0] - pts[k][0]) * f, y = pts[k][1] + (pts[k+1][1] - pts[k][1]) * f;
      cur.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      stroke.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      marks.setAttribute('opacity', mo.toFixed(3));
      gH.setAttribute('transform', 'translate(' + (-46 * sp).toFixed(2) + ' ' + (26 * sp).toFixed(2) + ')');
      gD.setAttribute('transform', 'translate(' + (46 * sp).toFixed(2) + ' ' + (-26 * sp).toFixed(2) + ')');
      var wasDone = art.parentNode.classList.contains('done');
      art.parentNode.classList.toggle('done', sp > 0.4);
      if (sp > 0.4 && !wasDone && sp < 1 && window.hdImpact) window.hdImpact(art.parentNode);
    }
    function play() {
      cancelAnimationFrame(raf);
      if (reduce) { frame(1, 1, 1); return; }
      var t0 = performance.now();
      (function tick(now) {
        var e = now - t0, t = clamp((e - 400) / 5200);
        var ease = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        var s = clamp((e - 6000) / 1800);
        frame(.15 * ease + .85 * t, clamp((e - 5700) / 500), 1 - Math.pow(1 - s, 4));
        if (e < 7800) raf = requestAnimationFrame(tick);
      })(t0);
    }
    frame(0, 0, 0);
    cur.addEventListener('click', play);
    cur.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
    // Chỉ chạy khi phần art đang hiển thị (desktop)
    if (getComputedStyle(art.parentNode).display !== 'none') play(); else frame(1, 1, 1);
  }

  // ---------- Trang chủ (mobile): con trỏ đi qua các mục nav ----------
  var heroNav = document.querySelector('.hero-nav');
  var navCur = heroNav && heroNav.querySelector('.nav-cursor');
  if (navCur && getComputedStyle(navCur).display !== 'none') {
    var links = heroNav.querySelectorAll('a'), timers = [];
    function moveTo(n) {
      var a = links[n]; if (!a) return;
      navCur.style.left = (a.offsetLeft + a.offsetWidth + 10) + 'px';
      navCur.style.top = (a.offsetTop + 14) + 'px';
      navCur.style.opacity = 1;
    }
    function tour() {
      timers.forEach(clearTimeout); timers = [];
      moveTo(0);
      if (reduce) return;
      [1, 2, 3, 0].forEach(function (n, k) { timers.push(setTimeout(function () { moveTo(n); }, 900 + k * 1000)); });
    }
    links.forEach(function (a, n) {
      a.addEventListener('pointerenter', function () { timers.forEach(clearTimeout); moveTo(n); });
      a.addEventListener('touchstart', function () { timers.forEach(clearTimeout); moveTo(n); }, { passive: true });
    });
    navCur.addEventListener('click', tour);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(tour);
    addEventListener('resize', function () { moveTo(0); });
  }

  // ---------- Trang chủ (mobile): chip chọn chuyên mục ----------
  var tabs = document.querySelector('.cat-tabs');
  if (tabs) {
    var wrapTabs = tabs.parentNode, tabBtns = tabs.querySelectorAll('[data-tab]');
    var showTab = function (slug) {
      tabBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === slug)); });
      wrapTabs.querySelectorAll('[data-group]').forEach(function (g) { g.classList.toggle('on', g.dataset.group === slug); });
    };
    tabBtns.forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab); }); });
    tabs.hidden = false; wrapTabs.classList.add('tabs-on');
    if (tabBtns[0]) showTab(tabBtns[0].dataset.tab);
  }

  // ---------- Mobile: nút menu mở bảng điều hướng, tìm kiếm, sáng/tối ----------
  var mMenu = document.getElementById('m-menu'), mBtn = document.querySelector('.menu-toggle');
  if (mMenu && mBtn) {
    var openMenu = function () {
      mMenu.hidden = false; mMenu.classList.add('open'); mBtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-open');
      var c = mMenu.querySelector('.m-btn'); if (c) c.focus();
    };
    var closeMenu = function () {
      mMenu.classList.remove('open'); mMenu.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); mBtn.focus();
    };
    mBtn.addEventListener('click', openMenu);
    mMenu.querySelectorAll('[data-menu-close]').forEach(function (b) { b.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mMenu.classList.contains('open')) closeMenu(); });
    addEventListener('resize', function () { if (innerWidth > 767 && mMenu.classList.contains('open')) closeMenu(); });
  }

  // ---------- Header bám đỉnh: cuộn xuống (vuốt lên) thì ẩn, cuộn ngược lên (vuốt xuống) thì hiện ----------
  (function () { // phạm vi riêng: tránh trùng tên biến với phần thanh tiến độ đọc bên dưới
  var hdr = document.querySelector('.site-header, .home-bar');
  if (!hdr) return;
  {
    var root = document.documentElement;
    var ph = document.createElement('div'); ph.className = 'hdr-ph'; ph.setAttribute('aria-hidden', 'true');
    hdr.parentNode.insertBefore(ph, hdr);
    var lastY = scrollY, docked = false, shown = false, ticking = false, TH = 8;
    var setShown = function (v) {
      if (shown === v) return; shown = v;
      hdr.classList.toggle('show', v); root.classList.toggle('hdr-show', v);
      if (v) root.style.setProperty('--hh', hdr.offsetHeight + 'px');
    };
    var dock = function () {
      ph.style.height = hdr.offsetHeight + 'px';
      hdr.style.transition = 'none'; hdr.classList.add('docked'); void hdr.offsetWidth; hdr.style.transition = '';
      docked = true;
    };
    var undock = function () {
      hdr.style.transition = 'none'; hdr.classList.remove('docked', 'show'); void hdr.offsetWidth; hdr.style.transition = '';
      ph.style.height = ''; docked = false; shown = false; root.classList.remove('hdr-show');
    };
    var update = function () {
      ticking = false;
      if (document.body.classList.contains('menu-open')) return;
      var y = Math.max(0, scrollY), top = ph.offsetTop;
      if (docked && y <= top) undock();
      else if (!docked && y > top + hdr.offsetHeight + 40) dock();
      var dy = y - lastY;
      if (Math.abs(dy) < TH) return;
      if (docked) setShown(dy < 0);
      lastY = y;
    };
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    hdr.addEventListener('focusin', function () { if (docked) setShown(true); });
  }
  })();

  // ---------- Lưu trữ: lọc chuyên mục ----------
  var chips = document.querySelectorAll('.chip[data-filter]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.dataset.filter;
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
      document.querySelectorAll('.year-group').forEach(function (g) {
        var shown = 0;
        g.querySelectorAll('.post-row').forEach(function (r) { var ok = f === 'all' || r.dataset.cat === f; r.hidden = !ok; if (ok) shown++; });
        g.hidden = !shown;
      });
    });
  });

  // ---------- Tìm kiếm ----------
  function fold(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // Tô đỏ các từ khoá, so khớp không phân biệt dấu nhưng giữ nguyên chữ gốc
  function highlight(text, terms) {
    var map = [], norm = '';
    for (var i = 0; i < text.length; i++) { var f = fold(text[i]); for (var j = 0; j < f.length; j++) { norm += f[j]; map.push(i); } }
    var hit = new Array(text.length).fill(false);
    terms.forEach(function (t) {
      var from = 0, k;
      while ((k = norm.indexOf(t, from)) !== -1) { for (var m = k; m < k + t.length; m++) hit[map[m]] = true; from = k + t.length; }
    });
    var out = '', open = false;
    for (var n = 0; n < text.length; n++) {
      if (hit[n] && !open) { out += '<mark>'; open = true; }
      if (!hit[n] && open) { out += '</mark>'; open = false; }
      out += esc(text[n]);
    }
    return out + (open ? '</mark>' : '');
  }
  function snippet(body, terms) {
    var nb = fold(body), at = -1;
    terms.forEach(function (t) { var k = nb.indexOf(t); if (k !== -1 && (at === -1 || k < at)) at = k; });
    if (at < 0) return '';
    var s = Math.max(0, at - 60), e = Math.min(body.length, at + 140);
    return (s > 0 ? '…' : '') + body.slice(s, e).trim() + (e < body.length ? '…' : '');
  }
  var big = document.getElementById('q-big');
  if (big) {
    var results = document.getElementById('search-results'), status = document.getElementById('search-status'), empty = document.getElementById('search-empty'), index = null;
    var q0 = new URLSearchParams(location.search).get('q') || '';
    big.value = q0;
    document.querySelectorAll('input[name="q"]').forEach(function (i) { i.value = q0; });
    function run() {
      var q = big.value.trim();
      var url = q ? '?q=' + encodeURIComponent(q) : location.pathname;
      history.replaceState(null, '', url);
      if (!index) return;
      if (!q) { results.innerHTML = ''; empty.hidden = true; status.textContent = index.length + ' bài viết. Gõ để tìm.'; return; }
      var terms = fold(q).split(/\s+/).filter(Boolean);
      var found = index.map(function (p) {
        var t = fold(p.t), hay = t + ' ' + fold(p.c + ' ' + p.k + ' ' + p.e) + ' ' + fold(p.b);
        if (!terms.every(function (x) { return hay.indexOf(x) !== -1; })) return null;
        var score = terms.reduce(function (s, x) { return s + (t.indexOf(x) !== -1 ? 10 : 0) + (fold(p.e).indexOf(x) !== -1 ? 3 : 0) + 1; }, 0);
        return { p: p, score: score };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });
      status.textContent = found.length ? found.length + ' kết quả cho “' + q + '”' : '';
      empty.hidden = !!found.length;
      results.innerHTML = found.map(function (r) {
        var p = r.p, ex = snippet(p.e, terms) || snippet(p.b, terms) || p.e;
        return '<a class="post-row" href="' + p.u + '"><span class="t"><span class="title">' + highlight(p.t, terms) + '</span><span class="ex">' + highlight(ex, terms) + '</span></span><span class="cat">' + esc(p.c) + '</span><span class="date">' + p.d + '</span></a>';
      }).join('') + (found.length ? '<div class="list-end"></div>' : '');
    }
    big.form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    big.addEventListener('input', run);
    fetch('/search-index.json').then(function (r) { return r.json(); }).then(function (d) { index = d; run(); });
  }

  // ---------- Bài viết: thanh tiến trình đọc ----------
  var bar = document.querySelector('.read-progress'), prose = document.querySelector('.prose');
  if (bar && prose) {
    var fill = bar.firstElementChild, ticking = false;
    // Chỉ hiện khi đã cuộn qua ảnh bìa (bài không có ảnh bìa thì tính theo phần tiêu đề)
    var gate = document.querySelector('.post-cover') || document.querySelector('.post-head');
    var update = function () {
      ticking = false;
      var r = prose.getBoundingClientRect(), vh = innerHeight;
      // 0% khi đầu bài vào màn hình, 100% khi cuối bài chạm đáy màn hình
      var start = r.top + scrollY - vh * 0.3, end = r.bottom + scrollY - vh;
      var p = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
      fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      bar.classList.toggle('on', gate.getBoundingClientRect().bottom <= 0);
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    addEventListener('load', update);
    update();
  }

  // ---------- Bài viết: sao chép liên kết, mục lục đang đọc ----------
  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () { b.classList.add('done'); setTimeout(function () { b.classList.remove('done'); }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href.split('#')[0]).then(done, done); else done();
    });
  });
  var tocBox = document.querySelector('[data-toc]');
  if (tocBox) {
    var mq = matchMedia('(min-width: 768px)');
    var syncToc = function () { if (mq.matches) tocBox.open = true; else tocBox.open = false; };
    syncToc();
    if (mq.addEventListener) mq.addEventListener('change', syncToc);
    tocBox.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (!mq.matches) tocBox.open = false; }); });
  }
  var tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[decodeURIComponent(a.hash.slice(1))] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { tocLinks.forEach(function (a) { a.classList.remove('active'); }); var a = byId[en.target.id]; if (a) a.classList.add('active'); }
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
  }
  // ---------- Sakuga VFX: hiệu ứng anime cho các thao tác sẵn có ----------
  var FX = window.SakugaFX;
  if (FX) {
    root.classList.add('has-sakuga');
    var tint = function () {
      var d = root.dataset.theme === 'dark', P = FX.P;
      P.fill = d ? '#1F1C17' : '#FFF9E8'; P.shade = d ? '#5A2420' : '#F3B9B2';
      P.line = d ? '#F2E8CC' : '#0A0A0A'; P.ink = P.line; P.accent = '#D92D20';
      P.sfx = ['#D92D20', d ? '#F2E8CC' : '#0A0A0A'];
    };
    tint();
    window.hdTint = tint;
    var near = function (el) { return FX.at(el); };
    // nhấn nhẹ: vệt, cụm khói
    var tap = function (el, word) {
      var c = near(el);
      FX.ticks(c.x + c.w / 2 + 4, c.y - c.h / 2 - 2, { dir: -0.8 });
      FX.puff(c.x - c.w / 2, c.y + c.h / 2, { n: 4, size: 8, vx: -22, vy: -10, life: 0.6 });
      if (word) FX.sfx(word, c.x + c.w * 0.15, c.y + (c.y - scrollY < 120 ? c.h / 2 + 38 : -c.h / 2 - 34), { size: 70, rot: -0.12 });
    };
    // cú đánh mạnh: nổ, mảnh vỡ, ドン!
    window.hdImpact = function (el) {
      var c = near(el);
      FX.burst(c.x, c.y, { r: Math.min(140, Math.max(c.w, c.h) * 0.45), spikes: 13, life: 0.4 });
      FX.shards(c.x, c.y, { n: 10, speed: 260 });
      FX.lines(c.x - c.w / 2, c.y, { n: 8, dir: Math.PI, len: 60, spread: c.h / 3 });
      FX.sfx('don', c.x + c.w * 0.18, c.y - c.h * 0.32, { size: 150, life: 1.1 });
    };
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.addEventListener('click', function () { tint(); tap(b, 'kachi'); });
    });
    document.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = near(b);
        FX.lines(c.x - c.w / 2 - 4, c.y, { n: 5, dir: Math.PI, len: 34, spread: c.h / 3, life: 0.28 });
        FX.ticks(c.x + c.w / 2, c.y - c.h / 2, { dir: -0.7 });
        FX.puff(c.x + c.w / 2 + 6, c.y + c.h / 2, { n: 3, size: 7, vx: 18, life: 0.5 });
      });
    });
    document.querySelectorAll('.btn, .share-btn, .cat-tabs [data-tab]').forEach(function (b) {
      b.addEventListener('pointerdown', function () { tap(b); });
    });
    document.querySelectorAll('.hero-nav a, .top-nav a').forEach(function (a) {
      a.addEventListener('pointerdown', function () { var c = near(a); FX.ticks(c.x + c.w / 2, c.y - c.h / 2, { dir: -0.6, r: 10 }); });
    });
    document.querySelectorAll('.toc a').forEach(function (a) {
      a.addEventListener('click', function () { var c = near(a); FX.lines(c.x - c.w / 2 - 6, c.y, { n: 4, dir: Math.PI, len: 30, spread: 6, life: 0.25 }); });
    });
    // gõ phím: bụi bay lên ở chỗ con trỏ
    var meter = document.createElement('canvas').getContext('2d');
    document.querySelectorAll('input[type="search"]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var b = inp.getBoundingClientRect(), cs = getComputedStyle(inp);
        meter.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        var w = meter.measureText(inp.value.slice(0, inp.selectionStart == null ? inp.value.length : inp.selectionStart)).width;
        var x = b.left + scrollX + parseFloat(cs.paddingLeft) + Math.min(w, b.width - parseFloat(cs.paddingLeft) - 12);
        FX.puff(x, b.top + scrollY + b.height * 0.7, { n: 3, size: 6, vx: FX.rnd(-14, 14), vy: -16, life: 0.5 });
        if (Math.random() < 0.25) FX.shards(x, b.top + scrollY + b.height * 0.6, { n: 2, size: 3, speed: 120 });
      });
    });
    // sao chép liên kết: toast ズザッ
    var toast = document.querySelector('sakuga-toast');
    if (toast) document.querySelectorAll('[data-copy-link]').forEach(function (b) {
      b.addEventListener('click', function () { setTimeout(function () { toast.show('Đã sao chép!'); }, 60); });
    });
    // đọc hết bài: ドン!
    var barEl = document.querySelector('.read-progress span'), ended = false;
    if (barEl) addEventListener('scroll', function () {
      var m = /scaleX\(([\d.]+)\)/.exec(barEl.style.transform || ''), v = m ? +m[1] : 0;
      if (v >= 0.999 && !ended) { ended = true; var c = FX.at(barEl.parentNode); FX.sfx('don', c.x + c.w / 2 - 110, c.y + 70, { size: 120 }); FX.lines(c.x + c.w / 2 - 20, c.y + 4, { n: 6, dir: Math.PI, len: 80, spread: 2 }); }
      else if (v < 0.95) ended = false;
    }, { passive: true });
  }
})();
