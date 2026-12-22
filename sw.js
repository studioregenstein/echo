// Netz zuerst, Vorrat nur ohne Verbindung. steuer.json nie aus dem Vorrat.
const C = 'ros-4';
const VORRAT = ['./', 'app.html', 'outfit.woff2', 'still.webm', 'logo.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(VORRAT)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('ros-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range') || u.pathname.endsWith('steuer.json')) return;
  const name = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.status === 200) { const k = r.clone(); caches.open(C).then(c => c.put(name, k)); }
    return r;
  }).catch(() => caches.match(name)));
});
