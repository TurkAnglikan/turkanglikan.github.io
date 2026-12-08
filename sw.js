/* Old address (turkanglikan.github.io): delete the old app's caches, step aside and open turkanglikan.org. */
var NEXT = "https://turkanglikan.org/ortak-dua-kitabi/";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () { return self.clients.matchAll({ type: "window" }); })
    .then(function (list) { list.forEach(function (c) { try { c.navigate(NEXT + new URL(c.url).hash); } catch (err) { } }); })
    .then(function () { return self.registration.unregister(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.mode === "navigate") e.respondWith(Response.redirect(NEXT, 302));
});
