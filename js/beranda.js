/* Beranda: motif pixel, countdown, dan isi section dari data.js */
(function () {
  window.OSIS.siap(function () {
  var D = window.OSIS, esc = OSISU.esc;
  function $(id) { return document.getElementById(id); }
  function tz(t, o) { o.timeZone = 'Asia/Jakarta'; return t.toLocaleDateString('id-ID', o); }

  var hs = document.querySelectorAll('.hero h1 .w'), H = D.hero;
  if (hs.length === 3) { hs[0].textContent = H.j1; hs[1].textContent = H.j2; hs[2].textContent = H.j3; }
  var hl = document.querySelector('.hero .lead'); if (hl) hl.textContent = H.lead;
  $('masaBakti').textContent = 'KABINET ' + D.kabinet.nama.toUpperCase() + ' \u00B7 ' + D.masaBakti;

  // motif pixel kiri-kanan hero
  var html = '';
  for (var i = 0; i < 22; i++) {
    var left = i % 2 ? Math.random() * 9 : 90 + Math.random() * 9, s = 18 + Math.round(Math.random() * 3) * 12;
    html += '<i style="left:' + left + '%;top:' + Math.random() * 92 + '%;width:' + s + 'px;height:' + s + 'px;--d:' + (3 + Math.random() * 4) + 's;--dl:-' + Math.random() * 5 + 's"></i>';
  }
  document.querySelector('.pixels').innerHTML = html;

  // countdown
  var els = {}; document.querySelectorAll('[data-unit]').forEach(function (b) { els[b.dataset.unit] = b; });
  var ev = null;
  function pick() {
    var now = Date.now();
    ev = D.events.map(function (e) { return { e: e, t: new Date(e.tanggal).getTime() }; }).filter(function (x) { return x.t > now; }).sort(function (a, b) { return a.t - b.t; })[0] || null;
    if (!ev) { $('cdNama').textContent = 'Belum ada event terdekat'; $('cdMeta').textContent = 'Pantau terus media sosial OSIS'; return; }
    $('cdNama').textContent = ev.e.nama;
    $('cdMeta').textContent = tz(new Date(ev.t), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (ev.e.lokasi ? ' \u00B7 ' + ev.e.lokasi : '');
  }
  function set(k, v) {
    v = String(v).padStart(2, '0'); if (els[k].textContent === v) return;
    els[k].textContent = v; els[k].classList.remove('flip'); void els[k].offsetWidth; els[k].classList.add('flip');
  }
  function tick() {
    if (!ev || ev.t <= Date.now()) pick();
    var s = Math.floor((ev ? Math.max(0, ev.t - Date.now()) : 0) / 1000);
    set('hari', Math.floor(s / 86400)); set('jam', Math.floor(s % 86400 / 3600)); set('menit', Math.floor(s % 3600 / 60)); set('detik', s % 60);
  }
  pick(); tick(); setInterval(tick, 1000);

  // kabinet
  $('kMakna').textContent = D.kabinet.makna; $('kKomitmen').textContent = D.kabinet.komitmen;
  $('kTagar').innerHTML = D.kabinet.tagar.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
  var total = D.bidang.reduce(function (n, b) { return n + b.anggota.length; }, 0);
  $('stBidang').dataset.count = D.bidang.length; $('stOrang').dataset.count = total;
  $('kFoto').style.setProperty('--img', 'url(' + OSISU.abs(D.kabinet.foto) + ')'); $('kFoto').querySelector('img').src = D.kabinet.foto;

  // bidang
  $('bidangGrid').innerHTML = D.bidang.map(function (b, i) {
    var th = b.foto ? '<button type="button" class="thumb fit" data-lb="kabinet" data-i="' + b.fi + '" style="--img:url(' + esc(OSISU.abs(b.foto)) + ')" aria-label="Perbesar foto ' + esc(b.nama) + '"><img src="' + esc(b.foto) + '" alt="" loading="lazy"></button>' : '<div class="thumb ph"></div>';
    return '<article class="bcard" data-reveal style="--d:' + (i % 3) + '">' + th + '<div class="bt"><h3>' + esc(b.nama) + '</h3><p>' + esc(b.deskripsi) +
      '</p><div class="bm"><span>' + b.anggota.length + ' orang</span><a href="pages/pengurus.html#' + b.id + '">Lihat tim &rarr;</a></div></div></article>';
  }).join('');

  // banner twibbon
  (function () {
    var t = (D.twibbon || []).filter(function (c) { return c.bingkai && c.bingkai.length && !(c.berakhir && new Date(c.berakhir + 'T23:59:59+07:00') < new Date()); })[0];
    if (!t) return;
    var f = t.preview || (typeof t.bingkai[0] === 'string' ? t.bingkai[0] : t.bingkai[0].src);
    $('twBan').innerHTML = '<a class="tw-ban-a" href="twibbon/' + encodeURIComponent(t.id) + '"><span class="tw-ban-i"><img src="' + esc(OSISU.abs(f)) + '" alt="" loading="lazy"></span><span class="tw-ban-t"><small>Twibbon</small><b>' + esc(t.judul) + '</b><em>' + esc(t.deskripsi || 'Pasang bingkai, lalu bagikan ke teman-temanmu.') + '</em><i>Pakai twibbon \u2192</i></span></a>';
    $('twibbon').hidden = false;
  })();
  // agenda + riwayat
  var up = D.events.map(function (e) { return { e: e, t: new Date(e.tanggal) }; }).filter(function (x) { return x.t > Date.now(); }).sort(function (a, b) { return a.t - b.t; });
  $('agendaList').innerHTML = up.length ? up.map(function (x, i) {
    return '<li data-reveal style="--d:' + i + '"><a class="ev" href="pages/agenda.html#' + esc(x.e.id || '') + '"><div class="date"><b>' + tz(x.t, { day: 'numeric' }) + '</b><span>' + tz(x.t, { month: 'short' }).toUpperCase() + '</span></div><div><h4>' + esc(x.e.nama) + '</h4><p>' +
      esc(x.e.lokasi || '') + '</p></div></a></li>';
  }).join('') : '<li class="ev"><div><h4>Belum ada agenda</h4></div></li>';
  $('riwayatGrid').innerHTML = D.riwayat.map(function (r, i) {
    return '<a class="rcard" href="pages/riwayat.html" data-reveal style="--d:' + i + '"><div class="rph' + (r.foto ? ' fit' : '') + '"' + (r.foto ? ' style="--img:url(' + OSISU.abs(r.foto) + ')"' : '') + '>' + (r.foto ? '<img src="' + esc(r.foto) + '" alt="' + esc(r.nama) + '" loading="lazy">' : 'Foto menyusul') + '<em>' + esc(r.kategori) + '</em></div><h4>' + esc(r.nama) + '</h4><p>' + esc(r.tanggal) + '</p></a>';
  }).join('');

  // sosial media
  $('socGrid').innerHTML = OSISU.sosialList().map(function (s, i) {
    return '<a class="soc" data-reveal style="--d:' + i + '" href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="si">' + s.icon + '</span><span><b>' + s.label + '</b><small>' + esc(s.handle) + '</small></span></a>';
  }).join('');
  OSISFX.scan();
  if (window.OSISVid) OSISVid.render(document.getElementById('vbox'), D.videos);
  });
})();
