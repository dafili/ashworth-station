const CACHE='zs2d-v1';
self.addEventListener('install',()=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==location.origin) return;
  e.respondWith(
    fetch(req).then(res=>{
      if(res&&res.ok){ const copy=res.clone(); caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{}); }
      return res;
    }).catch(()=>caches.match(req).then(hit=>hit||new Response('离线中，请连上网络后再试。',{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}})))
  );
});
