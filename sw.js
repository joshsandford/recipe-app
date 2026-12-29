// Keeps the whole app on the device so it opens with no internet. This file no longer needs changing:
// each time the app opens online it fetches index.html again and keeps the newer copy for next time.
const V='recipes-one',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png','gabarito-latin-wght-normal.woff2','figtree-latin-wght-normal.woff2'];
const fresh=u=>fetch(new Request(u,{cache:'no-cache'}));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function page(e){const c=await caches.open(V),old=await c.match('./');
 const get=fresh('./').then(async r=>{if(!r.ok)return r;const was=old&&await old.clone().text(),now=await r.clone().text();await c.put('./',r.clone());
  if(was&&was!==now)setTimeout(async()=>{for(const w of await self.clients.matchAll())w.postMessage('updated')},2500);return r});
 if(old){e.waitUntil(get.then(()=>new Promise(r=>setTimeout(r,3000))).catch(()=>{}));return old.clone()}return get}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(page(e));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
