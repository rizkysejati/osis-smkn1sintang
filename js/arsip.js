/* Arsip kabinet: pilih periode, lalu lihat pencapaian, program (klik untuk detail), struktur pengurus per bidang,
   album kegiatan (klik untuk foto dan video), dan video. Kabinet saat ini memakai format yang sama. */
(function () {
  var D = window.OSIS, esc = OSISU.esc, tl = document.getElementById('atl'), det = document.getElementById('adet');
  if (!tl) return;
  var SIL = '<svg viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="38" r="21" fill="currentColor"/><path d="M6 110c0-30 20-44 44-44s44 14 44 44z" fill="currentColor"/></svg>';
  var L = [], cur = 0, cache = {}, models = {}, sg = {};

  /* ---------- bentuk data seragam ---------- */
  function bidangNama(id) { var b = (D.bidang || []).filter(function (x) { return x.id === id; })[0]; return b ? b.nama : id; }
  function video(v, k) { return typeof v === 'string' ? { judul: 'Video \u00b7 ' + k.nama, tipe: /youtu/i.test(v) ? 'YouTube' : /\.(mp4|webm|mov)/i.test(v) ? 'File' : 'Instagram', url: v } : v; }
  function modelSekarang() {
    var k = { id: 'sekarang', sekarang: true, nama: 'Kabinet ' + D.kabinet.nama, masa: String(D.masaBakti || '').replace(/^Masa bakti\s*/i, ''), slogan: D.kabinet.slogan || '', foto: D.kabinet.foto, deskripsi: D.kabinet.makna || '', pencapaian: [], tautan: '', ketua: '', wakil: '' };
    k.struktur = (D.bidang || []).map(function (b) { return { id: b.id, nama: b.nama, foto: b.foto || '', anggota: (b.anggota || []).map(function (a) { return { jabatan: a.jabatan, nama: a.nama, kelas: a.kelas || '', foto: a.foto || '' }; }) }; });
    var bph = (D.bidang || [])[0]; if (bph) (bph.anggota || []).forEach(function (a) { if (/^ketua$/i.test(a.jabatan)) k.ketua = a.nama; if (/^wakil/i.test(a.jabatan)) k.wakil = a.nama; });
    k.program = (D.proker || []).map(function (p) { return { nama: p.nama, waktu: p.waktu || '', ket: p.desc || '', sasaran: p.sasaran, status: p.status, langkah: p.langkah, bidang: bidangNama(p.bidang) }; });
    var al = {}; (D.galeriItems || []).forEach(function (g) { var j = g.kategori || 'Galeri'; (al[j] = al[j] || { id: 'g-' + j, judul: j, foto: [], ket: '' }).foto.push(g.src); });
    k.album = Object.keys(al).map(function (j) { return al[j]; }); k.video = [];
    return k;
  }
  function norm(k) {
    var m = JSON.parse(JSON.stringify(k));
    m.program = (m.program || (m.unggulan || []).map(function (n) { return { nama: n }; })).slice();
    m.album = (m.album || []).slice();
    if (!m.album.length && (m.galeri || []).length) m.album = [{ id: 'galeri', judul: 'Galeri foto', foto: m.galeri }];
    m.struktur = (m.struktur || []).slice();
    if (!m.struktur.length && (m.inti || []).length) m.struktur = [{ id: 'bph', nama: 'Pengurus inti', anggota: m.inti.map(function (c) { var x = /^([^:]{1,40}):\s*(.+)$/.exec(c) || ['', '', c]; return { jabatan: x[1], nama: x[2], kelas: '', foto: '' }; }) }];
    m.video = (m.video || []).map(function (v) { return video(v, m); });
    return m;
  }
  function merge(m, g) {
    var x = m.album;
    (g.galeri || []).forEach(function (r) {
      var j = r.kategori || 'Galeri', a = x.filter(function (z) { return z.judul === j; })[0];
      if (!a) { a = { id: 'g-' + x.length + '-' + j, judul: j, foto: [], ket: r.desc || '' }; x.push(a); }
      a.foto = (a.foto || []).concat([r.src || r.foto].filter(Boolean));
    });
    (g.proker || []).forEach(function (r) { if (!m.program.some(function (p) { return p.nama === r.nama; })) m.program.push({ nama: r.nama, waktu: r.waktu, ket: r.desc, sasaran: r.sasaran, status: r.status, langkah: r.langkah, bidang: r.bidang ? bidangNama(r.bidang) : '', foto: r.foto, fotos: r.galeri, latar: r.latar, tujuan: r.tujuan, tempat: r.tempat, parameter: r.parameter, dana: r.dana, pj: r.pj, terlaksana: r.terlaksana, ketTerlaksana: r.ketTerlaksana, perluDicek: r.perluDicek }); });
    if ((g.pengurus || []).length) {
      var per = [], idx = {};
      g.pengurus.forEach(function (p) { var b = p.bidang || 'Pengurus'; if (!(b in idx)) { idx[b] = per.length; per.push({ id: 'p-' + per.length, nama: bidangNama(b), foto: '', anggota: [] }); } if (p.fotoTim && !per[idx[b]].foto) per[idx[b]].foto = p.fotoTim; per[idx[b]].anggota.push({ jabatan: p.jabatan, nama: p.nama, kelas: p.kelas, foto: p.foto }); });
      m.struktur = per;
    }
    (g.video || []).forEach(function (v) { var a = v.album && x.filter(function (z) { return z.judul === v.album; })[0]; if (a) (a.video = a.video || []).push(v); else m.video.push(video(v, m)); });
    return m;
  }
  function daftar() { return [modelSekarang()].concat(D.arsip || []); }
  function ambil(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    var c = D.supabase; if (!c) return Promise.resolve({});
    return fetch(c.url + '/rest/v1/osis_konten?select=jenis,data&aktif=eq.true&kabinet=eq.' + encodeURIComponent(id) + '&order=jenis,urut', { headers: { apikey: c.key, Authorization: 'Bearer ' + c.key } })
      .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
      .then(function (rows) { var g = {}; rows.forEach(function (r) { (g[r.jenis] = g[r.jenis] || []).push(r.data); }); cache[id] = g; return g; });
  }
  function tglId(t) { var d = new Date(t); return isNaN(d) ? esc(t || '') : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }); }

  /* ---------- jendela (modal) ---------- */
  function modal(html, wide) {
    var m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div class="m-box' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true"><button type="button" class="m-x" aria-label="Tutup">&times;</button>' + html + '</div>';
    function close() { m.remove(); if (!document.querySelector('.modal')) document.body.style.overflow = ''; document.removeEventListener('keydown', key); document.removeEventListener('lbclose', lbc); }
    function lbc() { if (m.querySelector('[data-lb]')) close(); }
    function key(e) { if (e.key === 'Escape' && !document.documentElement.classList.contains('lb-open')) close(); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.m-x')) close(); });
    document.addEventListener('keydown', key); document.addEventListener('lbclose', lbc); document.body.style.overflow = 'hidden'; document.body.appendChild(m); m.close = close; return m;
  }
  function fotoGrid(key, list, k, judul) {
    D.koleksi[key] = list.map(function (f, n) { return { src: f, label: judul, title: k.nama, desc: (n + 1) + ' dari ' + list.length }; });
    return '<div class="ak-gal">' + list.map(function (f, n) { return '<button type="button" class="ak-g fit" data-lb="' + esc(key) + '" data-i="' + n + '" style="--img:url(' + OSISU.abs(f) + ')" aria-label="Perbesar foto ' + (n + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"' + (list.length === 1 ? ' onload="this.parentNode.style.aspectRatio=this.naturalWidth+\'/\'+this.naturalHeight"' : '') + '></button>'; }).join('') + '</div>';
  }
  function bukaAlbum(k, a) {
    var foto = (a.foto || []).filter(Boolean), vids = (a.video || []).map(function (v) { return video(v, k); });
    var m = modal('<p class="tag">Album' + (a.tanggal ? ' \u00b7 ' + esc(a.tanggal) : '') + '</p><h3>' + esc(a.judul) + '</h3>' + (a.ket ? '<p class="m-desc">' + esc(a.ket) + '</p>' : '') +
      (foto.length ? fotoGrid('arsip-a-' + k.id + '-' + a.id, foto, k, a.judul) : '') + (vids.length ? '<h4 class="m-sub">Video</h4><div id="amv"></div>' : '') +
      (!foto.length && !vids.length ? '<p class="empty">Belum ada foto di album ini.</p>' : ''), true);
    if (vids.length && window.OSISVid) OSISVid.render(m.querySelector('#amv'), vids);
    OSISFX.scan();
  }
  function bukaProgram(k, p) {
    var al = p.album ? k.album.filter(function (a) { return a.id === p.album || a.judul === p.album; })[0] : null, foto = [].concat(p.fotos || [], p.foto ? [p.foto] : [], al ? al.foto || [] : []).filter(Boolean);
    var info = [['Waktu', p.waktu], ['Bidang', p.bidang], ['Sasaran', p.sasaran], ['Pelaksanaan', p.terlaksana ? p.terlaksana + (p.perluDicek ? ' (perkiraan)' : '') : p.status]].filter(function (x) { return x[1]; });
    var det = [['Latar belakang', p.latar], ['Tujuan', p.tujuan], ['Tempat', p.tempat], ['Parameter keberhasilan', p.parameter], ['Kebutuhan dana', p.dana], ['Penanggung jawab', p.pj]].filter(function (x) { return x[1]; }).map(function (x) { return '<h4 class="m-sub">' + x[0] + '</h4><p class="m-desc">' + esc(x[1]) + '</p>'; }).join('');
    var m = modal('<p class="tag">Program</p><h3>' + esc(p.nama) + '</h3>' + (info.length ? '<div class="info">' + info.map(function (x) { return '<div><b>' + x[0] + '</b>' + esc(x[1]) + '</div>'; }).join('') + '</div>' : '') +
      (p.ket ? '<p class="m-desc">' + esc(p.ket) + '</p>' : '') + det + (p.ketTerlaksana ? '<p class="note">' + esc(p.ketTerlaksana) + '</p>' : '') + (p.langkah && p.langkah.length ? '<h4 class="m-sub">Langkah pelaksanaan</h4><ol class="steps">' + p.langkah.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
      (foto.length ? '<h4 class="m-sub">Foto kegiatan</h4>' + fotoGrid('arsip-p-' + k.id + '-' + p.nama, foto.slice(0, 8), k, p.nama) + (al && foto.length > 8 ? '<button type="button" class="btn btn-dark" data-album>Lihat semua ' + foto.length + ' foto</button>' : '') : '<p class="note">Belum ada foto untuk program ini.</p>'), true);
    var b = m.querySelector('[data-album]'); if (b) b.addEventListener('click', function () { m.close(); bukaAlbum(k, al); });
    OSISFX.scan();
  }

  /* ---------- tampilan ---------- */
  function bar(i) {
    tl.innerHTML = L.map(function (k, j) { return '<button type="button" role="tab" aria-selected="' + (j === i) + '" class="at' + (j === i ? ' on' : '') + '" data-j="' + j + '"><small>' + (k.sekarang ? 'Saat ini' : 'Periode') + '</small><b>' + esc(k.masa || '-') + '</b><span>' + esc(k.nama) + '</span></button>'; }).join('');
    var on = tl.querySelector('.on'); if (on && on.scrollIntoView) { var x = on.offsetLeft - 16; tl.scrollTo ? tl.scrollTo({ left: x, behavior: 'smooth' }) : (tl.scrollLeft = x); }
  }
  var PH = /\(contoh\)|^slogan contoh$|^pencapaian contoh/i;
  function kosong(t) { return PH.test(t || ''); }
  function cover(a) { var f = (a.foto || [])[0] || ((a.video || [])[0] && a.video[0].thumb) || ''; return f ? '<span class="alc-c fit" style="--img:url(' + OSISU.abs(f) + ')"><img src="' + esc(f) + '" alt="" loading="lazy"></span>' : '<span class="alc-c no">Belum ada foto</span>'; }
  function tengah(x0) {
    var t = det.querySelector('.as-tabs'), on = t && t.querySelector('.on'); if (!on) return;
    t.scrollLeft = x0 || 0;
    var x = on.offsetLeft - (t.clientWidth - on.offsetWidth) / 2;
    if (t.scrollTo) t.scrollTo({ left: Math.max(0, x), behavior: 'smooth' }); else t.scrollLeft = x;
  }
  function strukturHtml(m) {
    var S = m.struktur; if (!S.length) return '';
    var gi = Math.min(sg[m.id] || 0, S.length - 1), g = S[gi], key = 'arsip-m-' + m.id + '-' + gi, list = [];
    var cards = g.anggota.map(function (a, n) {
      var lead = /^(ketua|kepala)/i.test(a.jabatan || ''), at = '';
      if (a.foto) { at = ' data-lb="' + esc(key) + '" data-i="' + list.length + '" role="button" tabindex="0"'; list.push({ src: a.foto, label: a.jabatan + ' \u00b7 ' + g.nama, title: a.nama, desc: a.kelas || '' }); }
      var ks = kosong(a.nama); return '<article class="as-c' + (lead ? ' kep' : '') + (ks ? ' ks' : '') + '"' + at + '><div class="as-p' + (a.foto ? ' fit' : '') + '"' + (a.foto ? ' style="--img:url(' + OSISU.abs(a.foto) + ')"><img src="' + esc(a.foto) + '" alt="' + esc(a.nama) + '" loading="lazy">' : '>' + SIL) + '<span class="badge">' + esc(a.jabatan || '') + '</span></div><div class="as-i"><b>' + esc(a.nama) + '</b>' + (a.kelas ? '<small>' + esc(a.kelas) + '</small>' : '') + '</div></article>';
    }).join('');
    D.koleksi[key] = list;
    var pos = g.foto ? '<button type="button" class="as-poster fit" data-lb="' + esc(key + 'p') + '" data-i="0" style="--img:url(' + OSISU.abs(g.foto) + ')" aria-label="Perbesar foto ' + esc(g.nama) + '"><img src="' + esc(g.foto) + '" alt="Foto ' + esc(g.nama) + '" loading="lazy"><span>' + g.anggota.length + ' orang</span></button>' : '';
    if (g.foto) D.koleksi[key + 'p'] = [{ src: g.foto, label: g.nama, title: m.nama, desc: m.masa }];
    return '<div class="ak-sec" id="ast"><h3>Struktur pengurus</h3><div class="as-tabs" role="tablist">' + S.map(function (x, j) { return '<button type="button" role="tab" aria-selected="' + (j === gi) + '" class="' + (j === gi ? 'on' : '') + '" data-g="' + j + '">' + esc(x.nama) + '</button>'; }).join('') + '</div>' +
      '<div class="as-body' + (g.foto ? ' has-p' : '') + '">' + pos + '<div class="as-grid">' + cards + '</div></div><p class="note">Kepala bidang ditandai kuning. Ketuk foto untuk memperbesar.</p></div>';
  }
  function show(i, nolink) {
    cur = i; bar(i); var k = L[i];
    if (!models[k.id || i]) models[k.id || i] = k.sekarang ? k : norm(k);
    render(models[k.id || i]);
    if (!nolink && history.replaceState) history.replaceState(null, '', location.pathname + '?k=' + encodeURIComponent(k.id || i));
    if (!k.sekarang && k.id) ambil(k.id).then(function (g) {
      if (cur !== i) return; var m = models[k.id]; if (!m._db) { m._db = true; merge(m, g); m._extra = isiExtra(g); } render(m);
    });
  }
  function isiExtra(g) {
    var h = '';
    if (g.agenda && g.agenda.length) h += '<div class="ak-sec"><h3>Agenda kegiatan</h3><ul class="ak-list">' + g.agenda.map(function (e) { return '<li><b>' + esc(e.nama) + '</b><small>' + tglId(e.tanggal) + (e.lokasi ? ' \u00b7 ' + esc(e.lokasi) : '') + '</small></li>'; }).join('') + '</ul></div>';
    if (g.berita && g.berita.length) h += '<div class="ak-sec"><h3>Berita</h3><div class="ak-news">' + g.berita.map(function (b) { return '<details class="ak-n"><summary>' + (b.foto ? '<span class="ak-nf fit" style="--img:url(' + OSISU.abs(b.foto) + ')"><img src="' + esc(b.foto) + '" alt="" loading="lazy"></span>' : '') + '<span><small>' + esc(b.kategori || '') + ' \u00b7 ' + esc(b.tanggal || '') + '</small><b>' + esc(b.judul) + '</b></span></summary><p>' + esc(Array.isArray(b.isi) ? b.isi.join('\n\n') : (b.isi || b.ringkas || '')).replace(/\n/g, '<br>') + '</p></details>'; }).join('') + '</div></div>';
    if (g.riwayat && g.riwayat.length) h += '<div class="ak-sec"><h3>Riwayat kegiatan</h3><ul class="ak-list">' + g.riwayat.map(function (e) { return '<li><b>' + esc(e.nama) + '</b><small>' + esc(e.tanggal || '') + (e.kategori ? ' \u00b7 ' + esc(e.kategori) : '') + '</small></li>'; }).join('') + '</ul></div>';
    return h;
  }
  function render(m) {
    var allVid = m.video.slice(); m.album.forEach(function (a) { (a.video || []).forEach(function (v) { allVid.push(video(v, m)); }); });
    var nFoto = 0; m.album.forEach(function (a) { nFoto += (a.foto || []).length; });
    var stat = [];
    if (m.sekarang) { var j = 0; (m.struktur || []).forEach(function (b) { j += b.anggota.length; }); if (j) stat.push([j, 'anggota']); }
    if (m.program.length) stat.push([m.program.length, 'program']); if (m.album.length) stat.push([m.album.length, 'album']); if (nFoto) stat.push([nFoto, 'foto']); if (allVid.length) stat.push([allVid.length, 'video']);
    var y = window.pageYOffset;
    det.innerHTML = '<article class="ak">' +
      '<div class="ak-top"><div class="ak-ph fit" style="--img:url(' + OSISU.abs(m.foto || '') + ')"><img src="' + esc(m.foto || '') + '" alt="Foto ' + esc(m.nama) + '" loading="lazy"><em>' + (m.sekarang ? 'Kabinet saat ini' : 'Arsip') + '</em></div>' +
      '<div class="ak-info"><p class="tag">Masa bakti ' + esc(m.masa || '') + '</p><h2>' + esc(m.nama) + '</h2>' + (m.slogan && !kosong(m.slogan) ? '<p class="ak-slg">&ldquo;' + esc(m.slogan) + '&rdquo;</p>' : '') +
      '<div class="ak-lead">' + (m.ketua && !kosong(m.ketua) ? '<span><small>Ketua OSIS</small><b>' + esc(m.ketua) + '</b></span>' : '') + (m.wakil && !kosong(m.wakil) ? '<span><small>Wakil Ketua</small><b>' + esc(m.wakil) + '</b></span>' : '') + '</div>' +
      (m.deskripsi ? '<p class="ak-desc">' + esc(m.deskripsi) + '</p>' : '') +
      (stat.length ? '<div class="ak-stat">' + stat.map(function (s) { return '<div><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('') + '</div>' : '') +
      (m.tautan ? '<a class="btn btn-dark" href="' + esc(m.tautan) + '" target="_blank" rel="noopener">Lihat dokumentasi</a>' : (m.sekarang ? '<a class="btn btn-dark" href="pages/pengurus.html">Kenali pengurus</a>' : '')) + '</div></div>' +
      ((m.pencapaian || []).filter(function (c) { return !kosong(c); }).length ? '<div class="ak-sec"><h3>Pencapaian</h3><ol class="ak-cap">' + m.pencapaian.filter(function (c) { return !kosong(c); }).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol></div>' : '') +
      (m.program.length ? '<div class="ak-sec"><h3>Program unggulan</h3><div class="pg-grid">' + m.program.map(function (p, n) { var pa = p.album && m.album.filter(function (a) { return a.id === p.album || a.judul === p.album; })[0], pf = p.foto || (pa && (pa.foto || [])[0]) || ''; return '<button type="button" class="pg" data-pg="' + n + '">' + (pf ? '<span class="pg-c fit" style="--img:url(' + OSISU.abs(pf) + ')"><img src="' + esc(pf) + '" alt="" loading="lazy"></span>' : '') + '<b>' + esc(p.nama) + '</b>' + (p.waktu ? '<small>' + esc(p.waktu) + '</small>' : '') + '<span>Lihat detail &rarr;</span></button>'; }).join('') + '</div></div>' : '') +
      strukturHtml(m) +
      (m.album.length ? '<div class="ak-sec"><h3>Galeri kenangan</h3><p class="note" style="margin:-6px 0 14px">Pilih kegiatan untuk melihat foto dan videonya.</p><div class="alc-grid">' + m.album.map(function (a, n) { var fc = (a.foto || []).length, vc = (a.video || []).length; return '<button type="button" class="alc" data-al="' + n + '">' + cover(a) + '<span class="alc-t"><b>' + esc(a.judul) + '</b><small>' + [fc ? fc + ' foto' : '', vc ? vc + ' video' : '', a.tanggal || ''].filter(Boolean).join(' \u00b7 ') + '</small></span></button>'; }).join('') + '</div></div>' : '') +
      (allVid.length ? '<div class="ak-sec"><h3>Video</h3><div id="akv"></div></div>' : '') + (m._extra || '') + '</article>';
    var v = det.querySelector('#akv'); if (v && window.OSISVid) OSISVid.render(v, allVid);
    OSISFX.scan(); tengah(0); if (m._db) window.scrollTo(0, y);
    det.onclick = function (e) {
      var a = e.target.closest('[data-al]'); if (a) return bukaAlbum(m, m.album[+a.dataset.al]);
      var p = e.target.closest('[data-pg]'); if (p) return bukaProgram(m, m.program[+p.dataset.pg]);
      var g = e.target.closest('[data-g]'); if (g) { sg[m.id] = +g.dataset.g; var s = det.querySelector('#ast'); if (s) { var t0 = s.querySelector('.as-tabs'), x0 = t0 ? t0.scrollLeft : 0; s.outerHTML = strukturHtml(m); OSISFX.scan(); tengah(x0); } }
    };
  }
  tl.addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (b) show(+b.dataset.j); });
  tl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = Math.max(0, Math.min(L.length - 1, cur + (e.key === 'ArrowRight' ? 1 : -1))); show(n); var b = tl.querySelector('.on'); if (b) b.focus(); } });
  D.siap(function () {
    L = daftar(); var q = new URLSearchParams(location.search).get('k'), idx = 0;
    if (q) L.forEach(function (k, i) { if (k.id === q) idx = i; });
    show(idx, true);
  });
})();
