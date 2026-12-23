/* Lightbox: klik foto -> terbuka di tengah, geser kanan/kiri (panah, swipe, drag).
   Cara pakai: beri atribut pada elemen apa saja:  data-lb="namaKoleksi" data-i="0"
   Koleksi didaftarkan di window.OSIS.koleksi[nama] = [{src,label,title,desc}, ...] */
(function () {
  var el, img, items = [], i = 0, last, sx = 0, sy = 0, drag = false;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var X = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var L = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>';
  var R = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';

  function q(c) { return el.querySelector(c); }
  function build() {
    if (el) return;
    el = document.createElement('div'); el.className = 'lb'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Penampil foto');
    el.innerHTML = '<div class="lb-bg"></div><button class="lb-x" aria-label="Tutup">' + X + '</button>' +
      '<button class="lb-nav lb-prev" aria-label="Foto sebelumnya">' + L + '</button><button class="lb-nav lb-next" aria-label="Foto berikutnya">' + R + '</button>' +
      '<figure class="lb-fig"><img class="lb-img" alt="" draggable="false"><figcaption><span class="lb-label"></span><h3 class="lb-title"></h3><p class="lb-desc"></p><span class="lb-count"></span></figcaption></figure>';
    document.body.appendChild(el); img = q('.lb-img');
    q('.lb-x').onclick = close; q('.lb-bg').onclick = close;
    q('.lb-prev').onclick = function () { go(-1); }; q('.lb-next').onclick = function () { go(1); };
    var fig = q('.lb-fig');
    fig.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; drag = true; });
    addEventListener('pointerup', function (e) {
      if (!drag) return; drag = false; var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    });
    document.addEventListener('keydown', function (e) {
      if (el.hidden) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1);
    });
  }
  function show(dir) {
    var it = items[i];
    img.src = it.src; img.alt = it.title || '';
    q('.lb-label').textContent = it.label || ''; q('.lb-title').textContent = it.title || ''; q('.lb-desc').textContent = it.desc || '';
    q('.lb-count').textContent = items.length > 1 ? (i + 1) + ' / ' + items.length : '';
    el.classList.toggle('single', items.length < 2);
    if (!reduce && dir && img.animate) img.animate([{ opacity: 0, transform: 'translateX(' + (dir * 50) + 'px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    [1, -1].forEach(function (d) { var n = items[(i + d + items.length) % items.length]; if (n) (new Image()).src = n.src; });
  }
  function go(d) { if (items.length < 2) return; i = (i + d + items.length) % items.length; show(d); }
  function open(list, idx) {
    build(); items = list; i = idx || 0; last = document.activeElement; el.hidden = false;
    document.documentElement.classList.add('lb-open'); show(0);
    requestAnimationFrame(function () { el.classList.add('on'); q('.lb-x').focus(); });
  }
  function close() {
    el.classList.remove('on'); document.documentElement.classList.remove('lb-open'); document.dispatchEvent(new CustomEvent('lbclose'));
    setTimeout(function () { el.hidden = true; }, 260); if (last && last.focus) last.focus();
  }
  function trigger(t) {
    var list = window.OSIS.koleksi[t.dataset.lb]; if (list && list.length) open(list, +t.dataset.i || 0);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-lb]'); if (!t) return; e.preventDefault(); trigger(t);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-lb]:not(button):not(a)')) { e.preventDefault(); trigger(e.target); }
  });
  window.OSISLightbox = { open: open };
})();
