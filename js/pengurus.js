/* Pengurus: tab (Semua + tiap bidang), kartu foto, penjelasan peran. Data dari data.js */
(function () {
  window.OSIS.siap(function () {
  var D = window.OSIS, B = D.bidang, esc = OSISU.esc, cur = 0;
  var TABS = [{ id: 'semua', tab: 'Semua' }].concat(B);
  var total = B.reduce(function (n, b) { return n + b.anggota.length; }, 0);
  function $(id) { return document.getElementById(id); }
  var tabs = $('tabs'), pill = $('tabPill'), stage = $('stage'), info = $('bidangInfo');
  var SIL = '<svg viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="38" r="21" fill="currentColor"/><path d="M6 110c0-30 20-44 44-44s44 14 44 44z" fill="currentColor"/></svg>';

  function semua() {
    var k = D.kabinet;
    return '<button type="button" class="pano fit" data-lb="kabinet" data-i="0" style="--img:url(' + esc(OSISU.abs(k.foto)) + ')" aria-label="Perbesar foto seluruh pengurus"><img src="' + esc(k.foto) + '" alt="Foto seluruh pengurus ' + esc(D.masaBakti) + '"><span class="zoom">Perbesar foto</span></button>' +
      '<aside class="semua-info rise"><p class="tag">Kabinet ' + esc(D.masaBakti) + '</p><h2>Cakrawala <span>Akselerasi</span></h2><p>' + esc(k.makna) + '</p>' +
      '<div class="mini"><div><b>' + B.length + '</b><span>Bidang</span></div><div><b>' + total + '</b><span>Pengurus</span></div></div>' +
      '<div class="chips">' + B.map(function (b) { return '<button type="button" class="chip" data-go="' + b.id + '">' + esc(b.tab) + '</button>'; }).join('') + '</div></aside>';
  }
  function poster(b) {
    if (!b.foto) return '<div class="poster fit" style="--img:none"><span class="count">' + b.anggota.length + ' orang</span></div>';
    return '<button type="button" class="poster fit" data-lb="kabinet" data-i="' + b.fi + '" style="--img:url(' + esc(OSISU.abs(b.foto)) + ')" aria-label="Perbesar foto dan baca penjelasan ' + esc(b.nama) + '"><img src="' + esc(b.foto) + '" alt="Foto tim ' + esc(b.nama) + '"><span class="count">' + b.anggota.length + ' orang</span><span class="zoom">Foto &amp; penjelasan bidang</span></button>';
  }
  function card(b, list) {
    return function (p, i) {
      var lead = /^(ketua|kepala bidang|koordinator)$/i.test(p.jabatan), photo, attrs = '';
      if (p.foto) { var k = list.length; list.push({ src: p.foto, label: p.jabatan + ' \u00B7 ' + b.tab, title: p.nama, desc: p.kelas + ' \u00B7 ' + b.nama }); attrs = ' data-lb="anggota-' + b.id + '" data-i="' + k + '" role="button" tabindex="0"'; }
      photo = p.foto ? '<div class="pphoto fit" style="--img:url(' + esc(OSISU.abs(p.foto)) + ')"><img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '">' : '<div class="pphoto">' + SIL;
      return '<article class="pcard' + (lead ? ' is-lead' : '') + '" style="--i:' + i + '" data-tilt' + attrs + '>' + photo + '<span class="badge">' + esc(p.jabatan) + '</span></div>' +
        '<div class="pinfo"><h3>' + esc(p.nama) + '</h3><p>' + esc(p.kelas) + '</p></div></article>';
    };
  }
  function render(i) {
    if (i === 0) { stage.innerHTML = semua(); info.textContent = 'Seluruh pengurus \u00B7 ' + total + ' orang \u00B7 masa bakti ' + D.masaBakti; return; }
    var b = B[i - 1], n = b.anggota.length, cols = n <= 4 ? n : Math.ceil(n / 2), rows = n <= 4 ? 1 : 2, list = [];
    var cards = b.anggota.map(card(b, list)).join(''); D.koleksi['anggota-' + b.id] = list;
    stage.innerHTML = poster(b) + '<div class="grid" style="--cols:' + cols + ';--rows:' + rows + '">' + cards + '</div>';
    info.textContent = b.nama + ' \u00B7 ' + n + ' orang \u00B7 masa bakti ' + D.masaBakti;
  }
  function movePill() {
    var on = tabs.querySelector('.tab.on'); if (!on) return;
    pill.style.width = on.offsetWidth + 'px'; pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    on.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }
  function select(i, first) {
    cur = i;
    tabs.querySelectorAll('.tab').forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); });
    movePill(); history.replaceState(null, '', location.pathname + location.search + '#' + TABS[i].id);
    if (first) return render(i);
    stage.classList.add('out'); setTimeout(function () { render(i); stage.classList.remove('out'); }, 200);
  }
  function go(id) { var i = TABS.findIndex(function (t) { return t.id === id; }); if (i < 0) return; if (i !== cur) select(i); scrollTo({ top: 0, behavior: 'smooth' }); }

  TABS.forEach(function (b, i) {
    var t = document.createElement('button'); t.className = 'tab'; t.setAttribute('role', 'tab'); t.textContent = b.tab;
    t.addEventListener('click', function () { if (i !== cur) select(i); }); tabs.appendChild(t);
  });
  document.addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });
  document.addEventListener('keydown', function (e) {
    if (document.documentElement.classList.contains('lb-open') || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') select(Math.min(cur + 1, TABS.length - 1)); if (e.key === 'ArrowLeft') select(Math.max(cur - 1, 0));
  });
  addEventListener('resize', movePill);
  addEventListener('hashchange', function () { go(location.hash.slice(1)); });

  // section penjelasan peran bidang
  $('peranGrid').innerHTML = B.map(function (b, i) {
    var th = b.foto ? '<button type="button" class="thumb fit" data-lb="kabinet" data-i="' + b.fi + '" style="--img:url(' + esc(OSISU.abs(b.foto)) + ')" aria-label="Perbesar foto ' + esc(b.nama) + '"><img src="' + esc(b.foto) + '" alt="" loading="lazy"></button>' : '';
    return '<article class="pcard2" data-reveal style="--d:' + (i % 3) + '"><div class="top">' + th + '<div><h3>' + esc(b.nama) + '</h3><span class="n">' + b.anggota.length + ' orang</span></div></div><p>' + esc(b.deskripsi) + '</p><a href="#' + b.id + '" data-go="' + b.id + '">Lihat tim &rarr;</a></article>';
  }).join('');
  var s = D.sosial.instagram; if (s && s.url) $('ctaIg').href = s.url; else $('ctaIg').remove();

  var start = Math.max(0, TABS.findIndex(function (t) { return '#' + t.id === location.hash; }));
  pill.style.transition = 'none'; select(start, true);
  requestAnimationFrame(function () { requestAnimationFrame(function () { pill.style.transition = ''; }); });
  OSISFX.scan();
  });
})();
