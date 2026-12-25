/* Pencarian cepat (Ctrl+K atau /). Mencari di berita, agenda, ekskul, lomba, proker, riwayat, pengurus. */
(function () {
  var D = window.OSIS, esc = OSISU.esc, ov = null, idx = null, last = null;
  function norm(s) { return String(s == null ? '' : s).toLowerCase(); }
  function build() {
    var o = [];
    (D.berita || []).forEach(function (b) { o.push({ g: 'Berita', t: b.judul, s: b.kategori + ' \u00B7 ' + b.tanggal, k: [b.judul, b.ringkas, b.kategori], h: 'pages/berita-detail.html?id=' + encodeURIComponent(b.id) }); });
    (D.events || []).forEach(function (e) { o.push({ g: 'Agenda', t: e.nama, s: [e.kategori, e.lokasi].filter(Boolean).join(' \u00B7 '), k: [e.nama, e.deskripsi, e.lokasi, e.kategori], h: 'pages/agenda.html' }); });
    (D.lomba || []).forEach(function (l) { o.push({ g: 'Lomba', t: l.nama, s: l.tingkat || '', k: [l.nama, l.desc, l.tingkat], h: 'pages/daftar.html' }); });
    (D.ekskul || []).forEach(function (x) { o.push({ g: 'Ekskul', t: x.nama, s: x.kategori || '', k: [x.nama, x.desc, x.kategori], h: 'pages/ekskul.html' }); });
    (D.proker || []).forEach(function (p) { o.push({ g: 'Program kerja', t: p.nama, s: p.waktu || '', k: [p.nama, p.desc], h: 'pages/proker.html' }); });
    (D.riwayat || []).forEach(function (r) { o.push({ g: 'Riwayat', t: r.nama, s: r.kategori || '', k: [r.nama, r.desc, r.kategori], h: 'pages/riwayat.html' }); });
    (D.bidang || []).forEach(function (b) {
      o.push({ g: 'Bidang', t: b.nama, s: b.jumlah ? b.jumlah + ' anggota' : '', k: [b.nama, b.tab, b.deskripsi], h: 'pages/pengurus.html' });
      (b.anggota || []).forEach(function (a) { o.push({ g: 'Pengurus', t: a.nama, s: [a.jabatan, a.kelas, b.tab].filter(Boolean).join(' \u00B7 '), k: [a.nama, a.jabatan, a.kelas], h: 'pages/pengurus.html' }); });
    });
    (D.arsip || []).forEach(function (a) { o.push({ g: 'Arsip kabinet', t: a.nama, s: a.masa || '', k: [a.nama, a.masa, a.ketua, a.slogan, a.deskripsi], h: 'pages/arsip.html?k=' + encodeURIComponent(a.id || '') }); });
    (D.videos || []).forEach(function (v) { o.push({ g: 'Video', t: v.judul, s: v.tipe || '', k: [v.judul, v.ket], h: 'index.html#video' }); });
    (D.twibbon || []).forEach(function (t) { o.push({ g: 'Twibbon', t: t.judul, s: 'Pasang bingkai di fotomu', k: [t.judul, t.id, t.deskripsi, 'twibbon bingkai foto'], h: 'twibbon/' + encodeURIComponent(t.id) }); });
    (D.piagam || []).forEach(function (t) { o.push({ g: 'Piagam', t: t.judul, s: 'Cetak piagam', k: [t.judul, t.id, 'piagam sertifikat penghargaan'], h: 'piagam/' + encodeURIComponent(t.id) }); });
    (D.nametag || []).forEach(function (t) { o.push({ g: 'Nametag', t: t.judul, s: 'Cetak nametag', k: [t.judul, t.id, 'nametag cetak kartu nama'], h: 'nametag/' + encodeURIComponent(t.id) }); });
    [['Twibbon', 'Bingkai foto kampanye', 'pages/twibbon.html', 'twibbon bingkai foto kampanye'], ['Cetak Nametag', 'Nametag peserta kegiatan', 'pages/nametag.html', 'nametag cetak kartu nama peserta'], ['Cetak Piagam', 'Piagam peserta kegiatan', 'pages/piagam.html', 'piagam sertifikat penghargaan cetak'], ['Arsip Kabinet', 'Kabinet periode sebelumnya', 'pages/arsip.html', 'arsip kabinet periode sejarah ketua'], ['Kotak Aspirasi', 'Kirim saran atau lacak tanggapan', 'pages/aspirasi.html', 'aspirasi saran kritik lacak tiket'], ['Pendaftaran Lomba', 'Daftar lomba', 'pages/daftar.html', 'daftar lomba pendaftaran'], ['Kontak', 'Alamat, telepon, media sosial', 'pages/kontak.html', 'kontak alamat telepon email instagram'], ['Galeri', 'Foto kegiatan', 'pages/galeri.html', 'galeri foto dokumentasi'], ['Profil dan Kabinet', 'Visi, misi, makna kabinet', 'pages/profil.html', 'profil visi misi kabinet']].forEach(function (p) { o.push({ g: 'Halaman', t: p[0], s: p[1], k: [p[0], p[3]], h: p[2] }); });
    o.forEach(function (x) { x.n = norm(x.k.join(' ')); x.nt = norm(x.t); });
    return o;
  }
  function cariKata(q) {
    var w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
    return idx.map(function (x) {
      var sc = 0; for (var i = 0; i < w.length; i++) { if (x.n.indexOf(w[i]) < 0) return null; sc += x.nt.indexOf(w[i]) === 0 ? 4 : x.nt.indexOf(w[i]) > -1 ? 3 : 1; }
      return { x: x, sc: sc };
    }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 24).map(function (r) { return r.x; });
  }
  function mark(t, q) {
    var h = esc(t), w = norm(q).split(/\s+/).filter(Boolean);
    w.forEach(function (k) { var e = esc(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); if (e) h = h.replace(new RegExp('(' + e + ')(?![^<]*>)', 'ig'), '<mark>$1</mark>'); });
    return h;
  }
  function tutup() { if (!ov) return; ov.remove(); ov = null; document.documentElement.classList.remove('ui-lock'); if (last && last.focus) try { last.focus(); } catch (e) {} }
  function buka() {
    if (ov) return; last = document.activeElement;
    ov = document.createElement('div'); ov.className = 'cr-ov';
    ov.innerHTML = '<div class="cr-box" role="dialog" aria-modal="true" aria-label="Pencarian"><div class="cr-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" id="cr-q" placeholder="Cari berita, agenda, lomba, nama pengurus..." autocomplete="off" aria-label="Kata kunci"><button type="button" class="cr-x" aria-label="Tutup">Esc</button></div><div class="cr-res" id="cr-r" role="listbox"></div><p class="cr-hint">Tips: tekan <kbd>Ctrl</kbd>+<kbd>K</kbd> atau <kbd>/</kbd> kapan saja untuk mencari.</p></div>';
    document.body.appendChild(ov); document.documentElement.classList.add('ui-lock');
    var q = ov.querySelector('#cr-q'), r = ov.querySelector('#cr-r'), sel = -1;
    function items() { return r.querySelectorAll('a.cr-it'); }
    function pilih(n) { var l = items(); if (!l.length) return; sel = (n + l.length) % l.length; l.forEach(function (a, i) { a.classList.toggle('on', i === sel); }); l[sel].scrollIntoView({ block: 'nearest' }); }
    function gambar() {
      var v = q.value.trim(); sel = -1;
      if (!v) { r.innerHTML = '<p class="cr-empty">Ketik untuk mulai mencari.</p>'; return; }
      var hasil = cariKata(v);
      if (!hasil.length) { r.innerHTML = '<p class="cr-empty">Tidak ada hasil untuk <b>' + esc(v) + '</b>. Coba kata lain.</p>'; return; }
      var gr = {}, urut = []; hasil.forEach(function (x) { if (!gr[x.g]) { gr[x.g] = []; urut.push(x.g); } gr[x.g].push(x); });
      r.innerHTML = urut.map(function (g) { return '<p class="cr-g">' + esc(g) + '</p>' + gr[g].map(function (x) { return '<a class="cr-it" role="option" href="' + esc(x.h) + '"><b>' + mark(x.t, v) + '</b>' + (x.s ? '<small>' + esc(x.s) + '</small>' : '') + '</a>'; }).join(''); }).join('');
      pilih(0);
    }
    function mulai() { if (!idx) idx = build(); gambar(); }
    q.addEventListener('input', gambar);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); pilih(sel + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); pilih(sel - 1); }
      else if (e.key === 'Enter') { var l = items(); if (l[sel]) { e.preventDefault(); location.href = l[sel].href; } }
    });
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.cr-x')) tutup(); });
    r.innerHTML = '<p class="cr-empty">Memuat data...</p>';
    q.focus();
    if (D.siap) D.siap(mulai); else mulai();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ov) { tutup(); return; }
    var tag = (e.target.tagName || '').toLowerCase(), ketik = /^(input|textarea|select)$/.test(tag) || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') { e.preventDefault(); ov ? tutup() : buka(); }
    else if (e.key === '/' && !ketik && !ov && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); buka(); }
  });
  document.addEventListener('click', function (e) { if (e.target.closest('.srch')) { e.preventDefault(); buka(); } });
  window.OSISCari = { buka: buka, tutup: tutup };
})();
