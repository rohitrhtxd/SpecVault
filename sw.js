const CACHE_NAME = 'specvault-offline-v6';
const OFFLINE_URL = '/SpecVault/index.html';
const ASSETS = [
  '/SpecVault/',
  '/SpecVault/index.html',
  '/SpecVault/app.js',
  '/SpecVault/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(OFFLINE_URL))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

self.addEventListener('sync', (event) => { event.waitUntil(Promise.resolve()); });
self.addEventListener('periodicsync', (event) => { event.waitUntil(Promise.resolve()); });
self.addEventListener('push', (event) => {
  event.waitUntil(self.registration.showNotification('SpecVault', { body: 'Updated!' }));
});
