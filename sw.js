// newest page from the network; the big game data is kept on the device, so later starts are quick
const C='tearmark-4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tearmark-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  const keep=res=>{if(res.status===200){const copy=res.clone();caches.open(C).then(async c=>{if(u.search)for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(r,copy)})}return res};
  // assets.js?v=... changes its address whenever it changes, so a saved copy is always right
  if(u.pathname.endsWith('/assets.js')&&u.search){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)));return}
  e.respondWith(fetch(r,{cache:'no-cache'}).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
