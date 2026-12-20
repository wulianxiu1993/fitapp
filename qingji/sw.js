const prefix = 'qingji-shell:' + new URL(self.registration.scope).pathname + ':'
const version = prefix + '4'
const root = self.registration.scope
const app = new URL('mobile.html',root).href
const routes = new Set(['','index.html','mobile.html'].map(p=>new URL(p,root).href))
const assets = new Set(['mark.svg','manifest.webmanifest','apple.png','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href))
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(version)
  const res = await fetch(app,{cache:'no-store',redirect:'error'})
  if (!res.ok || !(await res.clone().text()).includes('<!--qingji-complete-v4-->')) throw Error('未能获取完整页面')
  await cache.put(app,res)
  await self.skipWaiting()
})()))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
  await self.clients.claim()
  for (const k of await caches.keys()) if(k.startsWith(prefix) && k!==version) await caches.delete(k)
  const cache = await caches.open(version)
  await Promise.allSettled([...assets].map(async url=>{
    const res=await fetch(url,{cache:'no-cache',redirect:'error'})
    if(res.ok && !res.headers.get('content-type')?.includes('text/html'))await cache.put(url,res)
  }))
})()))
self.addEventListener('message', e=>{
 if(e.data!=='offline-status'||!e.ports[0])return
 e.waitUntil((async()=>{
   if(await (await caches.open(version)).match(app))e.ports[0].postMessage('ready')
 })())
})
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url)
  if(e.request.method!=='GET'||u.origin!==location.origin)return
  u.search=''
  const main=routes.has(u.href)
  if(!main&&!assets.has(u.href))return
  e.respondWith((async()=>{
    const cache=await caches.open(version)
    const cached=await cache.match(main?app:u.href)
    if(cached)return cached
    if(!main)return fetch(e.request)
    const res=await fetch(app,{cache:'no-store',redirect:'error'})
    if(res.ok && (await res.clone().text()).includes('<!--qingji-complete-v4-->')){
      await cache.put(app,res.clone()).catch(()=>{})
      return res
    }
    return fetch(e.request)
  })())
})
