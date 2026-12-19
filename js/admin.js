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
    root.innerHTML = '<h1>Admin <span class="gold">OSIS</span></h1><div class="bar top"><div class="tabs" id="mode"><button type="button" data-m="inbox">Kotak masuk</button><button type="button" data-m="konten">Kelola konten</button></div><div class="act"><span class="meta2">' + esc(email) + '</span><button type="button" id="lo">Keluar</button></div></div><div id="pane"></div>';
    root.querySelector('#mode').addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; paint(); } });
    document.getElementById('lo').addEventListener('click', function () { UI.konfirmasi('Keluar dari admin?', 'Kamu perlu login lagi untuk masuk.', { ya: 'Keluar' }).then(function (y) { if (y) sb.auth.signOut().then(function () { login(); }); }); });
    paint();
  }
  function paint() {
    root.querySelectorAll('#mode button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === mode); });
    if (mode === 'inbox') inbox(); else konten();
  }

  /* ---------- kotak masuk ---------- */
  var TAB = { osis_aspirasi: 'Aspirasi', osis_pendaftaran: 'Pendaftaran', osis_pesan: 'Pesan' };
  var STATUS = { osis_aspirasi: ['baru', 'dibaca', 'ditindak', 'selesai'], osis_pendaftaran: ['baru', 'diterima', 'ditolak'], osis_pesan: ['baru', 'dibaca', 'dibalas'] };
  var cur = 'osis_aspirasi', data = {}, filter = 'semua';
  function inbox() {
    var pane = document.getElementById('pane'); pane.innerHTML = '<p class="empty">Memuat...</p>';
    Promise.all(Object.keys(TAB).map(function (t) { return sb.from(t).select('*').order('created_at', { ascending: false }).then(function (r) { data[t] = r.data || []; }); })).then(drawInbox);
  }
  function label(t, r) {
    if (t === 'osis_aspirasi') return '<b>' + esc(r.kategori) + '</b> untuk ' + esc(r.untuk) + ' \u00B7 ' + (r.anonim ? 'Anonim' : esc(r.nama || '-') + ' (' + esc(r.kelas || '-') + ')');
    if (t === 'osis_pendaftaran') return '<b>' + esc(r.lomba_nama) + '</b> \u00B7 ' + esc(r.nama) + ' (' + esc(r.kelas) + ') \u00B7 ' + esc(r.kontak);
    return '<b>' + esc(r.nama) + '</b> ' + (r.kelas ? '(' + esc(r.kelas) + ')' : '');
  }
  function isi(t, r) { return t === 'osis_aspirasi' ? r.isi : t === 'osis_pesan' ? r.pesan : 'Kontak: ' + r.kontak; }
  function drawInbox() {
    var pane = document.getElementById('pane');
    var list = (data[cur] || []).filter(function (r) { return filter === 'semua' || r.status === filter; });
    pane.innerHTML = '<div class="bar"><div class="tabs" id="tt">' + Object.keys(TAB).map(function (t) {
      var n = (data[t] || []).filter(function (r) { return r.status === 'baru'; }).length;
      return '<button type="button" data-t="' + t + '" class="' + (t === cur ? 'on' : '') + '">' + TAB[t] + (n ? '<b>' + n + '</b>' : '') + '</button>'; }).join('') + '</div><div class="act"><select id="sf" aria-label="Filter status"><option value="semua">Semua status</option>' + STATUS[cur].map(function (s) { return '<option' + (s === filter ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><button type="button" id="csv">Ekspor CSV</button><button type="button" id="rf">Muat ulang</button></div></div>' +
      (list.length ? list.map(function (r) {
        return '<article class="rowc ' + r.status + '" data-id="' + r.id + '"><div class="meta2"><span>' + new Date(r.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + '</span></div><div>' + label(cur, r) + '</div><p class="isi">' + esc(isi(cur, r)) + '</p><div class="ctl"><select data-s>' + STATUS[cur].map(function (s) { return '<option' + (s === r.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><input data-c placeholder="Catatan internal" value="' + esc(r.catatan || '') + '" maxlength="1000" data-nova><button type="button" class="del btn" data-d>Hapus</button></div></article>'; }).join('') : '<p class="empty">Belum ada data.</p>');
    pane.querySelector('#tt').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { cur = b.dataset.t; filter = 'semua'; drawInbox(); } });
    document.getElementById('sf').addEventListener('change', function (e) { filter = e.target.value; drawInbox(); });
    document.getElementById('rf').addEventListener('click', inbox);
    document.getElementById('csv').addEventListener('click', exportCsv);
    pane.querySelectorAll('.rowc').forEach(function (c) {
      var id = c.dataset.id;
      function save(patch) { sb.from(cur).update(patch).eq('id', id).then(function (r) { if (r.error) UI.gagal('Gagal menyimpan', 'Coba lagi.'); else { var row = data[cur].filter(function (x) { return x.id === id; })[0]; Object.assign(row, patch); if (patch.status) c.className = 'rowc ' + patch.status; } }); }
      c.querySelector('[data-s]').addEventListener('change', function (e) { save({ status: e.target.value }); setTimeout(drawInbox, 250); });
      c.querySelector('[data-c]').addEventListener('change', function (e) { save({ catatan: e.target.value || null }); });
      c.querySelector('[data-d]').addEventListener('click', function () {
        UI.konfirmasi('Hapus data ini?', 'Data dihapus permanen dan tidak bisa dikembalikan.', { ya: 'Hapus', bahaya: true }).then(function (y) { if (!y) return;
          sb.from(cur).delete().eq('id', id).then(function (r) { if (r.error) UI.gagal('Gagal menghapus', 'Coba lagi.'); else { data[cur] = data[cur].filter(function (x) { return x.id !== id; }); drawInbox(); } }); });
      });
    });
  }
  function exportCsv() {
    var rows = data[cur] || []; if (!rows.length) return UI.info('Belum ada data', 'Tidak ada yang bisa diekspor.');
    var cols = Object.keys(rows[0]);
    var csv = [cols.join(',')].concat(rows.map(function (r) { return cols.map(function (c) { var v = r[c] == null ? '' : String(r[c]).replace(/"/g, '""'); return '"' + v + '"'; }).join(','); })).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = cur.replace('osis_', '') + '-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click();
  }

  /* ---------- kelola konten ---------- */
  var bidangOpt = function () { return (D.bidang || []).map(function (b) { return [b.id, b.nama]; }); };
  var SK = {
    agenda: { nama: 'Agenda', judul: 'nama', f: [['nama', 'Nama kegiatan', 'text', 1], ['tanggal', 'Tanggal dan jam (WIB)', 'datetime', 1], ['lokasi', 'Lokasi', 'text'], ['kategori', 'Kategori', 'text'], ['pj', 'Penanggung jawab', 'text'], ['deskripsi', 'Deskripsi', 'area']] },
    berita: { nama: 'Berita', judul: 'judul', atas: 1, f: [['judul', 'Judul berita', 'text', 1], ['tanggal', 'Tanggal (tulis bebas, misal 5 Januari 2027)', 'text', 1], ['kategori', 'Kategori', 'text'], ['penulis', 'Penulis', 'text'], ['foto', 'Foto utama', 'image', 1], ['galeri', 'Foto tambahan (galeri berita)', 'images'], ['ringkas', 'Ringkasan singkat', 'area', 1], ['isi', 'Isi berita (pisahkan paragraf dengan baris kosong)', 'paras', 1]] },
    riwayat: { nama: 'Riwayat', judul: 'nama', atas: 1, f: [['nama', 'Nama kegiatan', 'text', 1], ['tanggal', 'Tanggal (tulis bebas)', 'text'], ['kategori', 'Kategori (Internal/Lomba/Sosial/...)', 'text', 1], ['foto', 'Foto sampul', 'image', 1], ['fotos', 'Semua foto dokumentasi', 'images'], ['desc', 'Keterangan', 'area']] },
    galeri: { nama: 'Galeri', judul: 'title', atas: 1, f: [['title', 'Judul foto', 'text', 1], ['kategori', 'Kategori', 'text', 1], ['src', 'Foto', 'image', 1], ['desc', 'Keterangan', 'text']] },
    ekskul: { nama: 'Ekskul', judul: 'nama', f: [['nama', 'Nama ekskul', 'text', 1], ['kategori', 'Kategori', 'text'], ['desc', 'Deskripsi singkat', 'area'], ['pembina', 'Pembina', 'text'], ['hari', 'Hari latihan', 'text'], ['jam', 'Jam', 'text'], ['tempat', 'Tempat', 'text'], ['kegiatan', 'Kegiatan (satu per baris)', 'lines']] },
    proker: { nama: 'Program kerja', judul: 'nama', f: [['nama', 'Nama program', 'text', 1], ['bidang', 'Bidang', 'select'], ['waktu', 'Waktu pelaksanaan', 'text'], ['desc', 'Deskripsi', 'area'], ['sasaran', 'Sasaran', 'text'], ['status', 'Status', 'text'], ['langkah', 'Langkah pelaksanaan (satu per baris)', 'lines']] },
    lomba: { nama: 'Lomba', judul: 'nama', f: [['nama', 'Nama lomba', 'text', 1], ['tingkat', 'Tingkat', 'text'], ['tutup', 'Pendaftaran ditutup (WIB)', 'datetime', 1], ['hadiah', 'Hadiah', 'text'], ['desc', 'Deskripsi', 'area'], ['syarat', 'Persyaratan (satu per baris)', 'lines']] }
  };
  var jenis = 'agenda', rows = [];
  function konten() {
    var pane = document.getElementById('pane');
    pane.innerHTML = '<div class="tabs" id="jt">' + Object.keys(SK).map(function (j) { return '<button type="button" data-j="' + j + '" class="' + (j === jenis ? 'on' : '') + '">' + SK[j].nama + '</button>'; }).join('') + '</div><div id="kl"><p class="empty">Memuat...</p></div>';
    pane.querySelector('#jt').addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (b) { jenis = b.dataset.j; konten(); } });
    sb.from('osis_konten').select('*').eq('jenis', jenis).order('urut').then(function (r) { rows = r.data || []; daftar(); });
  }
  function daftar() {
    var S = SK[jenis], kl = document.getElementById('kl');
    kl.innerHTML = '<div class="bar"><p class="meta2">' + rows.length + ' item. Perubahan langsung tampil di website (muat ulang halaman).</p><div class="act"><button type="button" id="tb" class="pri">+ Tambah ' + esc(S.nama.toLowerCase()) + '</button>' + (rows.length ? '' : '<button type="button" id="imp">Isi dari data awal</button>') + '</div></div>' +
      (rows.length ? rows.map(function (r, i) {
        return '<article class="rowc kr' + (r.aktif ? '' : ' off') + '" data-id="' + r.id + '"><div class="krt"><b>' + esc(r.data[S.judul] || '(tanpa judul)') + '</b><span class="meta2">' + esc(r.data.kategori || r.data.tanggal || r.data.hari || r.data.waktu || '') + (r.aktif ? '' : ' \u00B7 DISEMBUNYIKAN') + '</span></div><div class="act"><button type="button" data-up ' + (i ? '' : 'disabled') + ' aria-label="Naikkan">\u25B2</button><button type="button" data-dn ' + (i < rows.length - 1 ? '' : 'disabled') + ' aria-label="Turunkan">\u25BC</button><button type="button" data-ed>Ubah</button><button type="button" data-vis>' + (r.aktif ? 'Sembunyikan' : 'Tampilkan') + '</button><button type="button" class="del" data-del>Hapus</button></div></article>'; }).join('') : '<p class="empty">Belum ada ' + esc(S.nama.toLowerCase()) + ' di database. Website memakai data bawaan. Klik "Isi dari data awal" untuk memindahkannya ke sini agar bisa diedit, atau langsung tambah baru.</p>');
    document.getElementById('tb').addEventListener('click', function () { form(null); });
    var imp = document.getElementById('imp');
    if (imp) imp.addEventListener('click', function () {
      var asli = D._asli[D.JENIS[jenis]] || []; if (!asli.length) return UI.info('Tidak ada data awal', '');
      UI.konfirmasi('Isi dari data awal?', asli.length + ' item contoh akan disalin ke database supaya bisa kamu ubah atau hapus.', { ya: 'Isi sekarang' }).then(function (y) { if (!y) return;
        sb.from('osis_konten').insert(asli.map(function (d, i) { return { jenis: jenis, urut: (i + 1) * 10, data: d }; })).then(function (r) { if (r.error) UI.gagal('Gagal', r.error.message); else { UI.sukses('Berhasil', asli.length + ' item dimasukkan.'); konten(); } }); });
    });
    kl.querySelectorAll('.kr').forEach(function (c, i) {
      var r = rows[i];
      c.querySelector('[data-ed]').addEventListener('click', function () { form(r); });
      c.querySelector('[data-vis]').addEventListener('click', function () { sb.from('osis_konten').update({ aktif: !r.aktif }).eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal', 'Coba lagi.'); else konten(); }); });
      c.querySelector('[data-del]').addEventListener('click', function () { UI.konfirmasi('Hapus "' + (r.data[S.judul] || 'item') + '"?', 'Item dihapus permanen dari website.', { ya: 'Hapus', bahaya: true }).then(function (y) { if (y) sb.from('osis_konten').delete().eq('id', r.id).then(function (x) { if (x.error) UI.gagal('Gagal', 'Coba lagi.'); else konten(); }); }); });
      function tukar(o) { var a = rows[i], b = rows[i + o]; if (!b) return; var ua = a.urut, ub = b.urut; if (ua === ub) ub = ua + o; Promise.all([sb.from('osis_konten').update({ urut: ub }).eq('id', a.id), sb.from('osis_konten').update({ urut: ua }).eq('id', b.id)]).then(konten); }
      c.querySelector('[data-up]').addEventListener('click', function () { tukar(-1); });
      c.querySelector('[data-dn]').addEventListener('click', function () { tukar(1); });
    });
  }

  /* formulir tambah/ubah */
  function resize(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () { var m = 1600, s = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); c.toBlob(function (b) { URL.revokeObjectURL(u); b ? ok(b) : no(); }, 'image/jpeg', .85); };
      img.onerror = no; img.src = u;
    });
  }
  function upload(file) {
    return resize(file).then(function (blob) {
      var path = jenis + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.jpg';
      return sb.storage.from('osis-foto').upload(path, blob, { contentType: 'image/jpeg', upsert: false }).then(function (r) { if (r.error) throw r.error; return sb.storage.from('osis-foto').getPublicUrl(path).data.publicUrl; });
    });
  }
  function form(row) {
    var S = SK[jenis], d = row ? row.data : {}, st = {};
    var m = document.createElement('div'); m.className = 'ui-ov on kf';
    var inner = S.f.map(function (f) {
      var k = f[0], t = f[2], v = d[k], req = f[3] ? ' required data-label="' + esc(f[1]) + '"' : '', lab = '<label for="f_' + k + '">' + esc(f[1]) + (f[3] ? ' *' : '') + '</label>';
      if (t === 'area') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="3"' + req + '>' + esc(v || '') + '</textarea>';
      if (t === 'paras') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="10"' + req + '>' + esc((v || []).join('\n\n')) + '</textarea>';
      if (t === 'lines') return lab + '<textarea id="f_' + k + '" name="' + k + '" rows="4">' + esc((v || []).join('\n')) + '</textarea>';
      if (t === 'datetime') return lab + '<input id="f_' + k + '" name="' + k + '" type="datetime-local" value="' + esc(wib(v)) + '"' + req + '>';
      if (t === 'select') return lab + '<select id="f_' + k + '" name="' + k + '">' + bidangOpt().map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
      if (t === 'image') { st[k] = v || ''; return lab + '<div class="img1" data-k="' + k + '"' + (f[3] ? ' data-req="1"' : '') + '><div class="pv"></div><input type="file" accept="image/*" hidden><button type="button" data-pick>Pilih foto</button><span class="hint"></span></div>'; }
      if (t === 'images') { st[k] = (v || []).slice(); return lab + '<div class="imgn" data-k="' + k + '"><div class="pvs"></div><input type="file" accept="image/*" multiple hidden><button type="button" data-pick>+ Tambah foto</button><span class="hint"></span></div>'; }
      return lab + '<input id="f_' + k + '" name="' + k + '" type="text" value="' + esc(v || '') + '"' + req + ' maxlength="300">';
    }).join('');
    m.innerHTML = '<form class="ui-box kform" novalidate><h3>' + (row ? 'Ubah ' : 'Tambah ') + esc(S.nama.toLowerCase()) + '</h3>' + inner + '<div class="ui-btn"><button type="button" class="ui-b" data-x>Batal</button><button type="submit" class="ui-b utama">Simpan</button></div></form>';
    document.body.appendChild(m); document.documentElement.classList.add('ui-lock');
    var fm = m.firstChild;
    function tutup() { m.remove(); document.documentElement.classList.remove('ui-lock'); }
    m.querySelector('[data-x]').addEventListener('click', tutup);
    function pv() {
      fm.querySelectorAll('.img1').forEach(function (b) { var k = b.dataset.k; b.querySelector('.pv').innerHTML = st[k] ? '<img src="' + esc(OSISU.abs(st[k])) + '" alt="">' : '<span>Belum ada foto</span>'; b.querySelector('[data-pick]').textContent = st[k] ? 'Ganti foto' : 'Pilih foto'; });
      fm.querySelectorAll('.imgn').forEach(function (b) { var k = b.dataset.k; b.querySelector('.pvs').innerHTML = st[k].map(function (u, i) { return '<div class="th"><img src="' + esc(OSISU.abs(u)) + '" alt=""><button type="button" data-rm="' + i + '" aria-label="Hapus foto">&times;</button></div>'; }).join(''); });
    }
    pv();
    fm.addEventListener('click', function (e) {
      var pk = e.target.closest('[data-pick]'); if (pk) pk.parentNode.querySelector('input[type=file]').click();
      var rm = e.target.closest('[data-rm]'); if (rm) { st[rm.closest('.imgn').dataset.k].splice(+rm.dataset.rm, 1); pv(); }
    });
    fm.addEventListener('change', function (e) {
      if (e.target.type !== 'file') return; var box = e.target.closest('[data-k]'), k = box.dataset.k, hint = box.querySelector('.hint'), files = Array.prototype.slice.call(e.target.files); e.target.value = '';
      if (!files.length) return; hint.textContent = 'Mengunggah...';
      Promise.all(files.map(upload)).then(function (urls) { if (box.classList.contains('img1')) st[k] = urls[0]; else st[k] = st[k].concat(urls); hint.textContent = ''; pv(); }, function () { hint.textContent = ''; UI.gagal('Foto gagal diunggah', 'Pastikan berkas berupa gambar (JPG, PNG, atau WebP), lalu coba lagi.'); });
    });
    fm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!UI.validasi(fm)) return;
      var miss = []; fm.querySelectorAll('.img1[data-req]').forEach(function (b) { if (!st[b.dataset.k]) miss.push(b.previousElementSibling.textContent.replace(' *', '')); });
      if (miss.length) return UI.gagal('Foto belum dipilih', 'Pilih dulu: ' + miss.join(', '));
      var out = Object.assign({}, d);
      S.f.forEach(function (f) {
        var k = f[0], t = f[2], el = fm.elements[k];
        if (t === 'image' || t === 'images') out[k] = st[k];
        else if (t === 'paras') out[k] = el.value.split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
        else if (t === 'lines') out[k] = el.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        else if (t === 'datetime') out[k] = el.value ? el.value + ':00+07:00' : '';
        else out[k] = el.value.trim();
      });
      if (jenis === 'galeri' && out.src) delete out.foto;
      if (jenis === 'riwayat' && (!out.fotos || !out.fotos.length)) out.fotos = [out.foto];
      if (jenis === 'berita' && (!out.galeri || !out.galeri.length)) out.galeri = [out.foto];
      if (S.f.some(function (f) { return f[0] === 'foto'; }) && jenis !== 'galeri') { /* ok */ }
      if (['agenda', 'berita', 'riwayat', 'lomba'].indexOf(jenis) > -1 && !out.id) out.id = slug(out[S.judul]);
      var btn = fm.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Menyimpan...';
      var urut = row ? row.urut : (S.atas ? ((rows[0] ? rows[0].urut : 10) - 10) : ((rows.length ? rows[rows.length - 1].urut : 0) + 10));
      var q = row ? sb.from('osis_konten').update({ data: out }).eq('id', row.id) : sb.from('osis_konten').insert({ jenis: jenis, urut: urut, data: out });
      q.then(function (r) { btn.disabled = false; btn.textContent = 'Simpan'; if (r.error) UI.gagal('Gagal menyimpan', r.error.message); else { tutup(); UI.sukses('Tersimpan', 'Perubahan sudah tampil di website.'); konten(); } });
    });
  }

  start();
})();
