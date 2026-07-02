const CACHE_NAME = 'registro-de-obra-v0-0-v04-botao-salvar-android';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-tn3f-original-192-v02.png',
  './icon-tn3f-original-512-v02.png',
  './logo-tn3f-original-v02.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
