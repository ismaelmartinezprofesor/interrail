// Con conexión pide siempre lo último; sin conexión usa la copia guardada.
const C="interrail-1",F=["./","index.html","viaje.js","mapa.webp","titulos.woff2","manifest.webmanifest","icono-180.png","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);try{const s=new AbortController(),t=setTimeout(()=>s.abort(),4000),r=await fetch(e.request,{signal:s.signal,cache:"no-cache"});clearTimeout(t);if(r.ok)c.put(e.request,r.clone());return r}catch{return await c.match(e.request,{ignoreSearch:true})||await c.match("index.html")}})())});
