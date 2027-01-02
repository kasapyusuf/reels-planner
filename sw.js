// Only cache this app's public static files, including when hosted in a subdirectory.
const PREFIX = 'reels-planner:' + self.registration.scope + ':';
const CACHE_NAME = PREFIX + 'privacy-2';
const ASSETS = [
    './',
    './app.js',
    './apple-touch-icon.png',
    './icon.svg',
    './index.html',
    './logo-192.png',
    './logo.png',
    './manifest.webmanifest',
    './styles.css',
];
const urls = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(keys => Promise.all(
        keys.filter(key => key.startsWith(PREFIX) && key !== CACHE_NAME)
            .map(key => caches.delete(key))
    )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET' || !urls.has(request.url)) return;
    event.respondWith(caches.open(CACHE_NAME).then(async cache =>
        (await cache.match(request)) || fetch(request)
    ));
});
