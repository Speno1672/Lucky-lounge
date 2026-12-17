/* Lucky Lounge offline support: keeps the app's files so it opens without internet. */
const CACHE = 'lucky-lounge-v1';
const FILES = [
  "./",
  "./app.css",
  "./assets/ball.png",
  "./assets/felt.png",
  "./assets/grain.png",
  "./assets/symbols/bar.svg",
  "./assets/symbols/bell.svg",
  "./assets/symbols/blue7.svg",
  "./assets/symbols/cherry.svg",
  "./assets/symbols/clover.svg",
  "./assets/symbols/coin.svg",
  "./assets/symbols/gem.svg",
  "./assets/symbols/goldbar.svg",
  "./assets/symbols/grapes.svg",
  "./assets/symbols/heart.svg",
  "./assets/symbols/orange.svg",
  "./assets/symbols/plum.svg",
  "./assets/symbols/red7.svg",
  "./assets/symbols/star.svg",
  "./assets/wheel.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./runtime.js",
  "./screens.js"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res && (res.ok || res.type === 'opaque') && /fonts\.(googleapis|gstatic)\.com/.test(e.request.url)) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
