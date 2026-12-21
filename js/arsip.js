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
  var L = [], cur = 0, cache = {};
  function ambil(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    var c = D.supabase; if (!c) return Promise.resolve({});
    return fetch(c.url + '/rest/v1/osis_konten?select=jenis,data&aktif=eq.true&kabinet=eq.' + encodeURIComponent(id) + '&order=jenis,urut', { headers: { apikey: c.key, Authorization: 'Bearer ' + c.key } })
      .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
      .then(function (rows) { var g = {}; rows.forEach(function (r) { (g[r.jenis] = g[r.jenis] || []).push(r.data); }); cache[id] = g; return g; });
  }
  function tglId(t) { var d = new Date(t); return isNaN(d) ? esc(t || '') : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }); }
  function isiExtra(g, k) {
    var h = '', key = 'arsipg-' + k.id;
    if (g.agenda && g.agenda.length) h += '<div class="ak-sec"><h3>Agenda kegiatan</h3><ul class="ak-list">' + g.agenda.map(function (e) { return '<li><b>' + esc(e.nama) + '</b><small>' + tglId(e.tanggal) + (e.lokasi ? ' \u00b7 ' + esc(e.lokasi) : '') + '</small></li>'; }).join('') + '</ul></div>';
    if (g.berita && g.berita.length) h += '<div class="ak-sec"><h3>Berita</h3><div class="ak-news">' + g.berita.map(function (b) { return '<details class="ak-n"><summary>' + (b.foto ? '<span class="ak-nf fit" style="--img:url(' + OSISU.abs(b.foto) + ')"><img src="' + esc(b.foto) + '" alt="" loading="lazy"></span>' : '') + '<span><small>' + esc(b.kategori || '') + ' \u00b7 ' + esc(b.tanggal || '') + '</small><b>' + esc(b.judul) + '</b></span></summary><p>' + esc(Array.isArray(b.isi) ? b.isi.join('\n\n') : (b.isi || b.ringkas || '')).replace(/\n/g, '<br>') + '</p></details>'; }).join('') + '</div></div>';
    if (g.riwayat && g.riwayat.length) h += '<div class="ak-sec"><h3>Riwayat kegiatan</h3><ul class="ak-list">' + g.riwayat.map(function (e) { return '<li><b>' + esc(e.nama) + '</b><small>' + esc(e.tanggal || '') + (e.kategori ? ' \u00b7 ' + esc(e.kategori) : '') + '</small></li>'; }).join('') + '</ul></div>';
    if (g.proker && g.proker.length) h += '<div class="ak-sec"><h3>Program kerja</h3><ul class="ak-list">' + g.proker.map(function (e) { return '<li><b>' + esc(e.nama) + '</b><small>' + esc(e.waktu || '') + '</small></li>'; }).join('') + '</ul></div>';
    if (g.pengurus && g.pengurus.length) {
      var per = {}; g.pengurus.forEach(function (p) { (per[p.bidang] = per[p.bidang] || []).push(p); });
      h += '<div class="ak-sec"><h3>Susunan pengurus</h3>' + Object.keys(per).map(function (bid) { var bd = (D.bidang || []).filter(function (x) { return x.id === bid; })[0]; return '<h4 class="ak-bd">' + esc(bd ? bd.nama : bid) + '</h4><div class="ak-inti">' + per[bid].map(function (p) { return '<div><small>' + esc(p.jabatan || '') + '</small><b>' + esc(p.nama) + '</b>' + (p.kelas ? '<small>' + esc(p.kelas) + '</small>' : '') + '</div>'; }).join('') + '</div>'; }).join('') + '</div>';
    }
    return h;
  }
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
      ((k.video || []).length ? '<div class="ak-sec"><h3>Video</h3><div id="akv"></div></div>' : '') +
      ((k.inti || []).length ? '<div class="ak-sec"><h3>Pengurus inti</h3><div class="ak-inti">' + k.inti.map(function (c) { var p = split(c); return '<div><small>' + esc(p[0]) + '</small><b>' + esc(p[1]) + '</b></div>'; }).join('') + '</div></div>' : '') +
      (gal.length ? '<div class="ak-sec"><h3>Galeri kenangan</h3><div class="ak-gal">' + gal.map(function (f, n) { return '<button type="button" class="ak-g fit" data-lb="' + esc(key) + '" data-i="' + n + '" style="--img:url(' + OSISU.abs(f) + ')" aria-label="Perbesar foto ' + (n + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join('') + '</div></div>' : '') +
      '</article>';
    if (!nolink && history.replaceState) history.replaceState(null, '', location.pathname + '?k=' + encodeURIComponent(k.id || i));
    if ((k.video || []).length && window.OSISVid) OSISVid.render(document.getElementById('akv'), k.video.map(function (u, n) { return { judul: 'Video ' + (n + 1) + ' \u00b7 ' + k.nama, tipe: /youtu/i.test(u) ? 'YouTube' : 'Instagram', url: u }; }));
    OSISFX.scan();
    if (!k.sekarang && k.id) ambil(k.id).then(function (g) {
      if (cur !== i) return; var gl = (g.galeri || []).map(function (x) { return x.src || x.foto; }).filter(Boolean), extra = isiExtra(g, k);
      if (gl.length) { var all = gal.concat(gl); D.koleksi[key] = all.map(function (f, n) { return { src: f, label: k.masa, title: k.nama, desc: (n + 1) + ' dari ' + all.length }; }); extra += '<div class="ak-sec"><h3>Galeri tambahan</h3><div class="ak-gal">' + gl.map(function (f, n) { return '<button type="button" class="ak-g fit" data-lb="' + esc(key) + '" data-i="' + (gal.length + n) + '" style="--img:url(' + OSISU.abs(f) + ')"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join('') + '</div></div>'; }
      if (extra) { var ar = det.querySelector('.ak'); if (ar) ar.insertAdjacentHTML('beforeend', extra); OSISFX.scan(); }
    });
  }
  tl.addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (b) show(+b.dataset.j); });
  tl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = Math.max(0, Math.min(L.length - 1, cur + (e.key === 'ArrowRight' ? 1 : -1))); show(n); var b = tl.querySelector('.on'); if (b) b.focus(); } });
  D.siap(function () {
    L = daftar(); var q = new URLSearchParams(location.search).get('k'), idx = 0;
    if (q) L.forEach(function (k, i) { if (k.id === q) idx = i; });
    show(idx, true);
  });
})();
