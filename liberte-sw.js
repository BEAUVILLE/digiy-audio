const cache='digiy-liberte-20261212-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.add('/index.html'))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.mode==='navigate'&&u.origin===location.origin&&['/','/index.html'].includes(u.pathname))
 e.respondWith(fetch(e.request).catch(()=>caches.open(cache).then(c=>c.match('/index.html'))));
});
