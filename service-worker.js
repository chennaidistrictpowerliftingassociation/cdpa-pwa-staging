const CACHE_NAME = 'cdpa-pwa-v2';
const BASE_URL = new URL('./', self.registration.scope);
const APP_SHELL = [
  new URL('./', BASE_URL).toString(),
  new URL('./index.html', BASE_URL).toString(),
  new URL('./manifest.webmanifest', BASE_URL).toString(),
  new URL('./icon-192.png', BASE_URL).toString(),
  new URL('./icon-512.png', BASE_URL).toString(),
  new URL('./icon-maskable-512.png', BASE_URL).toString()
];
const PRIVATE_OR_API_PREFIXES = ['/rest/v1/', '/auth/v1/', '/functions/v1/', '/storage/v1/', '/realtime/v1/', '/rpc/'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('cdpa-pwa-') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (PRIVATE_OR_API_PREFIXES.some(p => url.pathname.startsWith(p))) return;
  const basePath = new URL(BASE_URL).pathname;
  if (!url.pathname.startsWith(basePath)) return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(new URL('./index.html', BASE_URL).toString(), fresh.clone());
        }
        return fresh;
      } catch (_) {
        return (await caches.match(new URL('./index.html', BASE_URL).toString())) || (await caches.match(new URL('./', BASE_URL).toString())) || Response.error();
      }
    })());
    return;
  }
  if (url.pathname.startsWith(basePath) && (url.pathname.endsWith('.png') || url.pathname.endsWith('.webmanifest'))) {
    event.respondWith((async () => (await caches.match(req)) || fetch(req))());
  }
});
