/* Menu atas + footer, dipakai semua halaman. Menu diatur di data.js */
(function () {
  var D = window.OSIS;
  var file = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var ICON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.8a5.7 5.7 0 1 0 4.9 5.6V9.3a7.2 7.2 0 0 0 4.2 1.3V7.6a4.3 4.3 0 0 1-3.2-1.8z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>'
  };
  var NAMES = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', email: 'Email' };
  function sosialList() {
    return ['instagram', 'tiktok', 'youtube', 'email'].filter(function (k) { return D.sosial[k] && D.sosial[k].url; })
      .map(function (k) { return { key: k, label: NAMES[k], url: D.sosial[k].url, handle: D.sosial[k].handle, icon: ICON[k] }; });
  }
  function abs(p) { return /^(https?:|file:|data:|blob:|\/)/.test(p) ? p : new URL(p, document.baseURI).href; }
  function petaCard() {
    var gm = 'https://mail.google.com/mail/?view=cm&to=' + D.sosial.email.url.replace('mailto:', '');
    return '<div class="peta"><div class="peta-map"><iframe title="Peta lokasi SMK Negeri 1 Sintang" src="' + D.petaEmbed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>' +
      '<div class="peta-info"><p class="tag">Kantor kami</p><h3>' + esc(D.namaPanjang) + '</h3><p class="alamat">' + esc(D.alamat) + '</p>' +
      '<ul class="peta-list"><li><b>Telepon</b><a href="tel:' + D.telepon + '">' + esc(D.teleponTampil) + '</a></li>' +
      '<li><b>Email</b><a href="' + esc(D.sosial.email.url) + '">' + esc(D.sosial.email.handle) + '</a> <a class="mini" href="' + gm + '" target="_blank" rel="noopener">Gmail</a></li>' +
      '<li><b>Jam layanan</b><span>' + esc(D.jam) + '</span></li></ul>' +
      '<div class="peta-btn"><a class="btn btn-yellow" href="' + D.petaArah + '" target="_blank" rel="noopener">Petunjuk arah</a><a class="btn btn-dark" href="' + D.peta + '" target="_blank" rel="noopener">Google Maps</a></div></div></div>';
  }
  window.OSISU = { esc: esc, abs: abs, sosialList: sosialList, petaCard: petaCard };

  function leaf(m, cls) {
    if (!m.ready) return '<a href="#" class="soon" data-soon>' + esc(m.label) + '</a>';
    var on = m.href.split('/').pop().replace('.html', '') === file;
    return '<a href="' + m.href + '"' + (on ? ' class="active" aria-current="page"' : '') + '>' + esc(m.label) + '</a>';
  }
  function item(m) {
    if (!m.children) return leaf(m);
    var on = m.children.some(function (c) { return c.ready && c.href.split('/').pop().replace('.html', '') === file; });
    return '<div class="grp' + (on ? ' active' : '') + '"><button class="grp-btn" aria-expanded="false">' + esc(m.label) +
      '<svg viewBox="0 0 10 6" width="10" height="6" fill="none" stroke="currentColor" stroke-width="2"><path d="m1 1 4 4 4-4"/></svg></button>' +
      '<div class="drop">' + m.children.map(leaf).join('') + '</div></div>';
  }
  function flat() { var o = []; D.menu.forEach(function (m) { (m.children || [m]).forEach(function (c) { o.push(c); }); }); return o; }
  function pick(labels) { return flat().filter(function (m) { return labels.indexOf(m.label) > -1; }).map(leaf).join(''); }

  var SUN = '<svg class="ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg class="ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  window.OSISLayout = {
    nav: function (el) {
      el.outerHTML =
        '<header class="nav" id="nav">' +
        '<a class="brand" href="index.html"><img src="assets/img/logo-osis.png" alt="Logo OSIS"><span class="brand-t"><span class="bn">' + esc(D.nama) + '</span><small>Kabinet ' + esc(D.kabinet.nama) + '</small></span></a>' +
        '<nav class="menu" aria-label="Menu utama">' + D.menu.map(item).join('') + '<a class="m-admin" href="pages/admin.html">Admin</a></nav>' +
        '<button class="srch" type="button" aria-label="Cari di situs (Ctrl+K)" title="Cari (Ctrl+K)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
        '<button class="theme" aria-label="Ganti mode gelap atau terang" title="Mode gelap / terang">' + SUN + MOON + '</button>' +
        '<a class="nav-admin" href="pages/admin.html">Admin</a>' +
        '<button class="burger" aria-label="Buka menu"><span></span></button></header>';
      var nav = document.getElementById('nav');
      nav.querySelector('.burger').addEventListener('click', function () { nav.classList.toggle('open'); });
      nav.querySelector('.theme').addEventListener('click', function () { OSISTheme.toggle(); });
      nav.querySelectorAll('.grp-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var g = b.parentNode, open = !g.classList.contains('open');
          nav.querySelectorAll('.grp.open').forEach(function (x) { x.classList.remove('open'); x.firstChild.setAttribute('aria-expanded', 'false'); });
          g.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
        });
      });
      document.addEventListener('click', function (e) { if (!e.target.closest('.grp')) nav.querySelectorAll('.grp.open').forEach(function (x) { x.classList.remove('open'); }); });
    },
    footer: function (el) {
      var soc = sosialList().map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="si">' + s.icon + '</span><span><b>' + s.label + '</b><small>' + esc(s.handle) + '</small></span></a>';
      }).join('');
      el.outerHTML =
        '<footer class="footer"><div class="f-top">' +
        '<div class="f-brand"><div class="f-logo"><img src="assets/img/logo-osis.png" alt=""><div><b>' + esc(D.namaPanjang) + '</b><small>Kabinet ' + esc(D.kabinet.nama) + ' \u00B7 ' + esc(D.masaBakti) + '</small></div></div>' +
        '<p>' + esc(D.alamat) + '</p>' + (file === 'kontak' ? '' : '<div class="f-mini"><iframe title="Peta lokasi" src="' + D.petaEmbed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div><a href="' + D.petaArah + '" target="_blank" rel="noopener">Petunjuk arah &rarr;</a><a href="tel:' + D.telepon + '">' + esc(D.teleponTampil) + '</a></div></div>') + '</div>' +
        '<div class="f-col"><h4>JELAJAH</h4><div class="f-links">' + pick(['Beranda', 'Tentang & Kabinet', 'Pengurus', 'Program Kerja', 'Riwayat', 'Galeri', 'Berita']) + '</div></div>' +
        '<div class="f-col"><h4>LAYANAN</h4><div class="f-links">' + pick(['Ekstrakurikuler', 'Pendaftaran Lomba', 'Kotak Aspirasi', 'Twibbon', 'Cetak Nametag', 'Cetak Piagam', 'Kontak']) + '</div></div>' +
        '<div class="f-col f-soc"><h4>TERHUBUNG</h4>' + soc + '</div></div>' +

        '<div class="f-bottom"><span>\u00A9 2026 ' + esc(D.namaPanjang) + '</span>' +
        '<span class="f-leg"><a href="pages/privacy.html">Kebijakan Privasi</a><a href="pages/syarat.html">Syarat &amp; Ketentuan</a></span>' +
        (D.sosial.linktree ? '<a href="' + esc(D.sosial.linktree) + '" target="_blank" rel="noopener">Semua tautan OSIS</a>' : '') +
        '<button class="pasang" type="button" hidden>Pasang aplikasi</button>' +
        '<button class="totop" type="button">Ke atas \u2191</button></div></footer>';
      if (window.OSISPwa) OSISPwa.sync();
      document.querySelector('.totop').addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
    }
  };
  D._refresh = function () {
    if (D._rf) return; D._rf = 1;
    var b = document.querySelector('.brand-t'); if (b) b.innerHTML = '<span class="bn">' + esc(D.nama) + '</span><small>Kabinet ' + esc(D.kabinet.nama) + '</small>';
    var ft = document.querySelector('footer.footer'); if (ft) OSISLayout.footer(ft);
  };

  /* PWA: pasang sebagai aplikasi + service worker */
  (function () {
    var ev = null, standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    function sync() { var b = document.querySelector('.pasang'); if (b) b.hidden = standalone || !(ev || ios); }
    window.OSISPwa = { sync: sync };
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; sync(); });
    window.addEventListener('appinstalled', function () { ev = null; standalone = true; sync(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.pasang')) return;
      if (ev) { ev.prompt(); ev.userChoice.then(function () { ev = null; sync(); }); }
      else if (window.OSISUI) OSISUI.info('Pasang di iPhone / iPad', 'Buka lewat Safari, ketuk tombol Bagikan, lalu pilih "Tambah ke Layar Utama".');
    });
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !/^(localhost|127\.|192\.168\.)/.test(location.hostname)) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
    }
    sync();
  })();
  OSISLayout.nav(document.getElementById('nav'));
  if (document.body.dataset.page !== 'admin') { var cs = document.createElement('script'); cs.src = 'js/cari.js'; document.body.appendChild(cs); }
  var f = document.getElementById('footer'); if (f) OSISLayout.footer(f);
})();
