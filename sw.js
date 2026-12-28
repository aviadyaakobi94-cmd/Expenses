const V='exp-4',FILES=['./','index.html','app.css','app.js','manifest.webmanifest','icon-180.png','icon-512.png','rubik-hebrew-wght-normal.woff2','rubik-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// קודם מהטלפון, כדי שהאפליקציה תיפתח מיד וגם בלי קליטה. ברקע מביאים גרסה חדשה לפעם הבאה.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('index.html'):null);const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
