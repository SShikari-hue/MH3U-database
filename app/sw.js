// Cache-first service worker: after the first visit the app works with no connection.
const CACHE = 'mh3u-db-fa0d5c7b36';
const FILES = ["./","./index.html","./style.css","./setsearch.js","./app.js","./charms3u.js","./data.js","./icon-v2.svg","./manifest.webmanifest","./icons/apple-touch-icon-v2.png","./icons/icon-192-v2.png","./icons/icon-512-v2.png","./icons/maskable-192-v2.png","./icons/maskable-512-v2.png"];
// cache: 'reload' skips the browser's HTTP cache (GitHub Pages lets it keep files 10 minutes), so a new version never
// stores the previous app.js or data.js
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // pages opened from the home screen or a shortcut may carry a query or a hash: answer them with the cached app
  const nav = e.request.mode === 'navigate';
  e.respondWith(caches.match(e.request, { ignoreSearch: nav }).then(r => r || (nav ? caches.match('./index.html') : null)).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
