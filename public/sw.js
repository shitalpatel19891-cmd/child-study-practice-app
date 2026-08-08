const CACHE_NAME = "child-study-practice-pwa-v1";
const APP_SHELL_CACHE_NAME = "child-study-practice-shell-v1";
const APP_SHELL_URLS = ["/", "/capture", "/practice", "/progress", "/offline"];
const STATIC_URLS = ["/manifest.webmanifest", "/icon.svg"];
const NEXT_ASSET_PREFIX = "/_next/";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key === CACHE_NAME || key === APP_SHELL_CACHE_NAME) {
            return undefined;
          }

          return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  if (!isSameOrigin) {
    return;
  }

  if (url.pathname.startsWith(NEXT_ASSET_PREFIX) || STATIC_URLS.includes(url.pathname)) {
    event.respondWith(cacheFirst(request));
  }
});

async function handleNavigationRequest(request) {
  const shellCache = await caches.open(APP_SHELL_CACHE_NAME);

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      shellCache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    const cachedPage = await shellCache.match(request);
    if (cachedPage) {
      return cachedPage;
    }

    const offlinePage = await shellCache.match("/offline");
    if (offlinePage) {
      return offlinePage;
    }

    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }

  const response = await fetch(request);
  if (response && response.ok) {
    cache.put(request, response.clone());
  }
  return response;
}
