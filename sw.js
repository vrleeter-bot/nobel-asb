// Офлайн-оболочка прототипа: кэшируем файлы приложения, данные всё равно идут с сервера
const C='nobel-asb-v12', F=['./','./index.html','./objects.js','./plans/parkingm2.jpg','./plans/parkingm1.jpg','./plans/parkingp1.jpg','./plans/floor1.jpg','./manifest.webmanifest','./static/favicon.svg','./static/logo.svg','./static/logo-white.svg','./static/icon-192.png','./static/icon-512.png','./static/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
