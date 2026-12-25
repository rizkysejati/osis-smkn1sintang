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
  function kirim(tabel, row) {
    var c = D.supabase; if (!c) return Promise.reject();
    return fetch(c.url + '/rest/v1/' + tabel, { method: 'POST', headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); });
  }
  function kirimForm(form, tabel, row, fallback, okMsg) {
    var btn = form.querySelector('[type=submit]'), t = btn.textContent; btn.disabled = true; btn.textContent = 'Mengirim...';
    kirim(tabel, row).then(function () { form.reset(); var x = document.querySelector('.modal .m-x'); if (x) x.click(); if (typeof okMsg === 'function') okMsg(); else toastMsg(okMsg); }, function () { OSISUI.konfirmasi('Server sedang sibuk', 'Pesanmu belum tersimpan. Kirim lewat aplikasi email sebagai cadangan?', { ya: 'Buka email' }).then(function (y) { if (y) fallback(); }); }).then(function () { btn.disabled = false; btn.textContent = t; });
  }
  function toastMsg(m, gagal) { return gagal ? OSISUI.gagal('Terjadi kendala', m) : OSISUI.sukses('Berhasil terkirim', m); }
  function tgl(t, o) { o.timeZone = 'Asia/Jakarta'; return t.toLocaleDateString('id-ID', o); }
  function jam(t) { return t.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).replace('.', ':') + ' WIB'; }
  function mailto(subject, body) { location.href = 'mailto:' + D.sosial.email.url.replace('mailto:', '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
  function ics(e) {
    var t = new Date(e.tanggal), f = function (d) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ''); }, end = new Date(t.getTime() + 2 * 3600000);
    var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'UID:' + e.id + '@osis-smkn1sintang', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(t), 'DTEND:' + f(end), 'SUMMARY:' + e.nama, 'LOCATION:' + (e.lokasi || ''), 'DESCRIPTION:' + (e.deskripsi || ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = e.id + '.ics'; a.click();
  }
  function videoEmbed() { return '<iframe src="https://www.instagram.com/p/' + D.video.id + '/embed" title="' + esc(D.video.judul) + '" loading="lazy" allowfullscreen scrolling="no"></iframe><a class="vlink" href="' + D.video.url + '" target="_blank" rel="noopener">Buka di Instagram &rarr;</a>'; }
  window.OSISVideo = videoEmbed;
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
        modal('<p class="tag">' + esc(bidangName(p.bidang)) + '</p><h3>' + esc(p.nama) + '</h3><div class="info"><div><b>Waktu</b>' + esc(p.waktu) + '</div><div><b>Sasaran</b>' + esc(p.sasaran || '-') + '</div><div><b>Status</b>' + esc(p.status || 'Rencana') + '</div></div><p class="m-desc">' + esc(p.desc) + '</p>' + [['Latar belakang', p.latar], ['Tujuan', p.tujuan], ['Tempat', p.tempat], ['Parameter keberhasilan', p.parameter], ['Kebutuhan dana', p.dana], ['Penanggung jawab', p.pj]].filter(function (x) { return x[1]; }).map(function (x) { return '<h4 class="m-sub">' + x[0] + '</h4><p class="m-desc">' + esc(x[1]) + '</p>'; }).join('') + (p.langkah && p.langkah.length ? '<h4 class="m-sub">Rencana pelaksanaan</h4><ol class="steps">' + p.langkah.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') + (p.latar ? '<p class="note">Rancangan program kerja, dapat disesuaikan oleh pengurus.</p>' : '<p class="note">Rincian program kerja ini contoh dan akan disesuaikan oleh pengurus.</p>'));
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
        var mo = BLN.map(function (n, k) { return '<option value="' + k + '"' + (k === cmo ? ' selected' : '') + '>' + n + '</option>'; }).join(''), yo = ''; for (var yy = now.getFullYear() - 3; yy <= now.getFullYear() + 3; yy++) yo += '<option' + (yy === cy ? ' selected' : '') + '>' + yy + '</option>';
        cal.innerHTML = '<div class="cal-head"><button type="button" data-nav="-1" aria-label="Bulan sebelumnya">&lsaquo;</button><div class="cal-sel"><select id="calM" aria-label="Pilih bulan">' + mo + '</select><select id="calY" aria-label="Pilih tahun">' + yo + '</select></div><button type="button" data-nav="1" aria-label="Bulan berikutnya">&rsaquo;</button></div><button type="button" class="cal-today" data-today>Hari ini</button><div class="cal-grid">' + cells + '</div><p class="cal-note"><i></i> Tanggal bertanda titik memiliki agenda. Ketuk untuk melihat detail.</p>';
      }
      if (cal) cal.addEventListener('click', function (e) {
        var n = e.target.closest('[data-nav]'), d = e.target.closest('[data-day]');
        if (n) { cmo += +n.dataset.nav; if (cmo < 0) { cmo = 11; cy--; } if (cmo > 11) { cmo = 0; cy++; } drawCal(); }
        else if (d) open(d.dataset.day);
      });
      if (cal) cal.addEventListener('change', function (e) { if (e.target.id === 'calM') cmo = +e.target.value; else if (e.target.id === 'calY') cy = +e.target.value; else return; drawCal(); });
      if (cal) cal.addEventListener('click', function (e) { if (e.target.closest('[data-today]')) { var n = new Date(); cy = n.getFullYear(); cmo = n.getMonth(); drawCal(); } });
      drawCal();
      function open(id) {
        var x = all.filter(function (a) { return a.e.id === id; })[0]; if (!x) return; var e = x.e;
        var m = modal('<p class="tag">' + esc(e.kategori || 'Agenda') + '</p><h3>' + esc(e.nama) + '</h3><div class="info"><div><b>Tanggal</b>' + tgl(x.t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (e.selesai ? ' s.d. ' + tgl(new Date(e.selesai + 'T12:00:00+07:00'), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '') + '</div><div><b>Waktu</b>' + jam(x.t) + '</div><div><b>Tempat</b>' + esc(e.lokasi || '-') + (e.peta ? ' · <a href="' + esc(e.peta) + '" target="_blank" rel="noopener">Buka peta</a>' : '') + '</div><div><b>Penanggung jawab</b>' + esc(e.pj || '-') + '</div></div><p class="m-desc">' + esc(e.deskripsi || 'Detail menyusul.') + '</p><button type="button" class="btn btn-yellow" data-ics>Tambah ke kalender</button>');
        m.querySelector('[data-ics]').addEventListener('click', function () { ics(e); });
        history.replaceState(null, '', location.pathname + '#' + id);
      }
      $('alist').addEventListener('click', function (ev) { var b = ev.target.closest('[data-id]'); if (b) open(b.dataset.id); });
      var h = location.hash.slice(1); if (h) open(h);
    },
    daftar: function () {
      function suratSelesai(l, jaw) {
        OSISUI.sukses('Pendaftaran terkirim', 'Langkah berikutnya: unduh surat di bawah, cetak, minta tanda tangan wali kelas dan orang tua, lalu serahkan ke ruang OSIS. Data dirimu sudah terisi otomatis.');
        var box = document.querySelector('.ui-ov .ui-box .ui-p'); if (!box) return;
        var w = document.createElement('div'); w.className = 'tiket'; w.innerHTML = '<button type="button" class="ui-b utama">Unduh surat (PDF)</button>';
        box.appendChild(w); var bt = w.querySelector('button');
        bt.addEventListener('click', function () {
          var t0 = bt.textContent; bt.disabled = true; bt.textContent = 'Menyiapkan...';
          OSISSurat.buat(OSISSurat.dariJawaban(jaw)).then(function (b) { OSISSurat.simpan(b, 'Surat Pendaftaran OSIS - ' + String((jaw.filter(function (x) { return x.kunci === 'nama'; })[0] || {}).a || 'siswa').replace(/[^\w ]+/g, '').trim() + '.pdf'); }, function () { OSISUI.gagal('Surat belum bisa dibuat', 'Coba lagi, atau unduh surat kosong di kartu pendaftaran lalu isi dengan tulisan tangan.'); }).then(function () { bt.disabled = false; bt.textContent = t0; });
        });
      }
      var BAWAAN = [{ id: 'nama', kunci: 'nama', label: 'Nama lengkap / nama tim', tipe: 'teks', wajib: 1 }, { id: 'kelas', kunci: 'kelas', label: 'Kelas', tipe: 'teks', wajib: 1 }, { id: 'kontak', kunci: 'kontak', label: 'No. WhatsApp', tipe: 'telepon', wajib: 1 }];
      var MB5 = 5 * 1024 * 1024, MBV = 20 * 1024 * 1024, VID = /\.(mp4|mov|webm)$/i, OK = /\.(pdf|jpe?g|png|webp|docx?|mp4|mov|webm)$/i;
      function status(l) { return new Date(l.tutup) > Date.now(); }
      function qs(l) { return l.pertanyaan && l.pertanyaan.length ? l.pertanyaan : BAWAAN; }
      function extra(l) {
        return (l.formulir ? '<a class="lnk-s" href="' + esc(l.formulir) + '" target="_blank" rel="noopener" download>\u2B07 Unduh formulir fisik</a>' : '') + (l.tautanKumpul ? '<a class="lnk-s" href="' + esc(l.tautanKumpul) + '" target="_blank" rel="noopener">\u2197 Kumpul lewat tautan</a>' : '');
      }
      function field(x) {
        var id = 'q_' + x.id, req = x.wajib ? ' required data-label="' + esc(x.label) + '"' : '', lab = '<label class="qlab" for="' + id + '">' + esc(x.label) + (x.wajib ? ' *' : '') + '</label>', hint = x.hint ? '<small class="qhint">' + esc(x.hint) + '</small>' : '', o = x.opsi || [];
        switch (x.tipe) {
          case 'panjang': return lab + '<textarea id="' + id + '" name="' + id + '" rows="3"' + req + '></textarea>' + hint;
          case 'angka': return lab + '<input id="' + id + '" name="' + id + '" type="number" inputmode="numeric"' + req + '>' + hint;
          case 'telepon': return lab + '<input id="' + id + '" name="' + id + '" type="tel" inputmode="tel" minlength="5"' + req + '>' + hint;
          case 'tanggal': return lab + '<input id="' + id + '" name="' + id + '" type="date"' + req + '>' + hint;
          case 'tautan': return lab + '<input id="' + id + '" name="' + id + '" type="url" placeholder="https://"' + req + '>' + hint;
          case 'dropdown': return lab + '<select id="' + id + '" name="' + id + '"' + req + '><option value="">\u2014 pilih \u2014</option>' + o.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select>' + hint;
          case 'pilihan': return '<span class="qlab">' + esc(x.label) + (x.wajib ? ' *' : '') + '</span><div class="qgrp">' + o.map(function (t) { return '<label><input type="radio" name="' + id + '" value="' + esc(t) + '"> ' + esc(t) + '</label>'; }).join('') + '</div>' + hint;
          case 'centang': return '<span class="qlab">' + esc(x.label) + (x.wajib ? ' *' : '') + '</span><div class="qgrp">' + o.map(function (t) { return '<label><input type="checkbox" name="' + id + '" value="' + esc(t) + '"> ' + esc(t) + '</label>'; }).join('') + '</div>' + hint;
          case 'berkas': return lab + '<input id="' + id + '" name="' + id + '" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.mp4,.mov,.webm"><small class="qhint">PDF, gambar, atau Word maks 5 MB. Video (MP4/MOV/WebM) maks 20 MB.</small>' + hint;
          case 'berkas_tautan': return '<span class="qlab">' + esc(x.label) + (x.wajib ? ' *' : '') + '</span><div class="qgrp bt" data-bt="' + x.id + '"><label><input type="radio" name="' + id + '_m" value="berkas" checked> Unggah berkas</label><label><input type="radio" name="' + id + '_m" value="tautan"> Tempel tautan</label></div><input id="' + id + '_f" name="' + id + '_f" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.mp4,.mov,.webm"><input id="' + id + '_t" name="' + id + '_t" type="url" placeholder="https://drive.google.com/..." hidden><small class="qhint">Berkas maks 5 MB (video maks 20 MB), atau tempel tautan Google Drive.</small>' + hint;
          default: return lab + '<input id="' + id + '" name="' + id + '" type="text" maxlength="300"' + (x.kunci === 'nama' ? ' minlength="2"' : '') + req + '>' + hint;
        }
      }
      function slug(t, n) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, n || 30); }
      function unggah(file, lid, peserta, label) {
        var c = D.supabase, ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, ''),
          nm = [slug(peserta, 28), slug(label, 20)].filter(Boolean).join('-') || 'berkas',
          path = String(lid).replace(/[^a-z0-9-]/gi, '') + '/' + nm + '-' + Math.random().toString(36).slice(2, 6) + '.' + ext;
        return fetch(c.url + '/storage/v1/object/osis-berkas/' + path, { method: 'POST', headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' }, body: file }).then(function (r) { if (!r.ok) throw new Error(r.status); return { path: path, nama: file.name }; });
      }
      $('dgrid').innerHTML = D.lomba.map(function (l, i) {
        var on = status(l);
        return '<article class="card" data-reveal style="--d:' + (i % 3) + '"><span class="meta">' + (on ? 'Dibuka' : 'Ditutup') + ' \u00B7 ' + esc(l.tingkat) + '</span><h3>' + esc(l.nama) + '</h3><p>' + esc(l.desc) + '</p><p style="margin-top:10px;font-size:13px"><b>Tutup:</b> ' + tgl(new Date(l.tutup), { day: 'numeric', month: 'long', year: 'numeric' }) + '</p><button type="button" class="btn ' + (on ? 'btn-yellow' : 'btn-dark') + '" data-l="' + esc(l.id) + '" style="margin-top:14px;padding:10px 20px;font-size:14px"' + (on ? '' : ' disabled') + '>' + (on ? 'Daftar' : 'Pendaftaran ditutup') + '</button>' + (l.formulir || l.tautanKumpul ? '<div class="lnks">' + extra(l) + '</div>' : '') + '</article>';
      }).join('');
      $('dgrid').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-l]'); if (!b || b.disabled) return;
        var l = D.lomba.filter(function (x) { return x.id === b.dataset.l; })[0], Q = qs(l);
        var m = modal('<p class="tag">Pendaftaran</p><h3>' + esc(l.nama) + '</h3><p class="m-desc">Hadiah: ' + esc(l.hadiah) + '</p><ul class="syarat">' + (l.syarat || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' + (l.formulir || l.tautanKumpul ? '<div class="lnks">' + extra(l) + '</div>' : '') + '<form class="mform qform" novalidate>' + Q.map(field).join('') + '<button class="btn btn-yellow" type="submit">Kirim pendaftaran</button></form><p class="note">Data tersimpan di sistem OSIS.</p>');
        var f = m.querySelector('form');
        f.addEventListener('change', function (e) {
          var g = e.target.closest('[data-bt]'); if (!g || e.target.type !== 'radio') return; var id = 'q_' + g.dataset.bt, tau = e.target.value === 'tautan';
          f.elements[id + '_f'].hidden = tau; f.elements[id + '_t'].hidden = !tau;
        });
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var jaw = [], bad = [], base = {};
          for (var i = 0; i < Q.length; i++) {
            var x = Q[i], id = 'q_' + x.id, a = '', el;
            if (x.tipe === 'pilihan') { el = f.querySelector('input[name="' + id + '"]:checked'); a = el ? el.value : ''; }
            else if (x.tipe === 'centang') { a = Array.prototype.map.call(f.querySelectorAll('input[name="' + id + '"]:checked'), function (c) { return c.value; }); }
            else if (x.tipe === 'berkas' || x.tipe === 'berkas_tautan') {
              var tau = x.tipe === 'berkas_tautan' && f.querySelector('input[name="' + id + '_m"]:checked').value === 'tautan';
              if (tau) a = f.elements[id + '_t'].value.trim();
              else {
                var fl = (x.tipe === 'berkas' ? f.elements[id] : f.elements[id + '_f']).files[0];
                if (fl) {
                  if (fl.size > (VID.test(fl.name) ? MBV : MB5)) return OSISUI.gagal('Berkas terlalu besar', '"' + fl.name + '" melebihi ' + (VID.test(fl.name) ? '20' : '5') + ' MB. Kecilkan ukurannya atau tempel tautan Google Drive.');
                  if (!OK.test(fl.name)) return OSISUI.gagal('Jenis berkas tidak didukung', 'Gunakan PDF, gambar (JPG/PNG/WebP), Word, atau video (MP4/MOV/WebM).');
                  a = { __file: fl };
                }
              }
            } else a = (f.elements[id].value || '').trim();
            var kosong = Array.isArray(a) ? !a.length : (a === '' || a == null);
            if (x.wajib && kosong) bad.push(x.label);
            jaw.push({ q: x.label, a: a, tipe: x.tipe, kunci: x.kunci });
          }
          if (bad.length) return OSISUI.gagal('Data belum lengkap', 'Mohon lengkapi:', '<ul class="ui-list">' + bad.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>');
          var btn = f.querySelector('[type=submit]'), t0 = btn.textContent; btn.disabled = true; btn.textContent = 'Mengunggah...';
          Promise.all(jaw.map(function (j) { return (j.a && j.a.__file) ? unggah(j.a.__file, l.id, ((jaw.filter(function (x) { return x.kunci === 'nama'; })[0] || jaw[0]).a), j.q).then(function (r) { j.a = r; }) : Promise.resolve(); })).then(function () {
            jaw.forEach(function (j) { if (j.kunci) base[j.kunci] = j.a; });
            btn.disabled = false; btn.textContent = t0;
            var row = { lomba_id: l.id, lomba_nama: l.nama, nama: String(base.nama || jaw[0].a || '-'), kelas: base.kelas ? String(base.kelas) : null, kontak: base.kontak ? String(base.kontak) : null, jawaban: jaw.map(function (j) { var o = { q: j.q, a: j.a, tipe: j.tipe }; if (j.kunci) o.k = j.kunci; return o; }) };
            kirimForm(f, 'osis_pendaftaran', row, function () { mailto('Pendaftaran ' + l.nama, 'Lomba: ' + l.nama + '\n' + jaw.map(function (j) { return j.q + ': ' + (j.a && j.a.nama ? j.a.nama + ' (berkas, kirim terpisah)' : Array.isArray(j.a) ? j.a.join(', ') : j.a); }).join('\n')); }, l.surat ? function () { suratSelesai(l, jaw); } : 'Pendaftaran terkirim. Panitia akan menghubungimu.');
          }, function () { btn.disabled = false; btn.textContent = t0; OSISUI.gagal('Berkas gagal diunggah', 'Periksa koneksi internet lalu coba lagi, atau tempel tautan Google Drive sebagai gantinya.'); });
        });
      });
    },
    aspirasi: function () {
      $('abidang').innerHTML = '<option value="Umum">Umum / OSIS</option>' + D.bidang.map(function (b) { return '<option>' + esc(b.nama) + '</option>'; }).join('');
      function tiketBaru() {
        var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', a = new Uint8Array(8), k = 'ASP-', i;
        (window.crypto || window.msCrypto).getRandomValues(a);
        for (i = 0; i < 8; i++) k += abc[a[i] % abc.length];
        return k;
      }
      function salin(t, btn) {
        function ok() { btn.textContent = 'Tersalin \u2713'; setTimeout(function () { btn.textContent = 'Salin nomor'; }, 1800); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {});
        else { var x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); ok(); } catch (e) {} x.remove(); }
      }
      function tunjukTiket(k) {
        OSISUI.sukses('Aspirasi terkirim', 'Terima kasih, suaramu sudah masuk. Simpan nomor tiket ini untuk melacak tanggapan pengurus.').then(function () {});
        var box = document.querySelector('.ui-ov .ui-box .ui-p'); if (!box) return;
        var w = document.createElement('div'); w.className = 'tiket'; w.innerHTML = '<b>' + k + '</b><button type="button" class="ui-b">Salin nomor</button>';
        box.appendChild(w); w.querySelector('button').addEventListener('click', function (e) { salin(k, e.target); });
        var inp = $('lkode'); if (inp) inp.value = k;
      }
      $('aform').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target, anon = f.anon.checked; if (f.website && f.website.value) return;
        var kode = tiketBaru();
        kirimForm(f, 'osis_aspirasi', { tiket: kode, kategori: f.kategori.value, untuk: f.bidang.value, anonim: anon, nama: anon ? null : (f.nama.value || null), kelas: anon ? null : (f.kelas.value || null), isi: f.pesan.value }, function () {
          mailto('[Aspirasi] ' + f.kategori.value + ' - ' + f.bidang.value, 'Kategori: ' + f.kategori.value + '\nUntuk: ' + f.bidang.value + '\nPengirim: ' + (anon ? 'Anonim' : (f.nama.value || '-') + ' (' + (f.kelas.value || '-') + ')') + '\n\n' + f.pesan.value);
        }, function () { tunjukTiket(kode); });
      });
      var LAB = { baru: ['Diterima', 'Aspirasimu sudah masuk dan menunggu dibaca pengurus.'], dibaca: ['Sudah dibaca', 'Pengurus sudah membaca aspirasimu.'], ditindak: ['Sedang ditindaklanjuti', 'Pengurus sedang memproses aspirasimu.'], selesai: ['Selesai', 'Aspirasimu sudah ditangani.'] };
      var lf = $('lform'); if (!lf) return;
      lf.addEventListener('submit', function (e) {
        e.preventDefault(); var kode = $('lkode').value.trim().toUpperCase(), out = $('lhasil'), c = D.supabase, btn = lf.querySelector('[type=submit]');
        if (!/^ASP-[A-Z2-9]{8}$/.test(kode)) { out.innerHTML = ''; OSISUI.gagal('Nomor tiket tidak valid', 'Format nomor tiket: ASP- lalu 8 huruf/angka, contoh ASP-K7M2QX9P.'); return; }
        if (!c) { OSISUI.gagal('Belum tersambung', 'Layanan pelacakan belum aktif.'); return; }
        btn.disabled = true; btn.textContent = 'Mencari...';
        fetch(c.url + '/rest/v1/rpc/osis_lacak_aspirasi', { method: 'POST', headers: { apikey: c.key, Authorization: 'Bearer ' + c.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ kode: kode }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (j) {
            if (!j) { out.innerHTML = '<p class="lmiss">Nomor tiket tidak ditemukan. Periksa lagi penulisannya.</p>'; return; }
            var st = LAB[j.status] || LAB.baru, urut = ['baru', 'dibaca', 'ditindak', 'selesai'], at = Math.max(0, urut.indexOf(j.status));
            var langkah = urut.map(function (u, i) { return '<li class="' + (i < at ? 'done' : i === at ? 'now' : '') + '"><i></i><span>' + LAB[u][0] + '</span></li>'; }).join('');
            var d = function (t) { return t ? new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' }) : ''; };
            out.innerHTML = '<div class="lcard"><p class="lk">' + esc(kode) + '</p><h3>' + esc(st[0]) + '</h3><p>' + esc(st[1]) + '</p><ol class="lsteps">' + langkah + '</ol><p class="lmeta">' + esc(j.kategori) + ' \u00b7 untuk ' + esc(j.untuk) + ' \u00b7 dikirim ' + d(j.dikirim) + '</p>' + (j.tanggapan ? '<div class="ltang"><b>Tanggapan pengurus' + (j.ditanggapi ? ' (' + d(j.ditanggapi) + ')' : '') + '</b><p>' + esc(j.tanggapan).replace(/\n/g, '<br>') + '</p></div>' : '<p class="lmeta">Belum ada tanggapan tertulis.</p>') + '</div>';
          })
          .catch(function () { OSISUI.gagal('Gagal memeriksa', 'Server sedang sibuk. Coba lagi sebentar lagi.'); })
          .then(function () { btn.disabled = false; btn.textContent = 'Lacak'; });
      });
    },
    riwayat: function () {
      var cats = ['Semua'].concat(D.riwayat.map(function (r) { return r.kategori; }).filter(function (v, i, a) { return a.indexOf(v) === i; })), cur = 'Semua', f = $('rfilter'), g = $('rgrid');
      f.innerHTML = cats.map(function (c, i) { return '<button type="button" data-f="' + esc(c) + '"' + (i ? '' : ' class="on"') + '>' + esc(c) + '</button>'; }).join('');
      function draw() {
        var l = D.riwayat.filter(function (r) { return cur === 'Semua' || r.kategori === cur; });
        D.riwayat.forEach(function (r) { D.koleksi['riwayat-' + r.id] = (r.fotos || [r.foto]).map(function (f, k, a) { return { src: f, label: r.kategori + (a.length > 1 ? ' \u00B7 ' + (k + 1) + '/' + a.length : ''), title: r.nama, desc: r.tanggal + ' \u2014 ' + (r.desc || '') }; }); });
        g.innerHTML = l.map(function (r, i) {
          return '<article class="rk" data-reveal style="--d:' + (i % 3) + '"><button type="button" class="rk-ph fit" data-lb="riwayat-' + r.id + '" data-i="0" style="--img:url(' + OSISU.abs(r.foto) + ')" aria-label="Perbesar foto ' + esc(r.nama) + '"><img src="' + esc(r.foto) + '" alt="' + esc(r.nama) + '" loading="lazy"><em>' + esc(r.kategori) + '</em></button><div class="rk-b"><span class="rk-d">' + esc(r.tanggal) + '</span><h3>' + esc(r.nama) + '</h3><p>' + esc(r.desc) + '</p><button type="button" class="rk-l" data-lb="riwayat-' + r.id + '" data-i="0">Lihat dokumentasi (' + (r.fotos || [r.foto]).length + ' foto) &rarr;</button></div></article>';
        }).join('') || '<p class="empty">Belum ada kegiatan.</p>';
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      draw();
    },
    galeri: function () {
      var cats = ['Semua'].concat(D.galeriItems.map(function (r) { return r.kategori; }).filter(function (v, i, a) { return a.indexOf(v) === i; })).concat(['Video']), cur = 'Semua', f = $('gfilter'), g = $('ggal');
      f.innerHTML = cats.map(function (c, i) { return '<button type="button" data-f="' + esc(c) + '"' + (i ? '' : ' class="on"') + '>' + esc(c) + '</button>'; }).join('');
      function draw() {
        if (cur === 'Video') { g.className = 'vid'; g.innerHTML = '<div class="vbox">' + videoEmbed() + '</div>'; return; }
        g.className = 'gal';
        var l = D.galeriItems.filter(function (r) { return cur === 'Semua' || r.kategori === cur; });
        D.koleksi.galeri = l.map(function (p) { return { src: p.src, label: p.kategori, title: p.title, desc: p.desc }; });
        g.innerHTML = l.map(function (p, i) { return '<button type="button" class="gi" data-lb="galeri" data-i="' + i + '" data-reveal style="--d:' + (i % 4) + '" aria-label="' + esc(p.title) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy"></button>'; }).join('');
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      draw(); soc('gsoc');
    },
    ekskul: function () {
      var cats = ['Semua'].concat(D.ekskul.map(function (x) { return x.kategori; }).filter(function (v, i, a) { return a.indexOf(v) === i; })), cur = 'Semua', f = $('efilter'), g = $('egrid');
      f.innerHTML = cats.map(function (c, i) { return '<button type="button" data-f="' + esc(c) + '"' + (i ? '' : ' class="on"') + '>' + esc(c) + '</button>'; }).join('');
      function draw() {
        g.innerHTML = D.ekskul.map(function (x, i) { return { x: x, i: i }; }).filter(function (o) { return cur === 'Semua' || o.x.kategori === cur; }).map(function (o, k) {
          return '<button type="button" class="card card-btn" data-reveal data-e="' + o.i + '" style="--d:' + (k % 3) + '"><span class="meta">' + esc(o.x.kategori) + ' \u00B7 ' + esc(o.x.hari) + '</span><h3>' + esc(o.x.nama) + '</h3><p>' + esc(o.x.desc) + '</p><span class="go">Lihat detail &rarr;</span></button>';
        }).join('');
        OSISFX.scan();
      }
      f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.f; f.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
      g.addEventListener('click', function (e) {
        var b = e.target.closest('[data-e]'); if (!b) return; var x = D.ekskul[+b.dataset.e];
        modal('<p class="tag">' + esc(x.kategori) + '</p><h3>' + esc(x.nama) + '</h3><div class="info"><div><b>Pembina</b>' + esc(x.pembina) + '</div><div><b>Hari</b>' + esc(x.hari) + '</div><div><b>Jam</b>' + esc(x.jam) + '</div><div><b>Tempat</b>' + esc(x.tempat) + '</div></div><p class="m-desc">' + esc(x.desc) + '</p><h4 class="m-sub">Kegiatan</h4><ol class="steps">' + x.kegiatan.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol><p class="note">Data contoh, akan disesuaikan dengan data sekolah.</p>');
      });
      draw();
    },
    berita: function () {
      var l = D.berita, a = l[0];
      if (!a) { $('bfeat').innerHTML = '<p class="empty" style="text-align:center;padding:40px 0">Belum ada berita untuk kabinet ini. Kunjungi lagi nanti, ya.</p>'; soc('bsoc'); return; }
      function img(b) { return '<div class="nph fit" style="--img:url(' + OSISU.abs(b.foto) + ')"><img src="' + esc(b.foto) + '" alt="' + esc(b.judul) + '" loading="lazy"></div>'; }
      $('bfeat').innerHTML = '<a class="nfeat" href="pages/berita-detail.html?id=' + a.id + '">' + img(a) + '<div class="nb"><span class="meta">' + esc(a.kategori) + ' \u00B7 ' + esc(a.tanggal) + '</span><h2>' + esc(a.judul) + '</h2><p>' + esc(a.ringkas) + '</p><span class="btn btn-dark">Baca selengkapnya</span></div></a>' +
        '<div class="nside">' + l.slice(1, 5).map(function (b) { return '<a class="nitem" href="pages/berita-detail.html?id=' + b.id + '">' + img(b) + '<div><h4>' + esc(b.judul) + '</h4><span>' + esc(b.tanggal) + ' \u00B7 Baca &rarr;</span></div></a>'; }).join('') + '</div>';
      soc('bsoc');
    },
    'berita-detail': function () {
      var id = new URLSearchParams(location.search).get('id') || decodeURIComponent(location.pathname.split('/').filter(Boolean).pop() || ''), b = D.berita.filter(function (x) { return x.id === id; })[0] || D.berita[0];
      if (!b) { $('bdetail').innerHTML = '<p class="empty" style="text-align:center;padding:60px 0">Berita tidak ditemukan. <a href="pages/berita.html">Kembali ke daftar berita</a></p>'; return; }
      document.title = b.judul + ' | OSIS SMK Negeri 1 Sintang';
      D.koleksi['berita-' + b.id] = (b.galeri || [b.foto]).map(function (f) { return { src: f, label: b.kategori, title: b.judul, desc: b.tanggal }; });
      var url = (/^https?:$/.test(location.protocol) && !/^(localhost|127\.|192\.168\.)/.test(location.hostname)) ? location.origin + '/berita/' + encodeURIComponent(b.id) : location.href, wa = 'https://wa.me/?text=' + encodeURIComponent(b.judul + ' ' + url);
      $('bdetail').innerHTML = '<p class="crumb"><a href="pages/berita.html">Berita</a> &rsaquo; ' + esc(b.kategori) + '</p><h1>' + esc(b.judul) + '</h1><div class="bmeta"><span>' + esc(b.tanggal) + '</span><span>' + esc(b.kategori) + '</span><span>Oleh ' + esc(b.penulis) + '</span></div>' +
        '<figure class="bfig fit" data-lb="berita-' + b.id + '" data-i="0" style="--img:url(' + OSISU.abs(b.foto) + ')"><img src="' + esc(b.foto) + '" alt="' + esc(b.judul) + '"></figure>' +
        '<div class="bisi">' + b.isi.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' + (b.galeri && b.galeri.length > 1 ? '<div class="bgal">' + b.galeri.map(function (f, k) { return '<button type="button" data-lb="berita-' + b.id + '" data-i="' + k + '" aria-label="Foto ' + (k + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '') +
        '<div class="bshare"><b>Bagikan:</b><a href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a><button type="button" id="bcopy">Salin tautan</button></div>';
      $('bcopy').addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { $('bcopy').textContent = 'Tersalin'; OSISUI.sukses('Tautan tersalin', 'Tautan berita sudah disalin. Tinggal tempel di mana saja.'); }, function () { OSISUI.tanya('Salin tautan ini', 'Tekan Ctrl+C atau tahan lalu salin.', { val: url, ya: 'Tutup' }); }); });
      $('brelated').innerHTML = D.berita.filter(function (x) { return x.id !== b.id; }).slice(0, 3).map(function (x) {
        return '<a class="card" href="pages/berita-detail.html?id=' + x.id + '"><span class="meta">' + esc(x.kategori) + ' \u00B7 ' + esc(x.tanggal) + '</span><h3>' + esc(x.judul) + '</h3><p>' + esc(x.ringkas) + '</p></a>';
      }).join('');
    },
    kontak: function () {
      $('kpeta').innerHTML = OSISU.petaCard(); soc('ksoc');
      $('kform').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target;
        kirimForm(f, 'osis_pesan', { nama: f.nama.value, kelas: f.kelas.value || null, pesan: f.pesan.value }, function () {
          location.href = 'mailto:osissmkn1sintang@gmail.com?subject=' + encodeURIComponent('Pesan dari website OSIS') + '&body=' + encodeURIComponent('Nama: ' + f.nama.value + '\nKelas: ' + f.kelas.value + '\n\n' + f.pesan.value);
        }, 'Pesan terkirim. Terima kasih!');
      });
    }
  };
  D.siap(function () { if (R[P]) R[P](); OSISFX.scan(); });
})();
