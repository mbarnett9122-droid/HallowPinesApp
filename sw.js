const CACHE_NAME = 'hollow-pines-v11-6';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
const OPTIONAL_ASSETS = [
  './bayou-theme.mp3',
  './intro_c1.mp3',
  './intro_c2.mp3',
  './intro_c3.mp3',
  './briefing-case1.mp3',
  './briefing-case2.mp3',
  './briefing-case3.mp3',
  './end_c3_other.mp3',
  './v112_arthur_extra.mp3',
  './v112_marge_extra.mp3',
  './v112_hal_extra.mp3',
  './end_c3_hoax.mp3',
  './end_c3_true.mp3',
  './end_c2_other.mp3',
  './end_c2_hoax.mp3',
  './end_c2_true.mp3',
  './end_c1_other.mp3',
  './end_c1_hoax.mp3',
  './end_c1_true.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      await Promise.all(OPTIONAL_ASSETS.map((url) =>
        fetch(url).then((res) => (res.ok ? cache.put(url, res) : null)).catch(() => null)
      ));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
