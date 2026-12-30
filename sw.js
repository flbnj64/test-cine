const CACHE = 'test-v1';
const FILES = ['./', 'index.html', 'worker.js', 'manifest.webmanifest', 'icon.png',
  'vendor/sqlite3-bundler-friendly-CKJF5XEn.mjs','vendor/sqlite3-opfs-async-proxy.js','vendor/sqlite3-worker1-promiser.mjs','vendor/sqlite3-worker1.mjs','vendor/sqlite3.mjs','vendor/sqlite3.wasm'];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(skipWaiting)));
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => e.respondWith(
  caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))));
