/* Halaman dalam tahap 2: profil, proker, agenda, riwayat, galeri, kontak */
(function () {
  var D = window.OSIS, esc = OSISU.esc, P = document.body.dataset.page;
  function $(id) { return document.getElementById(id); }
  function soc(id) {
    $(id).innerHTML = OSISU.sosialList().map(function (s, i) {
      return '<a class="soc" data-reveal style="--d:' + i + '" href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="si">' + s.icon + '</span><span><b>' + s.label + '</b><small>' + esc(s.handle) + '</small></span></a>';
    }).join('');
  }
  function modal(html) {
    var m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div class="m-box" role="dialog" aria-modal="true"><button type="button" class="m-x" aria-label="Tutup">&times;</button>' + html + '</div>';
    function close() { m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.m-x')) close(); });
    document.addEventListener('keydown', key); document.body.style.overflow = 'hidden'; document.body.appendChild(m); return m;
  }
  function tgl(t, o) { o.timeZone = 'Asia/Jakarta'; return t.toLocaleDateString('id-ID', o); }
  function jam(t) { return t.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).replace('.', ':') + ' WIB'; }
  function mailto(subject, body) { location.href = 'mailto:' + D.sosial.email.url.replace('mailto:', '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
  function ics(e) {
    var t = new Date(e.tanggal), f = function (d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ''); }, end = new Date(t.getTime() + 2 * 3600000);
    var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'UID:' + e.id + '@osis-smkn1sintang', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(t), 'DTEND:' + f(end), 'SUMMARY:' + e.nama, 'LOCATION:' + (e.lokasi || ''), 'DESCRIPTION:' + (e.deskripsi || ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = e.id + '.ics'; a.click();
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
        g.innerHTML = l.length ? l.map(function (p, i) { return '<button type="button" class="card card-btn" data-reveal data-p="' + D.proker.indexOf(p) + '" style="--d:' + (i % 3) + '"><span class="meta">' + esc(bidangName(p.bidang)) + ' \u00B7 ' + esc(p.waktu) + '</span><h3>' + esc(p.nama) + '</h3><p>' + esc(p.desc) + '</p><span class="go">Lihat detail &rarr;</span></button>'; }).join('') : '<p class="empty">Belum ada program kerja.</p>';
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      g.addEventListener('click', function (e) {
        var b = e.target.closest('[data-p]'); if (!b) return; var p = D.proker[+b.dataset.p];
        modal('<p class="tag">' + esc(bidangName(p.bidang)) + '</p><h3>' + esc(p.nama) + '</h3><div class="info"><div><b>Waktu</b>' + esc(p.waktu) + '</div><div><b>Sasaran</b>' + esc(p.sasaran || '-') + '</div><div><b>Status</b>' + esc(p.status || 'Rencana') + '</div></div><p class="m-desc">' + esc(p.desc) + '</p>' + (p.langkah && p.langkah.length ? '<h4 class="m-sub">Rencana pelaksanaan</h4><ol class="steps">' + p.langkah.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') + '<p class="note">Rincian program kerja ini contoh dan akan disesuaikan oleh pengurus.</p>');
      });
      draw();
    },
    agenda: function () {
      var all = D.events.map(function (e) { return { e: e, t: new Date(e.tanggal) }; }).sort(function (a, b) { return a.t - b.t; });
      var up = all.filter(function (x) { return x.t > Date.now(); });
      $('alist').innerHTML = up.length ? up.map(function (x, i) {
        return '<li data-reveal style="--d:' + i + '"><button type="button" class="ev" data-id="' + esc(x.e.id) + '"><div class="date"><b>' + tgl(x.t, { day: 'numeric' }) + '</b><span>' + tgl(x.t, { month: 'short' }).toUpperCase() + '</span></div><div><h4>' + esc(x.e.nama) + '</h4><p>' + tgl(x.t, { weekday: 'long', year: 'numeric' }) + ' \u00B7 ' + esc(x.e.lokasi || '') + '</p></div><span class="go">Detail &rarr;</span></button></li>';
      }).join('') : '<li class="empty">Belum ada agenda mendatang.</li>';
      var cal = $('kal'), cm = new Date(), BLN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
      var first = all[0] && all.filter(function (a) { return a.t > Date.now(); })[0]; if (first) cm = first.t;
      var cy = +tgl(cm, { year: 'numeric' }), cmo = +tgl(cm, { month: 'numeric' }) - 1;
      function key(t) { return tgl(t, { year: 'numeric' }) + '-' + (+tgl(t, { month: 'numeric' }) - 1) + '-' + (+tgl(t, { day: 'numeric' })); }
      function drawCal() {
        if (!cal) return;
        var map = {}; all.forEach(function (a) { var k = key(a.t); (map[k] = map[k] || []).push(a.e); });
        var start = new Date(cy, cmo, 1).getDay(), days = new Date(cy, cmo + 1, 0).getDate(), now = new Date(), cells = '';
        ['Min','Sen','Sel','Rab','Kam','Jum','Sab'].forEach(function (h) { cells += '<span class="dow">' + h + '</span>'; });
        for (var i = 0; i < start; i++) cells += '<span class="blank"></span>';
        for (var d = 1; d <= days; d++) {
          var ev = map[cy + '-' + cmo + '-' + d], today = (now.getFullYear() === cy && now.getMonth() === cmo && now.getDate() === d);
          cells += ev ? '<button type="button" class="day has' + (today ? ' today' : '') + '" data-day="' + ev[0].id + '" aria-label="' + d + ' ' + BLN[cmo] + ': ' + esc(ev[0].nama) + '">' + d + '<i></i></button>' : '<span class="day' + (today ? ' today' : '') + '">' + d + '</span>';
        }
        cal.innerHTML = '<div class="cal-head"><button type="button" data-nav="-1" aria-label="Bulan sebelumnya">&lsaquo;</button><h3>' + BLN[cmo] + ' ' + cy + '</h3><button type="button" data-nav="1" aria-label="Bulan berikutnya">&rsaquo;</button></div><div class="cal-grid">' + cells + '</div><p class="cal-note"><i></i> Tanggal bertanda titik memiliki agenda. Ketuk untuk melihat detail.</p>';
      }
      if (cal) cal.addEventListener('click', function (e) {
        var n = e.target.closest('[data-nav]'), d = e.target.closest('[data-day]');
        if (n) { cmo += +n.dataset.nav; if (cmo < 0) { cmo = 11; cy--; } if (cmo > 11) { cmo = 0; cy++; } drawCal(); }
        else if (d) open(d.dataset.day);
      });
      drawCal();
      function open(id) {
        var x = all.filter(function (a) { return a.e.id === id; })[0]; if (!x) return; var e = x.e;
        var m = modal('<p class="tag">' + esc(e.kategori || 'Agenda') + '</p><h3>' + esc(e.nama) + '</h3><div class="info"><div><b>Tanggal</b>' + tgl(x.t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '</div><div><b>Waktu</b>' + jam(x.t) + '</div><div><b>Tempat</b>' + esc(e.lokasi || '-') + '</div><div><b>Penanggung jawab</b>' + esc(e.pj || '-') + '</div></div><p class="m-desc">' + esc(e.deskripsi || 'Detail menyusul.') + '</p><button type="button" class="btn btn-yellow" data-ics>Tambah ke kalender</button>');
        m.querySelector('[data-ics]').addEventListener('click', function () { ics(e); });
        history.replaceState(null, '', location.pathname + '#' + id);
      }
      $('alist').addEventListener('click', function (ev) { var b = ev.target.closest('[data-id]'); if (b) open(b.dataset.id); });
      var h = location.hash.slice(1); if (h) open(h);
    },
    daftar: function () {
      function status(l) { return new Date(l.tutup) > Date.now(); }
      $('dgrid').innerHTML = D.lomba.map(function (l, i) {
        var on = status(l);
        return '<article class="card" data-reveal style="--d:' + (i % 3) + '"><span class="meta">' + (on ? 'Dibuka' : 'Ditutup') + ' \u00B7 ' + esc(l.tingkat) + '</span><h3>' + esc(l.nama) + '</h3><p>' + esc(l.desc) + '</p><p style="margin-top:10px;font-size:13px"><b>Tutup:</b> ' + tgl(new Date(l.tutup), { day: 'numeric', month: 'long', year: 'numeric' }) + '</p><button type="button" class="btn ' + (on ? 'btn-yellow' : 'btn-dark') + '" data-l="' + esc(l.id) + '" style="margin-top:14px;padding:10px 20px;font-size:14px"' + (on ? '' : ' disabled') + '>' + (on ? 'Daftar' : 'Pendaftaran ditutup') + '</button></article>';
      }).join('');
      $('dgrid').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-l]'); if (!b || b.disabled) return;
        var l = D.lomba.filter(function (x) { return x.id === b.dataset.l; })[0];
        var m = modal('<p class="tag">Pendaftaran</p><h3>' + esc(l.nama) + '</h3><p class="m-desc">Hadiah: ' + esc(l.hadiah) + '</p><ul class="syarat">' + l.syarat.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><form class="mform"><input name="nama" placeholder="Nama lengkap / nama tim" required><input name="kelas" placeholder="Kelas" required><input name="kontak" placeholder="No. WhatsApp" required><button class="btn btn-yellow" type="submit">Kirim pendaftaran lewat Email</button></form><p class="note">Membuka aplikasi email. Pendaftaran online otomatis menyusul.</p>');
        m.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var f = e.target; mailto('Pendaftaran ' + l.nama, 'Lomba: ' + l.nama + '\nNama: ' + f.nama.value + '\nKelas: ' + f.kelas.value + '\nKontak: ' + f.kontak.value); });
      });
    },
    aspirasi: function () {
      $('abidang').innerHTML = '<option value="Umum">Umum / OSIS</option>' + D.bidang.map(function (b) { return '<option>' + esc(b.nama) + '</option>'; }).join('');
      $('aform').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target, anon = f.anon.checked;
        mailto('[Aspirasi] ' + f.kategori.value + ' - ' + f.bidang.value, 'Kategori: ' + f.kategori.value + '\nUntuk: ' + f.bidang.value + '\nPengirim: ' + (anon ? 'Anonim' : (f.nama.value || '-') + ' (' + (f.kelas.value || '-') + ')') + '\n\n' + f.pesan.value);
      });
    },
    riwayat: function () {
      D.koleksi.riwayat = D.riwayat.filter(function (r) { return r.foto; }).map(function (r) { return { src: r.foto, label: r.kategori, title: r.nama, desc: r.tanggal + ' \u2014 ' + (r.desc || '') }; });
      var n = -1;
      $('rtl').innerHTML = D.riwayat.map(function (r, i) {
        var ph = r.foto ? '<button type="button" class="rph fit" data-lb="riwayat" data-i="' + (++n) + '" style="--img:url(' + OSISU.abs(r.foto) + ')" aria-label="Perbesar foto ' + esc(r.nama) + '"><img src="' + esc(r.foto) + '" alt="' + esc(r.nama) + '" loading="lazy"><em>' + esc(r.kategori) + '</em></button>' : '<div class="rph"><em>' + esc(r.kategori) + '</em>Foto menyusul</div>';
        return '<div class="it" data-reveal style="--d:' + (i % 3) + '"><div class="card rcard-l">' + ph + '<div class="rt"><span class="meta">' + esc(r.tanggal) + '</span><h3>' + esc(r.nama) + '</h3><p>' + esc(r.desc || 'Dokumentasi menyusul.') + '</p></div></div></div>';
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
