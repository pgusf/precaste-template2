/*
 * Precast Engineers™ — Persistent Asset & Media Cache Service Worker
 * Stores the app shell, hashed bundles, images, and MP4 videos in Cache Storage
 * so repeat visits load instantly without re-downloading large media files.
 */

const CACHE_VERSION = 'v13';
const STATIC_CACHE = `pe-static-${CACHE_VERSION}`;
const MEDIA_CACHE = `pe-media-${CACHE_VERSION}`;
const ACTIVE_CACHES = [STATIC_CACHE, MEDIA_CACHE];

// Avoid concurrent duplicate full-video downloads triggered by Range requests
const inflightMedia = new Set();

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(['/']).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('pe-') && !ACTIVE_CACHES.includes(k))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function buildRangeResponse(request, fullResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return fullResponse;

  const blob = await fullResponse.blob();
  const total = blob.size;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);

  if (!match) {
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': fullResponse.headers.get('Content-Type') || 'video/mp4',
        'Content-Length': String(total),
        'Accept-Ranges': 'bytes',
      },
    });
  }

  let start = match[1] ? Number.parseInt(match[1], 10) : 0;
  let end = match[2] ? Number.parseInt(match[2], 10) : total - 1;

  // Handle suffix ranges like "bytes=-500"
  if (!match[1] && match[2]) {
    start = Math.max(0, total - Number.parseInt(match[2], 10));
    end = total - 1;
  }

  if (Number.isNaN(start) || Number.isNaN(end) || start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: {
        'Content-Range': `bytes */${total}`,
        'Accept-Ranges': 'bytes',
      },
    });
  }

  end = Math.min(end, total - 1);
  const sliced = blob.slice(start, end + 1);

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': fullResponse.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(sliced.size),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}

async function cacheFullAsset(url) {
  const key = new URL(url, self.location.origin).href;
  const cache = await caches.open(MEDIA_CACHE);
  const existing = await cache.match(key);
  if (existing) return true;

  if (inflightMedia.has(key)) return false;
  inflightMedia.add(key);

  try {
    const res = await fetch(key, { credentials: 'same-origin' });
    if (res.ok && res.status === 200) {
      await cache.put(key, res.clone());
      return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    inflightMedia.delete(key);
  }
}

async function handleVideoRequest(request) {
  const cache = await caches.open(MEDIA_CACHE);
  const cleanUrl = request.url;
  const cached = await cache.match(cleanUrl);

  if (cached) {
    return buildRangeResponse(request, cached);
  }

  // Not cached yet: serve Range requests directly from network and warm the full file in background
  if (request.headers.get('range')) {
    cacheFullAsset(cleanUrl);
    return fetch(request);
  }

  const networkRes = await fetch(request);
  if (networkRes.ok && networkRes.status === 200) {
    cache.put(cleanUrl, networkRes.clone()).catch(() => {});
  }
  return networkRes;
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const networkRes = await fetch(request);
  if (networkRes.ok && networkRes.status === 200) {
    cache.put(request, networkRes.clone()).catch(() => {});
  }
  return networkRes;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((networkRes) => {
      if (networkRes.ok && (networkRes.status === 200 || networkRes.type === 'opaque')) {
        cache.put(request, networkRes.clone()).catch(() => {});
      }
      return networkRes;
    })
    .catch(() => cached);

  return cached || networkPromise;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Never intercept Vite dev internals if somehow registered
  if (url.pathname.startsWith('/@') || url.pathname.startsWith('/src/') || url.pathname.startsWith('/node_modules/')) {
    return;
  }

  // Same-origin media videos (with full Range/206 support)
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/video/') || url.pathname.startsWith('/new-data/')) &&
    url.pathname.endsWith('.mp4')
  ) {
    event.respondWith(handleVideoRequest(request));
    return;
  }

  // Same-origin images & loader SVG (cache-first for instant repeat loads)
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/images/') ||
      url.pathname.startsWith('/loader/') ||
      url.pathname.startsWith('/new-data/'))
  ) {
    event.respondWith(cacheFirst(request, MEDIA_CACHE));
    return;
  }

  // Same-origin Vite hashed bundles (immutable cache-first)
  if (url.origin === self.location.origin && url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  // HTML page navigations (network-first so updates land, cached fallback for offline/instant retry)
  if (url.origin === self.location.origin && request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && res.status === 200) {
            caches.open(STATIC_CACHE).then((c) => c.put('/', res.clone())).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.open(STATIC_CACHE).then((c) => c.match('/')))
    );
    return;
  }

  // Webfonts (stale-while-revalidate)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
  }
});

// Background asset warmer triggered after initial page load
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'WARM_CACHE' || !Array.isArray(data.urls)) return;

  const uniqueUrls = [...new Set(data.urls)];
  const source = event.source;

  event.waitUntil(
    (async () => {
      let cachedCount = 0;
      let failedCount = 0;
      const concurrency = 3;

      for (let i = 0; i < uniqueUrls.length; i += concurrency) {
        const batch = uniqueUrls.slice(i, i + concurrency);
        const results = await Promise.all(batch.map((u) => cacheFullAsset(u)));
        for (const ok of results) {
          if (ok) cachedCount += 1;
          else failedCount += 1;
        }
      }

      if (source && typeof source.postMessage === 'function') {
        source.postMessage({
          type: 'CACHE_COMPLETE',
          version: CACHE_VERSION,
          cachedCount,
          failedCount,
          total: uniqueUrls.length,
        });
      }
    })()
  );
});
