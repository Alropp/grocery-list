// Newest version when online, saved copy when the store has no signal.
const C="grocery-3",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("grocery-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const saved=()=>caches.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  const slow=new Promise(r=>setTimeout(r,3000)).then(saved);
  e.respondWith(Promise.race([net,slow.then(r=>r||net)]).catch(async()=>(await saved())||Response.error()))});
