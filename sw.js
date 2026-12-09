/* TechTrail Education NI offline support. Network first, so visitors always see the latest pages, with the cache as a fallback. */
var CACHE = "techtrail-site-v1";
var CORE = ["./", "404.html", "about.html", "contact.html", "faq.html", "free-samples.html", "index.html", "pricing.html", "privacy.html", "terms.html", "unit-1.html", "unit-2.html", "unit-3.html", "unit-4.html", "unit-5.html", "unit-6.html", "unit-7.html", "unit-8.html", "units.html", "manifest.webmanifest", "assets/style.css", "assets/config.js", "assets/site.js", "fonts/Poppins-Regular.woff2", "fonts/Poppins-Medium.woff2", "fonts/Poppins-Bold.woff2", "img/icon.svg", "img/favicon.png", "img/logo-full.svg", "img/logo-reversed.svg", "img/u1_binary.jpg", "img/u2_cipher.jpg", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin || req.headers.has("range")) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.status === 200 && res.type === "basic") { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined); });
  }));
});
