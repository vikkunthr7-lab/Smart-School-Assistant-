/* Smart School service worker: makes the app installable and lets the pages open when the network is weak.
   Pages and scripts are always fetched fresh first; the saved copy is only a fallback. Data (/api) is never cached. */
const CACHE = "smart-school-v1";
const SHELL = ["/app.html", "/index.html", "/site.css", "/site.js", "/translations.js", "/server-sync.js", "/icons/192.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("/app.html")))
  );
});
