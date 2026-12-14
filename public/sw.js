const CACHE_NAME = 'nexus-hub-corporate-v1';
const OFFLINE_URL = '/offline';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.add(OFFLINE_URL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('nexus-hub-corporate-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Only provide an offline document fallback for public-site navigations.
  // App, login, API, and other dynamic requests remain network-only.
  if (request.mode === 'navigate') {
    if (
      url.pathname === '/dashboard' ||
      url.pathname.startsWith('/dashboard/') ||
      url.pathname === '/login' ||
      url.pathname.startsWith('/login/') ||
      url.pathname.startsWith('/api/')
    ) {
      return;
    }

    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(OFFLINE_URL)) || Response.error();
      })
    );
  }
});
