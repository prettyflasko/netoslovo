// Меняешь файлы игры: увеличь номер, и телефоны скачают новую версию
const C='netoslovo-v2',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/unbounded-cyrillic-700-normal.woff2", "fonts/unbounded-latin-700-normal.woff2", "fonts/unbounded-cyrillic-900-normal.woff2", "fonts/unbounded-latin-900-normal.woff2", "fonts/onest-cyrillic-400-normal.woff2", "fonts/onest-latin-400-normal.woff2", "fonts/onest-cyrillic-600-normal.woff2", "fonts/onest-latin-600-normal.woff2", "fonts/onest-cyrillic-700-normal.woff2", "fonts/onest-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('netoslovo-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(c=>(r.mode=='navigate'?c.match('./'):c.match(r)).then(m=>m||fetch(r))))});
