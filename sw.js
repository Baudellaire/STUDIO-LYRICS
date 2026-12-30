// Réseau d'abord (pour recevoir les mises à jour), cache en secours (hors ligne)
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('studio').then(c=>c.addAll(['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const k=r.clone();caches.open('studio').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
