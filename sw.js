const CACHE_NAME = 'anthocyan-v8.3-cache-v1';

const urlsToCache = [
  './8.3.html',
  './8.2.html',
  './8.1.html',
  './about.html',
  './lessons.html',
  './builder.html',
  './manual.html',
  './manifest.json',
  './compose_data.js',
  './humanizer_data.js',
  './humanizer_data_xl.js',
  './humanizer_data_xl2.js',
  './humanizer.js',
  './offline_data.js',
  './offline_words.js',
  './offline_calc.js',
  './offline_make.js',
  './offline_rules1.js',
  './offline_rules2.js',
  './offline_brain.js',
  './offline_nlmath.js',
  './offline_intents.js',
  './offline_intents_a.js',
  './offline_intents_b.js',
  './offline_intents_c.js',
  './offline_intents_d.js',
  './ai_hub.js',
  './model_catalog.js',
  './ai_settings.js',
  './ai_help.js',
  './ai_lesson.js',
  './ai_search.js',
  './code_lab.js',
  './sandbox_plus.js',
  './media_pipeline.js',
  './ui_custom.js',
  './ui_patch_loader.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache).catch(err => {
            console.warn('Some static assets could not be cached:', err);
        });
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Network first, falling back to cache strategy for all GET requests to ensure updates
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  
  // Skip caching for API requests (like Gemini/OpenRouter API endpoints)
  const url = new URL(event.request.url);
  if (url.hostname.includes('googleapis.com') || url.hostname.includes('openrouter.ai') || url.hostname.includes('groq.com')) {
      return;
  }

  event.respondWith(
    fetch(event.request).then(networkResponse => {
      if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic' && networkResponse.type !== 'cors') {
        return networkResponse;
      }
      const responseToCache = networkResponse.clone();
      caches.open(CACHE_NAME).then(cache => {
        cache.put(event.request, responseToCache);
      });
      return networkResponse;
    }).catch(() => {
      return caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return new Response('Offline: Resource not available in cache.', {
            status: 503,
            statusText: 'Service Unavailable'
        });
      });
    })
  );
});
