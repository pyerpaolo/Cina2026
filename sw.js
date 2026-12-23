/* copia sul telefono; a ogni aggiornamento cambia la versione e scarica i file nuovi */
const V="cina-5b98d6b28e", F=["./", "index.html", "dati.bin", "manifest.webmanifest", "icona-180.png", "icona-192.png", "icona-512.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("cina-")&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
