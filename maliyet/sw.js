var C='hidrotim-maliyet-m2';
var F=['./','index.html','style.css','app.js','manifest.json','icons/icon-192.png','icons/icon-512.png','js/data.js','js/calc.js','js/i18n.js','js/i18n2.js','js/i18n3.js','js/i18n4.js','js/art.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x.indexOf('hidrotim-maliyet-m')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return n}).catch(function(){return caches.match('index.html')})}))});
