const CACHE_NAME = "hts-navigator-shell-v27";
const APP_FILES = ["/", "/styles.css", "/faq-data.js", "/faq-router.js", "/manifest.webmanifest", "/icon.svg"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  // The facility directory is large and already served as a normal network resource.
  // A failed Cache API write must never turn a successful download into a search error.
  if (url.pathname === "/facilities.json") return;
  event.respondWith(
    fetch(event.request).then(response => {
      if (!response.ok) return response;
      const copy = response.clone();
      return caches.open(CACHE_NAME)
        .then(cache => cache.put(event.request, copy))
        .catch(() => {})
        .then(() => response);
    }).catch(() => caches.match(event.request))
  );
});
