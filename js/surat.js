/* Surat pendaftaran OSIS (rekomendasi wali kelas + izin orang tua) dalam PDF.
   Latar = gambar surat asli (identik dengan file Word dari OSIS). Data siswa dicetak di atasnya.
   Bagian wali kelas / orang tua, tanggal, dan tanda tangan sengaja dikosongkan untuk diisi tangan. */
(function () {
  var PW = 612, PH = 1008, DPI = 200, S = DPI / 72;
  var HAL = [
    { img: 'assets/img/surat/rekomendasi-wali.jpg', baris: { nama: 276.3, ttl: 297.5, nis: 318.6, jk: 339.8, agama: 360.9, jurusan: 382.1, kelas: 403.2, alamat: [424.4, 445.5], bidang1: 466.7, bidang2: 487.8 } },
    { img: 'assets/img/surat/izin-orang-tua.jpg', baris: { nama: 297.5, ttl: 318.6, nis: 339.8, jk: 360.9, agama: 382.1, jurusan: 403.2, kelas: 424.4, alamat: [445.5, 466.7], bidang1: 487.8, bidang2: 509.0 } }
  ], X = 233, XMAX = 590, FS = 12, FONT = 'Arial, Helvetica, "Liberation Sans", sans-serif';
  var cache = {};
  function muat(src) {
    return cache[src] || (cache[src] = new Promise(function (ok, gagal) {
      var base = document.querySelector('base'), a = document.createElement('a'); a.href = (base ? base.href : location.origin + '/') + src;
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { gagal(new Error('gambar surat')); }; i.src = a.href;
    }));
  }
  function potong(g, t, w) {
    var kata = String(t || '').split(/\s+/).filter(Boolean), out = [], cur = '';
    kata.forEach(function (k) { var c = cur ? cur + ' ' + k : k; if (g.measureText(c).width > w && cur) { out.push(cur); cur = k; } else cur = c; });
    if (cur) out.push(cur); return out;
  }
  function kecil(g, t, w) { var s = FS; while (g.measureText(t).width > w && s > 8) { s -= .5; g.font = s + 'px ' + FONT; } return t; }
  function halaman(h, d) {
    return muat(h.img).then(function (img) {
      var c = document.createElement('canvas'); c.width = Math.round(PW * S); c.height = Math.round(PH * S);
      var g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height); g.scale(S, S); g.fillStyle = '#000'; g.textBaseline = 'alphabetic';
      var W = XMAX - X;
      Object.keys(h.baris).forEach(function (k) {
        var y = h.baris[k], v = d[k]; if (!v) return;
        g.font = FS + 'px ' + FONT;
        if (k === 'alamat') {
          var ls = potong(g, v, W); if (ls.length > 2) { ls = [ls[0], ls.slice(1).join(' ')]; }
          ls.forEach(function (t, i) { g.font = FS + 'px ' + FONT; kecil(g, t, W); g.fillText(t, X, y[i] + .905 * FS); });
        } else { var t = String(v); kecil(g, t, W); g.fillText(t, X, y + .905 * FS); }
      });
      return c;
    });
  }
  function jpg(c) { var b = atob(c.toDataURL('image/jpeg', .92).split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function pdf(cs) {
    var enc = new TextEncoder(), parts = [], off = [], len = 0, np = cs.length, js = cs.map(jpg);
    function add(x) { var b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; }
    function obj(i, f) { off[i] = len; add(i + ' 0 obj\n'); f(); add('\nendobj\n'); }
    add('%PDF-1.4\n'); obj(1, function () { add('<< /Type /Catalog /Pages 2 0 R >>'); });
    var kids = []; for (var k = 0; k < np; k++) kids.push((3 + 3 * k) + ' 0 R');
    obj(2, function () { add('<< /Type /Pages /Count ' + np + ' /Kids [' + kids.join(' ') + '] >>'); });
    cs.forEach(function (c, k) {
      var p = 3 + 3 * k, cont = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q\n';
      obj(p, function () { add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + (p + 1) + ' 0 R >> >> /Contents ' + (p + 2) + ' 0 R >>'); });
      obj(p + 1, function () { add('<< /Type /XObject /Subtype /Image /Width ' + c.width + ' /Height ' + c.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + js[k].length + ' >>\nstream\n'); add(js[k]); add('\nendstream'); });
      obj(p + 2, function () { add('<< /Length ' + cont.length + ' >>\nstream\n' + cont + 'endstream'); });
    });
    var total = 3 + 3 * np, xr = len; add('xref\n0 ' + total + '\n0000000000 65535 f \n');
    for (var i = 1; i < total; i++) add(('0000000000' + off[i]).slice(-10) + ' 00000 n \n');
    add('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF');
    return new Blob(parts, { type: 'application/pdf' });
  }
  /* d: {nama, ttl, nis, jk, agama, jurusan, kelas, alamat, bidang1, bidang2} */
  function buat(d) { return Promise.all(HAL.map(function (h) { return halaman(h, d || {}); })).then(pdf); }
  function simpan(blob, nama) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  /* ambil data surat dari jawaban formulir ([{q,a,k}]) */
  function dariJawaban(jaw) {
    var d = {}; (jaw || []).forEach(function (j) { if (j.k) d[j.k] = Array.isArray(j.a) ? j.a.join(', ') : (j.a && j.a.nama ? '' : j.a); });
    return d;
  }
  window.OSISSurat = { buat: buat, simpan: simpan, dariJawaban: dariJawaban };
})();
