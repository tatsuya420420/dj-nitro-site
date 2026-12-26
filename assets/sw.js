/* DJ Nitro service worker.
   Lives under assets/, so by default its scope is assets/ only.
   The page tries to register it with the site-root scope; that works
   when the host sends "Service-Worker-Allowed: /" for this file
   (on Vercel: a headers entry for /assets/sw.js in vercel.json),
   and falls back to the default scope otherwise. */
var CACHE = 'dj-nitro-pwa-v1';
var CORE = [
  '../',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
  'hero.webp',
  'poster-paripi.jpg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(url).catch(function () { /* one miss must not block install */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  // The page's auto-update check fetches with cache:'no-store';
  // never answer that from cache or updates would be missed.
  if (req.cache === 'no-store' || req.cache === 'reload') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // Network first so a new deploy shows immediately; cache is
    // only the offline fallback.
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put('../', copy); });
        return res;
      }).catch(function () {
        return caches.match('../', { ignoreSearch: true });
      })
    );
    return;
  }

  // Images and other same-origin files: serve cache fast, refresh behind it.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
