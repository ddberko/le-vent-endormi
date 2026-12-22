// Service worker : met le jeu en cache pour le rejouer hors-ligne (écran d'accueil de l'iPhone).
// La liste __FILES__ et la version __VERSION__ sont injectées par tools/build.cjs.
const VERSION = "6a934b2103";
const FILES = ["./","./index.html","./game.js","./manifest.webmanifest","./assets/fonts/LICENCE-yuji-syuku.txt","./assets/fonts/alegreya-latin-400-italic.woff2","./assets/fonts/alegreya-latin-400-normal.woff2","./assets/fonts/alegreya-latin-500-normal.woff2","./assets/fonts/alegreya-latin-700-normal.woff2","./assets/fonts/caveat-latin-400-normal.woff2","./assets/fonts/caveat-latin-700-normal.woff2","./assets/fonts/cormorant-garamond-latin-500-italic.woff2","./assets/fonts/cormorant-garamond-latin-600-italic.woff2","./assets/fonts/cormorant-garamond-latin-600-normal.woff2","./assets/fonts/yuji-syuku-wa.woff2","./assets/icons/icon-180.png","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./src/ui/arc.css","./src/ui/endurance.css","./src/ui/fluidite.css","./src/ui/recolte.css","./src/ui/ui.css"];
const CACHE = 'vent-endormi-' + VERSION;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('vent-endormi-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }))
  );
});
