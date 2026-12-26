const CACHE='iron-atlas-independent-v16b';
const shell=['./','./index.html','./play.html','./manifest.webmanifest','./play.icon.png','./icon192.png','./style.css','./app.js','./play.js','./fflate.js','./play.audio.worklet.js','./play.audio.position.worklet.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const file of shell){try{const req=new Request(new URL(file,self.registration.scope),{cache:'reload'});const res=await fetch(req);if(res.ok&&!res.redirected)await cache.put(req,res)}catch{}}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('iron-atlas-independent-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(url.origin!==location.origin||!url.href.startsWith(self.registration.scope)||req.method!=='GET'||req.headers.has('range'))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode!=='navigate'){
   const cached=await cache.match(req);
   if(cached&&!cached.redirected)return cached;
  }
  try{
   const response=await fetch(req);
   if(response.ok&&!response.redirected)await cache.put(req,response.clone()).catch(()=>{});
   return response;
  }catch(err){
   const cached=await cache.match(req);
   if(cached&&!cached.redirected)return cached;
   if(req.mode==='navigate'){
    const fallback=await cache.match(new URL(url.pathname.endsWith('play.html')?'play.html':'index.html',self.registration.scope));
    if(fallback&&!fallback.redirected)return fallback;
   }
   throw err;
  }
 })());
});
