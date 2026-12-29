const cache='avto-login-roadA-8e07e11',base=self.registration.scope;
const paths=['./','./app.js','./app.webmanifest','./apple.png','./192.png','./512.png','./apple.png?v=roadA','./192.png?v=roadA','./512.png?v=roadA','./road-a.png','./app.webmanifest?v=roadA'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{await (await caches.open(cache)).addAll(paths);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('avto-login-')&&k!==cache)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!paths.includes(e.request.url))return;
 e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok)return r}catch{}return (await caches.open(cache)).match(e.request).then(x=>x||Response.error())})())
})
