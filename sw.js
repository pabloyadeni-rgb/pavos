// Abre siempre desde el celular y busca la versión nueva por detrás. Al cambiar la app, sube el número.
const C='pavos-v2',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','f/anton.woff2','f/archivo.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pavos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const red=fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.waitUntil(red.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||red));});
