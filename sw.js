// Keeps the page itself on the phone, so it opens at once and without internet. Records never pass through here.
const NAME = "money-7265ef82b2", FILES = ["./", "app.css", "phone.js", "app.js", "icon-dark.png", "icon-light.png", "latin-ext.woff2", "latin.woff2", "symbols.woff2", "thai.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => Promise.all(FILES.map(async (f) => { const r = await fetch(f, { cache: "reload" }); if (!r.ok) throw Error(f); await c.put(f, r); }))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith("money-") && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
