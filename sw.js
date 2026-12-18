const CACHE_NAME = 'kalimat-wasatiyyah-v14-pbi-infaq-v2';
const ASSETS = [
  './images/qr-infaq-duitnow.jpg',
  './',
  './Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf',
  './docs/Sumbangan_Asas_Islam_Wasatiy_Dalam_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf',
  './docs/Sumbangan_Asas_Islam_Wasatiy_Dalam_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.docx',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './data/wasatiyyah_data.js',
  './data/wasatiyyah_extras.js',
  './data/wasatiyyah_quiz.js',
  './data/wasatiyyah05_data.js',
  './data/wasatiyyah05_extras.js',
  './data/wasatiyyah05_quiz.js',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/cover-book.png',
  './images/cover-book-05.png',
  './images/hero-r1-dark.jpg',
  './images/hero-r1-light.jpg',
  './images/hero-r2-dark.jpg',
  './images/hero-r2-light.jpg',
  './images/bab-r1-masjid.jpg',
  './images/bab-r1-masjid.webp',
  './images/bab-r2-masjid.jpg',
  './images/bab-r2-masjid.webp',
  './images/section-portal-masjid.jpg',
  './images/section-portal-masjid.webp',
  './images/infografik-01.svg',
  './images/infografik-02.svg',
  './images/infografik-03.svg',
  './images/infografik-04.svg',
  './images/infografik-05.svg',
  './images/infografik-06.svg',
  './images/infografik-05-01.svg',
  './images/infografik-05-02.svg',
  './images/infografik-05-03.svg',
  './images/infografik-05-04.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => null)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (reqUrl.pathname.startsWith('/api/')) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
