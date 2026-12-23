const CACHE_NAME = 'hollow-pines-v15-29';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
const OPTIONAL_ASSETS = [
  './bayou-theme.mp3?v=1500',
  './amb_forest.mp3?v=1560',
  './amb_marsh.mp3?v=1560',
  './amb_indoor_wood.mp3?v=1560',
  './amb_diner.mp3?v=1560',
  './amb_mill.mp3?v=1560',
  './scare_twig.mp3?v=1520',
  './scare_creak.mp3?v=1520',
  './scare_rustle.mp3?v=1520',
  './scare_distant_call.mp3?v=1520',
  './prop_paper.mp3?v=1550',
  './prop_glass.mp3?v=1550',
  './prop_wood.mp3?v=1550',
  './prop_metal.mp3?v=1550',
  './prop_latch.mp3?v=1550',
  './prop_camera.mp3?v=1550',
  './prop_laptop_open.mp3?v=1550',
  './splash_horror.mp3?v=1540',
  './intro_c1.mp3?v=1500',
  './intro_c2.mp3?v=1500',
  './intro_c3.mp3?v=1500',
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
  './end_c1_other.mp3?v=15170',
  './end_c1_collapsed.mp3?v=15210',
  './vc_c1_hal_boots_r.mp3?v=15280',
  './vc_c1_hal_disp_r.mp3?v=15280',
  './vc_c1_hal_uv_r.mp3?v=15280',
  './vc_c1_hal_press.mp3?v=15280',
  './vc_c1_hal_soft.mp3?v=15280',
  './vc_c1_art_uv_r.mp3?v=15280',
  './vc_c1_art_vid_r.mp3?v=15280',
  './vc_c1_mar_1998_r.mp3?v=15280',
  './end_c1_hoax.mp3?v=15170',
  './vc_c2_dale_open.mp3?v=15180',
  './vc_c2_nora_open.mp3?v=15180',
  './vc_c2_owen_open.mp3?v=15180',
  './vc_c3_earl_open.mp3?v=15180',
  './vc_c3_clara_open.mp3?v=15180',
  './vc_c3_rick_open.mp3?v=15180',
  './vc_c2_dale_press.mp3?v=15190',
  './vc_c2_dale_soft.mp3?v=15190',
  './vc_c2_dale_register.mp3?v=15190',
  './vc_c2_dale_gate.mp3?v=15190',
  './vc_c2_dale_vid.mp3?v=15190',
  './vc_c2_dale_def.mp3?v=15190',
  './vc_c2_nora_press.mp3?v=15190',
  './vc_c2_nora_soft.mp3?v=15190',
  './vc_c2_nora_tackle.mp3?v=15190',
  './vc_c2_nora_lights.mp3?v=15190',
  './vc_c2_nora_def.mp3?v=15190',
  './vc_c2_owen_press.mp3?v=15190',
  './vc_c2_owen_soft.mp3?v=15190',
  './vc_c2_owen_uvsap.mp3?v=15190',
  './vc_c2_owen_uvhand.mp3?v=15190',
  './vc_c2_owen_def.mp3?v=15190',
  './vc_c3_earl_press.mp3?v=15190',
  './vc_c3_earl_soft.mp3?v=15190',
  './vc_c3_earl_1976.mp3?v=15190',
  './vc_c3_earl_mouth.mp3?v=15190',
  './vc_c3_earl_def.mp3?v=15190',
  './vc_c3_clara_press.mp3?v=15190',
  './vc_c3_clara_soft.mp3?v=15190',
  './vc_c3_clara_reel.mp3?v=15190',
  './vc_c3_clara_uvsym.mp3?v=15190',
  './vc_c3_clara_def.mp3?v=15190',
  './vc_c3_rick_press.mp3?v=15190',
  './vc_c3_rick_soft.mp3?v=15190',
  './vc_c3_rick_saw.mp3?v=15190',
  './vc_c3_rick_vid.mp3?v=15190',
  './vc_c3_rick_def.mp3?v=15190',
  './end_c1_true.mp3?v=15170'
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
  const req = event.request;
  const url = new URL(req.url);
  const isHTML = req.mode === 'navigate'
    || (req.headers.get('accept') || '').includes('text/html')
    || url.pathname.endsWith('/')
    || url.pathname.endsWith('.html');

  // NETWORK-FIRST for HTML / navigation so Edge Android ALWAYS fetches latest build when online!
  if (isHTML) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static media/audio/icons
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
