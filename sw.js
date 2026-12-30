const CACHE_NAME = 'specvault-cache-v3';
const URLS_TO_CACHE = ['/SpecVault/', '/SpecVault/index.html', '/SpecVault/app.js'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(URLS_TO_CACHE)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request).catch(() => caches.match('/SpecVault/index.html')))
  );
});

self.addEventListener('sync', (e) => {
  if (e.tag === 'sync-games') e.waitUntil(Promise.resolve());
});

self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'update-games') e.waitUntil(Promise.resolve());
});

self.addEventListener('push', (e) => {
  const title = 'SpecVault Update';
  e.waitUntil(self.registration.showNotification(title, { body: 'New game specs available!' }));
});
