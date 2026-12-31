// One self-contained page. Only its public HTML belongs in this cache.
const ROOT = self.registration.scope;
const INDEX = new URL('index.html', ROOT).href;
const CACHE = 'graduate-english:page:v1';

async function download() {
  const response = await fetch(ROOT, {cache: 'no-store', credentials: 'omit', redirect: 'error'});
  if (response.status !== 200 || !response.headers.get('Content-Type')?.includes('text/html')) {
    throw new Error('Page unavailable');
  }
  const body = await response.clone().text();
  if (!body.includes('name="graduate-english-page"') || !body.trimEnd().endsWith('</html>')) {
    throw new Error('Incomplete page');
  }
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const page = await download();
    const cache = await caches.open(CACHE);
    await cache.put(ROOT, page);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.mode !== 'navigate' || request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  if (url.href !== ROOT && url.href !== INDEX) return;

  const saved = caches.open(CACHE).then(cache => cache.match(ROOT)).catch(() => null);
  // Keep the previous complete page until the replacement has been validated.
  const network = download();
  const update = network.then(async page => {
    const copy = page.clone();
    const cache = await caches.open(CACHE);
    await cache.put(ROOT, copy);
  });
  event.waitUntil(update.catch(() => {}));
  event.respondWith((async () => {
    let timer;
    try {
      const slow = new Promise(resolve => {
        timer = setTimeout(() => resolve(null), 4500);
      });
      const first = await Promise.race([network.catch(() => null), slow]);
      if (first) return first;
      const previous = await saved;
      if (previous) return previous;
      return await network;
    } catch {
      return new Response('当前无法加载练习，且没有可用的离线副本。请联网后刷新。', {
        status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}
      });
    } finally {
      clearTimeout(timer);
    }
  })());
});
