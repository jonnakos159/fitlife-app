const CACHE_NAME = 'fitlife-pro-v2';
const ASSETS = ['/fitlife-app/', '/fitlife-app/index.html', '/fitlife-app/manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
