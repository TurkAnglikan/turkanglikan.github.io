/* Offline cache. Raise VERSION after changing any file so phones fetch the new copy. */
var VERSION = "gunluk-dua-3.5.8-gelistirme.1";
var FILES = [
  "./",
  "app.css",
  "content/calendar-modern.js",
  "content/calendar-traditional.js",
  "content/modern.js",
  "content/names.js",
  "content/traditional.js",
  "data/lectionary1662.js",
  "data/lectionary1979.js",
  "data/cities.js",
  "data/worldmap.js",
  "data/worldmap-tr.js",
  "js/prayermap.js",
  "js/cranmer.js",
  "js/devotions.js",
  "content/rehber.js",
  "fonts/libre-caslon-text-latin-400-italic.woff2",
  "fonts/libre-caslon-text-latin-400-normal.woff2",
  "fonts/libre-caslon-text-latin-700-normal.woff2",
  "fonts/libre-caslon-text-latin-ext-400-italic.woff2",
  "fonts/libre-caslon-text-latin-ext-400-normal.woff2",
  "fonts/libre-caslon-text-latin-ext-700-normal.woff2",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "index.html",
  "js/app.js",
  "js/bible-import.js",
  "js/import-pdf.js",
  "js/apply-overrides.js",
  "js/github-send.js",
  "js/release.js",
  "js/updates.js",
  "js/ornaments.js",
  "img/logo.png",
  "img/amblem.webp",
  "img/cursor.png",
  "img/cursor@2x.png",
  "img/wall-base-wide.webp",
  "img/wall-base-tall.webp",
  "img/wall-ordinary-l.webp",
  "img/wall-ordinary-r.webp",
  "img/wall-ordinary-t.webp",
  "img/wall-ordinary-b.webp",
  "fonts/grenze-gotisch-latin-600-normal.woff2",
  "fonts/grenze-gotisch-latin-ext-600-normal.woff2",
  "lib/pdf.min.js",
  "lib/pdf.worker.min.js",
  "js/import-modules.js",
  "lib/sql-wasm.js",
  "lib/sql-wasm-bin.js",
  "js/share-card.js",
  "js/chant.js",
  "js/cal1662.js",
  "js/cal1979.js",
  "js/office-modern.js",
  "js/office-traditional.js",
  "js/scripture.js",
  "manifest.webmanifest",
];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request).then(function (res) {
      // seasonal wallpapers: keep each one once it has been shown, so it is there offline next time
      if (res.ok && /\/img\/wall-/.test(new URL(e.request.url).pathname)) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); }
      return res;
    });
  }));
});
