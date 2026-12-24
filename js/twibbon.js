/* Twibbon: daftar kampanye, editor foto (canvas), unduh, galeri pengunjung, penghitung.
   Foto diproses di browser. Foto hanya dikirim ke server jika pengunjung mencentang galeri. */
(function () {
  var D = window.OSIS, esc = OSISU.esc, UI = window.OSISUI, SB = D.supabase, root = document.getElementById('tw-root');
  function api(path, opt) {
    opt = opt || {}; opt.headers = Object.assign({ apikey: SB.key, Authorization: 'Bearer ' + SB.key }, opt.headers || {});
    return fetch(SB.url + path, opt);
  }
  function publik(path) { return SB.url + '/storage/v1/object/public/osis-twibbon/' + path; }
  function idUrl() { var m = /\/twibbon\/([^\/?#]+)/.exec(location.pathname); return m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get('k'); }
  function tautan(id) { return /\.html$/.test(location.pathname) ? 'pages/twibbon.html?k=' + encodeURIComponent(id) : 'twibbon/' + encodeURIComponent(id); }
  function selesai(c) { return !!(c.berakhir && new Date(c.berakhir + 'T23:59:59+07:00') < new Date()); }
  function hitung(id) {
    return api('/rest/v1/rpc/osis_twibbon_hitung', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k: id }) })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (n) { return typeof n === 'number' ? n : null; }).catch(function () { return null; });
  }
  function angka(n) { return Number(n).toLocaleString('id-ID'); }
  function frames(c) { return (c.bingkai || []).map(function (b) { return typeof b === 'string' ? b : b.src; }).filter(Boolean); }

  /* ---------- daftar ---------- */
  function daftar(list) {
    var rows = list.filter(function (c) { return frames(c).length; });
    if (!rows.length) { root.innerHTML = '<p class="empty">Belum ada kampanye twibbon.</p>'; return; }
    root.innerHTML = '<div class="twl">' + rows.map(function (c) {
      var pv = frames(c)[0], end = selesai(c);
      return '<a class="twc' + (end ? ' end' : '') + '" href="' + esc(tautan(c.id)) + '"><span class="twc-i fit" style="--img:url(' + OSISU.abs(pv) + ')"><img src="' + esc(pv) + '" alt="" loading="lazy">' + (end ? '<em>Berakhir</em>' : '') + '</span>' +
        '<span class="twc-t"><b>' + esc(c.judul) + '</b><small data-n="' + esc(c.id) + '"></small><span class="twc-go">Pilih fotomu &rarr;</span></span></a>';
    }).join('') + '</div>';
    rows.forEach(function (c) { hitung(c.id).then(function (n) { var aw = +c.pendukungAwal || 0, e = root.querySelector('[data-n="' + c.id + '"]'); if (n === null && !aw) return; if (e) e.textContent = angka((n || 0) + aw) + ' pendukung'; }); });
    OSISFX.scan && OSISFX.scan();
  }

  /* ---------- detail + editor ---------- */
  function detail(c) {
    document.title = c.judul + ' | Twibbon OSIS SMK Negeri 1 Sintang';
    var h1 = document.getElementById('tw-h1'), lead = document.getElementById('tw-lead');
    if (h1 && !document.getElementById('tw-back')) { var bk = document.createElement('a'); bk.id = 'tw-back'; bk.className = 'tw-back'; bk.href = /\.html$/.test(location.pathname) ? 'pages/twibbon.html' : 'twibbon'; bk.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Semua twibbon'; h1.parentNode.insertBefore(bk, h1.parentNode.firstChild); }
    if (h1) h1.textContent = c.judul; if (lead) lead.textContent = c.deskripsi || '';
    var BG = c.tipe === 'background', FR = frames(c), end = selesai(c), fi = 0, frameImg = null, W = 1080, H = 1350, hole = { cx: .5, cy: .5, w: 1, h: 1 };
    var CF = ('filter' in CanvasRenderingContext2D.prototype), FIL = [['', 'Normal'], ['grayscale(1)', 'Hitam putih'], ['sepia(.8)', 'Sepia'], ['brightness(1.1) saturate(1.3)', 'Cerah'], ['sepia(.25) saturate(1.2) hue-rotate(-10deg)', 'Hangat'], ['saturate(1.1) hue-rotate(15deg) brightness(1.02)', 'Dingin'], ['contrast(1.3)', 'Kontras'], ['contrast(.85) brightness(1.1) saturate(.8)', 'Pudar']];
    var st = { img: null, x: .5, y: .5, zoom: 1, rot: 0, flip: false, fl: 0, br: 100, ct: 100, blur: true }, KEY = 'osis-tw-' + c.id, tmr = null, pulih = null;
    try { pulih = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
    function simpanLokal(bersih) {
      clearTimeout(tmr); tmr = setTimeout(function () {
        try { if (!st.img) return sessionStorage.removeItem(KEY); var d = { x: st.x, y: st.y, zoom: st.zoom, rot: st.rot, flip: st.flip, fl: st.fl, br: st.br, ct: st.ct, blur: st.blur, fi: fi }; if (bersih === 'foto' || !simpanLokal.f) { var k = Math.min(1, 1600 / Math.max(st.img.width, st.img.height)), t = document.createElement('canvas'); t.width = Math.round(st.img.width * k); t.height = Math.round(st.img.height * k); t.getContext('2d').drawImage(st.img, 0, 0, t.width, t.height); simpanLokal.f = t.toDataURL('image/jpeg', .85); } d.foto = simpanLokal.f; sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
      }, 350);
    }
    var capTpl = (c.caption || '') + (c.hashtag && (c.caption || '').indexOf(c.hashtag) < 0 ? '\n\n' + c.hashtag : ''), capF = [], capO = {}, capV = {};
    capTpl.replace(/\[\[([^\]]+)\]\]/g, function (m, a) { var p = a.split('|'), k = p[0].trim(); if (capF.indexOf(k) < 0) { capF.push(k); capO[k] = p[1] ? p[1].split(',').map(function (x) { return x.trim(); }).filter(Boolean) : []; } return m; });
    try { capV = JSON.parse(sessionStorage.getItem(KEY + '-c') || '{}') || {}; } catch (e) {}
    function capText() { return capTpl.replace(/\[\[([^\]]+)\]\]/g, function (m, a) { var k = a.split('|')[0].trim(); return (capV[k] || '').trim() || '[[' + k + ']]'; }); }
    function capKurang() { return capF.filter(function (a) { return !(capV[a] || '').trim(); }); }
    function capField(a, i) {
      var o = capO[a], v = capV[a] || '';
      if (!o.length) return '<input type="text" class="tw-cf" data-cf="' + i + '" maxlength="80" placeholder="' + esc(a) + '" aria-label="' + esc(a) + '" value="' + esc(v) + '">';
      var lain = v && o.indexOf(v) < 0;
      return '<select class="tw-cf" data-cs="' + i + '" aria-label="' + esc(a) + '"><option value="">Pilih ' + esc(a) + '</option>' + o.map(function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '<option value="__lain"' + (lain ? ' selected' : '') + '>Lainnya, ketik sendiri</option></select><input type="text" class="tw-cf" data-cf="' + i + '" maxlength="80" placeholder="Ketik ' + esc(a) + '" aria-label="' + esc(a) + ' (ketik sendiri)" value="' + (lain ? esc(v) : '') + '"' + (lain ? '' : ' hidden') + '>';
    }
    var link = location.origin + '/twibbon/' + encodeURIComponent(c.id);
    function capLengkap() { return capText() + '\n\n' + link; }
    root.innerHTML = '<div class="tw">' +
      '<div class="tw-stage"><div class="tw-wrap"><canvas id="tw-cv" aria-label="Pratinjau twibbon"></canvas><div class="tw-empty" id="tw-empty"><b>Belum ada foto</b><span>Pilih fotomu untuk memulai</span></div></div><div class="tw-vars" id="tw-vars"></div></div>' +
      '<div class="tw-side"><p class="tag">Twibbon</p><p class="tw-meta" id="tw-n" hidden></p>' +
      (end ? '<p class="note">Kampanye ini sudah berakhir.</p>' : '') +
      '<div class="tw-pick"><button type="button" class="btn btn-yellow" id="tw-pick"' + (end ? ' disabled' : '') + '>Pilih foto</button><input type="file" id="tw-file" accept="image/*" hidden><button type="button" class="btn btn-dark" id="tw-link">Bagikan link twibbon</button></div>' +
      '<div class="tw-ctl" id="tw-ctl" hidden>' +
      '<section class="tw-ac on" data-ac="foto"><button type="button" class="tw-ach" data-tab="foto" aria-expanded="true">Foto<i aria-hidden="true"></i></button><div class="tw-pn" data-pn="foto">' +
      sl('zoom', 'Perbesar / perkecil', 0.2, 4, 0.01) + sl('rot', 'Putar', -180, 180, 1, '\u00b0') + sl('x', 'Geser kiri / kanan', 0, 1, 0.002) + sl('y', 'Geser atas / bawah', 0, 1, 0.002) +
      '<div class="tw-tb"><button type="button" class="ic" id="tw-zm" aria-label="Perkecil" title="Perkecil">\u2212</button><button type="button" class="ic" id="tw-zp" aria-label="Perbesar" title="Perbesar">+</button><button type="button" class="ic" id="tw-rl" aria-label="Putar kiri" title="Putar kiri">\u21ba</button><button type="button" class="ic" id="tw-rr" aria-label="Putar kanan" title="Putar kanan">\u21bb</button><button type="button" id="tw-flip">Cermin</button><button type="button" id="tw-ctr">Tengahkan</button></div>' +
      '<div class="tw-tb"><button type="button" id="tw-un" title="Urungkan (Ctrl+Z)" disabled>\u21b6 Urungkan</button><button type="button" id="tw-re" title="Ulangi (Ctrl+Y)" disabled>\u21b7 Ulangi</button><button type="button" id="tw-reset">Atur ulang</button></div>' +
      '<p class="hint">Fotomu otomatis pas di tengah. Geser langsung di pratinjau, cubit dua jari untuk zoom dan putar, ketuk dua kali untuk menengahkan. Di laptop: scroll mouse atau tombol panah.</p></div></section>' +
      (CF ? '<section class="tw-ac" data-ac="filter"><button type="button" class="tw-ach" data-tab="filter" aria-expanded="false">Filter<i aria-hidden="true"></i></button><div class="tw-pn" data-pn="filter" hidden><div class="tw-fil" id="tw-fil">' + FIL.map(function (f, i) { return '<button type="button" data-f="' + i + '">' + f[1] + '</button>'; }).join('') + '</div>' + (BG ? '' : '<label class="tw-sw"><input type="checkbox" id="tw-blur" checked><span>Blur latar (isi ruang kosong dengan fotomu yang di-blur)</span></label>') + sl('br', 'Kecerahan', 50, 150, 1) + sl('ct', 'Kontras', 50, 150, 1) + '</div></section>' : '') +
      '<section class="tw-ac" data-ac="cap"><button type="button" class="tw-ach" data-tab="cap" aria-expanded="false">Caption<i aria-hidden="true"></i></button><div class="tw-pn" data-pn="cap" hidden>' + (capF.length ? '<p class="hint">Isi dulu, caption di bawah otomatis ikut berubah.</p>' + '<div id="tw-capf">' + capF.map(capField).join('') + '</div>' : '') + '<label class="tw-cl" for="tw-cap">Caption siap pakai</label><textarea id="tw-cap" rows="4" readonly aria-label="Caption siap pakai"></textarea><button type="button" class="btn btn-dark" id="tw-copy">Salin caption</button></div></section></div>' +
      '<div class="tw-save" id="tw-save" hidden>' +
      '<div class="tw-row"><button type="button" class="btn btn-yellow" id="tw-dl">Unduh</button><select id="tw-fmt" aria-label="Format"><option value="png">PNG</option><option value="jpg">JPG</option></select><button type="button" class="btn btn-dark" id="tw-share">Bagikan</button></div><button type="button" class="btn btn-dark tw-galbtn" id="tw-galbtn">Kirim ke galeri kampanye</button></div>' +
      '<p class="hint">Fotomu diproses di perangkatmu dan tidak dikirim ke mana pun, kecuali kamu menekan Kirim ke galeri.</p></div></div>' +
      '<div class="tw-gal"><h3>Galeri pengunjung</h3><div class="twg" id="twg"><p class="empty">Memuat...</p></div></div>';
    function sl(k, lab, mn, mx, stp, u) { var f = (k === 'rot' || k === 'br' || k === 'ct') ? 1 : 100; return '<div class="tw-sl"><label for="s-' + k + '">' + lab + '</label><div class="tw-sr"><input type="range" id="s-' + k + '" data-s="' + k + '" min="' + mn + '" max="' + mx + '" step="' + stp + '"><span class="tw-num"><input type="number" inputmode="decimal" id="n-' + k + '" data-nn="' + k + '" min="' + mn * f + '" max="' + mx * f + '" step="1" aria-label="' + lab + ' (angka)"><small>' + (k === 'rot' ? '\u00b0' : '%') + '</small></span></div></div>'; }
    var cv = document.getElementById('tw-cv'), ctx = cv.getContext('2d'), $ = function (i) { return document.getElementById(i); };

    function rasio(w, h) {
      var r = w / h, t = [[1, 1, '1:1'], [4, 5, '4:5'], [3, 4, '3:4'], [9, 16, '9:16'], [16, 9, '16:9']];
      for (var i = 0; i < t.length; i++) if (Math.abs(r - t[i][0] / t[i][1]) < 0.02) return t[i][2]; return w + '\u00d7' + h;
    }
    function muatBingkai(i) {
      fi = i; var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        frameImg = im; var k = Math.min(1, 2000 / Math.max(im.width, im.height)); W = Math.round(im.width * k); H = Math.round(im.height * k);
        var sw = 120, sh = Math.max(1, Math.round(120 * im.height / im.width)), t = document.createElement('canvas'); t.width = sw; t.height = sh;
        var tc = t.getContext('2d'); tc.drawImage(im, 0, 0, sw, sh); var d = tc.getImageData(0, 0, sw, sh).data, x0 = sw, y0 = sh, x1 = -1, y1 = -1;
        for (var y = 0; y < sh; y++) for (var x = 0; x < sw; x++) if (d[(y * sw + x) * 4 + 3] < 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        hole = (BG || x1 < 0) ? { cx: .5, cy: .5, w: 1, h: 1 } : { cx: (x0 + x1 + 1) / 2 / sw, cy: (y0 + y1 + 1) / 2 / sh, w: (x1 - x0 + 1) / sw, h: (y1 - y0 + 1) / sh };
        ukur(); atur(); varian();
        if (pulih) { var pp = pulih; pulih = null; var im2 = new Image(); im2.onload = function () { var t = document.createElement('canvas'); t.width = im2.width; t.height = im2.height; t.getContext('2d').drawImage(im2, 0, 0); st.img = t; simpanLokal.f = pp.foto; st.x = pp.x; st.y = pp.y; st.zoom = pp.zoom; st.rot = pp.rot; st.flip = pp.flip; st.fl = pp.fl || 0; st.br = pp.br || 100; st.ct = pp.ct || 100; st.blur = pp.blur !== false; sinkron(); ui2(); gambar(); H1 = [snap()]; R1 = []; $('tw-empty').hidden = true; $('tw-ctl').hidden = false; $('tw-save').hidden = false; $('tw-pick').textContent = 'Ganti foto'; }; im2.src = pp.foto; }
      };
      im.onerror = function () { $('tw-empty').innerHTML = '<b>Bingkai gagal dimuat</b>'; };
      im.src = FR[i];
    }
    function varian() {
      var v = $('tw-vars'); if (FR.length < 2) { v.innerHTML = ''; return; }
      v.innerHTML = FR.map(function (f, i) { return '<button type="button" data-v="' + i + '" class="' + (i === fi ? 'on' : '') + '">' + (BG ? 'Desain ' : 'Bingkai ') + (i + 1) + (i === fi && frameImg ? ' \u00b7 ' + rasio(frameImg.width, frameImg.height) : '') + '</button>'; }).join('');
    }
    function ukur() {
      var wrap = cv.parentNode, w = Math.min(wrap.clientWidth || 480, 520), dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.style.width = w + 'px'; cv.style.height = Math.round(w * H / W) + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); gambar();
    }
    function base() { if (!st.img) return 1; return BG ? Math.min(.7 * W / st.img.width, .7 * H / st.img.height) : Math.max(hole.w * W / st.img.width, hole.h * H / st.img.height); }
    function fstr() { var a = FIL[st.fl][0]; if (st.br !== 100) a += ' brightness(' + st.br / 100 + ')'; if (st.ct !== 100) a += ' contrast(' + st.ct / 100 + ')'; return a.trim(); }
    function lukis(g, w, h) {
      g.save(); g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
      if (BG && frameImg) g.drawImage(frameImg, 0, 0, w, h);
      if (st.img) {
        var k = w / W, s = base() * st.zoom * k, fs = fstr();
        if (CF && st.blur && !BG) { g.save(); g.filter = 'blur(' + Math.round(w * .025) + 'px) ' + fs; var s2 = Math.max(w / st.img.width, h / st.img.height) * 1.2; g.translate(w / 2, h / 2); g.scale(s2, s2); g.drawImage(st.img, -st.img.width / 2, -st.img.height / 2); g.restore(); }
        if (CF && fs) g.filter = fs;
        g.translate(st.x * w, st.y * h); g.rotate(st.rot * Math.PI / 180); g.scale(st.flip ? -s : s, s); g.drawImage(st.img, -st.img.width / 2, -st.img.height / 2);
      }
      g.restore(); if (!BG && frameImg) g.drawImage(frameImg, 0, 0, w, h);
    }
    function gambar() { lukis(ctx, cv.width, cv.height); }
    function sinkron() {
      ['zoom', 'rot', 'x', 'y', 'br', 'ct'].forEach(function (k) { var sd = $('s-' + k), nb = $('n-' + k); if (!sd) return; sd.value = st[k]; if (document.activeElement !== nb) nb.value = (k === 'rot' || k === 'br' || k === 'ct') ? Math.round(st[k]) : Math.round(st[k] * 100); });
    }
    var H1 = [], R1 = [], tk = null;
    function snap() { return JSON.stringify({ x: st.x, y: st.y, zoom: st.zoom, rot: st.rot, flip: st.flip, fl: st.fl, br: st.br, ct: st.ct, blur: st.blur }); }
    function ui2() {
      var f = $('tw-fil'); if (f) f.querySelectorAll('[data-f]').forEach(function (b) { b.classList.toggle('on', +b.dataset.f === st.fl); });
      var bl = $('tw-blur'); if (bl) bl.checked = !!st.blur;
      var u = $('tw-un'), r = $('tw-re'); if (u) { u.disabled = H1.length < 2; r.disabled = !R1.length; }
    }
    function komit() { if (!st.img) return; var x = snap(); if (H1[H1.length - 1] === x) return; H1.push(x); if (H1.length > 80) H1.shift(); R1.length = 0; ui2(); simpanLokal(); }
    function terap(x) { Object.assign(st, JSON.parse(x)); sinkron(); ui2(); gambar(); simpanLokal(); }
    function urung() { if (H1.length < 2) return; R1.push(H1.pop()); terap(H1[H1.length - 1]); }
    function ulang() { if (!R1.length) return; var x = R1.pop(); H1.push(x); terap(x); }
    function atur() { st.x = hole.cx; st.y = hole.cy; st.zoom = 1; st.rot = 0; st.flip = false; st.fl = 0; st.br = 100; st.ct = 100; st.blur = true; sinkron(); gambar(); }

    /* foto */
    $('tw-pick').addEventListener('click', function () { $('tw-file').click(); });
    $('tw-file').addEventListener('change', function (e) {
      var f = e.target.files[0]; e.target.value = ''; if (!f) return;
      var heic = /hei[cf]/i.test(f.type) || /\.hei[cf]$/i.test(f.name);
      if (!/^image\//.test(f.type)) return UI.gagal('Berkas bukan foto', 'Pilih berkas gambar (JPG, PNG, atau WebP).');
      var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () {
        var k = Math.min(1, 2400 / Math.max(im.width, im.height)), t = document.createElement('canvas'); t.width = Math.round(im.width * k); t.height = Math.round(im.height * k);
        t.getContext('2d').drawImage(im, 0, 0, t.width, t.height); URL.revokeObjectURL(u); st.img = t; atur(); H1 = [snap()]; R1 = []; ui2(); simpanLokal('foto');
        $('tw-empty').hidden = true; $('tw-ctl').hidden = false; $('tw-save').hidden = false; $('tw-pick').textContent = 'Ganti foto';
      };
      im.onerror = function () { URL.revokeObjectURL(u); if (heic) UI.gagal('Format HEIC belum bisa dibuka', 'Foto dari iPhone sering berformat HEIC. Ubah dulu ke JPG (Pengaturan > Kamera > Format > Paling Kompatibel, atau ekspor foto sebagai JPG), lalu pilih lagi.'); else UI.gagal('Foto tidak bisa dibuka', 'Coba pilih foto lain.'); };
      im.src = u;
    });
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]'); if (!t) return;
      var sec = t.parentNode, buka = !sec.classList.contains('on'); sec.classList.toggle('on', buka); t.setAttribute('aria-expanded', buka); sec.querySelector('[data-pn]').hidden = !buka;
    });
    root.addEventListener('input', function (e) {
      var k = e.target.dataset && e.target.dataset.s, n = e.target.dataset && e.target.dataset.nn;
      if (k) st[k] = +e.target.value;
      else if (n) { var v = parseFloat(e.target.value); if (isNaN(v)) return; var f = (n === 'rot' || n === 'br' || n === 'ct') ? 1 : 100, sd = $('s-' + n); st[n] = Math.max(+sd.min, Math.min(+sd.max, v / f)); }
      else return; sinkron(); gambar(); simpanLokal();
    });
    root.addEventListener('change', function (e) {
      var t = e.target, i = t.dataset && t.dataset.cs;
      if (t.dataset && (t.dataset.nn || t.dataset.s)) { sinkron(); komit(); return; }
      if (i === undefined) return;
      var a = capF[+i], x = t.parentNode.querySelector('[data-cf="' + i + '"]');
      if (t.value === '__lain') { x.hidden = false; x.focus(); capV[a] = x.value; } else { x.hidden = true; capV[a] = t.value; }
      try { sessionStorage.setItem(KEY + '-c', JSON.stringify(capV)); } catch (z) {} capUpdate();
    });
    $('tw-fil') && $('tw-fil').addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b) return; st.fl = +b.dataset.f; ui2(); gambar(); komit(); });
    $('tw-blur') && $('tw-blur').addEventListener('change', function () { st.blur = this.checked; gambar(); komit(); });
    function zr(dz, dr) { if (!st.img) return; if (dz) st.zoom = Math.max(.2, Math.min(4, st.zoom * dz)); if (dr) st.rot = ((st.rot + dr + 540) % 360) - 180; sinkron(); gambar(); komit(); }
    $('tw-zp').addEventListener('click', function () { zr(1.1, 0); }); $('tw-zm').addEventListener('click', function () { zr(1 / 1.1, 0); });
    $('tw-rl').addEventListener('click', function () { zr(0, -15); }); $('tw-rr').addEventListener('click', function () { zr(0, 15); });
    $('tw-un').addEventListener('click', urung); $('tw-re').addEventListener('click', ulang);
    document.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey) || !st.img) return; var t = e.target, tg = t && t.tagName, ty = t && t.type;
      if (tg === 'TEXTAREA' || (tg === 'INPUT' && /^(text|search|number)$/.test(ty))) return;
      var k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) { e.preventDefault(); urung(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); ulang(); }
    });
    function tengah() { if (!st.img) return; st.x = hole.cx; st.y = hole.cy; sinkron(); gambar(); komit(); }
    $('tw-ctr').addEventListener('click', tengah); cv.addEventListener('dblclick', tengah);
    var tkp = null;
    document.addEventListener('keydown', function (e) {
      if (!st.img || e.ctrlKey || e.metaKey || e.altKey || !/^Arrow/.test(e.key)) return; var t = e.target, tg = t && t.tagName; if (/^(INPUT|TEXTAREA|SELECT)$/.test(tg)) return;
      e.preventDefault(); var d = e.shiftKey ? .02 : .004; if (e.key === 'ArrowLeft') st.x -= d; else if (e.key === 'ArrowRight') st.x += d; else if (e.key === 'ArrowUp') st.y -= d; else st.y += d;
      st.x = Math.max(0, Math.min(1, st.x)); st.y = Math.max(0, Math.min(1, st.y)); gambar(); clearTimeout(tkp); tkp = setTimeout(komit, 350);
    });
    $('tw-flip').addEventListener('click', function () { st.flip = !st.flip; gambar(); komit(); });
    $('tw-reset').addEventListener('click', function () { atur(); ui2(); komit(); });
    $('tw-vars').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) muatBingkai(+b.dataset.v); });

    /* gestur: geser, scroll, cubit */
    var ptr = {}, g0 = null;
    function dua() { var k = Object.keys(ptr); return k.length === 2 ? [ptr[k[0]], ptr[k[1]]] : null; }
    cv.addEventListener('pointerdown', function (e) { if (!st.img) return; cv.setPointerCapture(e.pointerId); ptr[e.pointerId] = { x: e.clientX, y: e.clientY }; var d = dua(); if (d) g0 = { dist: Math.hypot(d[0].x - d[1].x, d[0].y - d[1].y), ang: Math.atan2(d[1].y - d[0].y, d[1].x - d[0].x), zoom: st.zoom, rot: st.rot }; });
    cv.addEventListener('pointermove', function (e) {
      var p = ptr[e.pointerId]; if (!p) return; var r = cv.getBoundingClientRect(), d = dua();
      if (d && g0) {
        p.x = e.clientX; p.y = e.clientY; d = dua();
        var dist = Math.hypot(d[0].x - d[1].x, d[0].y - d[1].y), ang = Math.atan2(d[1].y - d[0].y, d[1].x - d[0].x);
        st.zoom = Math.max(.2, Math.min(4, g0.zoom * dist / g0.dist)); st.rot = ((g0.rot + (ang - g0.ang) * 180 / Math.PI + 540) % 360) - 180;
      } else { st.x += (e.clientX - p.x) / r.width; st.y += (e.clientY - p.y) / r.height; p.x = e.clientX; p.y = e.clientY; st.x = Math.max(0, Math.min(1, st.x)); st.y = Math.max(0, Math.min(1, st.y)); }
      sinkron(); gambar();
    });
    function lepas(e) { delete ptr[e.pointerId]; g0 = null; komit(); }
    cv.addEventListener('pointerup', lepas); cv.addEventListener('pointercancel', lepas);
    cv.addEventListener('wheel', function (e) { if (!st.img) return; e.preventDefault(); st.zoom = Math.max(.2, Math.min(4, st.zoom * Math.exp(-e.deltaY * 0.0012))); sinkron(); gambar(); clearTimeout(tk); tk = setTimeout(komit, 350); }, { passive: false });
    window.addEventListener('resize', ukur);

    /* unduh, bagikan, galeri */
    function render(w) { var o = document.createElement('canvas'); o.width = w; o.height = Math.round(w * H / W); lukis(o.getContext('2d'), o.width, o.height); return o; }
    function acak() { return Math.random().toString(36).slice(2, 8); }
    function kirimGaleri(o, nama, caption, tutup) {
      var t = document.createElement('canvas'), w = Math.min(720, o.width); t.width = w; t.height = Math.round(w * o.height / o.width); t.getContext('2d').drawImage(o, 0, 0, t.width, t.height);
      t.toBlob(function (b) {
        if (!b) return; var path = 'galeri/' + c.id.slice(0, 30) + '-' + Date.now().toString(36) + acak() + '.jpg';
        api('/storage/v1/object/osis-twibbon/' + path, { method: 'POST', headers: { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' }, body: b }).then(function (r) {
          if (!r.ok) throw 0;
          return api('/rest/v1/osis_twibbon_galeri', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ kampanye: c.id, foto: path, nama: nama || null, caption: caption || null }) });
        }).then(function (r) { if (r && r.ok) { tutup(); UI.sukses('Masuk galeri', 'Fotomu sudah tampil di galeri kampanye ini.'); galeri(); } else throw 0; })
          .catch(function () { tutup(true); UI.gagal('Gagal mengirim ke galeri', 'Coba lagi sebentar lagi.'); });
      }, 'image/jpeg', .82);
    }
    function namaKey() { for (var i = 0; i < capF.length; i++) if (/nama/i.test(capF[i])) return capF[i]; return null; }
    function simpanCap() { try { sessionStorage.setItem(KEY + '-c', JSON.stringify(capV)); } catch (x) {} var f = $('tw-capf'); if (f) f.innerHTML = capF.map(capField).join(''); capUpdate(); }
    function bukaGaleri() {
      if (!st.img) return; var o = render(Math.min(W, 2000)), pv = render(360).toDataURL('image/jpeg', .8), nk = namaKey();
      var m = document.createElement('div'), ubah = false; m.className = 'ui-ov on';
      m.innerHTML = '<form class="ui-box twm" novalidate><h3>Kirim ke galeri</h3><img class="twm-i" src="' + pv + '" alt="Hasil twibbonmu">' +
        '<label for="twm-n">' + (nk ? esc(nk) : 'Namamu') + '</label><input id="twm-n" type="text" maxlength="40" placeholder="Nama yang tampil di galeri" autocomplete="off" value="' + esc(nk ? (capV[nk] || '') : '') + '">' +
        '<label for="twm-k">Kelas (boleh dikosongkan)</label><input id="twm-k" type="text" maxlength="20" placeholder="Contoh: X DKV A" autocomplete="off">' +
        capF.map(function (a, i) { return a === nk ? '' : '<label>' + esc(a) + '</label>' + capField(a, i); }).join('') +
        '<label for="twm-c">Caption</label><textarea id="twm-c" rows="4" maxlength="1500"></textarea><p class="hint">Foto dan caption langsung tampil di galeri publik kampanye ini.</p><div class="ui-btn"><button type="button" class="btn btn-dark" data-x>Batal</button><button type="submit" class="btn btn-yellow">Kirim</button></div></form>';
      document.body.appendChild(m); document.documentElement.classList.add('ui-lock');
      var ta = m.querySelector('#twm-c'); ta.value = capText();
      function tutup() { m.remove(); document.documentElement.classList.remove('ui-lock'); simpanCap(); }
      function segar() { if (!ubah) ta.value = capText(); }
      ta.addEventListener('input', function () { ubah = true; });
      m.querySelector('#twm-n').addEventListener('input', function (e) { if (nk) { capV[nk] = e.target.value; segar(); } });
      m.addEventListener('input', function (e) { var i = e.target.dataset && e.target.dataset.cf; if (i === undefined) return; capV[capF[+i]] = e.target.value; segar(); });
      m.addEventListener('change', function (e) {
        var t = e.target, i = t.dataset && t.dataset.cs; if (i === undefined) return; var a = capF[+i], x = t.parentNode.querySelector('[data-cf="' + i + '"]');
        if (t.value === '__lain') { x.hidden = false; x.focus(); capV[a] = x.value; } else { x.hidden = true; capV[a] = t.value; } segar();
      });
      m.querySelector('[data-x]').addEventListener('click', tutup);
      m.addEventListener('click', function (e) { if (e.target === m) tutup(); });
      m.firstChild.addEventListener('submit', function (e) {
        e.preventDefault(); var bt = m.querySelector('[type=submit]'), nm = m.querySelector('#twm-n').value.trim(), kl = m.querySelector('#twm-k').value.trim(); bt.disabled = true; bt.textContent = 'Mengirim...';
        kirimGaleri(o, (nm + (kl ? ' \u00b7 ' + kl : '')).slice(0, 60), ta.value.trim().slice(0, 1500), function (gagal) { if (gagal) { bt.disabled = false; bt.textContent = 'Kirim'; } else tutup(); });
      });
    }
    $('tw-galbtn').addEventListener('click', bukaGaleri);
    /* caption: isian, salin, bagikan */
    function capUpdate() { var t = $('tw-cap'); if (t) { t.value = capLengkap(); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 420) + 'px'; } }
    root.addEventListener('input', function (e) {
      var i = e.target.dataset && e.target.dataset.cf; if (i === undefined) return;
      capV[capF[+i]] = e.target.value; try { sessionStorage.setItem(KEY + '-c', JSON.stringify(capV)); } catch (x) {} capUpdate();
    });
    function cekCaption() {
      var k = capKurang(); if (!k.length) return Promise.resolve(true);
      return UI.konfirmasi('Caption belum lengkap', 'Kolom ' + k.join(', ') + ' belum diisi, jadi tulisan [[...]] masih muncul di caption. Tetap lanjut?', { ya: 'Tetap lanjut' });
    }
    function salin(t, pesan) {
      var ok = function () { UI.sukses(pesan, 'Tinggal tempel di chat atau saat memposting.'); };
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(ok, function () { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) { UI.gagal('Tidak bisa menyalin', 'Salin manual dari kotak caption.'); } ta.remove(); });
    }
    $('tw-copy').addEventListener('click', function () { cekCaption().then(function (y) { if (y) salin(capLengkap(), 'Caption disalin'); }); });
    $('tw-link').addEventListener('click', function () {
      var t = capText();
      if (navigator.share) navigator.share({ title: c.judul, text: t, url: link }).catch(function () {});
      else salin(t + '\n\n' + link, 'Link dan caption disalin');
    });
    function bagikanHasil(b) {
      cekCaption().then(function (y) {
        if (!y) return; var t = capText(), f = new File([b], 'twibbon-' + c.id + '.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: t + '\n\n' + link }).catch(function () {});
        else if (navigator.share) navigator.share({ title: c.judul, text: t, url: link }).catch(function () {});
        else salin(capLengkap(), 'Caption dan link disalin');
      });
    }
    $('tw-share').addEventListener('click', function () { if (!st.img) return; render(Math.min(W, 1600)).toBlob(function (b) { if (b) bagikanHasil(b); }, 'image/png'); });

    /* unduh: proses, lalu layar hasil */
    function bukaOv(html) { var m = document.createElement('div'); m.className = 'ui-ov on'; m.innerHTML = html; document.body.appendChild(m); document.documentElement.classList.add('ui-lock'); return m; }
    function tutupOv(m) { m.remove(); document.documentElement.classList.remove('ui-lock'); }
    $('tw-dl').addEventListener('click', function () {
      if (!st.img) return; cekCaption().then(function (y) {
        if (!y) return; var jpg = $('tw-fmt').value === 'jpg', nama = 'twibbon-' + c.id + (jpg ? '.jpg' : '.png');
        var pr = bukaOv('<div class="ui-box twm twp" role="status"><div class="twp-s" aria-hidden="true"></div><h3>Menyiapkan fotomu</h3><p class="hint">Tunggu sebentar...</p></div>'), t0 = Date.now();
        setTimeout(function () {
          var o = render(Math.min(W, 2000));
          o.toBlob(function (b) {
            if (!b) { tutupOv(pr); return UI.gagal('Gagal membuat gambar', 'Coba lagi.'); }
            setTimeout(function () {
              tutupOv(pr); var u = URL.createObjectURL(b);
              var a = document.createElement('a'); a.href = u; a.download = nama; document.body.appendChild(a); a.click(); a.remove();
              api('/rest/v1/osis_twibbon_unduh', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ kampanye: c.id }) }).then(function (r) { if (r.ok) hitung(c.id).then(tampilN); }).catch(function () {});
              var m = bukaOv('<div class="ui-box twm twr"><h3>Fotomu siap!</h3><img class="twr-i" src="' + u + '" alt="Hasil twibbonmu"><p class="hint twr-h">Foto tidak terunduh? <a href="' + u + '" download="' + esc(nama) + '" id="twr-re">Unduh ulang</a></p><label for="twr-c">Caption</label><textarea id="twr-c" rows="6" readonly></textarea><div class="twr-b"><button type="button" class="btn btn-yellow" id="twr-copy">Salin caption</button><button type="button" class="btn btn-dark" id="twr-sh">Bagikan foto + caption</button><button type="button" class="btn btn-dark" id="twr-gal">Kirim ke galeri</button><button type="button" class="btn btn-dark" id="twr-lk">Bagikan link twibbon</button></div><div class="twr-f"><button type="button" class="btn btn-dark" id="twr-ulang">Mulai lagi</button><button type="button" class="btn btn-dark" id="twr-x">Tutup</button></div></div>');
              m.querySelector('#twr-c').value = capLengkap();
              function tutup() { tutupOv(m); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); }
              m.querySelector('#twr-x').addEventListener('click', tutup);
              m.querySelector('#twr-re').addEventListener('click', function (e) { e.stopPropagation(); });
              m.querySelector('#twr-copy').addEventListener('click', function () { salin(capLengkap(), 'Caption disalin'); });
              m.querySelector('#twr-sh').addEventListener('click', function () { bagikanHasil(b); });
              m.querySelector('#twr-gal').addEventListener('click', function () { bukaGaleri(); });
              m.querySelector('#twr-lk').addEventListener('click', function () { $('tw-link').click(); });
              m.querySelector('#twr-ulang').addEventListener('click', function () { try { sessionStorage.removeItem(KEY); sessionStorage.removeItem(KEY + '-c'); } catch (x) {} location.reload(); });
            }, Math.max(0, 1100 - (Date.now() - t0)));
          }, jpg ? 'image/jpeg' : 'image/png', .92);
        }, 80);
      });
    });
    function tampilN(n) { var e = $('tw-n'), aw = +c.pendukungAwal || 0; if ((n === null || n === undefined) && !aw) return; e.hidden = false; e.textContent = angka((n || 0) + aw) + ' pendukung'; }
    function galeri() {
      api('/rest/v1/osis_twibbon_galeri?select=foto,nama,caption,created_at&kampanye=eq.' + encodeURIComponent(c.id) + '&order=created_at.desc&limit=60').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (a) {
        var g = $('twg'); if (!g) return;
        if (a === null) { g.closest('.tw-gal').hidden = true; return; }
        if (!a.length) { g.innerHTML = '<p class="empty">Belum ada foto. Jadilah yang pertama, tekan Kirim ke galeri setelah memasang bingkai.</p>'; return; }
        D.koleksi = D.koleksi || {}; D.koleksi.twgal = a.map(function (x) { return { src: publik(x.foto), label: 'Galeri twibbon', title: x.nama || 'Pengunjung', desc: x.caption || c.judul }; });
        g.innerHTML = a.map(function (x, i) { return '<button type="button" class="twg-i fit" data-lb="twgal" data-i="' + i + '" style="--img:url(' + esc(publik(x.foto)) + ')" aria-label="Perbesar foto ' + (i + 1) + '"><img src="' + esc(publik(x.foto)) + '" alt="' + esc(x.nama || 'Foto pengunjung') + '" loading="lazy">' + (x.nama ? '<span>' + esc(x.nama) + '</span>' : '') + '</button>'; }).join('');
      });
    }
    window.addEventListener('load', ukur);
    muatBingkai(0); sinkron(); ui2(); capUpdate(); hitung(c.id).then(tampilN); galeri();
  }

  D.siap(function () {
    var list = D.twibbon || [], id = idUrl(), c = id && list.filter(function (x) { return x.id === id; })[0];
    if (id && !c) { root.innerHTML = '<p class="empty">Kampanye tidak ditemukan. <a href="' + (/\.html$/.test(location.pathname) ? 'pages/twibbon.html' : 'twibbon') + '">Lihat semua twibbon</a></p>'; return; }
    if (c && !frames(c).length) { root.innerHTML = '<p class="empty">Bingkai kampanye ini belum diunggah.</p>'; return; }
    if (c) detail(c); else daftar(list);
  });
})();
