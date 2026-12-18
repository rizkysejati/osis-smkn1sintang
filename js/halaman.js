/* Halaman dalam tahap 2: profil, proker, agenda, riwayat, galeri, kontak */
(function () {
  var D = window.OSIS, esc = OSISU.esc, P = document.body.dataset.page;
  function $(id) { return document.getElementById(id); }
  function soc(id) {
    $(id).innerHTML = OSISU.sosialList().map(function (s, i) {
      return '<a class="soc" data-reveal style="--d:' + i + '" href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="si">' + s.icon + '</span><span><b>' + s.label + '</b><small>' + esc(s.handle) + '</small></span></a>';
    }).join('');
  }
  function bidangName(id) { var b = D.bidang.filter(function (x) { return x.id === id; })[0]; return b ? b.tab : id; }
  var R = {
    profil: function () {
      var k = D.kabinet;
      $('pjudul').innerHTML = 'Cakrawala <span class="gold">Akselerasi</span>'; $('pmakna').textContent = k.makna; $('pkomit').textContent = k.komitmen;
      $('ptagar').innerHTML = k.tagar.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
      $('pfoto').querySelector('img').src = k.foto; $('pfoto').style.setProperty('--img', 'url(' + OSISU.abs(k.foto) + ')');
      $('palamat').textContent = D.alamat;
      $('pbidang').innerHTML = D.bidang.map(function (b, i) {
        return '<article class="bcard" data-reveal style="--d:' + (i % 3) + '"><button type="button" class="thumb fit" data-lb="kabinet" data-i="' + b.fi + '" style="--img:url(' + esc(OSISU.abs(b.foto)) + ')"><img src="' + esc(b.foto) + '" alt="" loading="lazy"></button><div class="bt"><h3>' + esc(b.nama) + '</h3><p>' + esc(b.deskripsi) + '</p><div class="bm"><span>' + b.anggota.length + ' orang</span><a href="pages/pengurus.html#' + b.id + '">Lihat tim &rarr;</a></div></div></article>';
      }).join('');
    },
    proker: function () {
      var cur = 'semua', f = $('pfilter'), g = $('pgrid');
      f.innerHTML = '<button data-f="semua" class="on">Semua</button>' + D.bidang.map(function (b) { return '<button data-f="' + b.id + '">' + esc(b.tab) + '</button>'; }).join('');
      function draw() {
        var l = D.proker.filter(function (p) { return cur === 'semua' || p.bidang === cur; });
        g.innerHTML = l.length ? l.map(function (p, i) { return '<article class="card" data-reveal style="--d:' + (i % 3) + '"><span class="meta">' + esc(bidangName(p.bidang)) + ' \u00B7 ' + esc(p.waktu) + '</span><h3>' + esc(p.nama) + '</h3><p>' + esc(p.desc) + '</p></article>'; }).join('') : '<p class="empty">Belum ada program kerja.</p>';
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      draw();
    },
    agenda: function () {
      var up = D.events.map(function (e) { return { e: e, t: new Date(e.tanggal) }; }).filter(function (x) { return x.t > Date.now(); }).sort(function (a, b) { return a.t - b.t; });
      function d(t, o) { o.timeZone = 'Asia/Jakarta'; return t.toLocaleDateString('id-ID', o); }
      $('alist').innerHTML = up.length ? up.map(function (x, i) {
        return '<li class="ev" data-reveal style="--d:' + i + '"><div class="date"><b>' + d(x.t, { day: 'numeric' }) + '</b><span>' + d(x.t, { month: 'short' }).toUpperCase() + '</span></div><div><h4>' + esc(x.e.nama) + '</h4><p>' + d(x.t, { weekday: 'long', year: 'numeric' }) + ' \u00B7 ' + esc(x.e.lokasi || '') + '</p></div></li>';
      }).join('') : '<li class="empty">Belum ada agenda mendatang.</li>';
    },
    riwayat: function () {
      $('rtl').innerHTML = D.riwayat.map(function (r, i) {
        return '<div class="it" data-reveal style="--d:' + (i % 3) + '"><div class="card"><span class="meta">' + esc(r.kategori) + ' \u00B7 ' + esc(r.tanggal) + '</span><h3>' + esc(r.nama) + '</h3><p>' + esc(r.desc || 'Dokumentasi menyusul.') + '</p></div></div>';
      }).join('');
    },
    galeri: function () {
      var list = [{ src: D.kabinet.foto, label: 'Kabinet', title: 'Seluruh Pengurus ' + D.masaBakti, desc: D.kabinet.nama }];
      D.bidang.forEach(function (b) { if (b.foto) list.push({ src: b.foto, label: 'Bidang', title: b.nama, desc: b.deskripsi }); });
      D.koleksi.galeri = list;
      $('ggal').innerHTML = list.map(function (p, i) { return '<button type="button" data-lb="galeri" data-i="' + i + '" data-reveal style="--d:' + (i % 4) + '" aria-label="' + esc(p.title) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy"></button>'; }).join('');
      soc('gsoc');
    },
    ekskul: function () {
      var cats = ['semua'].concat(D.ekskul.map(function (x) { return x.kategori; }).filter(function (v, i, a) { return a.indexOf(v) === i; })), cur = 'semua', f = $('efilter'), g = $('egrid');
      f.innerHTML = cats.map(function (c, i) { return '<button data-f="' + esc(c) + '"' + (i ? '' : ' class="on"') + '>' + (i ? esc(c) : 'Semua') + '</button>'; }).join('');
      function draw() {
        g.innerHTML = D.ekskul.filter(function (x) { return cur === 'semua' || x.kategori === cur; }).map(function (x, i) { return '<article class="card" data-reveal style="--d:' + (i % 3) + '"><span class="meta">' + esc(x.kategori) + ' \u00B7 ' + esc(x.jadwal) + '</span><h3>' + esc(x.nama) + '</h3><p>' + esc(x.desc) + '</p></article>'; }).join('');
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      draw();
    },
    berita: function () {
      $('bgrid').innerHTML = D.berita.map(function (b, i) {
        return '<article class="card" data-reveal style="--d:' + (i % 3) + '"><span class="meta">' + esc(b.kategori) + ' \u00B7 ' + esc(b.tanggal) + '</span><h3>' + esc(b.judul) + '</h3><p>' + esc(b.ringkas) + '</p><p class="isi" hidden style="margin-top:10px">' + esc(b.isi) + '</p><button type="button" class="btn btn-dark" data-more style="margin-top:14px;padding:9px 18px;font-size:13px">Baca selengkapnya</button></article>';
      }).join('');
      $('bgrid').addEventListener('click', function (e) {
        var t = e.target.closest('[data-more]'); if (!t) return;
        var p = t.parentNode.querySelector('.isi'); p.hidden = !p.hidden; t.textContent = p.hidden ? 'Baca selengkapnya' : 'Tutup';
      });
      soc('bsoc');
    },
    kontak: function () {
      $('kalamat').textContent = D.alamat; $('kpeta').href = D.peta; soc('ksoc');
      $('kform').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target;
        var body = 'Nama: ' + f.nama.value + '\nKelas: ' + f.kelas.value + '\n\n' + f.pesan.value;
        location.href = 'mailto:osissmkn1sintang@gmail.com?subject=' + encodeURIComponent('Pesan dari website OSIS') + '&body=' + encodeURIComponent(body);
      });
    }
  };
  if (R[P]) R[P]();
  OSISFX.scan();
})();
