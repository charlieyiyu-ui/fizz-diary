const CACHE_NAME = 'gym-log-v41';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=41',
  './app.js?v=41',
  './assets/splash-bg.webp',
  './assets/tarot-chest.webp',
  './assets/tarot-back.webp',
  './assets/tarot-shoulder.webp',
  './assets/tarot-arms.webp',
  './assets/tarot-legs.webp',
  './fizz-script.ttf',
  './brand-evo.woff2',
  './brand-diary.woff2',
  './trebuc.woff2',
  './trebuc-bold.woff2',
  './dream-han-w9.woff2',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
