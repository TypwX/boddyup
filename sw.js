/* Desliga o service worker antigo, de quando o app ficava na raiz do site.
   Agora o app fica em app/ (com o próprio service worker) e a raiz é o site.
   Os dados do app (localStorage) não são afetados: ficam no mesmo endereço. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      // Só os caches antigos ("forca-<versão>"); os do app novo são "forca-app-...".
      await Promise.all(keys.filter((k) => k.startsWith('forca-') && !k.startsWith('forca-app-')).map((k) => caches.delete(k)));
      await self.registration.unregister();
      const janelas = await self.clients.matchAll({ type: 'window' });
      for (const j of janelas) j.navigate(j.url);
    })(),
  );
});
