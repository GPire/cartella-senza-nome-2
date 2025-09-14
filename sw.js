const CACHE_NAME = 'momentum-cache-v1';
const urlsToCache = [
  '/',
  'index.html',
  // Aggiungi qui altre risorse statiche che vuoi memorizzare nella cache, come icone, ecc.
  // Esempio: 'icons/app-icon-192.png'
];

// Evento di installazione: memorizza le risorse nella cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento di fetch: serve le risorse dalla cache se disponibili
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Se la risorsa è nella cache, la restituisce
        if (response) {
          return response;
        }
        // Altrimenti, la richiede dalla rete
        return fetch(event.request);
      }
    )
  );
});

// Evento di attivazione: pulisce le vecchie cache
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// GESTIONE NOTIFICHE PUSH
self.addEventListener('push', event => {
    const data = event.data.json();
    console.log('Service Worker: Ricevuta notifica push', data);

    const title = data.title || 'Momentum';
    const options = {
        body: data.body,
        icon: 'omega_sap.png',
        badge: 'omega_sap.png',
        vibrate: [100, 50, 100]
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow('/')
    );
});

