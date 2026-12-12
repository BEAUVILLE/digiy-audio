// Retrait de LIBERTÉ. Préserver les articles et les MP3 personnels.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('digiy-liberte-'))await caches.delete(k);
 await self.registration.unregister();
})()));
