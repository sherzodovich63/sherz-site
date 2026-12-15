(function () {
  'use strict';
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
  var cur = pick();
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-app]').forEach(function (a) { a.href = CFG.appUrl || 'https://sherz.si'; });
    document.querySelectorAll('[data-mail]').forEach(function (a) { a.textContent = CFG.contactEmail || ''; a.href = 'mailto:' + (CFG.contactEmail || ''); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-l'); apply(cur); }); });
    var mb = document.querySelector('.menu-btn'), nav = document.querySelector('nav.main');
    if (mb && nav) {
      mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
    }
    apply(cur);
    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add('in'); });
    var form = document.getElementById('contactForm');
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
        location.href = 'mailto:' + (CFG.contactEmail || '') + '?subject=' + encodeURIComponent('SHERZ: ' + topic) + '&body=' + encodeURIComponent(msg + '\n\n— ' + name + ' <' + email + '>');
        say('c.mailto', 'ok');
      }
    });
  });
})();
