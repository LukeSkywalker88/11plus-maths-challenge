const CACHE = 'maths-release-1-5-0';
const FILES = ['./','./index.html','./questions.js?v=150','./app.js?v=150','./quest.css?v=150','./manifest.json','./icon.svg'];
const urls = new Set(FILES.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map(url => new Request(url, {cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('maths-release-') && k!==CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method!=='GET' || !req.url.startsWith(self.registration.scope))return;
  if(!urls.has(req.url) && req.mode!=='navigate')return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req,{cache:'no-cache'});
      if(res.ok) {
        if(urls.has(req.url))await eventualPut(cache,req,res.clone());
        return res;
      }
      return (await cache.match(req)) || res;
    }catch {
      return (await cache.match(req)) || (req.mode==='navigate' && await cache.match('./index.html')) || Response.error();
    }
  })());
});
async function eventualPut(cache,req,res){
  try {await cache.put(req,res)} catch { /* Keep serving a valid online response if the device has no room. */ }
}
