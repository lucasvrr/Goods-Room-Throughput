// Offline support: serve the app from the cache, refresh the cache in the background.
// A new index.html shows on the next open after it has been fetched once.
// Bump CACHE only when this file or the list of files changes.
const CACHE = 'goodsroom-v2';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/gca-logo.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const cached = caches.match(req, { ignoreSearch: true });
  const network = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(cached.then(hit => hit || network.catch(() =>
    req.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
