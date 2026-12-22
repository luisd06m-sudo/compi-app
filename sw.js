const CACHE_NAME = "compi-pwa-v3.10.0-b34";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/config.js",
  "./js/utils/security.js",
  "./js/services/moneyParser.js",
  "./js/services/crypto.js",
  "./js/services/supabase.js",
  "./js/services/appLock.js",
  "./js/services/background.js",
  "./js/services/reports.js",
  "./js/services/affordability.js",
  "./js/services/smartCapture.js",
  "./js/services/antExpenses.js",
  "./js/services/insightsV3.js",
  "./js/services/planningV31.js",
  "./data/daily-banks.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/capibara-badge.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Never cache Supabase API/Auth requests
  if (url.hostname.endsWith(".supabase.co")) return;
  if (url.origin !== self.location.origin) return;

  // Network-first so web/PWA updates appear immediately, falling back to cache offline
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});