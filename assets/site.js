(function () {
  'use strict';
  window.__rv = 1;
  var CFG = window.SHERZ_SITE || {}, T = window.SHERZ_T || {}, LANGS = ['en', 'uz', 'ru'];
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function pick() {
    var q = (new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
    if (LANGS.indexOf(q) > -1) return q;
    var s = store('sherz_site_lang'); if (LANGS.indexOf(s) > -1) return s;
    var n = ((navigator.language || 'en') + '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) > -1 ? n : 'en';
  }
  function t(l, k) { return (T[l] && T[l][k]) || (T.en && T.en[k]) || ''; }
  var cur = pick();
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(l, el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) { var a = p.split(':'); if (a[1]) el.setAttribute(a[0].trim(), t(l, a[1].trim())); });
    });
    var d = document.querySelector('meta[name="description"]'), dk = document.documentElement.getAttribute('data-desc');
    if (d && dk) d.setAttribute('content', t(l, dk));
    var tk = document.documentElement.getAttribute('data-title'); if (tk) document.title = t(l, tk);
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === l)); });
    store('sherz_site_lang', l);
  }

  /* scrollspy (home page only): highlights Home / SHERZ SI / Roadmap while scrolling */
  function initSpy() {
    var secs = Array.prototype.slice.call(document.querySelectorAll('[data-spy]')), links = document.querySelectorAll('nav.main [data-nav]');
    if (!secs.length || !links.length) return;
    var ticking = false, now = null;
    function set(id) {
      if (id === now) return; now = id;
      links.forEach(function (a) { var n = a.getAttribute('data-nav'); if (n === id) a.setAttribute('aria-current', 'page'); else if (n === 'home' || n === 'si' || n === 'road') a.removeAttribute('aria-current'); });
    }
    function update() {
      ticking = false;
      var y = window.innerHeight * 0.35, id = 'home';
      secs.forEach(function (s) { if (s.getBoundingClientRect().top <= y) id = s.getAttribute('data-spy'); });
      set(id);
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-app]').forEach(function (a) { a.href = CFG.appUrl || 'https://sherz.si'; });
    document.querySelectorAll('[data-mail]').forEach(function (a) { a.textContent = CFG.contactEmail || ''; a.href = 'mailto:' + (CFG.contactEmail || ''); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-l'); apply(cur); }); });

    var mb = document.querySelector('.menu-btn'), nav = document.querySelector('nav.main');
    if (mb && nav) {
      function closeNav() { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }
      mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    }

    apply(cur); initSpy();

    /* contact page: ?topic=3 preselects the topic (used by the investors link) */
    var form = document.getElementById('contactForm');
    if (form) {
      var tp = parseInt(new URLSearchParams(location.search).get('topic'), 10);
      if (tp >= 1 && tp <= form.elements.topic.options.length) form.elements.topic.selectedIndex = tp - 1;
    }

    /* scroll reveals: fail-safe (content is revealed on sight, on anchor jumps, on fast scrolls, and by CSS .rv-off if this script never runs) */
    var pending = Array.prototype.slice.call(document.querySelectorAll('.reveal')), io = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(el, delay) {
      var i = pending.indexOf(el); if (i < 0) return; pending.splice(i, 1);
      if (io) io.unobserve(el);
      if (delay) { el.style.transitionDelay = delay + 'ms'; setTimeout(function () { el.style.transitionDelay = ''; }, 1500); }
      el.classList.add('in');
    }
    function sweep() { var vh = window.innerHeight; pending.slice().forEach(function (el) { var r = el.getBoundingClientRect(); if (r.bottom < 0 || (r.top < vh - 40 && r.bottom > 40 && r.height > vh * 1.2)) show(el, 0); }); }
    if (reduce || !('IntersectionObserver' in window)) { pending.slice().forEach(function (el) { show(el, 0); }); }
    else {
      io = new IntersectionObserver(function (es) {
        var hit = es.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) { return (Math.round(a.boundingClientRect.top / 40) - Math.round(b.boundingClientRect.top / 40)) || (a.boundingClientRect.left - b.boundingClientRect.left); });
        var step = window.innerWidth <= 600 ? 45 : 70;
        hit.forEach(function (e, i) { show(e.target, Math.min(i, 4) * step); });
      }, { threshold: .12 });
      pending.forEach(function (el) { io.observe(el); });
      var tick = false;
      function req() { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; sweep(); }); } }
      window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
      window.addEventListener('hashchange', req); window.addEventListener('load', function () { req(); setTimeout(sweep, 900); });
    }

    /* accordion: fade fallback where ::details-content is not supported */
    if (!reduce && !(window.CSS && CSS.supports && CSS.supports('selector(::details-content)'))) {
      document.querySelectorAll('details.cap').forEach(function (d) {
        d.addEventListener('toggle', function () { var c = d.querySelector('.cd'); if (d.open && c && c.animate) c.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }); });
      });
    }

    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = document.getElementById('formStatus'), f = new FormData(form);
      var name = String(f.get('name') || '').trim(), email = String(f.get('email') || '').trim(), msg = String(f.get('message') || '').trim();
      function say(k, c) { st.textContent = t(cur, k); st.className = 'status ' + (c || ''); }
      if (f.get('company')) return;
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) return say('c.required', 'err');
      var topicEl = form.elements.topic, topic = topicEl.options[topicEl.selectedIndex].text;
      if (CFG.formEndpoint) {
        say('c.sending');
        fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ name: name, email: email, topic: topic, message: msg }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('c.ok', 'ok'); })
          .catch(function () { say('c.err', 'err'); });
      } else {
        location.href = 'mailto:' + (CFG.contactEmail || '') + '?subject=' + encodeURIComponent('SHERZ CO: ' + topic) + '&body=' + encodeURIComponent(msg + '\n\n— ' + name + ' <' + email + '>');
        say('c.mailto', 'ok');
      }
    });
  });
})();
