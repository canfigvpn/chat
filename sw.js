const CACHE_NAME="room-shell-v2";
const CORE=["./","./index.html","./styles/app.css","./manifest.webmanifest","./src/main.js","./src/runtime.js","./src/register-sw.js","./src/modules/room.js","./src/modules/player.js","./src/modules/chat.js","./src/modules/voice.js","./src/modules/files.js","./src/modules/settings.js","./vendor/peerjs.min.js","./vendor/hls.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request)));});
