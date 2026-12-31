const CACHE = 'art-glossary-2027-01-01-v5-r2';
const ASSETS = ['./', './index.html', './style.css', './data.js', './app.js', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
const scope = new URL('./', self.location.href);
const appUrls = new Set(ASSETS.map(x => new URL(x, scope).pathname));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('art-glossary-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (req.mode === 'navigate' || appUrls.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req, {cache: 'no-store'});
        if (!response.ok) throw new Error('Network response not OK');
        if (appUrls.has(url.pathname) || req.mode === 'navigate') await cache.put(req, response.clone());
        return response;
      } catch {
        const cached = await cache.match(req, {ignoreSearch:true});
        if (cached) return cached;
        if (req.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
        return Response.error();
      }
    })());
  }
});
