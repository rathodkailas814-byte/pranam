var CACHE = 'pranam-v10';
var FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './aarti.txt', './nitya-niyam.txt', './bhakti-bodh.txt', './ramaini.txt', './darshan.txt', './reels.txt', './seva.txt', './guru.jpg', './kabir.jpg'];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) {
    return Promise.all(FILES.map(function(f) {
      return c.add(f).catch(function() {});
    }));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); }));
  }).then(function() { return clients.claim(); }));
});

self.addEventListener('fetch', function(e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) { return; }
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then(function(cached) {
      var net = fetch(req).then(function(res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function(c) { c.put(req.url.split('?')[0], copy); });
        }
        return res;
      }).catch(function() { return cached; });
      return cached || net;
    })
  );
});
