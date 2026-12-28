const C='fellbande-01dabd40';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fellbande-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Seite: Netz zuerst (Updates kommen an), Bilder: Speicher zuerst
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;if(new URL(r.url).pathname.endsWith('version.json'))return;const net=()=>(r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return a});
  e.respondWith(r.mode==='navigate'?net().catch(()=>caches.match(r)):caches.open(C).then(c=>c.match(r)).then(m=>m||net()))});
