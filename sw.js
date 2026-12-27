// NetCertLab CCNA 200-301 PWA Service Worker (Offline Study Mode)
const CACHE_NAME = "netcertlab-ccna-v35";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/styles.css?v=35",
  "/app.js?v=35",
  "/features_pro.js?v=35",
  "/auth-client.bundle.js?v=1",
  "/manifest.webmanifest",
  "/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache Netlify Identity or API cloud sync endpoints
  if (url.pathname.startsWith("/.netlify/") || url.pathname.startsWith("/api/")) {
    return;
  }

  // Network-first for HTML & JS/CSS with instant offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("/index.html")))
  );
});
