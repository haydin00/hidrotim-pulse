const C='pulse-v7',F=['./','index.html','app.js','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png','img/machine-cut.webp','img/furnace-cut.webp','img/srf-fans.webp','img/srf-lube.webp','img/srf-panel.webp','img/srf-plate.webp','img/hd-feed.webp','img/hd-cover.webp','img/hd-panel.webp','img/hd-chute.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
