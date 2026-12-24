// Intentionally does not cache or intercept any requests — this app serves
// live odds/balances and must never risk answering from a stale cache.
// It exists purely so the browser treats the site as an installable PWA.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
