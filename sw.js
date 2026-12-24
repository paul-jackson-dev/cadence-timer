// Saves the app on the phone so it opens without a signal. Each time the app
// opens online it also fetches a fresh copy, which is used the next time.
const CACHE = 'cadence-timer';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const key = request.mode === 'navigate' ? './' : request.url;

  const fresh = fetch(request.url, { cache: 'no-cache' }).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith(
    caches.open(CACHE).then(cache => cache.match(key)).then(saved => saved || fresh)
  );
});
