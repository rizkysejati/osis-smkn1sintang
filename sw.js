/* Service worker OSIS: halaman selalu diambil dari jaringan lebih dulu (supaya update cepat tampil),
   salinan tersimpan dipakai saat offline. Data Supabase dan API tidak pernah disimpan. */
var VER = 'osis-v14-4', SHELL = ['/offline', '/assets/img/logo-osis.png', '/assets/img/favicon.png', '/css/base.css'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== VER; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/api/') === 0 || u.pathname === '/sw.js') return;
  var gambar = /\.(png|jpe?g|webp|svg|gif|ico)$/i.test(u.pathname);
  if (gambar) {
    e.respondWith(caches.match(r).then(function (hit) {
      var net = fetch(r).then(function (res) { if (res.ok) { var cp = res.clone(); caches.open(VER).then(function (c) { c.put(r, cp); }); } return res; }).catch(function () { return hit; });
      return hit || net;
    }));
    return;
  }
  e.respondWith(fetch(r).then(function (res) {
    if (res.ok) { var cp = res.clone(); caches.open(VER).then(function (c) { c.put(r, cp); }); }
    return res;
  }).catch(function () {
    return caches.match(r).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match('/offline') : Response.error()); });
  }));
});
