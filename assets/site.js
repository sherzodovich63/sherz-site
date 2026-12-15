(function () {
  'use strict';
  window.SHERZ_SITE_VER = '20261215';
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

  /* ---- detail dialog (capabilities + roadmap) ---- */
  var modal, lastFocus = null, openKey = null, openStage = null, openIco = '';
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sec(h, p) { return p ? '<div class="sec"><h4>' + esc(h) + '</h4><p>' + esc(p) + '</p></div>' : ''; }
  function renderModal() {
    if (!modal || !openKey) return;
    var l = cur, k = openKey, isCap = /^k\d$/.test(k), html;
    if (isCap) {
      html = '<div class="m-top">' + openIco + '<h3 id="mTitle">' + esc(t(l, k + '.t')) + '</h3></div>' +
        '<p class="sub" style="margin:8px 0 0;font-size:16px">' + esc(t(l, k + '.p')) + '</p>' +
        sec(t(l, 'm.how'), t(l, k + '.how')) + sec(t(l, 'm.safe'), t(l, k + '.safe')) + sec(t(l, 'm.fit'), t(l, k + '.fit'));
    } else {
      html = '<span class="tag stage" style="' + '">' + esc(t(l, 'road.' + openStage)) + '</span>' +
        '<h3 id="mTitle">' + esc(t(l, k)) + '</h3>' +
        sec(t(l, 'm.what'), t(l, k + '.a')) + sec(t(l, 'm.approach'), t(l, k + '.b'));
    }
    modal.querySelector('.body').innerHTML = html;
    var x = modal.querySelector('.x'); x.setAttribute('aria-label', t(l, 'm.close'));
    var tg = modal.querySelector('.tag.stage'); if (tg) tg.className = 'tag stage ' + openStage + 'tag';
    if (tg && openStage === 'now') { tg.style.background = 'var(--acc)'; tg.style.color = '#000'; tg.style.borderColor = 'var(--acc)'; }
  }
  function buildModal() {
    modal = document.createElement('div'); modal.className = 'modal'; modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = '<div class="backdrop" data-close></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="mTitle" tabindex="-1"><button type="button" class="x" data-close>✕</button><div class="body"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(); });
  }
  function openModal(el) {
    if (!modal) buildModal();
    lastFocus = el; openKey = el.getAttribute('data-detail'); openStage = el.getAttribute('data-stage');
    var ic = el.querySelector('.ico'); openIco = ic ? ic.outerHTML : '';
    renderModal();
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    modal.querySelector('.panel').scrollTop = 0;
    setTimeout(function () {
  window.SHERZ_SITE_VER = '20261215'; modal.querySelector('.x').focus(); }, 30);
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); openKey = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    var open = modal && modal.classList.contains('open');
    if (open) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        var f = modal.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])'), panel = modal.querySelector('.panel');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    var el = e.target.closest && e.target.closest('[data-detail]');
    if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(el); }
  });
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-detail]'); if (el && !(modal && modal.contains(el))) openModal(el); });

  /* ---- scrollspy (home page) ---- */
  function initSpy() {
    var secs = Array.prototype.slice.call(document.querySelectorAll('[data-spy]')), links = document.querySelectorAll('nav.main [data-nav]');
    if (!secs.length || !links.length) return;
    var ticking = false, curSpy = null;
    function set(id) {
      if (id === curSpy) return; curSpy = id;
      links.forEach(function (a) { if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    }
    function update() {
      ticking = false;
      var y = window.innerHeight * 0.35, id = 'home', atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd) id = secs[secs.length - 1].getAttribute('data-spy');
      else secs.forEach(function (s) { if (s.getBoundingClientRect().top <= y) id = s.getAttribute('data-spy'); });
      set(id);
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req); window.addEventListener('hashchange', req);
    update();
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-app]').forEach(function (a) { a.href = CFG.appUrl || 'https://sherz.si'; });
    document.querySelectorAll('[data-mail]').forEach(function (a) { a.textContent = CFG.contactEmail || ''; a.href = 'mailto:' + (CFG.contactEmail || ''); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-l'); apply(cur); renderModal(); }); });
    var mb = document.querySelector('.menu-btn'), nav = document.querySelector('nav.main');
    if (mb && nav) {
      mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
    }
    apply(cur); initSpy();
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
          .catch(function () {
  window.SHERZ_SITE_VER = '20261215'; say('c.err', 'err'); });
      } else {
        location.href = 'mailto:' + (CFG.contactEmail || '') + '?subject=' + encodeURIComponent('SHERZ: ' + topic) + '&body=' + encodeURIComponent(msg + '\n\n— ' + name + ' <' + email + '>');
        say('c.mailto', 'ok');
      }
    });
  });
})();
