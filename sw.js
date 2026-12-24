// Saves the app on the phone so it opens without a signal. Each time the app
// opens online it also fetches fresh copies of every file, which are used the
// next time.
const CACHE = 'cadence-timer';
const FILES = ['./', 'manifest.webmanifest', 'alien-180.png', 'alien-192.png', 'alien-512.png'];

async function refresh(file) {
  const response = await fetch(file, { cache: 'no-cache' });
  if (response.ok) await (await caches.open(CACHE)).put(file, response.clone());
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Drop files that older versions saved and this one no longer uses.
self.addEventListener('activate', event => {
  const wanted = FILES.map(file => new URL(file, location.href).href);
  event.waitUntil(
    caches.open(CACHE)
      .then(async cache => Promise.all(
        (await cache.keys()).filter(saved => !wanted.includes(saved.url)).map(saved => cache.delete(saved))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const opening = request.mode === 'navigate';
  if (opening) event.waitUntil(Promise.allSettled(FILES.map(refresh)));
  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(opening ? './' : request))
      .then(saved => saved || fetch(request))
  );
});
