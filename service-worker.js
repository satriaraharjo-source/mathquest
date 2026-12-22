const C='mq-v1',F=['./','index.html','css/style.css','js/storage.js','js/data.js','js/game.js','js/learning.js','js/tutor.js','js/app.js','manifest.json','assets/icons/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x)).catch(()=>{});return r}).catch(()=>caches.match(e.request))));
