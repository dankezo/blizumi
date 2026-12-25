
const prefix='blizumi-pages-',cacheName=prefix+'58215154a73029',core=["app.webmanifest","art/1.png","art/2.png","art/3.png","art/4.png","art/5.png","art/6.png","art/7.png","art/book.png","art/crown.png","art/hero.png","art/trophy.png","assets/baloo-2-latin-800-normal-B8BXfZF7.woff","assets/baloo-2-latin-800-normal-BbF3Etk1.woff2","assets/baloo-2-vietnamese-800-normal-ConLnEgt.woff2","assets/baloo-2-vietnamese-800-normal-GQACmpuv.woff","assets/blockWave-CYP-JeXq.js","assets/esm-Bxfgm5bt.js","assets/index-C1cHjptF.js","assets/index-CtAbVuTz.css","assets/nunito-latin-800-normal-D-J0wlBY.woff","assets/nunito-latin-800-normal-Dz8SOQK_.woff2","assets/nunito-vietnamese-800-normal-D_CZYdm9.woff2","assets/nunito-vietnamese-800-normal-Dz0hZPb5.woff","assets/overview-BNQk86fx.js","assets/pyramidView-DCZcukPp.js","assets/shellView-Bx3qppm5.js","assets/social-DLVs6epP.js","assets/three.module-BxSb6fLV.js","assets/web-BCGNY-8Y.js","assets/web-Cg4ODz8r.js","assets/web-OxnR9Xdq.js","assets/web-qxjMASjx.js","blizumi.svg","icon.png","index.html","sky.webp"]
const root=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 await c.addAll(core.map(f=>new URL(f,root).href))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const stale=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName)
 for(const key of stale.slice(0,-1))await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 event.respondWith((async()=>{
 const c=await caches.open(cacheName)
 if(req.mode==='navigate'){
   try {const res=await fetch(req);if(res.ok)return res}catch{}
   return await c.match(new URL('index.html',root).href)||Response.error()
 }
 const found=await c.match(req)
 if(found)return found
 const res=await fetch(req)
 if(res.ok&&res.type==='basic')await c.put(req,res.clone()).catch(()=>{})
 return res
 })())
})
