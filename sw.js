// Keeps the whole app on the device so it opens with no internet. Change V whenever any file changes.
const V='recipes-v5',FILES=['./','index.html','app.css','pantry.js','art.js','core.js','recipes.js','app.js','manifest.webmanifest','icon-180.png','icon-512.png','gabarito-latin-wght-normal.woff2','figtree-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
