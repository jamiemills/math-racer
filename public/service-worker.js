const CACHE = 'math-racer-v12';

const CORE = [
  './',
  './index.html',
  './styles.css',
  './fonts/manrope-latin.woff2',
  './fonts/OFL.txt',
  './manifest.webmanifest',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './src/main.js',
  './src/game.js',
  './src/cars.js',
  './src/worlds.js',
  './src/progress.js',
  './src/score.js',
  './src/math.js',
  './src/settings.js',
  './src/util.js',
  './src/audio.js',
  './src/confetti.js',
  './src/leaderboard.js',
  './src/controls.js',
  './src/customize.js',
  './src/profiles.js',
  './src/carinfo.js',
  './src/carstories.js',
  './src/car-photos.js',
  './src/share.js'
];

async function cacheCarPhotos() {
  try {
    const response = await fetch('./src/car-photos.js', { cache: 'no-cache' });
    const source = await response.text();
    const files = [...source.matchAll(/file:\s*'([^']+)'/g)].map((match) => match[1].replace(/^\.\//, './'));
    await Promise.allSettled(files.map((file) => fetch(file).then((res) => (res.ok ? caches.open(CACHE).then((cache) => cache.put(file, res)) : null))));
  } catch {
    void 0;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(cacheCarPhotos)
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  if (url.pathname.includes('/images/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
            return response;
          })
      )
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(request))
  );
});
