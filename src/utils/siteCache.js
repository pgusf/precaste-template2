import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import { COMPANY, HERO_MODES, REGIONS } from '../data/siteContent';

const STORAGE_KEY = 'precast_site_cache_v13';
const CACHE_VERSION = 'v13';

const NEW_DATA_MEDIA = [
  encodeURI('/new-data/WhatsApp Image 2026-12-28 at 4.28.25 PM.jpeg'),
  encodeURI('/new-data/WhatsApp Video 2026-12-29 at 4.55.35 PM.mp4'),
];

const BULLETIN_IMAGES = [
  '/images/bulletins/bulletin-hl93.jpg',
  '/images/bulletins/bulletin-pe-checklist.jpg',
  '/images/bulletins/bulletin-septic-joints.jpg',
];

const VAULT_MEDIA = [
  '/video/peg/e24-v1.mp4',
  '/video/peg/h812-mh.mp4',
  '/video/peg/mh-72-drop.mp4',
  '/video/peg/st-2000-gal.mp4',
  '/video/peg/trench-12ft-black-grate.mp4',
  '/video/peg/db-6-box.mp4',
  '/images/peg-posters/e24-v1.webp',
  '/images/peg-posters/h812-mh.webp',
  '/images/peg-posters/mh-72-drop.webp',
  '/images/peg-posters/st-2000-gal.webp',
  '/images/peg-posters/trench-12ft-black-grate.webp',
  '/images/peg-posters/db-6-box.webp',
];

const DRAWING_SHEETS = [
  '/images/drawings/temp-04.webp',
  '/images/drawings/peg-template-4-blue.webp',
  '/images/drawings/temp-08-1.webp',
  '/images/drawings/temp-10.webp',
];

const CATEGORY_IMAGES = [
  '/images/categories/sanitary-ring.webp',
  '/images/categories/catch-basin.webp',
  '/images/categories/septic-tank.webp',
  '/images/categories/leaching-galley.webp',
  '/images/categories/solid-ring.webp',
  '/images/categories/distribution-box.webp',
  '/images/categories/storm-ring.webp',
  '/images/categories/high-dome.webp',
  '/images/categories/curb-stop.webp',
  '/images/categories/precast-slab.webp',
  '/images/categories/stone-block.png',
];

export function collectSiteMediaUrls() {
  const urls = new Set([
    '/loader/Precast-Loader.svg',
    '/images/logo.png',
    '/images/logo-light.png',
    '/images/hero-catch-basin.png',
    '/video/hero-v1.mp4',
  ]);

  for (let i = 1; i <= 28; i += 1) {
    urls.add(`/images/associations/${i}.jpg`);
  }

  for (const img of CATEGORY_IMAGES) {
    urls.add(img);
  }

  for (const sheet of DRAWING_SHEETS) {
    urls.add(sheet);
  }

  for (const m of VAULT_MEDIA) {
    urls.add(m);
  }

  for (const item of NEW_DATA_MEDIA) {
    urls.add(item);
  }

  for (const img of BULLETIN_IMAGES) {
    urls.add(img);
  }

  for (let i = 1; i <= 15; i += 1) {
    urls.add(`/images/flipbook-peg/page-${String(i).padStart(3, '0')}.png`);
  }

  for (const mode of HERO_MODES) {
    if (mode.video) urls.add(mode.video);
    if (mode.poster) urls.add(mode.poster);
  }

  for (const product of PRODUCTS) {
    if (product.image) urls.add(product.image);
  }

  return Array.from(urls);
}

function writeManifest(patch) {
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : {};
    const next = {
      ...existing,
      ...patch,
      version: CACHE_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}

function readManifest() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function runWhenIdle(fn) {
  const schedule = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(fn, { timeout: 2500 });
    } else {
      window.setTimeout(fn, 1200);
    }
  };

  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, { once: true });
  }
}

export function initSiteCache() {
  if (typeof window === 'undefined') return;
  // Avoid redundant SW registration inside embedded device preview iframes
  if (window.self !== window.top) return;

  const mediaUrls = collectSiteMediaUrls();
  const existing = readManifest();

  // Persist compact site content metadata & catalog snapshot in localStorage
  writeManifest({
    company: {
      name: COMPANY.name,
      email: COMPANY.email,
      phone: COMPANY.phone,
      address: COMPANY.address,
    },
    regions: REGIONS.map((r) => ({ code: r.code, label: r.label, standards: r.standards })),
    categories: PRODUCT_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
    productCount: PRODUCTS.length,
    mediaUrls,
    mediaWarmed: existing?.version === CACHE_VERSION ? Boolean(existing.mediaWarmed) : false,
    cachedCount: existing?.version === CACHE_VERSION ? existing.cachedCount || 0 : 0,
    totalAssets: mediaUrls.length,
  });

  // Service Worker + Cache Storage is only active in production builds so Vite HMR stays fresh
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return;
  }

  runWhenIdle(async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

      navigator.serviceWorker.addEventListener('message', (event) => {
        const data = event.data;
        if (!data || data.type !== 'CACHE_COMPLETE') return;
        writeManifest({
          mediaWarmed: data.failedCount === 0,
          cachedCount: data.cachedCount,
          totalAssets: data.total,
          warmedAt: new Date().toISOString(),
        });
      });

      const sendWarmMessage = (worker) => {
        if (!worker) return;
        worker.postMessage({ type: 'WARM_CACHE', urls: mediaUrls });
      };

      const activeWorker = registration.active || navigator.serviceWorker.controller;
      if (activeWorker) {
        sendWarmMessage(activeWorker);
        return;
      }

      const pending = registration.installing || registration.waiting;
      if (pending) {
        pending.addEventListener('statechange', () => {
          if (pending.state === 'activated') {
            sendWarmMessage(pending);
          }
        });
      }
    } catch {
      // Ignore registration failures (e.g., restricted browser context)
    }
  });
}
