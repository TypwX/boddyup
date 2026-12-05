/* Service worker do app BoddyUP — gerado no build. Não editar dist/sw.js à mão. */
const VERSION = 'b4a985e66555';
const PREFIX = 'boddyup-app-';
const CACHE = `${PREFIX}${VERSION}`;
const PRECACHE = ["./","./arte/homem/abdominal-0-0.webp","./arte/homem/abdominal-0-1.webp","./arte/homem/abdominal-1-0.webp","./arte/homem/abdominal-1-1.webp","./arte/homem/abdominal-2-0.webp","./arte/homem/abdominal-2-1.webp","./arte/homem/afundo-0-0.webp","./arte/homem/afundo-0-1.webp","./arte/homem/afundo-1-0.webp","./arte/homem/afundo-1-1.webp","./arte/homem/afundo-2-0.webp","./arte/homem/afundo-2-1.webp","./arte/homem/agachamento-0-0.webp","./arte/homem/agachamento-0-1.webp","./arte/homem/agachamento-1-0.webp","./arte/homem/agachamento-1-1.webp","./arte/homem/agachamento-3-0.webp","./arte/homem/agachamento-3-1.webp","./arte/homem/biceps-0.webp","./arte/homem/biceps-1.webp","./arte/homem/bracos-0.webp","./arte/homem/bracos-1.webp","./arte/homem/core-0-0.webp","./arte/homem/core-0-1.webp","./arte/homem/core-1-0.webp","./arte/homem/core-1-1.webp","./arte/homem/core-2-0.webp","./arte/homem/core-2-1.webp","./arte/homem/costas-0-0.webp","./arte/homem/costas-0-1.webp","./arte/homem/costas-1-0.webp","./arte/homem/costas-1-1.webp","./arte/homem/costas-2-0.webp","./arte/homem/costas-2-1.webp","./arte/homem/crianca-0.webp","./arte/homem/crianca-1.webp","./arte/homem/flexao-0-0.webp","./arte/homem/flexao-0-1.webp","./arte/homem/flexao-1-0.webp","./arte/homem/flexao-1-1.webp","./arte/homem/flexao-2-0.webp","./arte/homem/flexao-2-1.webp","./arte/homem/flexao-3-0.webp","./arte/homem/flexao-3-1.webp","./arte/homem/gato-vaca-0.webp","./arte/homem/gato-vaca-1.webp","./arte/homem/joelho-alto-0.webp","./arte/homem/joelho-alto-1.webp","./arte/homem/joelho-peito-0.webp","./arte/homem/joelho-peito-1.webp","./arte/homem/marcha-0.webp","./arte/homem/marcha-1.webp","./arte/homem/ponte-0-0.webp","./arte/homem/ponte-0-1.webp","./arte/homem/ponte-2-0.webp","./arte/homem/ponte-2-1.webp","./arte/homem/posterior-0.webp","./arte/homem/posterior-1.webp","./arte/homem/respiracao-0.webp","./arte/homem/respiracao-1.webp","./arte/homem/retrato.webp","./arte/homem/socos-0.webp","./arte/homem/socos-1.webp","./arte/homem/triceps-0-0.webp","./arte/homem/triceps-0-1.webp","./arte/homem/triceps-1-0.webp","./arte/homem/triceps-1-1.webp","./arte/homem/triceps-2-0.webp","./arte/homem/triceps-2-1.webp","./arte/mulher/afundo-0-0.webp","./arte/mulher/afundo-0-1.webp","./arte/mulher/afundo-0-q0.webp","./arte/mulher/afundo-0-q1.webp","./arte/mulher/afundo-0-q2.webp","./arte/mulher/afundo-1-0.webp","./arte/mulher/afundo-1-1.webp","./arte/mulher/afundo-2-0.webp","./arte/mulher/afundo-2-1.webp","./arte/mulher/agachamento-0-0.webp","./arte/mulher/agachamento-0-1.webp","./arte/mulher/agachamento-0-q0.webp","./arte/mulher/agachamento-0-q1.webp","./arte/mulher/agachamento-0-q2.webp","./arte/mulher/agachamento-1-0.webp","./arte/mulher/agachamento-1-1.webp","./arte/mulher/agachamento-1-q0.webp","./arte/mulher/agachamento-1-q1.webp","./arte/mulher/agachamento-1-q2.webp","./arte/mulher/agachamento-3-0.webp","./arte/mulher/agachamento-3-1.webp","./arte/mulher/flexao-0-0.webp","./arte/mulher/flexao-0-1.webp","./arte/mulher/flexao-1-0.webp","./arte/mulher/flexao-1-1.webp","./arte/mulher/flexao-2-0.webp","./arte/mulher/flexao-2-1.webp","./arte/mulher/ponte-0-0.webp","./arte/mulher/ponte-0-1.webp","./arte/mulher/ponte-2-0.webp","./arte/mulher/ponte-2-1.webp","./arte/mulher/retrato.webp","./assets/firebase-XjLrChDI.js","./assets/index-BQwjzbpy.js","./assets/index-it_Iy1h0.css","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon.svg","./manifest.webmanifest"];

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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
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
