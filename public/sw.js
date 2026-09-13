// 東石漁人碼頭導覽網站 Service Worker
// 提供 PWA 離線瀏覽：導覽請求採網路優先，靜態資源採快取優先並背景更新。
const CACHE_VERSION = 'dongshi-v3';

const PRECACHE_URLS = [
  '/',
  '/today/',
  '/opening-hours/',
  '/water-play/',
  '/parking/',
  '/transportation/',
  '/map/',
  '/facilities/',
  '/sunset/',
  '/tide/',
  '/guide/',
  '/faq/',
  '/field-check/',
  '/audio-guide/',
  '/favicon.svg',
  '/manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => undefined),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))),
      ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // 只處理同源請求。
  if (url.origin !== self.location.origin) return;
  // 即時天氣 API 一律走網路，不快取，避免顯示過期資料。
  if (url.pathname.startsWith('/api/')) return;

  // 頁面導覽：網路優先，離線時回退快取，再回退首頁。
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/')),
        ),
    );
    return;
  }

  // 靜態資源：快取優先，同時於背景更新（stale-while-revalidate）。
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
