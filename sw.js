const C = 'thai-pratique-v3';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./fonts/kanit-latin-500-normal.woff2", "./fonts/kanit-latin-600-normal.woff2", "./fonts/sarabun-latin-400-normal.woff2", "./fonts/sarabun-latin-600-normal.woff2", "./fonts/inter-latin-400-normal.woff2", "./fonts/inter-latin-500-normal.woff2", "./fonts/inter-latin-600-normal.woff2", "./fonts/inter-tight-latin-600-normal.woff2", "./fonts/inter-tight-latin-700-normal.woff2", "./fonts/noto-sans-thai-thai-500-normal.woff2", "./fonts/noto-sans-thai-thai-600-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') {
    // en ligne : derniere version ; hors ligne : copie en cache
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(C).then(x => x.put('./index.html', c)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
