const CACHE_NAME = 'pixel-art-editor-v1';
// Lista de archivos para cachear (solo el HTML y el Manifest son necesarios)
const urlsToCache = [
  './', // Ruta raíz (para que funcione si abres solo el dominio)
  'index.html',
  'manifest.json',
  // Opcional: Si tienes iconos
  'icon-192.png',
  'icon-512.png'
];

// Evento de Instalación: Cachea los archivos estáticos
self.addEventListener('install', event => {
  // Asegura que el service worker no pase a estado 'activating' hasta que la caché esté completa
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and added all resources');
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento de Fetch: Sirve contenido desde la caché si está disponible
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve la respuesta de la caché si la encuentra
        if (response) {
          return response;
        }
        
        // De lo contrario, intenta obtenerla de la red
        return fetch(event.request);
      })
  );
});

// Evento de Activación: Limpia cachés antiguas
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            // Elimina cachés que no están en la lista blanca (las antiguas)
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});