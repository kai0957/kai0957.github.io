/* 玄樞雅集 service worker：快取首頁與主要工具頁，離線可開 */
const CACHE = 'onworks-v1';
const CORE = [
  './', './index.html', './manifest.json',
  './mystic_workbench.html', './divination_oracle.html',
  './life_numerology.html', './onomancy.html', './number_analyzer.html',
  './mbti_64.html', './constitution_meridian.html',
  './ear_acupoints.html', './foot_acupoints.html',
  './dream.html', './solar_terms.html',
  './assets/site-common.css', './assets/beast-dragon.jpg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
  );
});
