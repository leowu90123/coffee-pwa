// Coffee 咖啡手帳 service worker.
// HTML/manifest are network-first so a new deploy shows up promptly in the
// installed (home-screen) app; icons are cache-first; everything falls back
// to cache when offline.
const CACHE = "coffee-pwa-v12";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192-v3.png",
  "./icon-512-v3.png",
  "./apple-touch-icon-v3.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(
        ASSETS.map((url) => new Request(url, { cache: "reload" }))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

// Page asks a waiting worker to take over immediately.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function networkFirst(event) {
  const cache = await caches.open(CACHE);
  try {
    const preload = event.preloadResponse ? await event.preloadResponse : null;
    const res = preload || await fetch(event.request, { cache: "no-store" });
    if (res && res.ok) cache.put(event.request, res.clone());
    return res;
  } catch (e) {
    const cached = await cache.match(event.request, { ignoreSearch: true })
      || await cache.match("./index.html");
    if (cached) return cached;
    throw e;
  }
}

async function cacheFirst(event) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(event.request, { ignoreSearch: true });
  const network = fetch(event.request)
    .then((res) => {
      if (res && res.ok) cache.put(event.request, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isPage = req.mode === "navigate"
    || url.pathname.endsWith("/")
    || url.pathname.endsWith(".html");
  const isManifest = url.pathname.endsWith(".webmanifest");
  const isIcon = /\.(png|ico|svg|webp)$/i.test(url.pathname);

  if (isPage || isManifest) {
    event.respondWith(networkFirst(event));
  } else if (isIcon) {
    event.respondWith(cacheFirst(event));
  } else {
    // Anything else same-origin: stale-while-revalidate.
    event.respondWith(cacheFirst(event));
  }
});
