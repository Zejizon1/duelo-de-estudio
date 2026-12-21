// Service worker de Duelo de Estudio: red primero SIEMPRE.
// Su único trabajo es permitir instalar la app y abrirla sin conexión con lo
// último que se descargó. Nunca sirve versiones viejas habiendo red, así la
// auto-actualización por version.json sigue mandando.
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open("duelo-v1").then(c => { try { c.put(e.request, copy); } catch (err) {} });
      return r;
    }).catch(() => caches.match(e.request))
  );
});
