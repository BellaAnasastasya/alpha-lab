const CACHE='alpha-lab-full-core-v4';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('alpha-lab-')&&k!==CACHE&&k!=='alpha-lab-art-v1').map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===self.location.origin;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put('./index.html',res.clone());}return res;}).catch(()=>caches.match('./index.html')));return;}
if(r.destination==='image'||same){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(async res=>{if(res.ok||res.type==='opaque'){try{await(await caches.open(CACHE)).put(r,res.clone())}catch{}}return res})));}});
