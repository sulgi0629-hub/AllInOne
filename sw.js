const CACHE_NAME = 'asset-manager-app-v46-nova';
const ASSETS = ['./', './index.html', './css/style.css', './js/config.js', './js/app.js', './manifest.json'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
