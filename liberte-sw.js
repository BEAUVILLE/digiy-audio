const cache='digiy-liberte-site-1212a', worker='/liberte-tts.js?v=1212a';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['/index.html',worker]))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(u.origin!==location.origin||r.method!=='GET')return;
 let file=r.mode==='navigate'&&['/','/index.html'].includes(u.pathname)?'/index.html':u.pathname+u.search===worker?worker:null;
 if(file)e.respondWith(fetch(r).then(res=>{if(!res.ok)throw Error();return res}).catch(()=>caches.open(cache).then(c=>c.match(file))));
});
