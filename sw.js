/* pastreaza ultima versiune a jocului, ca sa porneasca si fara internet */
const C = "jurasic-1", F = ["./", "icon.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const k = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) {
      const x = r.clone();
      e.waitUntil(caches.open(C).then((c) => c.put(k, x)));
    }
    return r;
  }).catch(() => caches.match(k)));
});
