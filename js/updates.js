/* Updates from the Günlük Dua website (GitHub Pages).
 *
 * 1. Prayer texts (user edition only): at start the app asks the website for guncelleme/latest.json.
 *    If newer texts were published, it downloads them as plain data (JSON, never program code),
 *    checks them, keeps them on this device and uses them from then on.
 * 2. Program: if a newer program version is published, a small notice offers the download page.
 *
 * GD_RELEASE (js/release.js, written at build time) says which program version and which texts
 * this copy was built with.
 */
var GD_UPDATES = (function () {
  "use strict";
  var R = typeof GD_RELEASE !== "undefined" ? GD_RELEASE : { version: "0", schema: 1, textsId: "", textsTime: "", site: "" };
  var USER = typeof GD_EDITION !== "undefined" && GD_EDITION === "user";
  var BASE = R.site ? R.site + "guncelleme/" : "";
  var KEY = "gd3.textUpdate", DISMISS = "gd3.dismissedApp";
  var builtIn = typeof GD_TEXTS !== "undefined" ? { modern: GD_TEXTS.modern, traditional: GD_TEXTS.traditional } : null;
  var applied = null;   // the update record in use, or null for the texts the app came with
  /* Fingerprint of the texts this copy started with (same as tools/dev-texts.js). */
  function fingerprint(str) { var h = 0x811c9dc5; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8) + "-" + str.length.toString(36); }
  var startId = builtIn ? fingerprint(JSON.stringify(builtIn)) : "";

  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function isObj(o) { return !!o && typeof o === "object" && !Array.isArray(o); }

  /* Newer texts are laid over the texts the app came with, so a missing entry never breaks a prayer.
   * Each entry must keep the kind it had (text, list or group); text must not contain markup. */
  function clean(base, upd) {
    if (typeof base === "string") return typeof upd === "string" && !/[<>]/.test(upd) ? upd : base;
    if (Array.isArray(base)) {
      if (!Array.isArray(upd)) return base;
      return upd.map(function (x, i) { return clean(i < base.length ? base[i] : (typeof x === "string" ? "" : Array.isArray(x) ? [] : {}), x); });
    }
    if (isObj(base)) {
      if (!isObj(upd)) return base;
      var out = {};
      Object.keys(base).forEach(function (k) { out[k] = Object.prototype.hasOwnProperty.call(upd, k) ? clean(base[k], upd[k]) : base[k]; });
      Object.keys(upd).forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(base, k) || k === "__proto__" || k === "constructor" || k === "prototype") return;
        var v = upd[k];
        if (typeof v === "string") { if (!/[<>]/.test(v)) out[k] = v; }
        else if (Array.isArray(v)) out[k] = clean([], v);
        else if (isObj(v)) out[k] = clean({}, v);
      });
      return out;
    }
    return base;
  }
  function apply(rec) {
    if (!builtIn) return false;
    if (!rec) { GD_TEXTS.modern = builtIn.modern; GD_TEXTS.traditional = builtIn.traditional; applied = null; return true; }
    GD_TEXTS.modern = clean(builtIn.modern, rec.texts.modern);
    GD_TEXTS.traditional = clean(builtIn.traditional, rec.texts.traditional);
    applied = rec; return true;
  }
  function usable(rec) {
    return isObj(rec) && rec.schema === R.schema && typeof rec.id === "string" && typeof rec.time === "string" &&
      isObj(rec.texts) && isObj(rec.texts.modern) && isObj(rec.texts.traditional);
  }

  // At start (before the prayers are drawn): use texts downloaded earlier, if they are newer than the app's own.
  if (USER && builtIn) {
    var saved = get(KEY);
    if (usable(saved) && saved.id !== R.textsId && saved.time > R.textsTime) apply(saved);
    else if (saved) drop(KEY);
  }

  /* 3.4.0 < 3.5.0-gelistirme.1 < 3.5.0-gelistirme.2 < 3.5.0 */
  /* Developer edition: texts saved from this device (Kalıcı yap) or received from the private repository. */
  function devLocalTime() { try { return localStorage.getItem("gd3.devTextsTime") || R.textsTime || ""; } catch (e) { return R.textsTime || ""; } }
  if (!USER && builtIn) {
    var dsaved = get("gd3.devTextUpdate");
    if (usable(dsaved) && dsaved.id !== startId && dsaved.time > devLocalTime()) apply(dsaved); else if (dsaved && dsaved.id === startId) drop("gd3.devTextUpdate");
  }
  function cmp(a, b) {
    function parts(v) { v = String(v).replace(/^v/, ""); var m = v.split("-"), core = m[0].split(".").map(function (n) { return parseInt(n, 10) || 0; }), pre = m.length > 1 ? m.slice(1).join("-") : null;
      return { core: core, pre: pre, preN: pre ? parseInt((pre.match(/(\d+)$/) || [0, 0])[1], 10) : 0 }; }
    var x = parts(a), y = parts(b);
    for (var i = 0; i < 3; i++) { var d = (x.core[i] || 0) - (y.core[i] || 0); if (d) return d > 0 ? 1 : -1; }
    if (!x.pre && !y.pre) return 0; if (!x.pre) return 1; if (!y.pre) return -1;
    return x.preN === y.preN ? 0 : x.preN > y.preN ? 1 : -1;
  }
  /* Developer edition: new versions come from the private repository (needs a read-only token kept on this device). */
  var DEV_API = "https://api.github.com/repos/TurkAnglikan/gunluk-dua-gelistirici/releases/latest";
  function devToken() { try { return localStorage.getItem("gd3.ghToken") || ""; } catch (e) { return ""; } }
  function checkDev(hooks, manual) {
    var tok = devToken(); if (!tok || typeof fetch === "undefined") return Promise.resolve({ dev: tok ? "offline" : "notoken" });
    return fetch(DEV_API, { cache: "no-store", headers: { Authorization: "Bearer " + tok, Accept: "application/vnd.github+json" } })
      .then(function (r) { if (r.status === 401 || r.status === 403 || r.status === 404) throw new Error("token"); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (rel) {
        var v = String(rel.tag_name || "").replace(/^v/, ""), res = { dev: "same", latest: v, url: rel.html_url };
        if (v && cmp(v, R.version) > 0) { res.dev = "newer"; if (hooks.banner && (manual || get(DISMISS) !== v)) hooks.banner(v, rel.html_url); }
        return res;
      }).catch(function (e) { return { dev: e.message === "token" ? "badtoken" : "offline" }; });
  }
  function fetchJSON(url) {
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : null;
    return fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now(), { cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function onSite() { return !!R.site && location.href.indexOf(R.site) === 0; }

  /* Asks the website. hooks: {refresh(), toast(msg), banner(version, url)}; manual = the user pressed the button.
   * Resolves to {texts: "new"|"reverted"|"same"|"skipped", app: "newer"|"same", latest} */
  function check(hooks, manual) {
    hooks = hooks || {};
    if (!BASE || typeof fetch === "undefined") return Promise.reject(new Error("Güncelleme adresi yok"));
    return fetchJSON(BASE + "latest.json").then(function (info) {
      if (!isObj(info)) throw new Error("Geçersiz yanıt");
      var res = { texts: "skipped", app: "same", latest: info };
      var step = Promise.resolve();
      if (USER && builtIn && info.schema === R.schema && typeof info.id === "string") {
        if (info.id === R.textsId || !(info.time > R.textsTime)) {
          // the app's own texts are the newest
          if (applied || get(KEY)) { drop(KEY); apply(null); res.texts = "reverted"; } else res.texts = "same";
        } else if (applied && applied.id === info.id) res.texts = "same";
        else if (typeof info.texts === "string" && /^[\w.-]+\.json$/.test(info.texts)) {
          step = fetchJSON(BASE + info.texts).then(function (rec) {
            if (!usable(rec) || rec.id !== info.id) throw new Error("Metin dosyası geçersiz");
            apply(rec); put(KEY, rec); res.texts = "new";
          });
        }
      }
      return step.then(function () {
        if (res.texts === "new" || res.texts === "reverted") {
          if (hooks.refresh) hooks.refresh();
          if (hooks.toast && !manual) hooks.toast(res.texts === "new" ? "Metinler güncellendi." : "Metinler güncellendi (uygulamayla gelen metinlere dönüldü).");
        }
        if (USER && typeof info.app === "string" && cmp(info.app, R.version) > 0) {
          res.app = "newer";
          if (hooks.banner && !onSite() && (manual || get(DISMISS) !== info.app)) hooks.banner(info.app, info.download || R.site);
        }
        return res;
      });
    });
  }
  function textsDate() {
    var t = applied ? applied.time : R.textsTime;
    if (!t) return "";
    try { return new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return t.slice(0, 10); }
  }
  var DEV_TEXTS = "https://api.github.com/repos/TurkAnglikan/gunluk-dua-gelistirici/contents/guncelleme/";
  function ghRaw(name, tok) {
    return fetch(DEV_TEXTS + name + "?ref=guncelleme&t=" + Date.now(), { cache: "no-store", headers: { Authorization: "Bearer " + tok, Accept: "application/vnd.github.raw+json" } })
      .then(function (r) { if (r.status === 404) throw new Error("none"); if (r.status === 401 || r.status === 403) throw new Error("token"); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function okRaw(src) { return typeof src === "string" && src.length < 2e6 && src.indexOf("GD_TEXTS") > -1 && /^\s*\/\*/.test(src); }
  /* Newer texts uploaded to the developer repository ("Geliştirici deposuna gönder") reach every developer device:
   * shown at once, and saved into the app's own text files where the app can write them. */
  function checkDevTexts(hooks, manual) {
    hooks = hooks || {};
    var tok = devToken(); if (USER || !tok || !builtIn || typeof fetch === "undefined") return Promise.resolve({ texts: tok ? "skipped" : "notoken" });
    var current = applied ? applied.id : startId;
    return ghRaw("latest.json", tok).then(function (info) {
      if (!isObj(info) || typeof info.id !== "string") throw new Error("bad");
      if (info.id === current) return { texts: "same" };
      if (!(info.time > devLocalTime())) return { texts: "localNewer" };
      if (!/^dev-[\w.-]+\.json$/.test(info.file)) throw new Error("bad");
      return ghRaw(info.file, tok).then(function (rec) {
        if (!usable(rec) || rec.id !== info.id) throw new Error("bad");
        apply(rec);
        var raw = rec.raw || {}, wrote = Promise.resolve(false);
        if (okRaw(raw.modern) && okRaw(raw.traditional)) {
          if (window.gdDesktop && window.gdDesktop.writeContent) wrote = window.gdDesktop.writeContent({ modern: raw.modern, traditional: raw.traditional }).then(function (r) { return !!(r && r.ok); });
          else if (window.gdAndroid && window.gdAndroid.writeContent) wrote = Promise.resolve(window.gdAndroid.writeContent("modern.js", raw.modern) === "ok" && window.gdAndroid.writeContent("traditional.js", raw.traditional) === "ok");
        }
        return wrote.catch(function () { return false; }).then(function (ok) {
          if (!ok) { var keep = { schema: rec.schema, id: rec.id, time: rec.time, texts: rec.texts }; put("gd3.devTextUpdate", keep); } else drop("gd3.devTextUpdate");
          try { localStorage.setItem("gd3.devTextsTime", rec.time); } catch (e) { }
          if (hooks.refresh) hooks.refresh();
          if (hooks.toast && !manual) hooks.toast("Geliştirici metinleri güncellendi.");
          return { texts: "new", saved: ok };
        });
      });
    }).catch(function (e) { return { texts: e.message === "token" ? "badtoken" : e.message === "none" ? "none" : "offline" }; });
  }
  function markLocalSave() { try { localStorage.setItem("gd3.devTextsTime", new Date().toISOString()); } catch (e) { } drop("gd3.devTextUpdate"); }

  return {
    checkDevTexts: checkDevTexts, markLocalSave: markLocalSave, fingerprint: fingerprint,
    release: R, user: USER, check: check, checkDev: checkDev, textsDate: textsDate, cmp: cmp,
    dismiss: function (v) { put(DISMISS, v); },
    hasUpdate: function () { return !!applied; }
  };
})();
