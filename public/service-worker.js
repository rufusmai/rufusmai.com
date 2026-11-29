// The first site (Vue, v1) registered a precaching service worker at
// /service-worker.js. Browsers keep a service worker whose script turns 404,
// so it could still serve that old site. Like /sw.js for the Nuxt site, this
// replacement unregisters it and reloads open tabs, so returning visitors get
// the current site instead of the cached old one.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});
