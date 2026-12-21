/* Arsip kabinet: pilih periode, lihat ketua, pencapaian, pengurus inti, dan galeri. */
(function () {
  var D = window.OSIS, esc = OSISU.esc, tl = document.getElementById('atl'), det = document.getElementById('adet');
  if (!tl) return;
  function daftar() {
    var now = { id: 'sekarang', sekarang: true, nama: 'Kabinet ' + D.kabinet.nama, masa: String(D.masaBakti || '').replace(/^Masa bakti\s*/i, ''), slogan: D.kabinet.slogan || '', foto: D.kabinet.foto,
      deskripsi: D.kabinet.makna || '', pencapaian: [], unggulan: (D.proker || []).slice(0, 8).map(function (p) { return p.nama; }), galeri: [], tautan: '', inti: [], ketua: '', wakil: '' };
    var bph = (D.bidang || [])[0]; if (bph && bph.anggota) { bph.anggota.forEach(function (a) { now.inti.push(a.jabatan + ': ' + a.nama); if (/^ketua$/i.test(a.jabatan)) now.ketua = a.nama; if (/^wakil/i.test(a.jabatan)) now.wakil = a.nama; }); }
    var jml = 0; (D.bidang || []).forEach(function (b) { jml += (b.anggota || []).length; }); now.jumlah = jml;
    return [now].concat(D.arsip || []);
  }
  var L = [], cur = 0;
  function bar(i) {
    tl.innerHTML = L.map(function (k, j) { return '<button type="button" role="tab" aria-selected="' + (j === i) + '" class="at' + (j === i ? ' on' : '') + '" data-j="' + j + '"><small>' + (k.sekarang ? 'Saat ini' : 'Periode') + '</small><b>' + esc(k.masa || '-') + '</b><span>' + esc(k.nama) + '</span></button>'; }).join('');
    var on = tl.querySelector('.on'); if (on && on.scrollIntoView) { var x = on.offsetLeft - 16; tl.scrollTo ? tl.scrollTo({ left: x, behavior: 'smooth' }) : (tl.scrollLeft = x); }
  }
  function split(t) { var m = /^([^:]{1,40}):\s*(.+)$/.exec(t); return m ? [m[1], m[2]] : ['', t]; }
  function show(i, nolink) {
    cur = i; var k = L[i]; bar(i);
    var gal = (k.galeri || []).filter(Boolean), key = 'arsip-' + (k.id || i);
    D.koleksi[key] = gal.map(function (f, n) { return { src: f, label: k.masa, title: k.nama, desc: (n + 1) + ' dari ' + gal.length }; });
    var stat = [];
    if (k.sekarang && k.jumlah) stat.push([k.jumlah, 'anggota']);
    if ((k.unggulan || []).length) stat.push([k.unggulan.length, 'program unggulan']);
    if ((k.pencapaian || []).length) stat.push([k.pencapaian.length, 'pencapaian']);
    if (gal.length) stat.push([gal.length, 'foto kenangan']);
    det.innerHTML = '<article class="ak">' +
      '<div class="ak-top"><div class="ak-ph fit" style="--img:url(' + OSISU.abs(k.foto || '') + ')"><img src="' + esc(k.foto || '') + '" alt="Foto ' + esc(k.nama) + '" loading="lazy"><em>' + (k.sekarang ? 'Kabinet saat ini' : 'Arsip') + '</em></div>' +
      '<div class="ak-info"><p class="tag">Masa bakti ' + esc(k.masa || '') + '</p><h2>' + esc(k.nama) + '</h2>' + (k.slogan ? '<p class="ak-slg">&ldquo;' + esc(k.slogan) + '&rdquo;</p>' : '') +
      '<div class="ak-lead">' + (k.ketua ? '<span><small>Ketua OSIS</small><b>' + esc(k.ketua) + '</b></span>' : '') + (k.wakil ? '<span><small>Wakil Ketua</small><b>' + esc(k.wakil) + '</b></span>' : '') + '</div>' +
      (k.deskripsi ? '<p class="ak-desc">' + esc(k.deskripsi) + '</p>' : '') +
      (stat.length ? '<div class="ak-stat">' + stat.map(function (s) { return '<div><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('') + '</div>' : '') +
      (k.tautan ? '<a class="btn btn-dark" href="' + esc(k.tautan) + '" target="_blank" rel="noopener">Lihat dokumentasi</a>' : (k.sekarang ? '<a class="btn btn-dark" href="pages/pengurus.html">Kenali pengurus</a>' : '')) + '</div></div>' +
      ((k.pencapaian || []).length ? '<div class="ak-sec"><h3>Pencapaian</h3><ol class="ak-cap">' + k.pencapaian.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol></div>' : '') +
      ((k.unggulan || []).length ? '<div class="ak-sec"><h3>Program unggulan</h3><div class="ak-chips">' + k.unggulan.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div></div>' : '') +
      ((k.inti || []).length ? '<div class="ak-sec"><h3>Pengurus inti</h3><div class="ak-inti">' + k.inti.map(function (c) { var p = split(c); return '<div><small>' + esc(p[0]) + '</small><b>' + esc(p[1]) + '</b></div>'; }).join('') + '</div></div>' : '') +
      (gal.length ? '<div class="ak-sec"><h3>Galeri kenangan</h3><div class="ak-gal">' + gal.map(function (f, n) { return '<button type="button" class="ak-g fit" data-lb="' + esc(key) + '" data-i="' + n + '" style="--img:url(' + OSISU.abs(f) + ')" aria-label="Perbesar foto ' + (n + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join('') + '</div></div>' : '') +
      '</article>';
    if (!nolink && history.replaceState) history.replaceState(null, '', location.pathname + '?k=' + encodeURIComponent(k.id || i));
    OSISFX.scan();
  }
  tl.addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (b) show(+b.dataset.j); });
  tl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = Math.max(0, Math.min(L.length - 1, cur + (e.key === 'ArrowRight' ? 1 : -1))); show(n); var b = tl.querySelector('.on'); if (b) b.focus(); } });
  D.siap(function () {
    L = daftar(); var q = new URLSearchParams(location.search).get('k'), idx = 0;
    if (q) L.forEach(function (k, i) { if (k.id === q) idx = i; });
    show(idx, true);
  });
})();
