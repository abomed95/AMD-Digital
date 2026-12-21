// AMD Digital — progressive enhancement. Every page is fully usable without this file.
(function () {
  'use strict';
  var doc = document.documentElement;
  var body = document.body;
  doc.classList.add('js');

  // ------------------------------------------------------------ header state
  var header = document.querySelector('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------ mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('[data-mobile-menu]');
  function setMenu(open) {
    if (!toggle || !menu) return;
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel : toggle.dataset.openLabel);
    if (open) { var first = menu.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1180) setMenu(false); });
  }

  // ------------------------------------------------------------ services dropdown (keyboard & touch)
  var sub = document.querySelector('[data-sub]');
  if (sub) {
    var subBtn = sub.querySelector('.sub-toggle');
    // is-open: opened by click/tap. is-closed: forced shut (Escape or toggle) even while hovered/focused.
    var resetSub = function () { sub.classList.remove('is-open', 'is-closed'); subBtn.setAttribute('aria-expanded', 'false'); };
    subBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !sub.classList.contains('is-open');
      sub.classList.toggle('is-open', open);
      sub.classList.toggle('is-closed', !open);
      subBtn.setAttribute('aria-expanded', String(open));
    });
    sub.addEventListener('mouseleave', resetSub);
    document.addEventListener('click', function (e) { if (!sub.contains(e.target)) resetSub(); });
    sub.addEventListener('focusout', function (e) { if (!sub.contains(e.relatedTarget)) resetSub(); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    if (sub && sub.contains(document.activeElement)) {
      sub.classList.remove('is-open'); sub.classList.add('is-closed');
      sub.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
      sub.querySelector('.sub-toggle').focus();
    }
  });

  // ------------------------------------------------------------ remember language choice (no cookie)
  document.querySelectorAll('[data-lang-link]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('amd-lang', a.dataset.langLink); } catch (err) { /* storage unavailable */ } });
  });

  // ------------------------------------------------------------ reveal on scroll
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ------------------------------------------------------------ project filter
  var filter = document.querySelector('[data-filter]');
  var grid = document.querySelector('[data-filter-grid]');
  if (filter && grid) {
    filter.hidden = false;
    var buttons = filter.querySelectorAll('[data-filter-value]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.dataset.filterValue;
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        grid.querySelectorAll('[data-status]').forEach(function (card) {
          card.hidden = v !== 'all' && card.dataset.status !== v;
          if (!card.hidden) card.classList.add('is-visible');
        });
      });
    });
  }

  // ------------------------------------------------------------ inquiry form
  var form = document.querySelector('[data-inquiry-form]');
  if (!form) return;
  form.noValidate = true;
  var ds = form.dataset;
  var status = form.querySelector('[data-form-status]');
  var summary = form.querySelector('[data-error-summary]');
  var submitBtn = form.querySelector('[data-submit]');
  var submitHTML = submitBtn.innerHTML;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE = /^[+()\d\s.-]{6,24}$/;

  function setError(el, msg) {
    var err = document.getElementById(el.id + '-error');
    if (msg) { el.setAttribute('aria-invalid', 'true'); if (err) err.textContent = msg; }
    else { el.removeAttribute('aria-invalid'); if (err) err.textContent = ''; }
  }
  function validateField(el) {
    var v = (el.type === 'checkbox') ? el.checked : el.value.trim();
    var msg = '';
    if (el.required && !v) msg = el.type === 'checkbox' ? ds.errConsent : ds.errRequired;
    else if (el.type === 'email' && v && !EMAIL.test(v)) msg = ds.errEmail;
    else if (el.type === 'tel' && v && !PHONE.test(v)) msg = ds.errPhone;
    else if (el.name === 'message' && v && v.length < 20) msg = ds.errShort;
    setError(el, msg);
    return !msg;
  }
  var fields = Array.prototype.slice.call(form.querySelectorAll('input:not([type=hidden]):not([name=bot-field]), select, textarea'));
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value || el.getAttribute('aria-invalid')) validateField(el); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) validateField(el); });
    el.addEventListener('change', function () { if (el.getAttribute('aria-invalid')) validateField(el); });
  });

  function showStatus(type, msg) {
    status.hidden = false;
    status.className = 'form-status is-' + type;
    status.textContent = msg;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var invalid = fields.filter(function (el) { return !validateField(el); });
    if (invalid.length) {
      summary.hidden = false;
      summary.textContent = ds.errSummary;
      invalid[0].focus();
      return;
    }
    summary.hidden = true;
    // Honeypot filled: pretend success, send nothing.
    if (form.querySelector('[name=bot-field]').value) { showStatus('success', ds.msgSuccess); form.reset(); return; }

    submitBtn.disabled = true;
    submitBtn.textContent = ds.msgSending;
    status.hidden = true;

    var data = new URLSearchParams(new FormData(form)).toString();
    fetch(form.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'text/html' },
      body: data,
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      showStatus('success', ds.msgSuccess);
      form.reset();
    }).catch(function () {
      showStatus('error', ds.msgError);
    }).finally(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitHTML;
      status.focus && status.setAttribute('tabindex', '-1');
      status.focus();
    });
  });
})();
