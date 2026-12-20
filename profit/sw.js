// Keep all caches scoped to this calculator, separate from other GitHub Pages apps.
const base = new URL('./',self.location.href);
const prefix = 'profit-app:' + base.pathname + ':';
const version = prefix + '3b3aafd62b667b94';
const files = ["index.html", "cost-tool.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "maskable-512.png"];
const urls = files.map(file => new URL(file,base).href);
const home = new URL('index.html',base).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(urls.map(url => new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== version);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== base.origin) return;
  url.search = '';
  url.hash = '';
  const key = url.href === base.href ? home : url.href;
  if (!urls.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const cached = await cache.match(key);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && !response.redirected) await cache.put(key,response.clone()).catch(() => {});
    return response;
  })());
});
