const CACHE_NAME = 'specvault-v5';
const PRECACHE_URLS = [
  '/SpecVault/',
  '/SpecVault/index.html',
  '/SpecVault/app.js',
  '/SpecVault/manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networked = fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => cached);
      return cached || networked;
    })
  );
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-vault') event.waitUntil(Promise.resolve());
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'periodic-vault') event.waitUntil(Promise.resolve());
});

self.addEventListener('push', (event) => {
  event.waitUntil(
    self.registration.showNotification('SpecVault', { body: 'Game database updated!' })
  );
});
