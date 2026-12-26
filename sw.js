/* 第二次打开直接用本机缓存;页面后台更新 */
const C='nyc',V='bec12406';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  if(/\/a\/[^/]+$/.test(u.pathname))e.respondWith(caches.open(C).then(c=>c.match(u.pathname).then(m=>m||fetch(r).then(x=>{if(x.ok&&x.status===200)c.put(u.pathname,x.clone());return x}))));
  else if(r.mode==='navigate'){const k=new URL('./',location).pathname,n=fetch(r).then(x=>{if(x.ok){const y=x.clone();return caches.open(C).then(c=>c.put(k,y)).then(()=>x)}return x});
    e.respondWith(caches.open(C).then(c=>c.match(k)).then(m=>{if(m){e.waitUntil(n.catch(()=>{}));return m}return n}))}});
