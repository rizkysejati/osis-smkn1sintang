/* Halaman admin: login (email/password, Google, lupa sandi), kotak masuk, dan kelola konten */
(function () {
  var D = window.OSIS, root = document.getElementById('adm'), esc = OSISU.esc, UI = window.OSISUI;
  var sb = window.supabase && window.supabase.createClient(D.supabase.url, D.supabase.key, { auth: { detectSessionInUrl: true, persistSession: true } });
  var BACK = location.origin + location.pathname;
  if (!sb) { root.innerHTML = '<p class="err">Gagal memuat Supabase. Periksa koneksi internet.</p>'; return; }

  /* ---------- util ---------- */
  function mata(inputId) { return '<button type="button" class="eye" data-eye="' + inputId + '" aria-label="Tampilkan atau sembunyikan password" title="Lihat password">\uD83D\uDC41</button>'; }
  function pw(id, ph, ac) { return '<div class="pwrap"><input id="' + id + '" type="password" name="' + id + '" placeholder="' + ph + '" autocomplete="' + ac + '" data-label="' + ph + '" minlength="6" required>' + mata(id) + '</div>'; }
  root.addEventListener('click', function (e) { var b = e.target.closest('[data-eye]'); if (!b) return; var i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; b.classList.toggle('on', i.type === 'text'); });
  function slug(t) { return String(t || 'item').toLowerCase().replace(/\(contoh\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '-' + Math.random().toString(36).slice(2, 6); }
  function wib(iso) { if (!iso) return ''; var d = new Date(iso); if (isNaN(d)) return ''; return d.toLocaleString('sv-SE', { timeZone: 'Asia/Jakarta' }).replace(' ', 'T').slice(0, 16); }
  function loading(m) { root.innerHTML = '<p class="empty">' + esc(m || 'Memuat...') + '</p>'; }

  /* ---------- login ---------- */
  function login(msg) {
    root.innerHTML = '<h1>Admin <span class="gold">OSIS</span></h1><p class="lead">Khusus pengurus yang diberi akses.</p><form class="login card" id="lf" novalidate>' +
      '<input type="email" id="le" name="email" placeholder="Email" data-label="Email" autocomplete="username" required>' + pw('lp', 'Password', 'current-password') +
      '<button class="btn btn-yellow" type="submit">Masuk</button><div class="or"><span>atau</span></div><button class="btn gbtn" type="button" id="gg"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.1.8-4.6l-7.9-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z"/></svg> Masuk dengan Google</button>' +
      '<div class="lnk"><button type="button" id="lupa">Lupa sandi?</button><button type="button" id="lakun">Lupa akun?</button></div></form>';
    if (msg) UI.gagal('Tidak bisa masuk', msg);
    var f = document.getElementById('lf');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Memeriksa...';
      sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.lp.value }).then(function (r) {
        b.disabled = false; b.textContent = 'Masuk';
        if (r.error) UI.gagal('Email atau password salah', 'Periksa lagi, atau pakai "Lupa sandi?" untuk mengatur ulang lewat email.'); else start();
      });
    });
    document.getElementById('gg').addEventListener('click', function () {
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: BACK } }).then(function (r) { if (r.error) UI.gagal('Login Google belum aktif', 'Login Google perlu diaktifkan dulu di pengaturan Supabase (lihat docs/PANDUAN-ADMIN.md).'); });
    });
    document.getElementById('lupa').addEventListener('click', function () {
      UI.tanya('Lupa sandi', 'Masukkan email admin. Kami kirim tautan untuk membuat sandi baru.', { type: 'email', ph: 'email@contoh.com', val: f.email.value, ya: 'Kirim tautan' }).then(function (em) {
        if (!em) return; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return UI.gagal('Email tidak valid', 'Tulis alamat email dengan benar.');
        sb.auth.resetPasswordForEmail(em.trim(), { redirectTo: BACK }).then(function (r) {
          if (r.error) UI.gagal('Gagal mengirim', 'Coba lagi beberapa menit lagi.'); else UI.sukses('Cek emailmu', 'Jika email itu terdaftar sebagai admin, tautan atur ulang sandi sudah dikirim. Periksa juga folder spam.');
        });
      });
    });
    document.getElementById('lakun').addEventListener('click', function () {
      UI.info('Lupa akun?', '', '<p>Akun admin adalah <b>alamat email</b> yang didaftarkan oleh admin utama OSIS (bisa juga akun Google dengan email yang sama).</p><p>Kalau tidak ingat emailnya, tanyakan ke admin utama atau pembina OSIS. Mereka bisa menambahkan email baru lewat panduan di <b>docs/PANDUAN-ADMIN.md</b>.</p>');
    });
  }
  function resetBaru() {
    root.innerHTML = '<h1>Sandi <span class="gold">baru</span></h1><p class="lead">Buat sandi baru untuk akun adminmu.</p><form class="login card" id="rf2" novalidate>' + pw('p1', 'Sandi baru (minimal 6 karakter)', 'new-password') + pw('p2', 'Ulangi sandi baru', 'new-password') + '<button class="btn btn-yellow" type="submit">Simpan sandi</button></form>';
    var f = document.getElementById('rf2');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (f.p1.value !== f.p2.value) return UI.gagal('Sandi tidak sama', 'Ketik ulang sandi yang sama di kedua kolom.');
      sb.auth.updateUser({ password: f.p1.value }).then(function (r) { if (r.error) UI.gagal('Gagal menyimpan', r.error.message); else UI.sukses('Sandi diperbarui', 'Sekarang kamu bisa memakai sandi baru.').then(start); });
    });
  }
  var pulih = /type=recovery/.test(location.hash);
  sb.auth.onAuthStateChange(function (ev) { if (ev === 'PASSWORD_RECOVERY') { pulih = true; resetBaru(); } });

  function start() {
    if (pulih) return resetBaru();
    sb.auth.getSession().then(function (r) {
      if (!r.data.session) return login();
      sb.from('osis_admins').select('email').then(function (a) {
        if (a.error || !a.data || !a.data.length) { sb.auth.signOut().then(function () { login('Akun ini bukan admin OSIS. Minta admin utama menambahkan emailmu.'); }); return; }
        shell(r.data.session.user.email);
      });
    });
  }

  /* ---------- kerangka ---------- */
  var mode = 'inbox';
  function shell(email) {
    root.innerHTML = '<h1>Admin <span class="gold">OSIS</span></h1><div class="bar top"><div class="tabs" id="mode"><button type="button" data-m="inbox">Kotak masuk</button><button type="button" data-m="konten">Kelola konten</button><button type="button" data-m="galeri">Galeri twibbon</button><button type="button" data-m="stat">Statistik</button></div><div class="act"><span class="meta2">' + esc(email) + '</span><button type="button" id="lo">Keluar</button></div></div><div id="pane"></div>';
    root.querySelector('#mode').addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; paint(); } });
    document.getElementById('lo').addEventListener('click', function () { UI.konfirmasi('Keluar dari admin?', 'Kamu perlu login lagi untuk masuk.', { ya: 'Keluar' }).then(function (y) { if (y) sb.auth.signOut().then(function () { login(); }); }); });
    paint();
  }
  function paint() {
    root.querySelectorAll('#mode button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === mode); });
    if (mode === 'inbox') inbox(); else if (mode === 'galeri') galeriTw(); else if (mode === 'stat') statistik(); else konten();
  }

  /* ---------- kotak masuk ---------- */
  var TAB = { osis_aspirasi: 'Aspirasi', osis_pendaftaran: 'Pendaftaran', osis_pesan: 'Pesan' };
  var STATUS = { osis_aspirasi: ['baru', 'dibaca', 'ditindak', 'selesai'], osis_pendaftaran: ['baru', 'diterima', 'ditolak'], osis_pesan: ['baru', 'dibaca', 'dibalas'] };
  var cur = 'osis_aspirasi', data = {}, filter = 'semua';
  function inbox() {
    var pane = document.getElementById('pane'); pane.innerHTML = '<p class="empty">Memuat...</p>';
    Promise.all(Object.keys(TAB).map(function (t) { return sb.from(t).select('*').order('created_at', { ascending: false }).then(function (r) { data[t] = r.data || []; }); })).then(drawInbox);
  }
  function adaSurat(r) { return Array.isArray(r.jawaban) && r.jawaban.some(function (x) { return x.k === 'bidang1'; }); }
  function label(t, r) {
    if (t === 'osis_aspirasi') return (r.tiket ? '<code class="tkt">' + esc(r.tiket) + '</code> ' : '') + '<b>' + esc(r.kategori) + '</b> untuk ' + esc(r.untuk) + ' \u00B7 ' + (r.anonim ? 'Anonim' : esc(r.nama || '-') + ' (' + esc(r.kelas || '-') + ')');
    if (t === 'osis_pendaftaran') return '<b>' + esc(r.lomba_nama) + '</b> \u00B7 ' + esc(r.nama) + ' (' + esc(r.kelas) + ') \u00B7 ' + esc(r.kontak) + (adaSurat(r) ? ' \u00B7 <em class="stb">' + (r.berkas_fisik ? 'berkas fisik diterima' : 'berkas fisik belum') + '</em>' : '');
    return '<b>' + esc(r.nama) + '</b> ' + (r.kelas ? '(' + esc(r.kelas) + ')' : '');
  }
  function isi(t, r) { return t === 'osis_aspirasi' ? r.isi : t === 'osis_pesan' ? r.pesan : 'Kontak: ' + r.kontak; }
  function jawabanHtml(r) {
    var j = Array.isArray(r.jawaban) ? r.jawaban : []; if (!j.length) return '<p class="isi">' + esc('Kontak: ' + (r.kontak || '-')) + '</p>';
    return '<dl class="jwb">' + j.map(function (x) {
      var a = x.a, h;
      if (a && typeof a === 'object' && a.path) h = '<a href="#" class="fl" data-file="' + esc(a.path) + '" data-nama="' + esc(a.nama || '') + '">\uD83D\uDCCE ' + esc(a.nama || 'Berkas') + ' <small>(klik untuk melihat)</small></a>';
      else if (/^https?:\/\//i.test(String(a))) h = '<a href="' + esc(a) + '" target="_blank" rel="noopener">' + esc(a) + '</a>';
      else h = esc(Array.isArray(a) ? a.join(', ') : (a == null || a === '' ? '-' : a));
      return '<dt>' + esc(x.q) + '</dt><dd>' + h + '</dd>'; }).join('') + '</dl>';
  }
  function drawInbox() {
    var pane = document.getElementById('pane');
    var list = (data[cur] || []).filter(function (r) { return filter === 'semua' || r.status === filter; });
    pane.innerHTML = '<div class="bar"><div class="tabs" id="tt">' + Object.keys(TAB).map(function (t) {
      var n = (data[t] || []).filter(function (r) { return r.status === 'baru'; }).length;
      return '<button type="button" data-t="' + t + '" class="' + (t === cur ? 'on' : '') + '">' + TAB[t] + (n ? '<b>' + n + '</b>' : '') + '</button>'; }).join('') + '</div><div class="act"><select id="sf" aria-label="Filter status"><option value="semua">Semua status</option>' + STATUS[cur].map(function (s) { return '<option' + (s === filter ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><button type="button" id="csv">Ekspor CSV</button><button type="button" id="rf">Muat ulang</button></div></div>' +
      (list.length ? list.map(function (r) {
        var teks = cur === 'osis_pendaftaran' ? (Array.isArray(r.jawaban) ? r.jawaban.map(function (x) { return x.q + ': ' + (x.a && x.a.nama ? x.a.nama : Array.isArray(x.a) ? x.a.join(', ') : x.a); }).join(' \u00B7 ') : 'Kontak: ' + (r.kontak || '-')) : isi(cur, r);
        return '<article class="rowc ibx ' + r.status + '" data-id="' + r.id + '" tabindex="0" role="button" aria-label="Buka detail"><div class="meta2"><span>' + new Date(r.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + '</span><em class="stb">' + esc(r.status) + '</em></div><div>' + label(cur, r) + '</div><p class="isi snip">' + esc(String(teks || '').slice(0, 140)) + '</p><span class="go">Buka detail &rarr;</span></article>'; }).join('') : '<p class="empty">Belum ada data.</p>');
    pane.querySelector('#tt').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { cur = b.dataset.t; filter = 'semua'; drawInbox(); } });
    document.getElementById('sf').addEventListener('change', function (e) { filter = e.target.value; drawInbox(); });
    document.getElementById('rf').addEventListener('click', inbox);
    document.getElementById('csv').addEventListener('click', exportCsv);
    pane.querySelectorAll('.ibx').forEach(function (c) {
      function buka() { detail(data[cur].filter(function (x) { return x.id === c.dataset.id; })[0]); }
      c.addEventListener('click', buka); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); buka(); } });
    });
  }
  /* detail di tengah layar */
  function overlay(cls, html) {
    var m = document.createElement('div'); m.className = 'ui-ov on kf'; m.innerHTML = '<div class="ui-box ' + cls + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(m); document.documentElement.classList.add('ui-lock');
    m.close = function () { m.remove(); if (!document.querySelector('.ui-ov')) document.documentElement.classList.remove('ui-lock'); };
    m.addEventListener('click', function (e) { if (e.target === m) m.close(); }); return m;
  }
  function detail(r) {
    var t = cur, body = t === 'osis_pendaftaran' ? jawabanHtml(r) : '<p class="isi full">' + esc(isi(t, r)) + '</p>';
    var m = overlay('idet', '<h3>' + (t === 'osis_aspirasi' ? 'Aspirasi' : t === 'osis_pendaftaran' ? 'Pendaftaran' : 'Pesan') + '</h3><p class="meta2">' + new Date(r.created_at).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }) + '</p><div class="dlab">' + label(t, r) + '</div>' + body +
      '<div class="ctl"><select data-s aria-label="Status">' + STATUS[t].map(function (s2) { return '<option' + (s2 === r.status ? ' selected' : '') + '>' + s2 + '</option>'; }).join('') + '</select><input data-c placeholder="Catatan internal" value="' + esc(r.catatan || '') + '" maxlength="1000" data-nova></div><div class="ui-btn"><button type="button" class="ui-b del" data-d>Hapus</button><button type="button" class="ui-b utama" data-x>Tutup</button></div>');
    if (t === 'osis_aspirasi') {
      var tg = document.createElement('div'); tg.className = 'tgn';
      tg.innerHTML = (r.tiket ? '' : '<p class="meta2">Aspirasi lama (tanpa nomor tiket, tidak bisa dilacak publik).</p>') +
        '<label class="tgl">Tanggapan untuk pengirim <small>(tampil publik di halaman Lacak aspirasi, jangan tulis data pribadi)</small></label><textarea data-tg rows="3" maxlength="1000" placeholder="Contoh: Terima kasih, usulanmu akan dibahas di rapat bidang minggu depan." ' + (r.tiket ? '' : 'disabled') + '>' + esc(r.tanggapan || '') + '</textarea><div class="tgb"><button type="button" class="ui-b" data-tgs ' + (r.tiket ? '' : 'disabled') + '>Simpan tanggapan</button><span class="meta2" data-tgi>' + (r.ditanggapi_at ? 'Terakhir: ' + new Date(r.ditanggapi_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '') + '</span></div>';
      m.querySelector('.ctl').parentNode.insertBefore(tg, m.querySelector('.ctl'));
    }
    if (t === 'osis_pendaftaran' && adaSurat(r)) {
      var bf = document.createElement('div'); bf.className = 'tgn';
      bf.innerHTML = '<label class="tgl"><input type="checkbox" data-bf' + (r.berkas_fisik ? ' checked' : '') + '> Berkas fisik (surat bertanda tangan) sudah diterima</label><p class="meta2" data-bfi>' + (r.berkas_fisik && r.berkas_fisik_at ? 'Diterima ' + new Date(r.berkas_fisik_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : 'Belum diterima.') + '</p><button type="button" class="ui-b" data-sr>Unduh surat siswa ini (PDF)</button>';
      m.querySelector('.ctl').parentNode.insertBefore(bf, m.querySelector('.ctl'));
      bf.querySelector('[data-bf]').addEventListener('change', function (e) {
        var on = e.target.checked, now = new Date().toISOString();
        save({ berkas_fisik: on, berkas_fisik_at: on ? now : null }).then(function () { bf.querySelector('[data-bfi]').textContent = on ? 'Diterima, tersimpan.' : 'Belum diterima.'; });
      });
      bf.querySelector('[data-sr]').addEventListener('click', function (e) {
        var b = e.target; b.disabled = true;
        OSISSurat.buat(OSISSurat.dariJawaban(r.jawaban)).then(function (bl) { OSISSurat.simpan(bl, 'Surat Pendaftaran OSIS - ' + String(r.nama || 'siswa').replace(/[^\w ]+/g, '').trim() + '.pdf'); }, function () { UI.gagal('Surat belum bisa dibuat', 'Coba lagi.'); }).then(function () { b.disabled = false; });
      });
    }
    function save(patch) { return sb.from(t).update(patch).eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal menyimpan', 'Coba lagi.'); else Object.assign(r, patch); }); }
    m.querySelector('[data-x]').addEventListener('click', function () { m.close(); drawInbox(); });
    m.querySelector('[data-s]').addEventListener('change', function (e) { save({ status: e.target.value }); });
    var tgs = m.querySelector('[data-tgs]');
    if (tgs) tgs.addEventListener('click', function () {
      var v = m.querySelector('[data-tg]').value.trim(), now = new Date().toISOString();
      save({ tanggapan: v || null, ditanggapi_at: v ? now : null }).then(function () { m.querySelector('[data-tgi]').textContent = v ? 'Tersimpan. Pengunjung kini bisa melihatnya.' : 'Tanggapan dihapus.'; if (v && r.status === 'baru') { save({ status: 'dibaca' }); m.querySelector('[data-s]').value = 'dibaca'; } });
    });
    m.querySelector('[data-c]').addEventListener('change', function (e) { save({ catatan: e.target.value || null }); });
    m.querySelector('[data-d]').addEventListener('click', function () {
      UI.konfirmasi('Hapus data ini?', 'Data dihapus permanen dan tidak bisa dikembalikan.', { ya: 'Hapus', bahaya: true }).then(function (y) { if (!y) return;
        sb.from(t).delete().eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal menghapus', 'Coba lagi.'); else { data[t] = data[t].filter(function (z) { return z.id !== r.id; }); m.close(); drawInbox(); } }); });
    });
    m.addEventListener('click', function (e) { var a = e.target.closest('[data-file]'); if (a) { e.preventDefault(); lihat(a.dataset.file, a.dataset.nama); } });
  }
  /* pratinjau berkas unggahan (foto, video, PDF) */
  function lihat(path, nama) {
    var ext = (String(nama || path).split('.').pop() || '').toLowerCase();
    Promise.all([sb.storage.from('osis-berkas').createSignedUrl(path, 900), sb.storage.from('osis-berkas').createSignedUrl(path, 900, { download: nama || true })]).then(function (r) {
      if (r[0].error) return UI.gagal('Berkas tidak bisa dibuka', r[0].error.message);
      var u = r[0].data.signedUrl, dl = r[1].data && r[1].data.signedUrl, med;
      if (/^(jpe?g|png|webp|gif)$/.test(ext)) med = '<img src="' + esc(u) + '" alt="' + esc(nama || '') + '">';
      else if (/^(mp4|mov|webm|m4v)$/.test(ext)) med = '<video src="' + esc(u) + '" controls playsinline></video>';
      else if (ext === 'pdf') med = '<iframe src="' + esc(u) + '" title="' + esc(nama || 'PDF') + '"></iframe>';
      else med = '<p class="isi">Berkas ini tidak bisa dipratinjau di sini (' + esc(ext || 'jenis tidak dikenal') + '). Silakan unduh.</p>';
      var m = overlay('prev', '<h3>' + esc(nama || 'Berkas') + '</h3><div class="pmed">' + med + '</div><div class="ui-btn"><a class="ui-b" href="' + esc(u) + '" target="_blank" rel="noopener">Buka di tab baru</a><a class="ui-b" href="' + esc(dl || u) + '">Unduh</a><button type="button" class="ui-b utama" data-x>Tutup</button></div>');
      m.querySelector('[data-x]').addEventListener('click', function () { m.close(); });
    });
  }
  function exportCsv() {
    var rows = data[cur] || []; if (!rows.length) return UI.info('Belum ada data', 'Tidak ada yang bisa diekspor.');
    rows = rows.map(function (r) { if (!Array.isArray(r.jawaban)) return r; var o = Object.assign({}, r); o.jawaban = r.jawaban.map(function (x) { return x.q + ': ' + (x.a && x.a.nama ? x.a.nama + ' (berkas)' : Array.isArray(x.a) ? x.a.join(', ') : x.a); }).join(' | '); return o; });
    var cols = Object.keys(rows[0]);
    var csv = [cols.join(',')].concat(rows.map(function (r) { return cols.map(function (c) { var v = r[c] == null ? '' : String(r[c]).replace(/"/g, '""'); return '"' + v + '"'; }).join(','); })).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = cur.replace('osis_', '') + '-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click();
  }

  /* ---------- kelola konten ---------- */
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], HR = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  var LOK = ['Lapangan sekolah', 'Lapangan upacara', 'Aula', 'Ruang OSIS', 'Perpustakaan', 'Musala sekolah', 'Kantin', 'Lab komputer', 'Lab multimedia', 'Ruang kelas', 'Halaman sekolah', 'Online (Zoom/Meet)'];
  var JAMP = ['07.00 - 09.00 WIB', '09.00 - 11.00 WIB', '13.00 - 15.00 WIB', '14.00 - 16.00 WIB', '14.00 - 15.30 WIB', '15.00 - 17.00 WIB'];
  var QT = [['teks', 'Teks pendek'], ['panjang', 'Teks panjang'], ['angka', 'Angka'], ['telepon', 'No. telepon / WhatsApp'], ['tanggal', 'Tanggal'], ['dropdown', 'Pilihan (dropdown)'], ['pilihan', 'Pilihan ganda (pilih satu)'], ['centang', 'Kotak centang (boleh banyak)'], ['tautan', 'Tautan (link)'], ['berkas', 'Unggah berkas'], ['berkas_tautan', 'Unggah berkas atau tempel tautan']];
  var BAWAAN_Q = function () { return [{ id: 'nama', kunci: 'nama', label: 'Nama lengkap / nama tim', tipe: 'teks', wajib: 1 }, { id: 'kelas', kunci: 'kelas', label: 'Kelas', tipe: 'teks', wajib: 1 }, { id: 'kontak', kunci: 'kontak', label: 'No. WhatsApp', tipe: 'telepon', wajib: 1 }]; };
  var bidangOpt = function () { return (D.bidang || []).map(function (b) { return [b.id, b.nama]; }); };
  var bidangNama = function () { return (D.bidang || []).map(function (b) { return b.nama; }).concat(['Ketua OSIS', 'Pembina OSIS', 'Panitia']); };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseTgl(v) {
    var m = /^(\d{1,2}) (\S+) (\d{4})$/.exec(v || ''); if (m) { var mo = BLN.indexOf(m[2]); if (mo > -1) return { y: +m[3], m: mo, d: +m[1] }; }
    m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ''); if (m) return { y: +m[1], m: +m[2] - 1, d: +m[3] }; return null;
  }
  function fmtTgl(o) { return o.d + ' ' + BLN[o.m] + ' ' + o.y; }
  function isoTgl(o) { return o.y + '-' + pad(o.m + 1) + '-' + pad(o.d); }
  var SK = {
    agenda: { nama: 'Agenda', judul: 'nama', f: [['nama', 'Nama kegiatan', 'text', 1], ['tanggal', 'Tanggal dan jam mulai (WIB)', 'datetime', 1], ['selesai', 'Tanggal selesai (opsional, untuk kegiatan beberapa hari)', 'dateopt'], ['lokasi', 'Lokasi', 'combo', 0, LOK], ['peta', 'Tautan Google Maps lokasi (opsional)', 'text'], ['kategori', 'Kategori', 'combo', 0, ['Olahraga', 'Seni', 'Rapat', 'Lomba', 'Sosial', 'Internal', 'MPLS', 'Rekrutmen']], ['pj', 'Penanggung jawab', 'combo', 0, bidangNama], ['deskripsi', 'Deskripsi', 'area']] },
    berita: { nama: 'Berita', judul: 'judul', atas: 1, f: [['judul', 'Judul berita', 'text', 1], ['tanggal', 'Tanggal', 'date', 1], ['kategori', 'Kategori', 'combo', 0, ['Pengumuman', 'Kegiatan', 'Prestasi', 'Lomba', 'Informasi', 'Sosial', 'Internal']], ['penulis', 'Penulis', 'combo', 0, bidangNama], ['foto', 'Foto utama', 'image', 1], ['galeri', 'Foto tambahan (galeri berita)', 'images'], ['ringkas', 'Ringkasan singkat (tampil juga di pratinjau tautan)', 'area', 1], ['isi', 'Isi berita (pisahkan paragraf dengan baris kosong)', 'paras', 1]] },
    riwayat: { nama: 'Riwayat', judul: 'nama', atas: 1, f: [['nama', 'Nama kegiatan', 'text', 1], ['tanggal', 'Tanggal', 'date'], ['kategori', 'Kategori', 'combo', 1, ['Internal', 'Lomba', 'Sosial', 'Prestasi']], ['foto', 'Foto sampul', 'image', 1], ['fotos', 'Semua foto dokumentasi', 'images'], ['desc', 'Keterangan', 'area']] },
    galeri: { nama: 'Galeri', judul: 'title', atas: 1, f: [['title', 'Judul foto', 'text', 1], ['kategori', 'Album / kegiatan (pilih, atau tulis nama kegiatan baru)', 'combo', 1, ['Pengurus', 'MPLS', 'Rekrutmen', 'Sosial', 'Prestasi', 'Kegiatan', 'Lomba']], ['src', 'Foto', 'image', 1], ['desc', 'Keterangan', 'text']] },
    ekskul: { nama: 'Ekskul', judul: 'nama', f: [['nama', 'Nama ekskul', 'text', 1], ['kategori', 'Kategori', 'combo', 0, ['Kepramukaan', 'Sosial', 'Kedisiplinan', 'Olahraga', 'Seni', 'Teknologi dan Kreatif', 'Keagamaan']], ['desc', 'Deskripsi singkat', 'area'], ['pembina', 'Pembina', 'text'], ['hari', 'Hari latihan', 'days'], ['jam', 'Jam', 'combo', 0, JAMP], ['tempat', 'Tempat', 'combo', 0, LOK], ['kegiatan', 'Kegiatan (satu per baris)', 'lines']] },
    proker: { nama: 'Program kerja', judul: 'nama', f: [['nama', 'Nama program', 'text', 1], ['bidang', 'Bidang', 'select'], ['waktu', 'Waktu pelaksanaan', 'combo', 0, ['Semester 1', 'Semester 2', 'Setiap bulan', 'Sepanjang tahun', 'Akhir semester']], ['desc', 'Deskripsi', 'area'], ['sasaran', 'Sasaran', 'combo', 0, ['Seluruh warga SMKN 1 Sintang', 'Pengurus OSIS', 'Siswa kelas X', 'Siswa kelas XI', 'Siswa kelas XII']], ['status', 'Status', 'combo', 0, ['Rencana', 'Berjalan', 'Selesai']], ['terlaksana', 'Terlaksana? (untuk arsip kabinet)', 'pil', 0, [['', '(belum diisi)'], ['Terlaksana', 'Terlaksana'], ['Sebagian', 'Sebagian'], ['Belum terlaksana', 'Belum terlaksana'], ['Dibatalkan', 'Dibatalkan']]], ['ketTerlaksana', 'Keterangan pelaksanaan (alasan, hasil, kendala)', 'area'], ['perluDicek', 'Data ini masih perkiraan / perlu dicek pengurus (tampil sebagai "perkiraan" di arsip)', 'pil', 0, [['', 'Sudah benar'], ['1', 'Masih perlu dicek']]], ['latar', 'Latar belakang', 'area'], ['tujuan', 'Tujuan', 'area'], ['tempat', 'Tempat pelaksanaan', 'text'], ['parameter', 'Parameter keberhasilan', 'area'], ['dana', 'Kebutuhan dana', 'text'], ['pj', 'Penanggung jawab', 'text'], ['langkah', 'Langkah pelaksanaan (satu per baris)', 'lines'], ['foto', 'Foto utama kegiatan', 'image'], ['galeri', 'Foto kegiatan lainnya', 'images'], ['album', 'Terhubung ke album foto (tulis nama album, opsional)', 'text']] },
    lomba: { nama: 'Lomba', judul: 'nama', f: [['nama', 'Nama lomba', 'text', 1], ['tingkat', 'Tingkat', 'combo', 0, ['Sekolah', 'Kabupaten', 'Provinsi', 'Nasional']], ['tutup', 'Pendaftaran ditutup (WIB)', 'datetime', 1], ['hadiah', 'Hadiah', 'text'], ['desc', 'Deskripsi', 'area'], ['syarat', 'Persyaratan (satu per baris)', 'lines'], ['formulir', 'Formulir fisik untuk diunduh (PDF atau Word, maks 10 MB)', 'doc'], ['tautanKumpul', 'Tautan pengumpulan lain (Google Drive / Form, opsional)', 'text'], ['surat', 'Setelah mengirim, siswa bisa mengunduh surat rekomendasi wali kelas dan izin orang tua yang sudah terisi (khusus pendaftaran anggota OSIS)', 'pil', 0, [['', 'Tidak'], ['1', 'Ya, tampilkan tombol unduh surat']]], ['pertanyaan', 'Pertanyaan formulir pendaftaran', 'qb']] },
    pengurus: { nama: 'Pengurus', judul: 'nama', f: [['bidang', 'Bidang', 'select', 1], ['nama', 'Nama lengkap', 'text', 1], ['jabatan', 'Jabatan', 'combo', 1, ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara', 'Koordinator', 'Anggota']], ['kelas', 'Kelas / jurusan', 'text'], ['foto', 'Foto', 'image'], ['fotoTim', 'Foto tim bidang (opsional, cukup isi di satu anggota)', 'image']] },
    bidang: { nama: 'Bidang', judul: 'nama', noAdd: 1, noDel: 1, f: [['tab', 'Nama pendek (untuk tab)', 'text', 1], ['nama', 'Nama lengkap bidang', 'text', 1], ['deskripsi', 'Deskripsi bidang', 'area', 1], ['foto', 'Foto tim bidang', 'image']] },
    video: { nama: 'Video', judul: 'judul', atas: 1, f: [['judul', 'Judul video', 'text', 1], ['ket', 'Keterangan singkat', 'text'], ['url', 'Tautan video (YouTube atau Instagram). Kosongkan jika mengunggah file.', 'text'], ['file', 'Atau unggah file video dari perangkat (MP4, maksimal 45 MB)', 'vid'], ['thumb', 'Thumbnail / gambar sampul (dibuat otomatis dari file video; untuk Instagram sebaiknya unggah sendiri)', 'image'], ['album', 'Masuk ke album kegiatan (khusus arsip kabinet, opsional)', 'text']] },
    twibbon: { nama: 'Twibbon', judul: 'judul', atas: 1, f: [['judul', 'Judul kampanye', 'text', 1], ['tipe', 'Jenis twibbon', 'pil', 0, [['frame', 'Frame: bingkai di atas foto (bagian tengah bingkai harus transparan, PNG)'], ['background', 'Background: foto diletakkan di atas desain']]], ['deskripsi', 'Deskripsi singkat (tampil juga di pratinjau tautan)', 'area', 1], ['id', 'Tautan pendek (huruf kecil, angka, strip). Kosongkan untuk otomatis. Jangan diubah setelah dibagikan', 'text'], ['bingkai', 'Bingkai atau desain (PNG). Tambah lebih dari satu untuk pilihan rasio, misalnya 4:5 dan 1:1', 'images'], ['preview', 'Gambar pratinjau tautan (opsional, 1200x630)', 'image'], ['caption', 'Caption siap pakai. Tulis [[Nama Lengkap]] atau [[apa saja]] untuk membuat kolom isian bagi pengunjung', 'area'], ['pendukungAwal', 'Pendukung awal (angka awal, ditambah unduhan baru dari website)', 'text', 0], ['hashtag', 'Tagar', 'text'], ['berakhir', 'Kampanye berakhir (opsional)', 'dateopt']] },
    nametag: { nama: 'Nametag', judul: 'judul', atas: 1, f: [['judul', 'Judul nametag', 'text', 1], ['id', 'Tautan pendek (huruf kecil, angka, strip). Kosongkan untuk otomatis', 'text'], ['template', 'Gambar template (PNG atau JPG, kosong di bagian isian)', 'image', 1], ['kolom', 'Kolom isian: geser kotak di atas gambar untuk menentukan posisi', 'kol']] },
    piagam: { nama: 'Piagam', judul: 'judul', atas: 1, f: [['judul', 'Judul piagam', 'text', 1], ['id', 'Tautan pendek (huruf kecil, angka, strip). Kosongkan untuk otomatis', 'text'], ['template', 'Gambar template (PNG atau JPG, kosong di bagian isian)', 'image', 1], ['kolom', 'Kolom isian: geser kotak di atas gambar untuk menentukan posisi', 'kol']] },
    arsip: { nama: 'Arsip Kabinet', judul: 'nama', atas: 1, f: [['nama', 'Nama kabinet', 'text', 1], ['masa', 'Masa bakti (contoh: 2025/2026)', 'text', 1], ['slogan', 'Slogan / tema', 'text'], ['ketua', 'Ketua OSIS', 'text', 1], ['wakil', 'Wakil Ketua', 'text'], ['foto', 'Foto sampul / seluruh pengurus', 'image', 1], ['deskripsi', 'Cerita singkat kabinet', 'area'], ['pencapaian', 'Pencapaian (satu per baris)', 'lines'], ['tautan', 'Tautan dokumentasi (opsional)', 'text']] },
    pengaturan: { nama: 'Pengaturan situs', judul: 'namaKabinet', tunggal: 1, f: [['heroJ1', 'Beranda: judul baris 1', 'text'], ['heroJ2', 'Beranda: judul baris 2 (berwarna emas)', 'text'], ['heroJ3', 'Beranda: judul baris 3', 'text'], ['heroLead', 'Beranda: kalimat pengantar', 'area'], ['namaKabinet', 'Nama kabinet', 'text', 1], ['masaBakti', 'Masa bakti', 'text', 1], ['makna', 'Makna kabinet', 'area'], ['komitmen', 'Komitmen kabinet', 'area'], ['telepon', 'Telepon / WhatsApp', 'text'], ['jam', 'Jam layanan', 'text'], ['alamat', 'Alamat', 'area'], ['lokasiPeta', 'Nama tempat di Google Maps (untuk peta)', 'text'], ['email', 'Email OSIS', 'text'], ['instagram', 'Instagram (username)', 'text'], ['tiktok', 'TikTok (username)', 'text'], ['youtube', 'Tautan YouTube', 'text'], ['linktree', 'Tautan Linktree / kumpulan tautan', 'text']] }
  };
  var jenis = 'agenda', rows = [], cari = '', grid = false, kab = null, arsipList = [];
  var KAB_JENIS = ['agenda', 'berita', 'riwayat', 'galeri', 'proker', 'pengurus', 'video'], BAWA = ['agenda', 'berita', 'riwayat', 'galeri', 'proker'];
  function kf(q) { return kab ? q.eq('kabinet', kab) : q.is('kabinet', null); }
  function bidangDari(id) { var b = (D.bidang || []).filter(function (x) { return x.id === id; })[0]; return b ? b.tab : id || ''; }
  function sub(r) { var d = r.data; if (jenis === 'pengurus') return bidangDari(d.bidang) + ' \u00B7 ' + (d.jabatan || ''); if (jenis === 'bidang') return d.tab || ''; if (jenis === 'pengaturan') return 'Beranda, kontak, kabinet, media sosial'; if (jenis === 'proker') return [d.waktu, d.terlaksana, d.perluDicek ? 'perlu dicek' : ''].filter(Boolean).join(' \u00B7 '); var tg = parseTgl(d.tanggal) && /^\d{4}-/.test(d.tanggal) ? fmtTgl(parseTgl(d.tanggal)) : d.tanggal; return [d.kategori, tg].filter(Boolean).join(' \u00B7 ') || d.hari || d.waktu || ''; }
  function thumb(d) { var u = d.foto || d.src || d.preview || (d.bingkai && d.bingkai[0]) || d.template || (d.fotos && d.fotos[0]) || (d.galeri && d.galeri[0]) || ''; return u ? '<span class="kth"><img src="' + esc(OSISU.abs(u)) + '" alt="" loading="lazy"></span>' : '<span class="kth no">' + (jenis === 'pengaturan' ? '\u2699' : 'Tanpa foto') + '</span>'; }
  function konten() {
    var pane = document.getElementById('pane');
    if (kab && KAB_JENIS.indexOf(jenis) < 0) jenis = 'agenda';
    sb.from('osis_konten').select('id,urut,data').is('kabinet', null).eq('jenis', 'arsip').order('urut').then(function (ar) {
      arsipList = (ar.data || []);
      if (kab && !arsipList.some(function (a) { return a.data.id === kab; })) kab = null;
      var tabs = Object.keys(SK).filter(function (j) { return !kab || KAB_JENIS.indexOf(j) > -1; });
      var ak = arsipList.filter(function (a) { return a.data.id; }), statik = ((D._asli && D._asli.arsip) || []).filter(function (a) { return !arsipList.some(function (x) { return x.data.id === a.id; }); });
      pane.innerHTML = '<div class="kabbar"><label>Kelola konten kabinet<select id="kb"><option value="">Kabinet aktif: ' + esc((D.kabinet && D.kabinet.nama) || '') + ' ' + esc(D.masaBakti || '') + '</option>' + ak.map(function (a) { return '<option value="' + esc(a.data.id) + '"' + (a.data.id === kab ? ' selected' : '') + '>Arsip: ' + esc(a.data.nama) + ' (' + esc(a.data.masa || '') + ')</option>'; }).join('') + statik.map(function (a) { return '<option value="~' + esc(a.id) + '">Arsip bawaan: ' + esc(a.nama) + ' (' + esc(a.masa || '') + ') \u2014 salin dulu</option>'; }).join('') + '</select></label>' +
        (kab ? '<button type="button" id="kbe" class="kbtn">' + IKON_EDIT + 'Ubah data kabinet ini</button><span class="meta2">Isi di sini tampil di halaman Arsip Kabinet, bukan di beranda.</span>' : '<button type="button" id="kba" class="kbtn pri">' + IKON_ARSIP + 'Jadikan arsip</button><span class="meta2">Kabinet sudah selesai? Simpan semuanya ke arsip dan mulai kabinet baru.</span>') + '</div>' +
        '<div class="tabs" id="jt">' + tabs.map(function (j) { return '<button type="button" data-j="' + j + '" class="' + (j === jenis ? 'on' : '') + '">' + SK[j].nama + '</button>'; }).join('') + '</div><div id="kl"><p class="empty">Memuat...</p></div>';
      pane.querySelector('#jt').addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (b) { jenis = b.dataset.j; cari = ''; konten(); } });
      pane.querySelector('#kb').addEventListener('change', function (e) { if (/^~/.test(e.target.value)) return salinArsip(e.target.value.slice(1)); kab = e.target.value || null; cari = ''; if (kab && KAB_JENIS.indexOf(jenis) < 0) jenis = 'agenda'; konten(); });
      var be = pane.querySelector('#kbe'); if (be) be.addEventListener('click', function () { var a = arsipList.filter(function (x) { return x.data.id === kab; })[0]; if (a) { var j0 = jenis; jenis = 'arsip'; var kb0 = kab; kab = null; sb.from('osis_konten').select('*').eq('id', a.id).then(function (r) { rows = r.data || []; form(rows[0], function () { jenis = j0; kab = kb0; konten(); }); }); } });
      var ba = pane.querySelector('#kba'); if (ba) ba.addEventListener('click', arsipkan);
      kf(sb.from('osis_konten').select('*').eq('jenis', jenis)).order('urut').then(function (r) { rows = r.data || []; daftar(); });
    });
  }
  var IKON_ARSIP = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/></svg>';
  var IKON_EDIT = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
  /* salin arsip bawaan (dari data.js) ke database supaya bisa dikelola lewat Admin */
  function salinArsip(id) {
    var a = ((D._asli && D._asli.arsip) || []).filter(function (x) { return x.id === id; })[0]; if (!a) return konten();
    var nf = 0, np = 0; (a.album || []).forEach(function (al) { nf += (al.foto || []).length; }); (a.struktur || []).forEach(function (g) { np += g.anggota.length; });
    UI.konfirmasi('Salin "' + a.nama + '" ke database?', 'Isinya (' + (a.album || []).length + ' album, ' + nf + ' foto, ' + (a.program || []).length + ' program, ' + np + ' pengurus) disalin agar bisa kamu ubah, tambah, atau hapus. Tampilan di website tidak berubah.', { ya: 'Ya, salin' }).then(function (y) {
      if (!y) return konten();
      var head = Object.assign({}, a); ['album', 'program', 'struktur', 'video', 'unggulan', 'inti', 'galeri'].forEach(function (k) { delete head[k]; });
      var rows = [], jd = {}; (a.album || []).forEach(function (al) { jd[al.id] = al.judul; });
      function add(j, d) { Object.keys(d).forEach(function (k) { if (d[k] === '' || d[k] === undefined) delete d[k]; }); rows.push({ jenis: j, urut: (rows.length + 1) * 10, data: d, kabinet: id }); }
      (a.album || []).forEach(function (al) {
        (al.foto || []).forEach(function (f, i) { add('galeri', { title: al.judul + ' (' + (i + 1) + ')', kategori: al.judul, src: f, desc: i ? '' : (al.ket || '') }); });
        (al.video || []).forEach(function (v) { add('video', Object.assign({}, v, { album: al.judul })); });
      });
      (a.video || []).forEach(function (v) { add('video', typeof v === 'string' ? { judul: 'Video', url: v, tipe: /youtu/i.test(v) ? 'YouTube' : 'Instagram' } : Object.assign({}, v)); });
      (a.program || []).forEach(function (p) { add('proker', { nama: p.nama, waktu: p.waktu || '', desc: p.ket || '', album: jd[p.album] || '' }); });
      (a.struktur || []).forEach(function (g) { g.anggota.forEach(function (m, i) { add('pengurus', { bidang: g.nama, nama: m.nama, jabatan: m.jabatan, kelas: m.kelas || '', foto: m.foto || '', fotoTim: i ? '' : (g.foto || '') }); }); });
      var u0 = arsipList.length ? Math.max.apply(null, arsipList.map(function (x) { return x.urut || 10; })) + 10 : 10;
      sb.from('osis_konten').insert({ jenis: 'arsip', urut: u0, data: head }).then(function (r1) {
        if (r1.error) return UI.gagal('Gagal menyalin', r1.error.message);
        return sb.from('osis_konten').insert(rows).then(function (r2) {
          if (r2.error) return UI.gagal('Sebagian gagal disalin', r2.error.message);
          kab = id; jenis = 'agenda'; UI.sukses('Berhasil disalin', 'Sekarang kamu bisa mengelola isi arsip ini.').then(function () { konten(); });
        });
      });
    });
  }
  /* jadikan arsip: simpan kabinet yang sedang berjalan sebagai arsip, lalu mulai kabinet baru */
  function arsipkan() {
    var bph = (D.bidang || [])[0], ang = (bph && bph.anggota) || [], ket = '', wak = '';
    ang.forEach(function (a) { if (/^ketua$/i.test(a.jabatan)) ket = a.nama; if (/^wakil/i.test(a.jabatan)) wak = a.nama; });
    var nm = (D.kabinet && D.kabinet.nama) || '', ms = String(D.masaBakti || '').replace(/^Masa bakti\s*/i, '');
    var JN = [['agenda', 'Agenda'], ['berita', 'Berita'], ['riwayat', 'Riwayat'], ['galeri', 'Foto galeri'], ['proker', 'Program kerja'], ['pengurus', 'Pengurus']];
    var m = overlay('idet arsipk', '<h3>' + IKON_ARSIP + ' Jadikan arsip</h3><p class="meta2">Kabinet <b>' + esc(nm) + ' ' + esc(ms) + '</b> selesai dan disimpan ke halaman <b>Arsip Kabinet</b>. Beranda dan halaman kegiatan lalu siap diisi kabinet baru.</p>' +
      '<h4 class="as-h">Yang akan dipindahkan</h4><div class="as-sum" id="asum">' + JN.map(function (j) { return '<div data-j="' + j[0] + '"><b>\u2026</b><small>' + j[1] + '</small></div>'; }).join('') + '</div>' +
      '<ul class="as-how"><li><b>Dipindah ke arsip:</b> agenda, berita, riwayat, foto galeri, dan program kerja. Setelah itu halaman-halamannya kosong sampai kamu mengisi yang baru.</li><li><b>Disalin:</b> daftar pengurus (tetap tampil di beranda sampai kamu menggantinya).</li><li><b>Tidak berubah:</b> pengaturan situs, bidang, ekskul, lomba, video, dan kotak masuk.</li></ul>' +
      '<h4 class="as-h">Data kabinet untuk arsip</h4><div class="ctl as-f"><label>Nama kabinet<input data-a="nama" value="' + esc(nm) + '" maxlength="80"></label><label>Masa bakti<input data-a="masa" value="' + esc(ms) + '" placeholder="contoh 2026/2027" maxlength="20"></label><label>Slogan / tema (opsional)<input data-a="slogan" maxlength="120"></label><label>Ketua OSIS<input data-a="ketua" value="' + esc(ket) + '" maxlength="80"></label><label>Wakil Ketua (opsional)<input data-a="wakil" value="' + esc(wak) + '" maxlength="80"></label>' +
      '<label class="w2">Cerita singkat kabinet<textarea data-a="deskripsi" rows="3" maxlength="800">' + esc((D.kabinet && D.kabinet.makna) || '') + '</textarea></label><label class="w2">Pencapaian (satu per baris, opsional)<textarea data-a="pencapaian" rows="3" placeholder="Juara 1 lomba ...\nPenghargaan ..."></textarea></label></div>' +
      ((D.kabinet && D.kabinet.foto) ? '<div class="as-cov"><img src="' + esc(OSISU.abs(D.kabinet.foto)) + '" alt=""><span>Foto sampul arsip: foto seluruh pengurus saat ini. Bisa diganti nanti lewat Ubah data kabinet ini.</span></div>' : '') +
      '<label class="as-chk"><input type="checkbox" data-a="salin" checked> Salin juga daftar pengurus ke arsip</label>' +
      '<div class="as-warn"><p><b>Tindakan penting.</b> Pemindahan ini tidak bisa dibatalkan dengan satu klik. Ketik <b>ARSIPKAN</b> untuk melanjutkan.</p><input data-a="konfirm" placeholder="Ketik ARSIPKAN" autocomplete="off"></div>' +
      '<div class="ui-btn"><button type="button" class="ui-b" data-x>Batal</button><button type="button" class="ui-b utama" data-go disabled>Jadikan arsip</button></div>');
    sb.from('osis_konten').select('jenis').is('kabinet', null).in('jenis', JN.map(function (j) { return j[0]; })).then(function (r) {
      var c = {}; (r.data || []).forEach(function (x) { c[x.jenis] = (c[x.jenis] || 0) + 1; });
      m.querySelectorAll('#asum [data-j]').forEach(function (e) { var n = c[e.dataset.j] || 0; e.querySelector('b').textContent = n; e.classList.toggle('nol', !n); });
    });
    var go = m.querySelector('[data-go]'), kf2 = m.querySelector('[data-a=konfirm]');
    kf2.addEventListener('input', function () { go.disabled = kf2.value.trim().toUpperCase() !== 'ARSIPKAN'; });
    m.querySelector('[data-x]').addEventListener('click', function () { m.close(); });
    go.addEventListener('click', function () {
      var v = {}; m.querySelectorAll('[data-a]').forEach(function (i) { v[i.dataset.a] = i.type === 'checkbox' ? i.checked : i.value.trim(); });
      if (!v.nama || !v.masa || !v.ketua) return UI.gagal('Data belum lengkap', 'Nama kabinet, masa bakti, dan ketua wajib diisi.');
      var id = slugf(v.nama + ' ' + v.masa.replace('/', '-'), 60);
      if (arsipList.some(function (a) { return a.data.id === id; }) || ((D._asli && D._asli.arsip) || []).some(function (a) { return a.id === id; })) return UI.gagal('Arsip sudah ada', 'Sudah ada arsip dengan nama dan masa bakti yang sama. Ubah salah satunya.');
      UI.konfirmasi('Yakin menjadikan "' + v.nama + ' ' + v.masa + '" arsip?', 'Agenda, berita, riwayat, galeri, dan program kerja akan dipindah ke arsip. Beranda dan halaman kegiatan kosong sampai kamu mengisi yang baru. Tindakan ini tidak mudah dibatalkan.', { ya: 'Ya, jadikan arsip', bahaya: true }).then(function (y) {
        if (!y) return; go.disabled = true; go.textContent = 'Memproses...';
        var data = { id: id, nama: v.nama, masa: v.masa, slogan: v.slogan, ketua: v.ketua, wakil: v.wakil, foto: (D.kabinet && D.kabinet.foto) || '', deskripsi: v.deskripsi, pencapaian: v.pencapaian ? v.pencapaian.split('\n').map(function (x) { return x.trim(); }).filter(Boolean) : [], tautan: '' };
        var gagal = function (e) { go.disabled = false; go.textContent = 'Jadikan arsip'; UI.gagal('Gagal mengarsipkan', (e && e.message) || 'Coba lagi.'); };
        var u0 = arsipList.length ? Math.min.apply(null, arsipList.map(function (a) { return a.urut || 10; })) : 20;
        sb.from('osis_konten').insert({ jenis: 'arsip', urut: u0 - 10, data: data }).then(function (r1) {
          if (r1.error) return gagal(r1.error);
          return sb.from('osis_konten').update({ kabinet: id }).is('kabinet', null).in('jenis', BAWA).then(function (r2) {
            if (r2.error) return gagal(r2.error);
            return sb.from('osis_konten').select('jenis,urut,data,aktif').is('kabinet', null).eq('jenis', 'pengurus').then(function (r3) {
              var cp = v.salin ? (r3.data || []).map(function (x) { return { jenis: 'pengurus', urut: x.urut, data: x.data, aktif: x.aktif, kabinet: id }; }) : [];
              return (cp.length ? sb.from('osis_konten').insert(cp) : Promise.resolve({})).then(function () {
                return sb.from('osis_konten').select('id,data').is('kabinet', null).eq('jenis', 'pengaturan').then(function (r4) {
                  var p = (r4.data || [])[0], kos = BAWA.slice();
                  var q = p ? sb.from('osis_konten').update({ data: Object.assign({}, p.data, { kosong: kos }) }).eq('id', p.id) : sb.from('osis_konten').insert({ jenis: 'pengaturan', urut: 10, data: { kosong: kos } });
                  return q.then(function () { m.close(); kab = null; UI.sukses('Kabinet diarsipkan', 'Sekarang buka Pengaturan situs dan ganti nama kabinet serta masa bakti, lalu isi pengurus dan agenda kabinet baru. Muat ulang halaman admin untuk melihat perubahan.').then(function () { jenis = 'pengaturan'; konten(); }); });
                });
              });
            });
          });
        });
      });
    });
  }

  function daftar() {
    var S = SK[jenis], kl = document.getElementById('kl'), asli = kab ? [] : ((D._asli && D._asli[D.JENIS[jenis]]) || []);
    if (S.tunggal) {
      kl.innerHTML = '<div class="bar"><p class="meta2">Teks beranda, kontak, peta, media sosial, dan kabinet. ' + (rows.length ? 'Sudah tersimpan di database.' : 'Masih memakai isi bawaan, simpan sekali untuk mulai mengubahnya.') + '</p><div class="act"><button type="button" id="tb" class="pri">Ubah pengaturan</button></div></div>';
      document.getElementById('tb').addEventListener('click', function () { form(rows[0] || { data: asli[0] || {} }); }); return;
    }
    var q = cari.trim().toLowerCase(), vis = rows.map(function (r, i) { return { r: r, i: i }; }).filter(function (o) { return !q || (String(o.r.data[S.judul] || '') + ' ' + sub(o.r)).toLowerCase().indexOf(q) > -1; });
    kl.innerHTML = '<div class="bar"><p class="meta2">' + rows.length + ' item. Perubahan langsung tampil di website (muat ulang halaman).</p><div class="act">' + (S.noAdd ? '' : '<button type="button" id="tb" class="pri">+ Tambah ' + esc(S.nama.toLowerCase()) + '</button>') + (rows.length || !asli.length ? '' : '<button type="button" id="imp">Isi dari data awal</button>') + '</div></div>' +
      (rows.length ? '<div class="ksr"><input type="search" id="ks" placeholder="Cari ' + esc(S.nama.toLowerCase()) + '..." value="' + esc(cari) + '" data-nova><button type="button" id="gv" class="' + (grid ? 'on' : '') + '">' + (grid ? 'Tampilan daftar' : 'Tampilan kotak') + '</button></div>' : '') +
      '<div class="klist' + (grid ? ' kgrid' : '') + '">' + (vis.length ? vis.map(function (o) {
        var r = o.r, i = o.i;
        return '<article class="rowc kr' + (r.aktif ? '' : ' off') + '" data-idx="' + i + '">' + thumb(r.data) + '<div class="krt"><b>' + esc(r.data[S.judul] || '(tanpa judul)') + '</b><span class="meta2">' + esc(sub(r)) + (r.aktif ? '' : ' \u00B7 DISEMBUNYIKAN') + '</span></div><div class="act"><button type="button" data-up ' + (i && !q ? '' : 'disabled') + ' aria-label="Naikkan">\u25B2</button><button type="button" data-dn ' + (i < rows.length - 1 && !q ? '' : 'disabled') + ' aria-label="Turunkan">\u25BC</button>' + (jenis === 'agenda' || jenis === 'berita' ? '<button type="button" data-pos>Poster</button>' : '') + '<button type="button" data-ed>Ubah</button><button type="button" data-vis>' + (r.aktif ? 'Sembunyikan' : 'Tampilkan') + '</button>' + (S.noDel ? '' : '<button type="button" class="del" data-del>Hapus</button>') + '</div></article>'; }).join('') : '<p class="empty">' + (rows.length ? 'Tidak ada yang cocok dengan pencarian.' : 'Belum ada ' + esc(S.nama.toLowerCase()) + ' ' + (kab ? 'untuk kabinet ini. Klik "Tambah" untuk mengisi.' : 'di database. Website memakai data bawaan. Klik "Isi dari data awal" untuk memindahkannya ke sini agar bisa diedit' + (S.noAdd ? '.' : ', atau langsung tambah baru.')) + '</p>') + '</div>');
    var tb = document.getElementById('tb'); if (tb) tb.addEventListener('click', function () { form(null); });
    var ks = document.getElementById('ks'); if (ks) ks.addEventListener('input', function () { cari = ks.value; var p = ks.selectionStart; daftar(); var n = document.getElementById('ks'); n.focus(); n.setSelectionRange(p, p); });
    var gv = document.getElementById('gv'); if (gv) gv.addEventListener('click', function () { grid = !grid; daftar(); });
    var imp = document.getElementById('imp');
    if (imp) imp.addEventListener('click', function () {
      UI.konfirmasi('Isi dari data awal?', asli.length + ' item bawaan akan disalin ke database supaya bisa kamu ubah.', { ya: 'Isi sekarang' }).then(function (y) { if (!y) return;
        sb.from('osis_konten').insert(asli.map(function (d, i) { return { jenis: jenis, urut: (i + 1) * 10, data: d }; })).then(function (r) { if (r.error) UI.gagal('Gagal', r.error.message); else { UI.sukses('Berhasil', asli.length + ' item dimasukkan.'); konten(); } }); });
    });
    kl.querySelectorAll('.kr').forEach(function (c) {
      var i = +c.dataset.idx, r = rows[i];
      c.querySelector('[data-ed]').addEventListener('click', function () { form(r); });
      var ps = c.querySelector('[data-pos]'); if (ps) ps.addEventListener('click', function () { poster(r); });
      c.querySelector('[data-vis]').addEventListener('click', function () { sb.from('osis_konten').update({ aktif: !r.aktif }).eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal', 'Coba lagi.'); else konten(); }); });
      var dl = c.querySelector('[data-del]'); if (dl) dl.addEventListener('click', function () { UI.konfirmasi('Hapus "' + (r.data[S.judul] || 'item') + '"?', 'Item dihapus permanen dari website.', { ya: 'Hapus', bahaya: true }).then(function (y) { if (y) sb.from('osis_konten').delete().eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal', 'Coba lagi.'); else konten(); }); }); });
      function tukar(o) { var a = rows[i], b = rows[i + o]; if (!b) return; var ua = a.urut, ub = b.urut; if (ua === ub) ub = ua + o; Promise.all([sb.from('osis_konten').update({ urut: ub }).eq('id', a.id), sb.from('osis_konten').update({ urut: ua }).eq('id', b.id)]).then(konten); }
      c.querySelector('[data-up]').addEventListener('click', function () { tukar(-1); });
      c.querySelector('[data-dn]').addEventListener('click', function () { tukar(1); });
    });
  }

  /* unggah */
  function resize(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () { var m = 1600, s = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); c.toBlob(function (b) { URL.revokeObjectURL(u); b ? ok(b) : no(); }, 'image/jpeg', .85); };
      img.onerror = no; img.src = u;
    });
  }
  function slugf(t, n) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, n || 40); }
  function judulForm() { var e = document.querySelector('.kf #f_judul, .kf #f_nama'); return e ? e.value : ''; }
  function namaBagus(file) { return slugf(judulForm()) || slugf(String(file.name || '').replace(/\.[^.]+$/, '')) || 'foto'; }
  function upload(file) {
    if (file.type === 'image/png' && (jenis === 'twibbon' || jenis === 'nametag' || jenis === 'piagam')) {
      var pp = jenis + '/' + namaBagus(file) + '-' + Math.random().toString(36).slice(2, 6) + '.png';
      return sb.storage.from('osis-foto').upload(pp, file, { contentType: 'image/png', upsert: false }).then(function (r) { if (r.error) throw r.error; return sb.storage.from('osis-foto').getPublicUrl(pp).data.publicUrl; });
    }
    return resize(file).then(function (blob) {
      var path = jenis + '/' + namaBagus(file) + '-' + Math.random().toString(36).slice(2, 6) + '.jpg';
      return sb.storage.from('osis-foto').upload(path, blob, { contentType: 'image/jpeg', upsert: false }).then(function (r) { if (r.error) throw r.error; return sb.storage.from('osis-foto').getPublicUrl(path).data.publicUrl; });
    });
  }
  function uploadDoc(file) {
    return new Promise(function (ok, no) {
      if (file.size > 10 * 1024 * 1024) return no({ message: 'Ukuran berkas maksimal 10 MB.' });
      var ext = (file.name.split('.').pop() || 'pdf').toLowerCase().replace(/[^a-z0-9]/g, ''), path = 'dokumen/' + (slugf(String(file.name || '').replace(/\.[^.]+$/, '')) || 'formulir') + '-' + Math.random().toString(36).slice(2, 6) + '.' + ext;
      sb.storage.from('osis-foto').upload(path, file, { contentType: file.type || 'application/octet-stream' }).then(function (r) { if (r.error) no(r.error); else ok(sb.storage.from('osis-foto').getPublicUrl(path).data.publicUrl); });
    });
  }

  function posterDari(file) {
    return new Promise(function (ok) {
      var v = document.createElement('video'), u = URL.createObjectURL(file), done = function (b) { URL.revokeObjectURL(u); ok(b); };
      v.muted = true; v.playsInline = true; v.preload = 'metadata';
      v.onloadeddata = function () { try { v.currentTime = Math.min(1, (v.duration || 1) / 2); } catch (e) { done(null); } };
      v.onseeked = function () { try { var c = document.createElement('canvas'), z = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight)); c.width = Math.round(v.videoWidth * z); c.height = Math.round(v.videoHeight * z); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); c.toBlob(done, 'image/jpeg', .8); } catch (e) { done(null); } };
      v.onerror = function () { done(null); }; setTimeout(function () { done(null); }, 8000); v.src = u;
    });
  }
  function uploadVideo(file) {
    return new Promise(function (ok, no) {
      if (!/^video\//.test(file.type) && !/\.(mp4|webm|mov|m4v)$/i.test(file.name)) return no({ message: 'Berkas harus berupa video (MP4 disarankan).' });
      if (file.size > 45 * 1024 * 1024) return no({ message: 'Ukuran video maksimal 45 MB. Kompres dulu, atau pakai tautan YouTube/Instagram.' });
      var ext = (file.name.split('.').pop() || 'mp4').toLowerCase().replace(/[^a-z0-9]/g, '') || 'mp4', base = 'video/' + (slugf(judulForm()) || slugf(String(file.name || '').replace(/\.[^.]+$/, '')) || 'video') + '-' + Math.random().toString(36).slice(2, 6);
      sb.storage.from('osis-foto').upload(base + '.' + ext, file, { contentType: file.type || 'video/mp4' }).then(function (r) {
        if (r.error) return no(r.error);
        var url = sb.storage.from('osis-foto').getPublicUrl(base + '.' + ext).data.publicUrl;
        posterDari(file).then(function (b) {
          if (!b) return ok({ url: url });
          sb.storage.from('osis-foto').upload(base + '.jpg', b, { contentType: 'image/jpeg' }).then(function (p) { ok({ url: url, poster: p.error ? '' : sb.storage.from('osis-foto').getPublicUrl(base + '.jpg').data.publicUrl }); }, function () { ok({ url: url }); });
        });
      }, no);
    });
  }

  /* formulir tambah/ubah */
  function seenVals(k) { var o = []; rows.forEach(function (r) { var v = r.data[k]; if (v && o.indexOf(v) < 0) o.push(v); }); return o; }
  function skJ(j) {
    var S = SK[j], tm = { galeri: 1 };
    if (j === 'pengurus') S = Object.assign({}, S, { f: S.f.filter(function (f) { return kab || f[0] !== 'fotoTim'; }).map(function (f) { return f[0] === 'bidang' && kab ? ['bidang', 'Bidang (pilih atau ketik sendiri)', 'combo', 1, function () { return (D.bidang || []).map(function (b) { return b.nama; }); }] : f; }) });
    if (j === 'proker' && !kab) S = Object.assign({}, S, { f: S.f.filter(function (f) { return f[0] !== 'album'; }) });
    if (j === 'video' && !kab) S = Object.assign({}, S, { f: S.f.filter(function (f) { return f[0] !== 'album'; }) });
    return S;
  }
  function form(row, after) {
    var S = skJ(jenis), d = row ? row.data : {}, st = {}, has = !!(row && row.id);
    var m = document.createElement('div'); m.className = 'ui-ov on kf';
    var inner = S.f.map(function (f) {
      var k = f[0], t = f[2], v = d[k], req = f[3] ? ' required data-label="' + esc(f[1]) + '"' : '', lab = '<label for="f_' + k + '">' + esc(f[1]) + (f[3] ? ' *' : '') + '</label>';
      if (t === 'area') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="3"' + req + '>' + esc(v || '') + '</textarea>';
      if (t === 'paras') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="10"' + req + '>' + esc((v || []).join('\n\n')) + '</textarea>';
      if (t === 'lines') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="4">' + esc((v || []).join('\n')) + '</textarea>';
      if (t === 'select') return lab + '<select id="f_' + k + '" name="' + k + '">' + bidangOpt().map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
      if (t === 'combo') {
        var base = typeof f[4] === 'function' ? f[4]() : (f[4] || []), list = base.slice(); seenVals(k).concat(v ? [v] : []).forEach(function (x) { if (list.indexOf(x) < 0) list.push(x); });
        return lab + '<select id="f_' + k + '" name="' + k + '" data-combo="' + k + '"' + req + '><option value="">\u2014 pilih \u2014</option>' + list.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '<option value="__lain">Lainnya (isi sendiri)...</option></select><input type="text" class="lain" data-lain="' + k + '" placeholder="Ketik sendiri" maxlength="300" hidden>';
      }
      if (t === 'days') { var cur = String(v || ''); return lab + '<div class="chk" data-days="' + k + '">' + HARI.map(function (h) { return '<label><input type="checkbox" value="' + h + '"' + (cur.indexOf(h) > -1 ? ' checked' : '') + '> ' + h + '</label>'; }).join('') + '</div>'; }
      if (t === 'date' || t === 'datetime' || t === 'dateopt') {
        var o = { date: null, raw: '', h: 8, mi: 0 };
        if (t === 'datetime') { var w = wib(v); if (w) { o.date = parseTgl(w); o.h = +w.slice(11, 13); o.mi = +w.slice(14, 16); } } else if (v) { o.date = parseTgl(v); if (!o.date) o.raw = v; }
        st[k] = o; var tm = '';
        if (t === 'datetime') {
          var hs = '', ms = '', mins = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]; if (mins.indexOf(o.mi) < 0) { mins.push(o.mi); mins.sort(function (a, b) { return a - b; }); }
          for (var h = 0; h < 24; h++) hs += '<option value="' + h + '"' + (h === o.h ? ' selected' : '') + '>' + pad(h) + '</option>';
          mins.forEach(function (n) { ms += '<option value="' + n + '"' + (n === o.mi ? ' selected' : '') + '>' + pad(n) + '</option>'; });
          tm = '<span class="tm"><select data-h="' + k + '" aria-label="Jam">' + hs + '</select><b>:</b><select data-mi="' + k + '" aria-label="Menit">' + ms + '</select><small>WIB</small></span>';
        }
        return lab + '<div class="dp" data-dp="' + k + '" data-t="' + t + '"><button type="button" class="dpb" data-dpopen="' + k + '"></button>' + tm + '<div class="dpop" hidden></div></div>';
      }
      if (t === 'image') { st[k] = v || ''; return lab + '<div class="img1" data-k="' + k + '"' + (f[3] ? ' data-req="1"' : '') + '><div class="pv"></div><input type="file" accept="image/*" hidden><button type="button" data-pick>Pilih foto</button><span class="hint"></span></div>'; }
      if (t === 'images') { st[k] = (v || []).slice(); return lab + '<div class="imgn" data-k="' + k + '"><div class="pvs"></div><input type="file" accept="image/*" multiple hidden><button type="button" data-pick>+ Tambah foto</button><span class="hint"></span></div>'; }
      if (t === 'vid') { st[k] = { url: (d.tipe === 'File' && d.url) || '' }; return lab + '<div class="vid1" data-k="' + k + '"><div class="pv"></div><input type="file" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov" hidden><button type="button" data-pick>Pilih file video</button><button type="button" data-vidrm>Hapus file</button><span class="hint"></span></div>'; }
      if (t === 'doc') { st[k] = { url: v || '', nama: d[k + 'Nama'] || '' }; return lab + '<div class="doc1" data-k="' + k + '"><div class="pv"></div><input type="file" accept=".pdf,.doc,.docx,application/pdf" hidden><button type="button" data-pick>Pilih berkas</button><button type="button" data-docrm>Hapus berkas</button><span class="hint"></span></div>'; }
      if (t === 'pil') return lab + '<select id="f_' + k + '" name="' + k + '">' + f[4].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (v || f[4][0][0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
      if (t === 'kol') { st.kol = JSON.parse(JSON.stringify(Array.isArray(v) && v.length ? v : [{ id: 'nama', label: 'Nama', hint: 'Ketik namamu', x: 50, y: 50, w: 300, h: 60, ukuran: 40, warna: '#1a1a1a', rata: 'kiri', tebal: 600 }])); st.kdim = { w: d.lebar || 0, h: d.tinggi || 0 }; return lab + '<p class="hint2">Pilih gambar template dulu. Tarik kotak untuk memindah, tarik titik di pojok kanan bawah kotak untuk mengubah ukuran.</p><div class="kolx" data-kol></div>'; }
      if (t === 'qb') { st.q = JSON.parse(JSON.stringify(Array.isArray(v) && v.length ? v : BAWAAN_Q())); return lab + '<p class="hint2">Pertanyaan yang tampil di formulir pendaftaran pengunjung. Pertanyaan nama tidak bisa dihapus.</p><div class="qb" data-qb></div>'; }
      return lab + '<input id="f_' + k + '" name="' + k + '" type="text" value="' + esc(v || '') + '"' + req + ' maxlength="400">';
    }).join('');
    m.innerHTML = '<form class="ui-box kform" novalidate><h3>' + (has || S.tunggal ? 'Ubah ' : 'Tambah ') + esc(S.nama.toLowerCase()) + '</h3>' + inner + '<div class="ui-btn"><button type="button" class="ui-b" data-x>Batal</button><button type="submit" class="ui-b utama">Simpan</button></div></form>';
    document.body.appendChild(m); document.documentElement.classList.add('ui-lock');
    var fm = m.firstChild;
    function tutup() { m.remove(); document.documentElement.classList.remove('ui-lock'); }
    m.querySelector('[data-x]').addEventListener('click', tutup);
    function pv() {
      fm.querySelectorAll('.img1').forEach(function (b) { var k = b.dataset.k; b.querySelector('.pv').innerHTML = st[k] ? '<img src="' + esc(OSISU.abs(st[k])) + '" alt="">' : '<span>Belum ada foto</span>'; b.querySelector('[data-pick]').textContent = st[k] ? 'Ganti foto' : 'Pilih foto'; });
      fm.querySelectorAll('.imgn').forEach(function (b) { var k = b.dataset.k; b.querySelector('.pvs').innerHTML = st[k].map(function (u, i) { return '<div class="th"><img src="' + esc(OSISU.abs(u)) + '" alt=""><button type="button" data-rm="' + i + '" aria-label="Hapus foto">&times;</button></div>'; }).join(''); });
      fm.querySelectorAll('.vid1').forEach(function (b) { var x = st[b.dataset.k]; b.querySelector('.pv').innerHTML = x.url ? '<video src="' + esc(x.url) + '" controls preload="metadata" playsinline></video>' : '<span>Belum ada file video</span>'; b.querySelector('[data-pick]').textContent = x.url ? 'Ganti file video' : 'Pilih file video'; b.querySelector('[data-vidrm]').hidden = !x.url; });
      fm.querySelectorAll('.doc1').forEach(function (b) { var k = b.dataset.k, x = st[k]; b.querySelector('.pv').innerHTML = x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">\uD83D\uDCC4 ' + esc(x.nama || 'Lihat berkas') + '</a>' : '<span>Belum ada berkas</span>'; b.querySelector('[data-pick]').textContent = x.url ? 'Ganti berkas' : 'Pilih berkas'; b.querySelector('[data-docrm]').hidden = !x.url; });
    }
    pv();
    var tpl0 = st.template;
    /* kalender kustom */
    function dpLabel(k) { var o = st[k], b = fm.querySelector('[data-dpopen="' + k + '"]'); b.textContent = o.date ? fmtTgl(o.date) : (o.raw || 'Pilih tanggal'); b.classList.toggle('kosong', !o.date && !o.raw); }
    function dpPop(k) {
      var box = fm.querySelector('[data-dp="' + k + '"]'), pop = box.querySelector('.dpop'), o = st[k], now = new Date();
      if (o.vy == null) { var b0 = o.date || { y: now.getFullYear(), m: now.getMonth() }; o.vy = b0.y; o.vm = b0.m; }
      var start = new Date(o.vy, o.vm, 1).getDay(), days = new Date(o.vy, o.vm + 1, 0).getDate(), c = '';
      HR.forEach(function (h) { c += '<span class="dow">' + h + '</span>'; }); for (var i = 0; i < start; i++) c += '<span></span>';
      for (var dd = 1; dd <= days; dd++) { var sel = o.date && o.date.y === o.vy && o.date.m === o.vm && o.date.d === dd, td = now.getFullYear() === o.vy && now.getMonth() === o.vm && now.getDate() === dd; c += '<button type="button" class="dd' + (sel ? ' on' : '') + (td ? ' today' : '') + '" data-dd="' + dd + '">' + dd + '</button>'; }
      var mo = BLN.map(function (n, x) { return '<option value="' + x + '"' + (x === o.vm ? ' selected' : '') + '>' + n + '</option>'; }).join(''), yo = ''; for (var yy = Math.min(now.getFullYear() - 3, o.vy); yy <= Math.max(now.getFullYear() + 6, o.vy); yy++) yo += '<option' + (yy === o.vy ? ' selected' : '') + '>' + yy + '</option>';
      pop.innerHTML = '<div class="dh"><button type="button" data-dn2="-1" aria-label="Bulan sebelumnya">&lsaquo;</button><select data-pm aria-label="Bulan">' + mo + '</select><select data-py aria-label="Tahun">' + yo + '</select><button type="button" data-dn2="1" aria-label="Bulan berikutnya">&rsaquo;</button></div><div class="dg">' + c + '</div><div class="dq"><button type="button" data-q="0">Hari ini</button><button type="button" data-q="1">Besok</button><button type="button" data-q="7">+1 minggu</button><button type="button" data-q="x">Kosongkan</button></div>';
    }
    fm.querySelectorAll('[data-dp]').forEach(function (b) { dpLabel(b.dataset.dp); });
    function qbDraw() {
      var box = fm.querySelector('[data-qb]'); if (!box) return; var q = st.q;
      box.innerHTML = q.map(function (x, i) {
        var pil = ['dropdown', 'pilihan', 'centang'].indexOf(x.tipe) > -1;
        return '<div class="qi" data-i="' + i + '"><div class="qh"><b>' + (i + 1) + '</b><input data-qf="label" value="' + esc(x.label || '') + '" placeholder="Teks pertanyaan" maxlength="200"><div class="act"><button type="button" data-qup' + (i ? '' : ' disabled') + ' aria-label="Naikkan">\u25B2</button><button type="button" data-qdn' + (i < q.length - 1 ? '' : ' disabled') + ' aria-label="Turunkan">\u25BC</button>' + (x.kunci === 'nama' ? '' : '<button type="button" class="del" data-qdel aria-label="Hapus pertanyaan">&times;</button>') + '</div></div><div class="qr"><select data-qf="tipe"' + (x.kunci === 'nama' ? ' disabled' : '') + '>' + QT.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === x.tipe ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select><label class="ck"><input type="checkbox" data-qf="wajib"' + (x.wajib ? ' checked' : '') + (x.kunci === 'nama' ? ' disabled' : '') + '> Wajib diisi</label></div>' + (pil ? '<textarea data-qf="opsi" rows="3" placeholder="Pilihan jawaban, satu per baris">' + esc((x.opsi || []).join('\n')) + '</textarea>' : '') + '<input data-qf="hint" value="' + esc(x.hint || '') + '" placeholder="Petunjuk kecil di bawah pertanyaan (opsional)" maxlength="200"></div>';
      }).join('') + '<button type="button" class="pri" data-qadd>+ Tambah pertanyaan</button>';
    }
    qbDraw();
    var KH = [], KR = [];
    function ksnap() { return JSON.stringify(st.kol); }
    function kkomit() { if (!st.kol) return; var x = ksnap(); if (KH[KH.length - 1] === x) return; KH.push(x); if (KH.length > 80) KH.shift(); KR.length = 0; kbtn(); }
    function kbtn() { var u = fm.querySelector('[data-kun]'), r = fm.querySelector('[data-kre]'); if (u) { u.disabled = KH.length < 2; r.disabled = !KR.length; } }
    function kterap(x) { st.kol = JSON.parse(x); kolDraw(); }
    function kurung() { if (KH.length < 2) return; KR.push(KH.pop()); kterap(KH[KH.length - 1]); }
    function kulang() { if (!KR.length) return; var x = KR.pop(); KH.push(x); kterap(x); }
    function kolDraw() {
      var box = fm.querySelector('[data-kol]'); if (!box) return; var tp = st.template, K = st.kol;
      if (!tp) { box.innerHTML = '<p class="empty">Unggah gambar template di atas terlebih dahulu.</p>'; return; }
      if (!st.kdim.w) { var im0 = new Image(); im0.onload = function () { st.kdim = { w: im0.naturalWidth, h: im0.naturalHeight }; kolDraw(); }; im0.src = OSISU.abs(tp); box.innerHTML = '<p class="empty">Memuat template...</p>'; return; }
      var W0 = st.kdim.w, H0 = st.kdim.h;
      box.innerHTML = '<div class="kund"><button type="button" class="mini" data-kun title="Ctrl+Z">\u21b6 Urungkan</button><button type="button" class="mini" data-kre title="Ctrl+Y">\u21b7 Ulangi</button></div><div class="kolv"><img src="' + esc(OSISU.abs(tp)) + '" alt="">' + K.map(function (c, i) { return '<div class="kb" data-i="' + i + '" style="left:' + c.x / W0 * 100 + '%;top:' + c.y / H0 * 100 + '%;width:' + c.w / W0 * 100 + '%;height:' + c.h / H0 * 100 + '%"><span>' + esc(c.label || ('Kolom ' + (i + 1))) + '</span><i class="kh"></i></div>'; }).join('') + '</div>' +
        K.map(function (c, i) { return '<div class="kc" data-i="' + i + '"><div class="kch"><b>Kolom ' + (i + 1) + '</b><button type="button" data-kdel class="mini">Hapus</button></div><div class="kg"><label>Label<input data-kf="label" value="' + esc(c.label || '') + '" maxlength="40"></label><label>Petunjuk isian<input data-kf="hint" value="' + esc(c.hint || '') + '" maxlength="80"></label><label>Ukuran huruf<input data-kf="ukuran" type="number" min="10" max="200" value="' + c.ukuran + '"></label><label>Warna<input data-kf="warna" type="color" value="' + esc(c.warna || '#1a1a1a') + '"></label><label>Rata<select data-kf="rata"><option value="kiri"' + (c.rata === 'kiri' ? ' selected' : '') + '>Kiri</option><option value="tengah"' + (c.rata === 'tengah' ? ' selected' : '') + '>Tengah</option><option value="kanan"' + (c.rata === 'kanan' ? ' selected' : '') + '>Kanan</option></select></label><label>Ketebalan<select data-kf="tebal">' + [400, 600, 700, 800].map(function (n) { return '<option value="' + n + '"' + (+c.tebal === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label><label>Jenis isian<select data-kf="tipe"><option value="teks"' + (c.tipe === 'pilihan' ? '' : ' selected') + '>Ketik bebas</option><option value="pilihan"' + (c.tipe === 'pilihan' ? ' selected' : '') + '>Pilihan (dropdown)</option></select></label>' + (c.tipe === 'pilihan' ? '<label class="kw">Daftar pilihan (pisahkan dengan koma)<input data-kf="opsiTxt" value="' + esc((c.opsi || []).join(', ')) + '" placeholder="DKV, TKJ, TITL"></label><label>Boleh tulis sendiri<select data-kf="lain"><option value="1"' + (c.lain === false ? '' : ' selected') + '>Ya, ada pilihan Lainnya</option><option value="0"' + (c.lain === false ? ' selected' : '') + '>Tidak</option></select></label>' : '') + '</div></div>'; }).join('') +
        '<button type="button" class="pri" data-kadd>+ Tambah kolom</button>'; kbtn();
    }
    kolDraw(); if (st.kol) { KH = [ksnap()]; kbtn(); }
    var kdr = null, kt = null;
    fm.addEventListener('pointerdown', function (e) {
      var b = e.target.closest('.kb'); if (!b) return; var v = b.parentNode, r = v.getBoundingClientRect(), c = st.kol[+b.dataset.i];
      kdr = { b: b, c: c, rs: !!e.target.closest('.kh'), px: e.clientX, py: e.clientY, x: c.x, y: c.y, w: c.w, h: c.h, k: st.kdim.w / r.width }; b.setPointerCapture(e.pointerId); e.preventDefault();
    });
    fm.addEventListener('pointermove', function (e) {
      if (!kdr) return; var c = kdr.c, dx = (e.clientX - kdr.px) * kdr.k, dy = (e.clientY - kdr.py) * kdr.k, W0 = st.kdim.w, H0 = st.kdim.h;
      if (kdr.rs) { c.w = Math.max(40, Math.min(W0 - c.x, Math.round(kdr.w + dx))); c.h = Math.max(20, Math.min(H0 - c.y, Math.round(kdr.h + dy))); }
      else { c.x = Math.max(0, Math.min(W0 - c.w, Math.round(kdr.x + dx))); c.y = Math.max(0, Math.min(H0 - c.h, Math.round(kdr.y + dy))); }
      var b = kdr.b; b.style.left = c.x / W0 * 100 + '%'; b.style.top = c.y / H0 * 100 + '%'; b.style.width = c.w / W0 * 100 + '%'; b.style.height = c.h / H0 * 100 + '%';
    });
    fm.addEventListener('pointerup', function () { if (kdr) kkomit(); kdr = null; });
    fm.addEventListener('keydown', function (e) {
      if (!st.kol || !(e.ctrlKey || e.metaKey)) return; var t = e.target, ty = t.tagName === 'INPUT' ? t.type : t.tagName; if (/^(text|number|TEXTAREA)$/.test(ty)) return;
      var k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) { e.preventDefault(); kurung(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); kulang(); }
    });
    fm.addEventListener('click', function (e) {
      if (e.target.closest('[data-kadd]')) { st.kol.push({ id: 'kolom' + (st.kol.length + 1), label: '', hint: '', x: 50, y: 50 + st.kol.length * 80, w: 300, h: 60, ukuran: 40, warna: '#1a1a1a', rata: 'kiri', tebal: 600 }); kkomit(); kolDraw(); }
      var kd = e.target.closest('[data-kdel]'); if (kd) { st.kol.splice(+kd.closest('.kc').dataset.i, 1); kkomit(); kolDraw(); }
      if (e.target.closest('[data-kun]')) kurung(); if (e.target.closest('[data-kre]')) kulang();
    });
    fm.addEventListener('input', function (e) {
      var kf = e.target.dataset && e.target.dataset.kf; if (!kf) return; var c = st.kol[+e.target.closest('.kc').dataset.i];
      if (kf === 'opsiTxt') c.opsi = e.target.value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      else if (kf === 'lain') c.lain = e.target.value === '1';
      else c[kf] = (kf === 'ukuran' || kf === 'tebal') ? +e.target.value : e.target.value;
      if (kf === 'tipe') { kkomit(); kolDraw(); return; }
      clearTimeout(kt); kt = setTimeout(kkomit, 500);
      if (kf === 'label') { var sp = fm.querySelector('.kb[data-i="' + e.target.closest('.kc').dataset.i + '"] span'); if (sp) sp.textContent = c.label || 'Kolom'; }
    });
    fm.addEventListener('click', function (e) {
      var pk = e.target.closest('[data-pick]'); if (pk) pk.parentNode.querySelector('input[type=file]').click();
      var rm = e.target.closest('[data-rm]'); if (rm) { st[rm.closest('.imgn').dataset.k].splice(+rm.dataset.rm, 1); pv(); }
      var vr = e.target.closest('[data-vidrm]'); if (vr) { st[vr.closest('.vid1').dataset.k] = { url: '' }; pv(); }
      var dr = e.target.closest('[data-docrm]'); if (dr) { st[dr.closest('.doc1').dataset.k] = { url: '', nama: '' }; pv(); }
      var op = e.target.closest('[data-dpopen]');
      if (op) { var k = op.dataset.dpopen, pop = op.parentNode.querySelector('.dpop'), was = !pop.hidden; fm.querySelectorAll('.dpop').forEach(function (x) { x.hidden = true; }); if (!was) { dpPop(k); pop.hidden = false; } return; }
      var dp = e.target.closest('[data-dp]');
      if (dp) {
        var k2 = dp.dataset.dp, o = st[k2], n = e.target.closest('[data-dn2]'), dd = e.target.closest('[data-dd]'), qq = e.target.closest('[data-q]');
        if (n) { o.vm += +n.dataset.dn2; if (o.vm < 0) { o.vm = 11; o.vy--; } if (o.vm > 11) { o.vm = 0; o.vy++; } dpPop(k2); }
        else if (dd) { o.date = { y: o.vy, m: o.vm, d: +dd.dataset.dd }; o.raw = ''; dpLabel(k2); dp.querySelector('.dpop').hidden = true; }
        else if (qq) { if (qq.dataset.q === 'x') { o.date = null; o.raw = ''; } else { var t = new Date(); t.setDate(t.getDate() + +qq.dataset.q); o.date = { y: t.getFullYear(), m: t.getMonth(), d: t.getDate() }; o.raw = ''; o.vy = o.date.y; o.vm = o.date.m; } dpLabel(k2); dp.querySelector('.dpop').hidden = true; }
      } else fm.querySelectorAll('.dpop').forEach(function (x) { x.hidden = true; });
      var qi = e.target.closest('.qi'), q = st.q;
      if (e.target.closest('[data-qadd]')) { q.push({ id: Math.random().toString(36).slice(2, 7), label: '', tipe: 'teks', wajib: 0 }); qbDraw(); var l = fm.querySelectorAll('.qi'); l[l.length - 1].querySelector('input').focus(); }
      else if (qi) {
        var i = +qi.dataset.i;
        if (e.target.closest('[data-qdel]')) { q.splice(i, 1); qbDraw(); }
        else if (e.target.closest('[data-qup]') && i) { q.splice(i - 1, 0, q.splice(i, 1)[0]); qbDraw(); }
        else if (e.target.closest('[data-qdn]') && i < q.length - 1) { q.splice(i + 1, 0, q.splice(i, 1)[0]); qbDraw(); }
      }
    });
    fm.addEventListener('input', function (e) {
      var f = e.target.dataset && e.target.dataset.qf; if (!f) return; var qi = e.target.closest('.qi'), x = st.q[+qi.dataset.i];
      if (f === 'wajib') x.wajib = e.target.checked ? 1 : 0; else if (f === 'opsi') x.opsi = e.target.value.split('\n').map(function (z) { return z.trim(); }).filter(Boolean); else x[f] = e.target.value;
    });
    fm.addEventListener('change', function (e) {
      var t = e.target;
      if (t.dataset.combo) { var li = fm.querySelector('[data-lain="' + t.dataset.combo + '"]'); li.hidden = t.value !== '__lain'; if (!li.hidden) li.focus(); }
      if (t.dataset.pm !== undefined || t.dataset.py !== undefined) { var bx = t.closest('[data-dp]'), k = bx.dataset.dp; if (t.dataset.pm !== undefined) st[k].vm = +t.value; else st[k].vy = +t.value; dpPop(k); }
      if (t.dataset.h) st[t.dataset.h].h = +t.value; if (t.dataset.mi) st[t.dataset.mi].mi = +t.value;
      if (t.dataset.qf === 'tipe') { st.q[+t.closest('.qi').dataset.i].tipe = t.value; qbDraw(); }
      if (t.type !== 'file') return; var box = t.closest('[data-k]'), k2 = box.dataset.k, hint = box.querySelector('.hint'), files = Array.prototype.slice.call(t.files); t.value = '';
      if (!files.length) return; hint.textContent = 'Mengunggah...';
      if (box.classList.contains('vid1')) { hint.textContent = 'Mengunggah video, mohon tunggu...'; uploadVideo(files[0]).then(function (r) { st[k2] = { url: r.url }; if (r.poster && 'thumb' in st && !st.thumb) st.thumb = r.poster; hint.textContent = ''; pv(); }, function (er) { hint.textContent = ''; UI.gagal('Video gagal diunggah', (er && er.message) || 'Gunakan MP4, maksimal 45 MB.'); }); return; }
      if (box.classList.contains('doc1')) { uploadDoc(files[0]).then(function (u) { st[k2] = { url: u, nama: files[0].name }; hint.textContent = ''; pv(); }, function (er) { hint.textContent = ''; UI.gagal('Berkas gagal diunggah', (er && er.message) || 'Gunakan PDF atau Word, maksimal 10 MB.'); }); return; }
      Promise.all(files.map(upload)).then(function (urls) { if (box.classList.contains('img1')) st[k2] = urls[0]; else st[k2] = st[k2].concat(urls); hint.textContent = ''; pv(); if (k2 === 'template') { st.kdim = { w: 0, h: 0 }; kolDraw(); } }, function () { hint.textContent = ''; UI.gagal('Foto gagal diunggah', 'Pastikan berkas berupa gambar (JPG, PNG, atau WebP), lalu coba lagi.'); });
    });
    fm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!UI.validasi(fm)) return;
      var miss = [];
      if (jenis === 'video' && !fm.elements.url.value.trim() && !(st.file && st.file.url)) miss.push('Tautan video, atau unggah file video');
      fm.querySelectorAll('.img1[data-req]').forEach(function (b) { if (!st[b.dataset.k]) miss.push(b.previousElementSibling.textContent.replace(' *', '')); });
      S.f.forEach(function (f) {
        var k = f[0], t = f[2];
        if (t === 'combo') { var se = fm.elements[k]; if (se.value === '__lain' && !fm.querySelector('[data-lain="' + k + '"]').value.trim()) miss.push(f[1] + ' (isi sendiri)'); }
        if (f[3] && (t === 'datetime' || t === 'date') && !st[k].date && !st[k].raw) miss.push(f[1]);
      });
      if (st.kol) { if (!st.template) miss.push('Gambar template'); st.kol.forEach(function (c, i) { if (!String(c.label || '').trim()) miss.push('Kolom ' + (i + 1) + ': label'); }); if (!st.kol.length) miss.push('Minimal satu kolom isian'); }
      if (jenis === 'twibbon' && !(st.bingkai && st.bingkai.length)) miss.push('Bingkai atau desain (PNG)');
      if (st.q) st.q.forEach(function (x, i) { if (!String(x.label || '').trim()) miss.push('Pertanyaan ' + (i + 1) + ': teks pertanyaan'); else if (['dropdown', 'pilihan', 'centang'].indexOf(x.tipe) > -1 && !(x.opsi && x.opsi.length)) miss.push('Pertanyaan "' + x.label + '": isi pilihan jawaban'); });
      if (miss.length) return UI.gagal('Data belum lengkap', 'Mohon lengkapi:', '<ul class="ui-list">' + miss.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>');
      var out = Object.assign({}, d);
      S.f.forEach(function (f) {
        var k = f[0], t = f[2], el = fm.elements[k];
        if (t === 'image' || t === 'images') out[k] = st[k];
        else if (t === 'vid') { if (st[k].url) out.url = st[k].url; }
        else if (t === 'doc') { out[k] = st[k].url; out[k + 'Nama'] = st[k].nama; }
        else if (t === 'kol') { var used = {}; out.kolom = st.kol.map(function (c, i) { var id = slugf(c.label, 20) || 'kolom' + (i + 1); while (used[id]) id += '2'; used[id] = 1; return { id: id, label: String(c.label).trim(), hint: String(c.hint || '').trim(), x: c.x, y: c.y, w: c.w, h: c.h, ukuran: c.ukuran, warna: c.warna || '#1a1a1a', rata: c.rata || 'kiri', tebal: c.tebal || 600, tipe: c.tipe === 'pilihan' && (c.opsi || []).length ? 'pilihan' : 'teks', opsi: c.tipe === 'pilihan' ? (c.opsi || []) : [], lain: c.lain !== false }; }); out.lebar = st.kdim.w; out.tinggi = st.kdim.h; }
        else if (t === 'qb') out.pertanyaan = st.q.map(function (x) { var r = { id: x.id, label: String(x.label).trim(), tipe: x.tipe, wajib: x.wajib ? 1 : 0 }; if (x.kunci) r.kunci = x.kunci; if (x.hint) r.hint = x.hint; if (['dropdown', 'pilihan', 'centang'].indexOf(x.tipe) > -1) r.opsi = x.opsi; return r; });
        else if (t === 'paras') out[k] = el.value.split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
        else if (t === 'lines') out[k] = el.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        else if (t === 'days') { var ds = Array.prototype.map.call(fm.querySelectorAll('[data-days="' + k + '"] input:checked'), function (c) { return c.value; }); out[k] = ds.length ? ds.join(', ') : (d[k] || ''); }
        else if (t === 'combo') out[k] = el.value === '__lain' ? fm.querySelector('[data-lain="' + k + '"]').value.trim() : el.value;
        else if (t === 'date') out[k] = st[k].date ? fmtTgl(st[k].date) : st[k].raw;
        else if (t === 'dateopt') { if (st[k].date) out[k] = isoTgl(st[k].date); else delete out[k]; }
        else if (t === 'datetime') out[k] = st[k].date ? isoTgl(st[k].date) + 'T' + pad(st[k].h) + ':' + pad(st[k].mi) + ':00+07:00' : '';
        else out[k] = el.value.trim();
      });
      if (jenis === 'video') { out.tipe = st.file && st.file.url ? 'File' : /youtu/i.test(out.url) ? 'YouTube' : /instagram/i.test(out.url) ? 'Instagram' : /\.(mp4|webm|mov)/i.test(out.url) ? 'File' : (out.tipe || ''); delete out.file; if (!out.thumb) delete out.thumb; if (!out.album) delete out.album; }
      if (jenis === 'galeri' && out.src) delete out.foto;
      if (jenis === 'riwayat' && (!out.fotos || !out.fotos.length)) out.fotos = [out.foto];
      if (jenis === 'berita' && (!out.galeri || !out.galeri.length)) out.galeri = [out.foto];
      if (out.id && (jenis === 'twibbon' || jenis === 'nametag' || jenis === 'piagam')) out.id = slugf(out.id, 40);
      if (['agenda', 'berita', 'riwayat', 'lomba', 'arsip', 'twibbon', 'nametag', 'piagam'].indexOf(jenis) > -1 && !out.id) out.id = slug(out[S.judul]);
      var btn = fm.querySelector('[type=submit]');
      var simpan = function () { btn.disabled = true; btn.textContent = 'Menyimpan...';
      var urut = has ? row.urut : (S.atas ? ((rows[0] ? rows[0].urut : 10) - 10) : ((rows.length ? rows[rows.length - 1].urut : 0) + 10));
      var qy = has ? sb.from('osis_konten').update({ data: out }).eq('id', row.id) : sb.from('osis_konten').insert({ jenis: jenis, urut: urut, data: out, kabinet: kab });
      qy.then(function (r) { btn.disabled = false; btn.textContent = 'Simpan'; if (r.error) UI.gagal('Gagal menyimpan', r.error.message); else { tutup(); UI.sukses('Tersimpan', 'Perubahan sudah tampil di website.'); (after || konten)(); } });
      };
      if (has) UI.konfirmasi('Simpan perubahan?', 'Isi "' + (out[S.judul] || S.nama) + '" yang tampil di website akan diganti dengan isi formulir ini.', { ya: 'Ya, simpan' }).then(function (y) { if (y) simpan(); }); else simpan();
    });
  }

  /* ---------- moderasi galeri twibbon ---------- */
  function galeriTw() {
    var pane = document.getElementById('pane'); pane.innerHTML = '<p class="empty">Memuat...</p>';
    sb.from('osis_twibbon_galeri').select('id,kampanye,foto,nama,caption,created_at').order('created_at', { ascending: false }).limit(200).then(function (r) {
      if (r.error) { pane.innerHTML = '<p class="empty">Galeri belum bisa dimuat. Pastikan migrasi database v14 sudah dijalankan.</p>'; return; }
      var L = r.data || [], mb = sb.storage.from('osis-twibbon');
      pane.innerHTML = '<div class="bar"><p class="meta2">' + L.length + ' foto dari pengunjung (terbaru di atas). Foto langsung tampil di kampanye; hapus yang tidak pantas.</p></div>' +
        (L.length ? '<div class="tgal">' + L.map(function (x) { return '<figure data-id="' + x.id + '"><img src="' + esc(mb.getPublicUrl(x.foto).data.publicUrl) + '" alt="" loading="lazy"><figcaption><b>' + esc(x.nama || 'Tanpa nama') + '</b><span>' + esc(x.kampanye) + ' \u00B7 ' + esc(new Date(x.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })) + '</span><button type="button" data-hapus>Hapus</button></figcaption></figure>'; }).join('') + '</div>' : '<p class="empty">Belum ada foto dari pengunjung.</p>');
      pane.querySelectorAll('[data-hapus]').forEach(function (b) {
        b.addEventListener('click', function () {
          var fg = b.closest('figure'), x = L.filter(function (z) { return z.id === fg.dataset.id; })[0];
          UI.konfirmasi('Hapus foto ini?', 'Foto dihapus permanen dari galeri kampanye.', { ya: 'Hapus', bahaya: true }).then(function (y) {
            if (!y) return;
            mb.remove([x.foto]).then(function () { return sb.from('osis_twibbon_galeri').delete().eq('id', x.id); }).then(function (d) { if (d.error) UI.gagal('Gagal menghapus', 'Coba lagi.'); else galeriTw(); });
          });
        });
      });
    });
  }

  /* ---------- statistik ---------- */
  function bar(list, total) {
    var mx = Math.max.apply(null, list.map(function (x) { return x[1]; }).concat([1]));
    return list.length ? '<div class="bars">' + list.map(function (x) { return '<div class="br"><span>' + esc(x[0]) + '</span><i style="--w:' + Math.round(x[1] / mx * 100) + '%"></i><b>' + x[1] + '</b></div>'; }).join('') + '</div>' : '<p class="empty">Belum ada data.</p>';
  }
  function hitung(arr, key) { var m = {}; arr.forEach(function (r) { var k = r[key] || '-'; m[k] = (m[k] || 0) + 1; }); return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function tren(arrs) {
    var hari = 30, now = new Date(), tk = [], i, W = 600, H = 150, pad2 = 24;
    for (i = hari - 1; i >= 0; i--) { var d = new Date(now); d.setDate(d.getDate() - i); tk.push(d.toISOString().slice(0, 10)); }
    var cnt = tk.map(function () { return 0; });
    arrs.forEach(function (a) { a.forEach(function (r) { var k = new Date(r.created_at).toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' }), j = tk.indexOf(k); if (j > -1) cnt[j]++; }); });
    var mx = Math.max.apply(null, cnt.concat([1])), bw = (W - pad2) / hari;
    var bars = cnt.map(function (c, j) { var h = Math.round(c / mx * (H - 30)); return '<rect x="' + (pad2 + j * bw + 2) + '" y="' + (H - 18 - h) + '" width="' + (bw - 4) + '" height="' + Math.max(h, c ? 2 : 0) + '" rx="2" fill="var(--yellow)"><title>' + tk[j] + ': ' + c + '</title></rect>'; }).join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="trn" role="img" aria-label="Kiriman 30 hari terakhir"><line x1="' + pad2 + '" y1="' + (H - 18) + '" x2="' + W + '" y2="' + (H - 18) + '" stroke="var(--line)"/><text x="0" y="12" font-size="11" fill="currentColor" opacity=".6">' + mx + '</text><text x="' + pad2 + '" y="' + (H - 3) + '" font-size="11" fill="currentColor" opacity=".6">30 hari lalu</text><text x="' + W + '" y="' + (H - 3) + '" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">hari ini</text>' + bars + '</svg>';
  }
  function statistik() {
    var pane = document.getElementById('pane'); pane.innerHTML = '<p class="empty">Menghitung...</p>';
    function q(t, cols) { return sb.from(t).select(cols).then(function (r) { return r.data || []; }); }
    Promise.all([q('osis_aspirasi', 'kategori,status,created_at,ditanggapi_at'), q('osis_pendaftaran', 'lomba_nama,status,created_at'), q('osis_pesan', 'status,created_at'), q('osis_konten', 'jenis,aktif'), q('osis_twibbon_unduh', 'kampanye')]).then(function (a) {
      var asp = a[0], pen = a[1], pes = a[2], kon = a[3];
      function n(arr, k, v) { return arr.filter(function (r) { return r[k] === v; }).length; }
      var kartu = [['Aspirasi masuk', asp.length, n(asp, 'status', 'baru') + ' belum dibaca'], ['Aspirasi selesai', n(asp, 'status', 'selesai'), n(asp, 'status', 'ditindak') + ' sedang ditindak'], ['Sudah ditanggapi', asp.filter(function (r) { return r.ditanggapi_at; }).length, 'tanggapan tertulis'], ['Pendaftar lomba', pen.length, n(pen, 'status', 'baru') + ' menunggu'], ['Pesan kontak', pes.length, n(pes, 'status', 'baru') + ' belum dibaca']];
      var konJ = hitung(kon.filter(function (r) { return r.aktif; }), 'jenis');
      pane.innerHTML = '<div class="stk">' + kartu.map(function (k) { return '<div class="sk"><small>' + k[0] + '</small><b>' + k[1] + '</b><span>' + k[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="sgrid"><section class="card"><h3>Aspirasi per kategori</h3>' + bar(hitung(asp, 'kategori')) + '</section><section class="card"><h3>Status aspirasi</h3>' + bar(hitung(asp, 'status')) + '</section>' +
        '<section class="card"><h3>Pendaftar per lomba</h3>' + bar(hitung(pen, 'lomba_nama')) + '</section><section class="card"><h3>Konten tayang di website</h3>' + bar(konJ) + '</section></div>' +
        '<section class="card" style="margin-top:14px"><h3>Pemakai twibbon (jumlah unduhan per kampanye)</h3>' + bar(hitung(a[4], 'kampanye')) + (a[4].length ? '<div class="dq" style="margin-top:12px">' + hitung(a[4], 'kampanye').map(function (x) { return '<button type="button" data-rsp="' + esc(x[0]) + '">Reset pendukung: ' + esc(x[0]) + '</button>'; }).join('') + '</div>' : '') + '</section>' +
        '<section class="card" style="margin-top:14px"><h3>Kiriman 30 hari terakhir <small class="meta2">(aspirasi + pendaftaran + pesan)</small></h3>' + tren([asp, pen, pes]) + '</section>' +
        '<p class="meta2" style="margin-top:10px">Statistik pengunjung (jumlah kunjungan) tersedia di Vercel: Dashboard proyek, tab Analytics, bila diaktifkan.</p>'
      pane.querySelectorAll('[data-rsp]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.rsp;
          UI.konfirmasi('Reset pendukung?', 'Hitungan pendukung kampanye ' + k + ' dikembalikan ke 0. Tidak bisa dibatalkan.', { ya: 'Reset', bahaya: true }).then(function (y) {
            if (!y) return;
            sb.from('osis_twibbon_unduh').delete().eq('kampanye', k).then(function (d) { if (d.error) UI.gagal('Gagal mereset', 'Coba lagi atau periksa izin database.'); else { UI.sukses('Pendukung direset', 'Hitungan kampanye ' + k + ' kembali ke 0.'); statistik(); } });
          });
        });
      });
    });
  }

  /* ---------- poster otomatis ---------- */
  var TEMA = { hitam: { n: 'Hitam kuning', bg: '#0d0d0d', tx: '#ffffff', ac: '#ffcb05', ink: '#0d0d0d', sub: 'rgba(255,255,255,.72)' }, kuning: { n: 'Kuning', bg: '#ffcb05', tx: '#0d0d0d', ac: '#0d0d0d', ink: '#ffcb05', sub: 'rgba(13,13,13,.75)' }, putih: { n: 'Putih bersih', bg: '#ffffff', tx: '#0d0d0d', ac: '#ffcb05', ink: '#0d0d0d', sub: 'rgba(13,13,13,.65)' } };
  function fotoMuat(src) {
    return new Promise(function (ok) { if (!src) return ok(null); var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = OSISU.abs(src); });
  }
  function tglPanjang(v) { var o = parseTgl(v); if (!o) return v || ''; var hh = new Date(o.y, o.m, o.d).getDay(); return ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][hh] + ', ' + fmtTgl(o); }
  function jamDari(iso) { var m = /T(\d{2}):(\d{2})/.exec(iso || ''); return m ? m[1] + '.' + m[2] + ' WIB' : ''; }
  function wrap(c, text, x, y, maxW, lh, maxLines) {
    var w = String(text).split(/\s+/), ln = '', lines = [], i;
    for (i = 0; i < w.length; i++) { var t = ln ? ln + ' ' + w[i] : w[i]; if (c.measureText(t).width > maxW && ln) { lines.push(ln); ln = w[i]; } else ln = t; }
    if (ln) lines.push(ln);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); var l = lines[maxLines - 1]; while (c.measureText(l + '\u2026').width > maxW && l.length) l = l.slice(0, -1); lines[maxLines - 1] = l.replace(/\s+$/, '') + '\u2026'; }
    lines.forEach(function (l2, k) { c.fillText(l2, x, y + k * lh); });
    return y + lines.length * lh;
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function pecah(c, text, maxW, maxLines) {
    var w = String(text || '').split(/\s+/).filter(Boolean), ln = '', lines = [], i;
    for (i = 0; i < w.length; i++) { var t = ln ? ln + ' ' + w[i] : w[i]; if (c.measureText(t).width > maxW && ln) { lines.push(ln); ln = w[i]; } else ln = t; }
    if (ln) lines.push(ln);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); var l = lines[maxLines - 1]; while (c.measureText(l + '\u2026').width > maxW && l.length) l = l.slice(0, -1); lines[maxLines - 1] = l.replace(/\s+$/, '') + '\u2026'; }
    return lines;
  }
  function gambarPoster(cv, o) {
    var W = 1080, H = o.story ? 1920 : 1350, T = TEMA[o.tema], c = cv.getContext('2d'), F = '"Poppins","Segoe UI",Roboto,Arial,sans-serif', P = 80, TW = W - 2 * P;
    cv.width = W; cv.height = H;
    c.fillStyle = T.bg; c.fillRect(0, 0, W, H);
    c.fillStyle = T.ac; c.globalAlpha = o.tema === 'putih' ? 1 : .14; c.beginPath(); c.arc(W - 120, 140, 360, 0, 7); c.fill(); c.globalAlpha = 1;
    c.fillStyle = T.ac; c.fillRect(0, 0, W, 18);
    c.textBaseline = 'alphabetic';
    /* kepala */
    var y = o.story ? 150 : 96;
    if (o.logo && o.tampilLogo !== false) c.drawImage(o.logo, P, y - 20, 86, 86);
    c.fillStyle = T.tx; c.font = '800 34px ' + F; c.fillText(D.nama || 'OSIS', P + 106, y + 22);
    c.fillStyle = T.sub; c.font = '500 25px ' + F; c.fillText('Kabinet ' + ((D.kabinet && D.kabinet.nama) || ''), P + 106, y + 56);
    y += 130;
    var chip = String(o.label || '').toUpperCase();
    if (chip) { c.font = '800 26px ' + F; var cw = c.measureText(chip).width + 52; c.fillStyle = T.ac; rr(c, P, y, cw, 54, 27); c.fill(); c.fillStyle = T.ink; c.fillText(chip, P + 26, y + 37); y += 54 + 36; }
    /* kaki (tetap di bawah) */
    var fy = H - 150, batas = fy - 60;
    /* anggaran tinggi: judul, baris info, keterangan, lalu sisa untuk foto */
    var foto = o.foto && o.tampilFoto !== false ? o.foto : null, ts = foto ? 64 : 84, kets = !!String(o.ket || '').trim(), pilih = null, tries = 0;
    var infos = [o.tanggal, o.lokasi].filter(function (x) { return x && String(x).trim(); });
    while (tries++ < 30) {
      c.font = '800 ' + ts + 'px ' + F; var tl = pecah(c, o.judul, TW, foto ? 3 : 5), th = tl.length * Math.round(ts * 1.2);
      c.font = '600 32px ' + F; var il = infos.map(function (x) { return pecah(c, x, TW - 32, 2); }), ih = il.reduce(function (a, l) { return a + Math.max(l.length * 42, 44) + 22; }, 0);
      c.font = '500 30px ' + F; var kl = kets ? pecah(c, o.ket, TW, o.story ? 6 : 3) : [], kh = kl.length ? kl.length * 42 + 18 : 0;
      var teks = th + 24 + ih + kh, sisa = batas - y - teks - (foto ? 40 : 0), fhMax = o.story ? 760 : 470;
      if (!foto || sisa >= 230) { pilih = { tl: tl, th: th, il: il, kl: kl, fh: foto ? Math.min(fhMax, sisa) : 0 }; break; }
      if (kets) { kets = false; continue; }
      if (ts > 46) { ts -= 4; continue; }
      foto = null; ts = 84; kets = !!String(o.ket || '').trim();
    }
    if (!pilih) pilih = { tl: [String(o.judul || '')], th: 90, il: [], kl: [], fh: 0 };
    if (foto) {
      var fh = pilih.fh, bx = P, bw = TW;
      c.save(); rr(c, bx, y, bw, fh, 36); c.clip();
      var sc = Math.max(bw / foto.width, fh / foto.height); c.filter = 'blur(26px)'; c.drawImage(foto, bx + bw / 2 - foto.width * sc / 2, y + fh / 2 - foto.height * sc / 2, foto.width * sc, foto.height * sc); c.filter = 'none';
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(bx, y, bw, fh);
      var f2 = Math.min(bw / foto.width, fh / foto.height); c.drawImage(foto, bx + (bw - foto.width * f2) / 2, y + (fh - foto.height * f2) / 2, foto.width * f2, foto.height * f2);
      c.restore(); y += fh + 40;
    }
    var lh = Math.round(ts * 1.2); c.fillStyle = T.tx; c.font = '800 ' + ts + 'px ' + F;
    pilih.tl.forEach(function (l, i) { c.fillText(l, P, y + ts + i * lh - 8); }); y += pilih.th + 24;
    c.font = '600 32px ' + F;
    pilih.il.forEach(function (ls) { var hh = Math.max(ls.length * 42, 44); c.fillStyle = T.ac; rr(c, P, y, 10, hh, 5); c.fill(); c.fillStyle = T.tx; ls.forEach(function (l, i) { c.fillText(l, P + 32, y + 33 + i * 42); }); y += hh + 22; });
    if (pilih.kl.length) { c.fillStyle = T.sub; c.font = '500 30px ' + F; pilih.kl.forEach(function (l, i) { c.fillText(l, P, y + 30 + i * 42); }); }
    c.fillStyle = T.ac; c.fillRect(P, fy - 28, TW, 4);
    c.fillStyle = T.tx; c.font = '800 28px ' + F; c.fillText(o.hashtag || '', P, fy + 24);
    c.fillStyle = T.sub; c.font = '500 25px ' + F; c.fillText((D.namaPanjang || 'OSIS SMK Negeri 1 Sintang') + (D.sosial && D.sosial.instagram ? '  \u00b7  ' + D.sosial.instagram.handle : ''), P, fy + 66);
  }
  function poster(r) {
    var d = r.data, ag = jenis === 'agenda';
    var st = { tema: 'hitam', story: false, judul: d[ag ? 'nama' : 'judul'] || '', label: ag ? 'Agenda OSIS' : (d.kategori || 'Berita'), tanggal: ag ? (tglPanjang(d.tanggal) + (jamDari(d.tanggal) ? ' \u00b7 ' + jamDari(d.tanggal) : '')) : (d.tanggal || ''), lokasi: ag ? (d.lokasi || '') : '', ket: ag ? (d.deskripsi || '') : (d.ringkas || ''), hashtag: '#LangkahBerdampak  #CakrawalaAkselerasi', tampilFoto: true, tampilLogo: true };
    if (st.ket.length > 160) st.ket = st.ket.slice(0, 160).replace(/\s+\S*$/, '') + '\u2026';
    var m = overlay('pos', '<h3>Buat poster</h3><p class="meta2">Untuk Instagram. Isi bisa diubah dulu sebelum diunduh.</p><div class="pbody"><div class="pcv"><canvas id="pcv"></canvas><p class="pwarn" hidden></p></div><div class="pctl"><label>Ukuran<select data-p="story"><option value="">Feed 4:5 (1080x1350)</option><option value="1">Story 9:16 (1080x1920)</option></select></label><label>Tema<select data-p="tema">' + Object.keys(TEMA).map(function (k) { return '<option value="' + k + '">' + TEMA[k].n + '</option>'; }).join('') + '</select></label><label>Label<input data-p="label" maxlength="30"></label><label>Judul<textarea data-p="judul" rows="2" maxlength="120"></textarea></label><label>Tanggal / jam<input data-p="tanggal" maxlength="80"></label>' + (ag ? '<label>Lokasi<input data-p="lokasi" maxlength="80"></label>' : '') + '<label>Keterangan singkat<textarea data-p="ket" rows="3" maxlength="200"></textarea></label><label>Hashtag / teks bawah<input data-p="hashtag" maxlength="70"></label><div class="pfoto"><b>Foto</b><label class="chk"><input type="checkbox" data-p="tampilFoto"> Tampilkan foto</label><label class="chk"><input type="checkbox" data-p="tampilLogo"> Tampilkan logo OSIS</label><label class="pup">Pilih foto dari perangkat<input type="file" accept="image/*" data-pfile></label></div></div></div><div class="ui-btn"><button type="button" class="ui-b" data-x>Tutup</button><button type="button" class="ui-b utama" data-dl>Unduh PNG</button></div>');
    m.querySelectorAll('[data-p]').forEach(function (el) { if (el.type === 'checkbox') el.checked = !!st[el.dataset.p]; else el.value = st[el.dataset.p] === true ? '1' : (st[el.dataset.p] || ''); });
    var cv = m.querySelector('#pcv'), warn = m.querySelector('.pwarn'), assets = { logo: null, foto: null }, siap = false;
    function gb() { if (!siap) return; var o = Object.assign({}, st, assets); try { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { gambarPoster(cv, o); }); } catch (e) { gambarPoster(cv, o); } }
    Promise.all([fotoMuat('assets/img/logo-osis.png'), ag ? null : fotoMuat(d.foto)]).then(function (a) { assets.logo = a[0]; assets.foto = a[1]; siap = true; gb(); });
    m.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.p; if (!k || e.target.type === 'checkbox') return; st[k] = k === 'story' ? !!e.target.value : e.target.value; gb(); });
    m.addEventListener('change', function (e) { var k = e.target.dataset && e.target.dataset.p; if (k === 'story' || k === 'tema') { st[k] = k === 'story' ? !!e.target.value : e.target.value; gb(); }
      else if (k && e.target.type === 'checkbox') { st[k] = e.target.checked; gb(); }
      else if (e.target.dataset.pfile !== undefined && e.target.files[0]) { var u = URL.createObjectURL(e.target.files[0]), im = new Image(); im.onload = function () { assets.foto = im; st.tampilFoto = true; var cb = m.querySelector('[data-p=tampilFoto]'); if (cb) cb.checked = true; gb(); }; im.onerror = function () { UI.gagal('Foto tidak terbaca', 'Pakai file JPG, PNG, atau WebP.'); }; im.src = u; } });
    m.querySelector('[data-x]').addEventListener('click', function () { m.close(); });
    m.querySelector('[data-dl]').addEventListener('click', function () {
      try {
        cv.toBlob(function (b) { if (!b) return UI.gagal('Poster gagal dibuat', 'Coba lagi, atau gunakan tema lain.'); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'poster-' + (slugf(st.judul) || 'osis') + (st.story ? '-story' : '-feed') + '.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }, 'image/png');
      } catch (er) { UI.gagal('Poster tidak bisa diunduh', 'Foto dari penyimpanan menolak dipakai di poster. Coba tanpa foto atau unggah ulang fotonya.'); }
    });
  }

  start();
})();
