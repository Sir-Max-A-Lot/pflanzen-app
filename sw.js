self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();caches.open('app').then(c=>c.put(r,k))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})))});
