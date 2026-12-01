/* Prayer map: find your city, draw the world map, and show who else has the app open right now.
 *
 * Presence: while the app is open (and you allow it), it announces only your chosen city and a random session number
 * every 75 seconds on a public ntfy.sh topic, and reads the announcements of the last 3 minutes. No name, no exact
 * location, nothing stored on a server of ours. Turned off in Settings or by removing the city.
 */
var GD_MAP = (function () {
  "use strict";
  var NTFY = "https://ntfy.sh/", TOPIC = "gunlukdua-dua-haritasi-v1", BEAT = 75000, WINDOW = 180;
  var list = null;

  function norm(s) {
    return String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").trim();
  }
  var regionName = (function () {
    try { var dn = new Intl.DisplayNames(["tr"], { type: "region" }); return function (cc) { try { return dn.of(cc) || cc; } catch (e) { return cc; } }; }
    catch (e) { return function (cc) { return cc; }; }
  })();
  function cities() {
    if (list) return list;
    list = (typeof GD_CITIES === "string" ? GD_CITIES : "").split("\n").map(function (row, i) {
      var f = row.split("|"), names = f[0].split("/");
      return { name: names[0], other: names[1] || "", cc: f[1], lat: +f[2], lon: +f[3], rank: i, keys: names.map(norm) };
    });
    return list;
  }
  /* Up to 8 places whose name starts with what was typed (any word of it), largest first; exact names first. */
  function search(q) {
    var n = norm(q); if (n.length < 2) return [];
    var exact = [], starts = [], words = [];
    cities().forEach(function (c) {
      for (var i = 0; i < c.keys.length; i++) {
        var k = c.keys[i];
        if (k === n) { exact.push(c); return; }
        if (k.indexOf(n) === 0) { starts.push(c); return; }
        if (k.indexOf(" " + n) > 0) { words.push(c); return; }
      }
    });
    return exact.concat(starts, words).slice(0, 8).map(function (c) {
      return { name: c.name, other: c.other, cc: c.cc, country: regionName(c.cc), lat: c.lat, lon: c.lon };
    });
  }

  /* ---------- map ---------- */
  function project(lat, lon) {
    var W = GD_WORLD; return { x: (lon + 180) / 360 * W.w, y: (W.n - lat) / (W.n - W.s) * W.h };
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* people: [{n, la, lo}] (others); me: {name, lat, lon} or null; zoom: 1 world, 3 around you */
  function svg(people, me, zoom) {
    var W = GD_WORLD, grid = "";
    for (var lo = -150; lo <= 150; lo += 30) { var x = project(0, lo).x; grid += "M" + x.toFixed(1) + " 0V" + W.h; }
    for (var la = -30; la <= 60; la += 30) { var y = project(la, 0).y; grid += "M0 " + y.toFixed(1) + "H" + W.w; }
    // group the others by place
    var spots = {};
    (people || []).forEach(function (p) {
      var k = p.la.toFixed(1) + "," + p.lo.toFixed(1);
      (spots[k] = spots[k] || { la: p.la, lo: p.lo, n: p.n, count: 0 }).count++;
    });
    var dots = Object.keys(spots).map(function (k) {
      var s = spots[k], pt = project(s.la, s.lo), r = Math.min(4 + s.count * 1.2, 11);
      return '<g class="pm-dot"><title>' + esc(s.n) + " — " + s.count + (s.count > 1 ? " kişi" : " kişi") + '</title><circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + (r + 2.5) + '" class="pm-halo"/><circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + r + '" class="pm-person"/>' +
        (s.count > 1 ? '<text x="' + pt.x.toFixed(1) + '" y="' + (pt.y + 3.6).toFixed(1) + '" class="pm-num">' + s.count + "</text>" : "") + "</g>";
    }).join("");
    var mine = "";
    var vb = "0 0 " + W.w + " " + W.h;
    if (me) {
      var m = project(me.lat, me.lon);
      mine = '<g class="pm-me"><title>' + esc(me.name) + ' — siz</title><circle cx="' + m.x.toFixed(1) + '" cy="' + m.y.toFixed(1) + '" r="14" class="pm-pulse"/><circle cx="' + m.x.toFixed(1) + '" cy="' + m.y.toFixed(1) + '" r="6.5" class="pm-you"/></g>';
      if (zoom > 1) {
        var w = W.w / zoom, h = W.h / zoom, x0 = Math.max(0, Math.min(W.w - w, m.x - w / 2)), y0 = Math.max(0, Math.min(W.h - h, m.y - h / 2));
        vb = x0.toFixed(0) + " " + y0.toFixed(0) + " " + w.toFixed(0) + " " + h.toFixed(0);
      }
    }
    return '<svg class="pm-svg" viewBox="' + vb + '" role="img" aria-label="Dua haritası"><defs>' +
      '<pattern id="pmSea" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#22465f"/><path d="M8 0L16 8L8 16L0 8Z" fill="none" stroke="#2b5876" stroke-width="1"/><circle cx="8" cy="8" r="1.1" fill="#a8233b" opacity=".6"/></pattern></defs>' +
      '<rect width="' + W.w + '" height="' + W.h + '" fill="url(#pmSea)"/>' +
      '<path d="' + grid + '" class="pm-grid"/>' +
      '<path d="' + W.d + '" class="pm-land"/>' + dots + mine + "</svg>";
  }

  /* ---------- presence ---------- */
  var me = null, share = false, others = {}, beatT = null, pollT = null, listeners = [], online = null;
  var sid = (function () { try { var v = sessionStorage.getItem("gd3.sid"); if (!v) { v = Math.random().toString(36).slice(2, 10); sessionStorage.setItem("gd3.sid", v); } return v; } catch (e) { return Math.random().toString(36).slice(2, 10); } })();
  function visible() { return !document.hidden; }
  var lastBeat = 0, lastPoll = 0;
  function announce() {
    if (!me || !share || !visible() || typeof fetch === "undefined") return;
    if (Date.now() - lastBeat < 30000) return; lastBeat = Date.now();
    var body = JSON.stringify({ v: 1, i: sid, n: me.name.slice(0, 40), la: Math.round(me.lat * 10) / 10, lo: Math.round(me.lon * 10) / 10 });
    fetch(NTFY + TOPIC, { method: "POST", body: body }).then(function (r) { online = r.ok; }).catch(function () { online = false; });
  }
  function poll(force) {
    if (!visible() || typeof fetch === "undefined") return Promise.resolve();
    if (force !== true && Date.now() - lastPoll < 20000) return Promise.resolve(); lastPoll = Date.now();
    return fetch(NTFY + TOPIC + "/json?poll=1&since=" + WINDOW + "s", { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.text();
    }).then(function (t) {
      var now = Date.now() / 1000, seen = {};
      t.split("\n").forEach(function (line) {
        if (!line) return;
        try {
          var ev = JSON.parse(line); if (ev.event !== "message" || now - ev.time > WINDOW) return;
          var m = JSON.parse(ev.message);
          if (!m || m.v !== 1 || typeof m.i !== "string" || m.i === sid || typeof m.n !== "string") return;
          var la = +m.la, lo = +m.lo; if (!(la >= -90 && la <= 90 && lo >= -180 && lo <= 180)) return;
          seen[m.i.slice(0, 16)] = { n: m.n.replace(/<[^>]*>/g, "").replace(/[<>]/g, "").slice(0, 40), la: la, lo: lo, t: ev.time };
        } catch (e) { /* not ours */ }
      });
      others = seen; online = true; changed();
    }).catch(function () { online = false; changed(); });
  }
  function changed() { listeners.forEach(function (f) { try { f(); } catch (e) { } }); }
  function start() {
    stop();
    announce(); poll();
    beatT = setInterval(announce, BEAT);
    pollT = setInterval(poll, 45000);
  }
  function stop() { clearInterval(beatT); clearInterval(pollT); beatT = pollT = null; }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && (beatT || pollT)) { announce(); poll(); } });

  return {
    search: search, svg: svg, norm: norm, regionName: regionName,
    setMe: function (city, allow) {
      var moved = !me || !city || me.name !== city.name; me = city; share = !!allow && !!city;
      if (moved) { lastBeat = 0; lastPoll = 0; }
    },
    start: start, stop: stop, refresh: function () { return poll(true); },
    people: function () { return Object.keys(others).map(function (k) { return others[k]; }); },
    online: function () { return online; },
    sharing: function () { return share; },
    onChange: function (f) { listeners.push(f); }
  };
})();
