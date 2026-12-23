/* Daftar video (YouTube / Instagram). Klik poster untuk memutar, jadi halaman tetap ringan. */
(function () {
  var esc = OSISU.esc;
  function parse(v) {
    var u = String(v.url || ''), m;
    if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u) || (/^(file|berkas)/i.test(v.tipe || '') && u)) return { t: 'mp4', src: u, link: u };
    if (/youtu\.?be/i.test(u) || /^youtube$/i.test(v.tipe)) {
      m = /(?:youtu\.be\/|\/live\/|\/shorts\/|\/embed\/|[?&]v=)([A-Za-z0-9_-]{11})/.exec(u);
      if (m) return { t: 'yt', id: m[1], link: 'https://www.youtube.com/watch?v=' + m[1] };
    }
    m = /instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/i.exec(u);
    if (m) return { t: 'ig', id: m[2], k: m[1] === 'tv' ? 'reel' : m[1], link: 'https://www.instagram.com/' + m[1] + '/' + m[2] + '/' };
    return null;
  }
  var PLAY = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  function card(v, i) {
    var p = parse(v); if (!p) return '';
    if (p.t === 'mp4') return '<article class="vc mp4" data-reveal style="--d:' + (i % 3) + '"><video controls preload="metadata" playsinline' + (v.thumb ? ' poster="' + esc(OSISU.abs(v.thumb)) + '"' : '') + ' src="' + esc(OSISU.abs(p.src)) + '"></video><div class="vt"><h3>' + esc(v.judul) + '</h3>' + (v.ket ? '<p>' + esc(v.ket) + '</p>' : '') + '</div></article>';
    var th = p.t === 'yt'
      ? '<button type="button" class="vp yt" data-i="' + i + '" style="--img:url(' + (v.thumb ? esc(OSISU.abs(v.thumb)) : 'https://i.ytimg.com/vi/' + p.id + '/hqdefault.jpg') + ')" aria-label="Putar ' + esc(v.judul) + '"><span class="vplay">' + PLAY + '</span><em>YouTube</em></button>'
      : '<button type="button" class="vp ig' + (v.thumb ? ' has' : '') + '" data-i="' + i + '"' + (v.thumb ? ' style="--img:url(' + esc(OSISU.abs(v.thumb)) + ')"' : '') + ' aria-label="Putar ' + esc(v.judul) + '"><span class="vplay">' + PLAY + '</span><em>Instagram</em></button>';
    return '<article class="vc ' + p.t + '" data-reveal style="--d:' + (i % 3) + '">' + th + '<div class="vt"><h3>' + esc(v.judul) + '</h3>' + (v.ket ? '<p>' + esc(v.ket) + '</p>' : '') + '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">Buka di ' + (p.t === 'yt' ? 'YouTube' : 'Instagram') + ' &rarr;</a></div></article>';
  }
  function render(el, list) {
    if (!el) return; list = (list || []).filter(function (v) { return parse(v); });
    el.className = 'vgrid';
    el.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">Belum ada video.</p>';
    el.onclick = function (e) {
      var b = e.target.closest('.vp'); if (!b) return; var v = list[+b.dataset.i], p = parse(v);
      var src = p.t === 'yt' ? 'https://www.youtube-nocookie.com/embed/' + p.id + '?autoplay=1&rel=0' : 'https://www.instagram.com/' + p.k + '/' + p.id + '/embed';
      var f = document.createElement('iframe'); f.src = src; f.title = v.judul; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.setAttribute('loading', 'lazy');
      var box = document.createElement('div'); box.className = 'vp-on ' + p.t; box.appendChild(f); b.replaceWith(box);
    };
    if (window.OSISFX) OSISFX.scan();
  }
  window.OSISVid = { render: render, parse: parse };
})();
