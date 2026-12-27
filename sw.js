// Netz zuerst, ohne Internet die letzte Version
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.startsWith('/api/')||!(u.origin===location.origin||/fonts\.g(oogleapis|static)\.com$/.test(u.host)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('fit').then(k=>k.put(e.request,c)))}return r}).catch(async()=>(await caches.match(e.request))||(e.request.mode==='navigate'?caches.match(self.registration.scope):null)||Response.error()))});
