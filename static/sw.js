/* ELP: caché ligera de recursos públicos del mismo origen. */
const CACHE = 'elp-offline-v3';
const PREFIX = 'elp-offline-';
const OFFLINE = '/offline.html';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([
    OFFLINE, '/img/elp-logo.svg', '/img/icon-192.png', '/manifest.webmanifest'
  ])));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

const cacheable = response => response.ok && response.type === 'basic' &&
  !/\b(?:no-store|private)\b/i.test(response.headers.get('cache-control') || '');

async function remember(request, response) {
  if (cacheable(response)) {
    try { await (await caches.open(CACHE)).put(request, response.clone()); } catch {}
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/') || url.pathname === '/sw.js') return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await remember(request, await fetch(request)); }
      catch { return (await caches.match(request)) || (await caches.match(OFFLINE)) || Response.error(); }
    })());
    return;
  }

  if (!['script', 'style', 'image', 'font'].includes(request.destination)) return;
  // Refresh mutable assets (e.g. logos); fingerprinted build assets remain cache-first.
  const fingerprinted = /[.-][a-f0-9]{8,}(?:\.[^/]+)+$/i.test(url.pathname);
  if (!fingerprinted) {
    event.respondWith((async () => {
      try { return await remember(request, await fetch(request)); }
      catch { return (await caches.match(request)) || Response.error(); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try { return await remember(request, await fetch(request)); }
    catch { return Response.error(); }
  })());
});
