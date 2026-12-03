/* Service worker do app Força — gerado no build. Não editar dist/sw.js à mão. */
const VERSION = '640cce6794a2';
const CACHE = `forca-${VERSION}`;
const PRECACHE = ["./","./assets/coach-female-BfOZdod5.glb","./assets/coach-male-ld5ETPm0.glb","./assets/index-17fTJHuj.css","./assets/index-DMKX1Dwq.js","./assets/scene-0MiYCMmn.js","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon.svg","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('forca-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nunca intercepta outros sites

  if (req.mode === 'navigate') {
    // App de uma página só: qualquer navegação abre o index.html guardado.
    event.respondWith(caches.match('./', { ignoreVary: true }).then((hit) => hit || fetch(req)));
    return;
  }

  // ignoreVary: alguns servidores mandam "Vary: Origin", o que impediria achar o arquivo guardado.
  event.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req)));
});
