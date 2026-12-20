const prefix = 'qingji-shell:' + new URL(self.registration.scope).pathname + ':'
const version = prefix + '1'
const files = ['./','./index.html','./app.js','./app.css','./mark.svg','./manifest.webmanifest','./apple.png','./icon-192.png','./icon-512.png']
const paths = new Set(files.map(x=>new URL(x,self.registration.scope).pathname))
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(version)
  await Promise.all(files.map(async url=>{
    const res = await fetch(url,{cache:'reload',redirect:'error'})
    if (!res.ok) throw Error('未能缓存应用')
    if ((url==='./'||url==='./index.html') && !(await res.clone().text()).includes('晴记 · 日常记录')) throw Error('应用页面未完整加载')
    await cache.put(url,res)
  }))
  await self.skipWaiting()
})()))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
  for (const k of await caches.keys()) if(k.startsWith(prefix) && k!==version) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url)
  if(e.request.method!=='GET'||u.origin!==location.origin||!paths.has(u.pathname))return
  u.search=''
  e.respondWith((async()=>{
    try { return await fetch(e.request) }
    catch { return (await (await caches.open(version)).match(u.href))||Response.error() }
  })())
})
