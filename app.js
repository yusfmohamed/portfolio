/* Youssef Mohamed — portfolio. One script: router, menu, theme, filter, lightbox.
   Replaces BOTH old app.js and theme.js. */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var views = {};
  Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) { views[v.id.slice(5)] = v; });

  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-btn');
  var first = true;

  /* ───── theme ───── */
  var themeBtn = document.getElementById('theme');
  function setTheme(t, persist) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#0e0e0e' : '#ececec');
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    if (persist) { try { localStorage.setItem('ym-theme', t); } catch (e) {} }
  }
  setTheme(root.getAttribute('data-theme') || 'light', false);
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });

  /* ───── menu (phones) ───── */
  function setMenu(open) {
    menu.hidden = !open;
    body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  document.getElementById('menu-close').addEventListener('click', function () { setMenu(false); });

  /* ───── typed page titles ───── */
  var typeRun = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function typeTitle(h) {
    var run = ++typeRun;
    var text = h.getAttribute('data-type') || h.textContent.trim();
    h.setAttribute('data-type', text);
    h.setAttribute('aria-label', text);
    if (reduce) return;
    var done = document.createElement('span');
    var rest = document.createElement('span');   // hidden, keeps the layout still
    done.className = 'typed'; rest.className = 'untyped';
    done.setAttribute('aria-hidden', 'true'); rest.setAttribute('aria-hidden', 'true');
    h.textContent = '';
    h.appendChild(done); h.appendChild(rest);
    var n = 0;
    (function tick() {
      if (run !== typeRun) return;
      done.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      if (n++ < text.length) setTimeout(tick, n === 1 ? 250 : 70);
    })();
  }

  /* ───── images: placeholder until loaded, then fade in ───── */
  function ready(img) {
    img.classList.add('loaded');
    var fig = img.closest('.fig');
    if (fig) fig.classList.add('done');
  }
  ['load', 'error'].forEach(function (type) {
    document.addEventListener(type, function (e) { if (e.target.tagName === 'IMG') ready(e.target); }, true);
  });
  Array.prototype.forEach.call(document.images, function (img) {
    if (img.complete && img.getAttribute('src')) ready(img);
  });

  /* ───── router ───── */
  function slug() {
    var h = (location.hash || '').replace(/^#\/?/, '').replace(/\/$/, '');
    return views[h] ? h : 'home';
  }

  function route() {
    var s = slug();
    var view = views[s];
    Object.keys(views).forEach(function (k) { views[k].classList.toggle('is-active', views[k] === view); });
    document.title = view.getAttribute('data-title') + (s === 'home' ? '' : ' — Youssef Mohamed');

    var key = (s === 'home' || s === 'about' || s === 'contact') ? s : 'work';
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    body.classList.toggle('dev', s === 'dev');
    setMenu(false);
    closeLightbox(true);
    window.scrollTo(0, 0);
    typeRun++;
    var title = view.querySelector('h1[data-type]');
    if (title) typeTitle(title);
    if (!first) { var h1 = view.querySelector('h1'); if (h1) h1.focus({ preventScroll: true }); }
    first = false;
  }
  window.addEventListener('hashchange', route);

  /* ───── "scroll to" buttons (Seniors: front → back) ───── */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-scroll]');
    if (!b) return;
    var t = document.getElementById(b.getAttribute('data-scroll'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ───── work filter ───── */
  var chips = document.querySelectorAll('.chip');
  var wraps = document.querySelectorAll('.tile-wrap');
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      Array.prototype.forEach.call(chips, function (c) {
        c.classList.toggle('is-on', c === chip);
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      Array.prototype.forEach.call(wraps, function (w) {
        w.hidden = !(f === 'all' || w.getAttribute('data-tab') === f);
      });
    });
  });

  /* ───── lightbox ───── */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var lbCount = document.getElementById('lb-count');
  var items = [], idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + items.length) % items.length;
    var a = items[idx];
    lbImg.alt = a.getAttribute('data-caption') || '';
    var src = a.getAttribute('href');
    if (lbImg.getAttribute('src') !== src) {
      lbImg.parentElement.classList.add('loading');
      lbImg.onload = lbImg.onerror = function () { lbImg.parentElement.classList.remove('loading'); };
      lbImg.src = src;
    }
    if (items.length > 1) [1, -1].forEach(function (d) {   // fetch neighbours early
      new Image().src = items[(idx + d + items.length) % items.length].getAttribute('href');
    });
    lbCap.textContent = a.getAttribute('data-caption') || '';
    lbCount.textContent = (idx + 1) + ' / ' + items.length;
  }
  function openLightbox(a) {
    items = Array.prototype.slice.call(a.closest('.view').querySelectorAll('a.lb'));
    lastFocus = a;
    lb.classList.toggle('lb-single', items.length < 2);
    lb.hidden = false;
    body.classList.add('lb-open');
    show(items.indexOf(a));
    lb.querySelector('.lb-close').focus();
  }
  function closeLightbox(silent) {
    if (lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute('src');
    body.classList.remove('lb-open');
    if (!silent && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.lb');
    if (a) { e.preventDefault(); openLightbox(a); return; }
    if (e.target === lb || e.target.classList.contains('lb-stage')) closeLightbox();
  });
  lb.querySelector('.lb-close').addEventListener('click', function () { closeLightbox(); });
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) closeLightbox(); else setMenu(false); return; }
    if (lb.hidden) return;
    if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null || items.length < 2) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  }, { passive: true });

  /* ───── reveal on scroll ───── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('in'); });
  }

  /* start loading pictures well before they scroll into view */
  if ('IntersectionObserver' in window) {
    var early = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.loading = 'eager'; early.unobserve(en.target); }
      });
    }, { rootMargin: '1200px 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('img[loading="lazy"]'), function (img) { early.observe(img); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  route();
})();