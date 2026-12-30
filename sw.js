const CACHE_NAME = 'specvault-complete-v7';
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
