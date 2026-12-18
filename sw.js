/* Lucky Lounge offline support: keeps the app's files so it opens without internet.
   When online it always fetches the newest files first, so updates show up straight away. */
const CACHE = 'lucky-lounge-4cfccafdf0';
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
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    // newest copy when online, saved copy when offline
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' }).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      }))
    );
  }
});
