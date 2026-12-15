// Swing Coach offline cache: app shell + tracker files. Bump VERSION when files change.
// The page itself is fetched fresh when online (so updates show up at once) and from the cache when offline.
const VERSION = "swing-coach-v3";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./vision_bundle.mjs",
  "./wasm/vision_wasm_internal.js", "./wasm/vision_wasm_internal.wasm", "./pose.task", "./pose_heavy.task"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    const path = new URL(e.request.url).pathname, isShell = path.endsWith("/") || path.endsWith("/index.html");
    e.respondWith(fetch(e.request).then(r => {
      if (!r.ok) return caches.match("./index.html").then(c => c || r); // never keep a server error as the offline page
      if (isShell) { const c = r.clone(); e.waitUntil(caches.open(VERSION).then(k => k.put("./index.html", c)).catch(() => {})); }
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
