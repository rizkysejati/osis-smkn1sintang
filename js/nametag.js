/* Cetak nametag: isi kolom, pratinjau langsung, unduh PNG/PDF atau cetak. Semua diproses di browser. */
(function () {
  var D = window.OSIS, esc = OSISU.esc, UI = window.OSISUI, root = document.getElementById('nt-root');
  var K = window.NT || { jenis: 'nametag', kata: 'nametag', Kata: 'Nametag', semua: 'Semua nametag', verb: 'Cetak Nametag' };
  var MM = 72 / 25.4, A4 = [595.28, 841.89];
  D.siap(function () {
    var list = (D[K.jenis] || []).filter(function (t) { return t.template && (t.kolom || []).length; });
    if (!list.length) { root.innerHTML = '<p class="empty">Belum ada desain ' + K.kata + '.</p>'; return; }
    var local = /\.html$/.test(location.pathname), m0 = new RegExp('/' + K.jenis + '/([^/?#]+)').exec(location.pathname), kid = m0 ? decodeURIComponent(m0[1]) : new URLSearchParams(location.search).get('k');
    function tautan(id) { return local ? 'pages/' + K.jenis + '.html?k=' + encodeURIComponent(id) : K.jenis + '/' + encodeURIComponent(id); }
    var $ = function (i) { return document.getElementById(i); };
    var cur = kid ? list.filter(function (t) { return t.id === kid; })[0] : null;
    if (!cur) {
      if (kid) UI.gagal(K.Kata + ' tidak ditemukan', 'Pilih salah satu desain di bawah.');
      root.innerHTML = '<div class="twl ntl">' + list.map(function (t) {
        return '<a class="twc ntc" href="' + esc(tautan(t.id)) + '"><span class="twc-i fit" style="--img:url(' + OSISU.abs(t.template) + ')"><img src="' + esc(t.template) + '" alt="" loading="lazy"></span><span class="twc-t"><b>' + esc(t.judul) + '</b><small>' + t.kolom.map(function (k) { return esc(k.label); }).join(', ') + '</small><span class="twc-go">Isi dan cetak &rarr;</span></span></a>';
      }).join('') + '</div>';
      OSISFX.scan && OSISFX.scan(); return;
    }
    document.title = cur.judul + ' | ' + K.verb + ' OSIS SMK Negeri 1 Sintang';
    var ph = document.querySelector('.ph'); if (ph && !$('nt-back')) { var bk = document.createElement('a'); bk.id = 'nt-back'; bk.className = 'tw-back'; bk.href = local ? 'pages/' + K.jenis + '.html' : K.jenis; bk.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>' + K.semua; ph.insertBefore(bk, ph.firstChild); }
    var KEY = 'osis-nt-' + cur.id, img = null, nilai = (function () { try { return JSON.parse(sessionStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } })();

    function ui() {
      root.innerHTML = '<div class="nt"><div class="nt-view">' + '<div class="nt-prev"><canvas id="nt-cv"></canvas></div><p class="hint" style="margin:0;font-size:13px;color:var(--muted)">' + esc(cur.judul) + '</p></div>' +
        '<form class="nt-f" id="nt-f" novalidate>' + cur.kolom.map(function (k) {
          var v = nilai[k.id] || '', id = esc(k.id), op = (k.tipe === 'pilihan' && (k.opsi || []).length) ? k.opsi : null;
          var inp = function (hid) { return '<input type="text" id="k-' + id + '" data-k="' + id + '" maxlength="60" placeholder="' + esc(op ? 'Ketik ' + k.label : (k.hint || '')) + '" autocomplete="off" value="' + esc(op ? (op.indexOf(v) < 0 ? v : '') : v) + '"' + (hid ? ' hidden' : '') + '>'; };
          if (!op) return '<div><label for="k-' + id + '">' + esc(k.label) + '</label>' + inp(false) + '</div>';
          var lain = !!v && op.indexOf(v) < 0;
          return '<div><label for="ks-' + id + '">' + esc(k.label) + '</label><select id="ks-' + id + '" data-ks="' + id + '"><option value="">' + esc(k.hint || 'Pilih') + '</option>' + op.map(function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + (k.lain === false ? '' : '<option value="__lain"' + (lain ? ' selected' : '') + '>Lainnya, tulis sendiri</option>') + '</select>' + (k.lain === false ? '' : inp(!lain)) + '</div>';
        }).join('') +
        (K.jenis === 'piagam' ? '<div class="nt-opt" hidden><select id="nt-lay"><option value="1"></option></select><input id="nt-n" value="1"></div>' : '<div class="nt-opt"><h4>Pilihan cetak</h4><div><label for="nt-lay">Jumlah nametag per lembar</label><select id="nt-lay"><option value="1">Satu nametag (ukuran 10 cm)</option><option value="6">6 per lembar A4</option><option value="8">8 per lembar A4</option></select></div>' +
        '<div id="nt-cp" hidden><label for="nt-n">Jumlah salinan</label><input type="text" inputmode="numeric" id="nt-n" value="6" maxlength="3"></div></div>') +
        '<div class="nt-act"><button type="button" class="btn btn-yellow" id="nt-png">Unduh PNG</button><button type="button" class="btn btn-dark" id="nt-pdf">Unduh PDF</button><button type="button" class="btn btn-dark" id="nt-prn">Cetak</button></div>' +
        '<p class="hint">Isi tidak dikirim ke mana pun. Hasil dibuat di perangkatmu.</p></form></div>';
      muat();
    }
    function muat() {
      img = null; var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () { img = im; gambar(); };
      im.onerror = function () { UI.gagal('Desain gagal dimuat', 'Muat ulang halaman ini.'); };
      im.src = cur.template;
      if (document.fonts && document.fonts.load) document.fonts.load('600 40px Poppins').then(function () { if (img) gambar(); });
    }
    function lukis(g, w, h) {
      var sx = w / cur.lebar, sy = h / cur.tinggi;
      g.clearRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, w, h);
      cur.kolom.forEach(function (k) {
        var t = String(nilai[k.id] || '').trim(); if (!t) return;
        var bx = k.x * sx, by = k.y * sy, bw = k.w * sx, bh = k.h * sy, pad = Math.min(24 * sx, bw * .04), fs = (k.ukuran || 44) * sy, fam = (k.tebal || 600) + ' ';
        g.textBaseline = 'middle'; g.fillStyle = k.warna || '#1a1a1a';
        do { g.font = fam + fs + 'px Poppins, Arial, sans-serif'; fs -= 1; } while (g.measureText(t).width > bw - pad * 2 && fs > 8);
        var rata = k.rata || 'kiri', x = bx + pad; g.textAlign = 'left';
        if (rata === 'tengah') { g.textAlign = 'center'; x = bx + bw / 2; } else if (rata === 'kanan') { g.textAlign = 'right'; x = bx + bw - pad; }
        g.fillText(t, x, by + bh / 2 + fs * .04);
      });
    }
    function gambar() { var cv = $('nt-cv'); cv.width = cur.lebar; cv.height = cur.tinggi; lukis(cv.getContext('2d'), cur.lebar, cur.tinggi); }
    function hasil() { var o = document.createElement('canvas'); o.width = cur.lebar; o.height = cur.tinggi; lukis(o.getContext('2d'), o.width, o.height); return o; }
    function nama() { var v = (nilai[cur.kolom[0].id] || 'nametag').toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30); return K.jenis + '-' + (v || 'osis'); }
    function simpan(blob, fn) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
    function kosong() { if (cur.kolom.some(function (k) { return String(nilai[k.id] || '').trim(); })) return false; UI.gagal('Isi dulu', 'Ketik minimal satu kolom sebelum mengunduh atau mencetak.'); return true; }

    /* tata letak: lebar nametag dalam mm */
    function tata() {
      var per = +$('nt-lay').value, n = per === 1 ? 1 : Math.max(1, Math.min(200, parseInt($('nt-n').value, 10) || 1)), wmm = per === 1 ? 100 : 93, hmm;
      if (per !== 1) { var br = per / 2, hmax = (269 - (br - 1) * 4) / br; wmm = Math.min(93, hmax * cur.lebar / cur.tinggi); }
      if (K.jenis === 'piagam') wmm = 297; hmm = wmm * cur.tinggi / cur.lebar;
      if (per === 1) return { wmm: wmm, hmm: hmm, halaman: [[0]], pw: wmm, ph: hmm, per: 1, n: 1 };
      var gap = 4, kol = 2, baris = per / kol, hal = [], i = 0; while (i < n) { var a = []; for (var j = 0; j < per && i < n; j++, i++) a.push(i); hal.push(a); }
      return { wmm: wmm, hmm: hmm, halaman: hal, pw: 210, ph: 297, per: per, n: n, gap: gap, kol: kol, baris: baris };
    }
    function jpgBytes(c) { var b = atob(c.toDataURL('image/jpeg', .93).split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
    function pdf(c, T) {
      var enc = new TextEncoder(), parts = [], off = [], len = 0, jpg = jpgBytes(c), np = T.halaman.length, pw = T.pw * MM, ph = T.ph * MM;
      function add(x) { var b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; }
      function obj(i, f) { off[i] = len; add(i + ' 0 obj\n'); f(); add('\nendobj\n'); }
      add('%PDF-1.4\n'); obj(1, function () { add('<< /Type /Catalog /Pages 2 0 R >>'); });
      var kids = []; for (var k = 0; k < np; k++) kids.push((4 + 2 * k) + ' 0 R');
      obj(2, function () { add('<< /Type /Pages /Count ' + np + ' /Kids [' + kids.join(' ') + '] >>'); });
      obj(3, function () { add('<< /Type /XObject /Subtype /Image /Width ' + c.width + ' /Height ' + c.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n'); add(jpg); add('\nendstream'); });
      T.halaman.forEach(function (hal, k) {
        var w = T.wmm * MM, h = T.hmm * MM, cs = '';
        hal.forEach(function (_, idx) {
          var x, y;
          if (T.per === 1) { x = 0; y = 0; } else {
            var col = idx % T.kol, row = Math.floor(idx / T.kol), tw = T.kol * T.wmm + (T.kol - 1) * T.gap, th = T.baris * T.hmm + (T.baris - 1) * T.gap, ox = (210 - tw) / 2, oy = 14;
            x = (ox + col * (T.wmm + T.gap)) * MM; y = ph - (oy + row * (T.hmm + T.gap) + T.hmm) * MM;
          }
          cs += 'q ' + w.toFixed(2) + ' 0 0 ' + h.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm /Im0 Do Q\n';
        });
        obj(4 + 2 * k, function () { add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw.toFixed(2) + ' ' + ph.toFixed(2) + '] /Resources << /XObject << /Im0 3 0 R >> >> /Contents ' + (5 + 2 * k) + ' 0 R >>'); });
        obj(5 + 2 * k, function () { add('<< /Length ' + cs.length + ' >>\nstream\n' + cs + 'endstream'); });
      });
      var total = 4 + 2 * np, xr = len; add('xref\n0 ' + total + '\n0000000000 65535 f \n');
      for (var i = 1; i < total; i++) add(('0000000000' + off[i]).slice(-10) + ' 00000 n \n');
      add('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF');
      return new Blob(parts, { type: 'application/pdf' });
    }

    root.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (k) { nilai[k] = e.target.value; try { sessionStorage.setItem(KEY, JSON.stringify(nilai)); } catch (x) {} if (img) gambar(); } });
    root.addEventListener('change', function (e) {
      var ks = e.target.dataset && e.target.dataset.ks;
      if (ks) { var x = $('k-' + ks); if (e.target.value === '__lain') { x.hidden = false; x.focus(); nilai[ks] = x.value; } else { if (x) x.hidden = true; nilai[ks] = e.target.value; } try { sessionStorage.setItem(KEY, JSON.stringify(nilai)); } catch (z) {} if (img) gambar(); }
    });
    root.addEventListener('change', function (e) { if (e.target.id === 'nt-lay') $('nt-cp').hidden = e.target.value === '1'; });
    root.addEventListener('click', function (e) {
      var id = e.target.id;
      if (id === 'nt-png') { if (kosong()) return; hasil().toBlob(function (b) { simpan(b, nama() + '.png'); }, 'image/png'); }
      if (id === 'nt-pdf') { if (kosong()) return; simpan(pdf(hasil(), tata()), nama() + '.pdf'); }
      if (id === 'nt-prn') {
        if (kosong()) return; var T = tata(), src = hasil().toDataURL('image/png'), p = $('nt-print') || (function () { var d = document.createElement('div'); d.id = 'nt-print'; document.body.appendChild(d); return d; })();
        p.innerHTML = T.halaman.map(function (h) { return '<div class="lbr">' + h.map(function () { return '<img src="' + src + '" style="width:' + T.wmm + 'mm;height:' + T.hmm.toFixed(2) + 'mm" alt="">'; }).join('') + '</div>'; }).join('');
        var st = document.getElementById('nt-pgstyle'); if (!st) { st = document.createElement('style'); st.id = 'nt-pgstyle'; document.head.appendChild(st); }
        st.textContent = '@media print{@page{size:' + (T.per === 1 ? T.wmm + 'mm ' + T.hmm.toFixed(2) + 'mm' : 'A4') + ';margin:' + (T.per === 1 ? '0' : '10mm') + '}#nt-print img{' + (T.per === 1 ? 'border:0!important' : '') + '}}';
        document.body.classList.add('nt-cetak'); var fin = function () { document.body.classList.remove('nt-cetak'); p.innerHTML = ''; window.removeEventListener('afterprint', fin); };
        window.addEventListener('afterprint', fin); setTimeout(function () { window.print(); }, 150);
      }
    });
    ui();
  });
})();
