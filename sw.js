const CACHE_PREFIX = 'seti-faq-';
const CACHE_NAME = CACHE_PREFIX + 'v11';
const LOCAL_ASSETS = [
  './', './index.html', './randomizer.html', './solar-system.html',
  './manifest.json', './icon-192.png', './icon-512.png',
  './shared.js', './faq.js', './randomizer.js', './solar-system.js',
  './data/faq.json',
  './assets/solar/sun-cutout.png',
  './assets/solar/wheel1-cutout.png',
  './assets/solar/wheel2-cutout.png',
  './assets/solar/wheel3-cutout.png',
  './assets/solar/wheel4-cutout.png'
];

function faqDataKey() {
  return new URL('./data/faq.json', self.registration.scope).href;
}

// Cache only this app's resources, excluding tracking and non-GET requests.
function cacheKey(request) {
  if (request.method !== 'GET') return null;
  const url = new URL(request.url);
  url.searchParams.delete('_cb');
  url.searchParams.delete('_t');
  url.searchParams.sort();
  const href = url.href;
  const allowed = LOCAL_ASSETS.map(path => {
    const resource = new URL(path, self.registration.scope);
    resource.searchParams.sort();
    return resource.href;
  });
  return allowed.includes(href) ? href : null;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(LOCAL_ASSETS.map(path => cache.add(path)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function markDataSource(response, key, source) {
  if (key !== faqDataKey() || !response.ok) return response;
  const headers = new Headers(response.headers);
  headers.set('X-SETI-Data-Source', source);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function networkFirst(request, key) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  let response;
  try {
    response = await fetch(request, { cache: 'no-store', signal: controller.signal });
    if (response.ok) {
      // Storage failure must not discard a successful network response.
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, response.clone());
      } catch (error) {}
      return markDataSource(response, key, 'network');
    }
  } catch (error) {
    // Offline or timed out: try the last successful response below.
  } finally {
    clearTimeout(timer);
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(key);
    if (cached) return markDataSource(cached, key, 'cache');
  } catch (error) {}
  return response || Response.error();
}

self.addEventListener('fetch', event => {
  const key = cacheKey(event.request);
  if (key) event.respondWith(networkFirst(event.request, key));
});
