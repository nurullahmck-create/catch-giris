var K='catch-giris-v1',D=['./','index.html','manifest.webmanifest','ikon-192.png','ikon-512.png','apple-touch-icon.png','catch-beyaz.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(K).then(function(c){return c.addAll(D)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(a){return Promise.all(a.filter(function(k){return k!==K}).map(function(k){return caches.delete(k)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(K).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}))});
