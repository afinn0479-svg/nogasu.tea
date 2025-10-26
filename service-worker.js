// Basic service worker for offline caching
const CACHE_NAME = 'nogasu-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './img/hero.svg',
  './img/about.svg',
  './img/favicon.svg',
  './menu/matcha.svg',
  './menu/blacktea.svg',
  './menu/oolong.svg',
  './menu/herbal.svg'
];

self.addEventListener('install', (e)=>{
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e)=>{
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e)=>{
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request).catch(()=>caches.match('./index.html'));
    })
  );
});
