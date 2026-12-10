
/* SPILTAG MASTER — ETAPA 26
   Service Worker sem interceptação de requisições.
   Operações e dados diretamente pela rede.
*/

self.addEventListener('install', event => {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key.startsWith('spiltag-master-static-'))
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});
