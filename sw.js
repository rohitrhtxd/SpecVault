importScripts('https://googleapis.com');

const CACHE = "specvault-offline-v4";
const offlineFallbackPage = "/SpecVault/index.html";

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener('install', async (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(offlineFallbackPage))
  );
});

if (workbox.navigationPreload.isSupported()) {
  workbox.navigationPreload.enable();
}

workbox.routing.registerRoute(
  new RegExp('/*'),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: CACHE
  })
);

self.addEventListener('sync', (e) => { if (e.tag === 'sync') e.waitUntil(Promise.resolve()); });
self.addEventListener('periodicsync', (e) => { if (e.tag === 'psync') e.waitUntil(Promise.resolve()); });
self.addEventListener('push', (e) => { e.waitUntil(self.registration.showNotification('SpecVault', { body: 'Ready!' })); });
