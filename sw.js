const CACHE_NAME = 'specvault-final-v8';
const FILES_TO_CACHE = [
  '/SpecVault/',
  '/SpecVault/index.html',
  '/SpecVault/app.js',
  '/SpecVault/manifest.json',
  '/SpecVault/SpecVault%201%20Controller%20SV.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      return cachedResponse || fetch(event.request).catch(() => caches.match('/SpecVault/index.html'));
    })
  );
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-vault') event.waitUntil(Promise.resolve());
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'update-vault') event.waitUntil(Promise.resolve());
});

self.addEventListener('push', (event) => {
  event.waitUntil(
    self.registration.showNotification('SpecVault', { body: 'New games added!' })
  );
});
