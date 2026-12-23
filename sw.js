const C='bus-v1';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const EXT=['https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Tajawal:wght@400;500;700;900&display=swap','https://unpkg.com/peerjs@1.5.2/dist/peerjs.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F);await Promise.allSettled(EXT.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))))}))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'})))});
