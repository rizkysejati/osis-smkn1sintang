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
    if (!h || h.charAt(0) === '#' || a.hasAttribute('download') || /^(blob:|data:)/.test(h) || a.target === '_blank' || /^(https?:|mailto:)/.test(h) || e.metaKey || e.ctrlKey) return;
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

/* Popup buatan sendiri (pengganti alert/confirm/prompt bawaan browser) + validasi formulir */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var IC = { ok: '\u2713', err: '!', info: 'i', warn: '!', ask: '?' };
  function dialog(o) {
    return new Promise(function (resolve) {
      var tipe = o.tipe || 'info', last = document.activeElement, w = document.createElement('div');
      w.className = 'ui-ov';
      var btns = (o.tombol || [{ t: 'Oke', v: true, utama: true }]).map(function (b, i) { return '<button type="button" class="ui-b' + (b.utama ? ' utama' : '') + (b.bahaya ? ' bahaya' : '') + '" data-i="' + i + '">' + esc(b.t) + '</button>'; }).join('');
      w.innerHTML = '<div class="ui-box ui-' + tipe + '" role="alertdialog" aria-modal="true" aria-label="' + esc(o.judul) + '"><div class="ui-ic" aria-hidden="true">' + IC[tipe] + '</div><h3>' + esc(o.judul) + '</h3>' + (o.html ? '<div class="ui-p">' + o.html + '</div>' : (o.pesan ? '<p class="ui-p">' + esc(o.pesan) + '</p>' : '')) + (o.input ? '<input class="ui-in" type="' + (o.input.type || 'text') + '" placeholder="' + esc(o.input.ph || '') + '" value="' + esc(o.input.val || '') + '" autocomplete="off">' : '') + '<div class="ui-btn">' + btns + '</div></div>';
      document.body.appendChild(w); document.documentElement.classList.add('ui-lock');
      var box = w.firstChild, inp = box.querySelector('.ui-in');
      function tutup(v) { w.classList.add('out'); document.documentElement.classList.remove('ui-lock'); setTimeout(function () { w.remove(); if (last && last.focus) try { last.focus(); } catch (e) {} }, 160); resolve(v); }
      var tb = o.tombol || [{ v: true }];
      w.addEventListener('click', function (e) {
        var b = e.target.closest('[data-i]'); if (b) { var t = tb[+b.dataset.i]; tutup(o.input && t.v ? inp.value : t.v); }
        else if (e.target === w && !o.kunci) tutup(o.input ? null : (tb.length > 1 ? false : true));
      });
      w.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.stopPropagation(); tutup(o.input ? null : (tb.length > 1 ? false : true)); }
        if (e.key === 'Enter' && inp && e.target === inp) { e.preventDefault(); tutup(inp.value); }
      });
      requestAnimationFrame(function () { w.classList.add('on'); (inp || box.querySelector('.utama') || box.querySelector('button')).focus(); });
    });
  }
  var UI = {
    sukses: function (j, p) { return dialog({ tipe: 'ok', judul: j, pesan: p }); },
    gagal: function (j, p, html) { return dialog({ tipe: 'err', judul: j, pesan: p, html: html }); },
    info: function (j, p, html) { return dialog({ tipe: 'info', judul: j, pesan: p, html: html }); },
    konfirmasi: function (j, p, o) { o = o || {}; return dialog({ tipe: o.bahaya ? 'warn' : 'ask', judul: j, pesan: p, tombol: [{ t: o.batal || 'Batal', v: false }, { t: o.ya || 'Ya, lanjut', v: true, utama: true, bahaya: o.bahaya }] }); },
    tanya: function (j, p, o) { o = o || {}; return dialog({ tipe: 'ask', judul: j, pesan: p, input: o, tombol: [{ t: 'Batal', v: false }, { t: o.ya || 'Kirim', v: true, utama: true }] }); },
    validasi: function (form) {
      var kosong = [];
      form.querySelectorAll('[required]').forEach(function (el) {
        var v = (el.type === 'checkbox') ? el.checked : String(el.value || '').trim();
        var bad = !v || (el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) || (el.minLength > 0 && String(v).length < el.minLength);
        el.classList.toggle('ui-bad', !!bad);
        if (bad) kosong.push(el.dataset.label || el.getAttribute('aria-label') || el.placeholder || el.name || 'Isian');
      });
      if (!kosong.length) return true;
      var first = form.querySelector('.ui-bad'); 
      dialog({ tipe: 'err', judul: 'Data belum lengkap', pesan: 'Mohon periksa isian berikut:', html: '<ul class="ui-list">' + kosong.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' }).then(function () { if (first) first.focus(); });
      return false;
    }
  };
  window.OSISUI = UI;
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[type=submit],input[type=submit],form button:not([type])'); if (b && b.form) b.form.noValidate = true; }, true);
  document.addEventListener('submit', function (e) { var f = e.target; if (f.dataset.nova !== undefined) return; if (!UI.validasi(f)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.addEventListener('input', function (e) { if (e.target.classList) e.target.classList.remove('ui-bad'); });
})();
