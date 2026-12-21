// Nombre de la memoria caché (actualizado a v2 para forzar la instalación)
const CACHE_NAME = "roboforge-v2";

// Archivos que se guardarán en el teléfono para jugar sin internet
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png.jpeg",
  "./icon-512.png.jpeg"
];

// Evento de instalación: guarda los archivos en el caché
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Evento de activación: limpia cachés viejos si actualizas la versión
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Evento de petición (fetch): responde desde el caché para funcionar offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});