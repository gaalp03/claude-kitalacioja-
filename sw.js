// Offline működés: az app összes fájlja a gyorsítótárból indul.
// A VERSION a fájlok tartalmából készül: módosítás után `npm run sw`.
const VERSION = '0121e57308ea';
const FILES = [
  './',
  'manifest.webmanifest',
  'css/app.css',
  'js/app.js', 'js/charts.js', 'js/figure.js', 'js/logic.js', 'js/progress.js', 'js/settings.js',
  'js/sound.js', 'js/store.js', 'js/today.js', 'js/ui.js', 'js/workout.js',
  'vendor/preact-htm.js',
  'fonts/archivo-latin.woff2', 'fonts/archivo-latin-ext.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
];
const PREFIX = 'rutin30-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c =>
    c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))));
});
