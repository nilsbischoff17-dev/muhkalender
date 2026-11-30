const C='keyfacts-1796052106';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
const n=await fetch(r,{cache:'no-cache',signal:ctl.signal});clearTimeout(t);if(n&&n.ok)c.put(r,n.clone());return n}
catch(x){const m=await c.match(r,{ignoreSearch:true})||await c.match('index.html')||await c.match('./');if(m)return m;throw x}})())});
