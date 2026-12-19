/* Halaman admin: login Supabase + inbox aspirasi, pendaftaran, pesan */
(function () {
  var D = window.OSIS, root = document.getElementById('adm'), esc = OSISU.esc;
  var sb = window.supabase && window.supabase.createClient(D.supabase.url, D.supabase.key);
  var TAB = { osis_aspirasi: 'Aspirasi', osis_pendaftaran: 'Pendaftaran', osis_pesan: 'Pesan' };
  var STATUS = { osis_aspirasi: ['baru', 'dibaca', 'ditindak', 'selesai'], osis_pendaftaran: ['baru', 'diterima', 'ditolak'], osis_pesan: ['baru', 'dibaca', 'dibalas'] };
  var cur = 'osis_aspirasi', data = {}, filter = 'semua';
  if (!sb) { root.innerHTML = '<p class="err">Gagal memuat Supabase. Periksa koneksi internet.</p>'; return; }

  function login(msg) {
    root.innerHTML = '<h1>Admin <span class="gold">OSIS</span></h1><p class="lead">Khusus pengurus yang diberi akses.</p><form class="login card" id="lf"><input type="email" name="email" placeholder="Email" autocomplete="username" required><input type="password" name="pw" placeholder="Password" autocomplete="current-password" required><button class="btn btn-yellow" type="submit">Masuk</button><p class="err" id="lerr">' + esc(msg || '') + '</p></form>';
    document.getElementById('lf').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target;
      sb.auth.signInWithPassword({ email: f.email.value, password: f.pw.value }).then(function (r) { if (r.error) document.getElementById('lerr').textContent = 'Email atau password salah.'; else start(); });
    });
  }
  function start() {
    sb.auth.getSession().then(function (r) {
      if (!r.data.session) return login();
      sb.from('osis_admins').select('email').then(function (a) {
        if (a.error || !a.data || !a.data.length) { sb.auth.signOut(); return login('Akun ini bukan admin OSIS.'); }
        load();
      });
    });
  }
  function load() {
    Promise.all(Object.keys(TAB).map(function (t) { return sb.from(t).select('*').order('created_at', { ascending: false }).then(function (r) { data[t] = r.data || []; }); })).then(draw);
  }
  function label(t, r) {
    if (t === 'osis_aspirasi') return '<b>' + esc(r.kategori) + '</b> untuk ' + esc(r.untuk) + ' \u00B7 ' + (r.anonim ? 'Anonim' : esc(r.nama || '-') + ' (' + esc(r.kelas || '-') + ')');
    if (t === 'osis_pendaftaran') return '<b>' + esc(r.lomba_nama) + '</b> \u00B7 ' + esc(r.nama) + ' (' + esc(r.kelas) + ') \u00B7 ' + esc(r.kontak);
    return '<b>' + esc(r.nama) + '</b> ' + (r.kelas ? '(' + esc(r.kelas) + ')' : '');
  }
  function isi(t, r) { return t === 'osis_aspirasi' ? r.isi : t === 'osis_pesan' ? r.pesan : 'Kontak: ' + r.kontak; }
  function draw() {
    var list = (data[cur] || []).filter(function (r) { return filter === 'semua' || r.status === filter; });
    root.innerHTML = '<h1>Admin <span class="gold">OSIS</span></h1><div class="bar"><div class="tabs">' + Object.keys(TAB).map(function (t) {
      var n = (data[t] || []).filter(function (r) { return r.status === 'baru'; }).length;
      return '<button type="button" data-t="' + t + '" class="' + (t === cur ? 'on' : '') + '">' + TAB[t] + (n ? '<b>' + n + '</b>' : '') + '</button>'; }).join('') + '</div><div class="act"><select id="sf" aria-label="Filter status"><option value="semua">Semua status</option>' + STATUS[cur].map(function (s) { return '<option' + (s === filter ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><button type="button" id="csv">Ekspor CSV</button><button type="button" id="rf">Muat ulang</button><button type="button" id="lo">Keluar</button></div></div>' +
      (list.length ? list.map(function (r) {
        return '<article class="rowc ' + r.status + '" data-id="' + r.id + '"><div class="meta2"><span>' + new Date(r.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + '</span></div><div>' + label(cur, r) + '</div><p class="isi">' + esc(isi(cur, r)) + '</p><div class="ctl"><select data-s>' + STATUS[cur].map(function (s) { return '<option' + (s === r.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><input data-c placeholder="Catatan internal" value="' + esc(r.catatan || '') + '" maxlength="1000"><button type="button" class="del btn" data-d>Hapus</button></div></article>'; }).join('') : '<p class="empty">Belum ada data.</p>');
    root.querySelector('.tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { cur = b.dataset.t; filter = 'semua'; draw(); } });
    document.getElementById('sf').addEventListener('change', function (e) { filter = e.target.value; draw(); });
    document.getElementById('rf').addEventListener('click', load);
    document.getElementById('lo').addEventListener('click', function () { sb.auth.signOut().then(function () { login(); }); });
    document.getElementById('csv').addEventListener('click', exportCsv);
    root.querySelectorAll('.rowc').forEach(function (c) {
      var id = c.dataset.id;
      function save(patch) { sb.from(cur).update(patch).eq('id', id).then(function (r) { if (r.error) alert('Gagal menyimpan'); else { var row = data[cur].filter(function (x) { return x.id === id; })[0]; Object.assign(row, patch); if (patch.status) c.className = 'rowc ' + patch.status; } }); }
      c.querySelector('[data-s]').addEventListener('change', function (e) { save({ status: e.target.value }); setTimeout(draw, 250); });
      c.querySelector('[data-c]').addEventListener('change', function (e) { save({ catatan: e.target.value || null }); });
      c.querySelector('[data-d]').addEventListener('click', function () { if (!confirm('Hapus data ini secara permanen?')) return; sb.from(cur).delete().eq('id', id).then(function (r) { if (r.error) alert('Gagal menghapus'); else { data[cur] = data[cur].filter(function (x) { return x.id !== id; }); draw(); } }); });
    });
  }
  function exportCsv() {
    var rows = data[cur] || []; if (!rows.length) return;
    var cols = Object.keys(rows[0]);
    var csv = [cols.join(',')].concat(rows.map(function (r) { return cols.map(function (c) { var v = r[c] == null ? '' : String(r[c]).replace(/"/g, '""'); return '"' + v + '"'; }).join(','); })).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = cur.replace('osis_', '') + '-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click();
  }
  start();
})();
