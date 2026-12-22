const C='ros-3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','outfit.woff2','still.webm','logo.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range'))return;
 if(e.request.url.includes('kalender.json')){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('kalender.json',k))}return r}).catch(()=>caches.match('kalender.json')));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.mode==='navigate'){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request)))});
