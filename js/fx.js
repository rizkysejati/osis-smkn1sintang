/* Efek global: cahaya kursor, parallax, tilt, progres scroll, reveal, hitung naik, transisi halaman, toast */
(function () {
  var fine = matchMedia('(pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var tilted = null;
  function resetTilt(el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--ty', '0px'); }

  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      document.body.style.setProperty('--mx', e.clientX + 'px'); document.body.style.setProperty('--my', e.clientY + 'px');
      document.querySelectorAll('[data-parallax]').forEach(function (el) {
        el.style.setProperty('--px', ((e.clientX / innerWidth - .5) * 26) + 'px'); el.style.setProperty('--py', ((e.clientY / innerHeight - .5) * 26) + 'px');
      });
      var el = e.target.closest ? e.target.closest('[data-tilt]') : null;
      if (tilted && tilted !== el) resetTilt(tilted);
      tilted = el; if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 8) + 'deg');
      el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8) + 'deg');
      el.style.setProperty('--ty', '-6px');
    }, { passive: true });
  }

  // progres scroll di bawah menu
  function prog() { var h = document.documentElement; document.documentElement.style.setProperty('--sp', (h.scrollHeight - innerHeight > 0 ? scrollY / (h.scrollHeight - innerHeight) : 0).toFixed(4)); }
  addEventListener('scroll', prog, { passive: true }); addEventListener('resize', prog); prog();

  // reveal + count-up
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in');
      if (e.target.dataset.count) countUp(e.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' }) : null;
  function countUp(el) {
    var to = +el.dataset.count, t0 = performance.now(), d = reduce ? 1 : 1300;
    (function step(t) { var p = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
  }
  window.OSISFX = {
    scan: function () {
      document.querySelectorAll('[data-reveal],[data-count]').forEach(function (el) {
        if (el.dataset.o) return; el.dataset.o = 1;
        if (io) io.observe(el); else { el.classList.add('in'); if (el.dataset.count) el.textContent = el.dataset.count; }
      });
    }
  };
  OSISFX.scan();

  function toast(msg) {
    var t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(toast.id); toast.id = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    if (a.hasAttribute('data-soon')) { e.preventDefault(); toast('Halaman ini segera hadir'); return; }
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || a.target === '_blank' || /^(https?:|mailto:)/.test(h) || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); document.body.classList.add('page-out'); setTimeout(function () { location.href = h; }, 220);
  });
  addEventListener('pageshow', function () { document.body.classList.remove('page-out'); });
})();

/* Perbaiki --img:url(...) relatif: url() di custom property dihitung dari folder css/, jadi dijadikan alamat absolut. */
(function () {
  function fix(el) {
    var v = el.style.getPropertyValue('--img'); if (!v) return;
    var m = /url\(\s*["']?([^"')]+)["']?\s*\)/.exec(v);
    if (!m || /^(https?:|file:|data:|blob:|\/)/.test(m[1])) return;
    el.style.setProperty('--img', 'url("' + new URL(m[1], document.baseURI).href + '")');
  }
  function all(root) { if (root.nodeType !== 1) return; if (root.style) fix(root); root.querySelectorAll('[style*="--img"]').forEach(fix); }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(all); }); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () { all(document.body); });
})();
