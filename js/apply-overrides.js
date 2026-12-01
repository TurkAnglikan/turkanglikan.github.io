/* Writes text changes made in the app's edit mode into the content files (content/modern.js, content/traditional.js).
 * Used by the desktop app (which saves the files directly) and by the web version (which offers them for download).
 *
 * overrides: { "original text as shown": "new text", ... } for one file.
 * Returns { src, applied: [original texts], skipped: [original texts] }.
 */
var GD_APPLY = (function () {
  function q(s) { return String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n"); }
  function unq(s) { return s.replace(/\\(["\\n])/g, function (_, c) { return c === "n" ? "\n" : c; }); }
  function re(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function apply(src, overrides) {
    var applied = [], skipped = [];
    // Collect endings such as  var E = "; … Amin.";  (texts built as "…" + E)
    var ends = [], m, er = /var (E\d?) = "((?:[^"\\]|\\.)*)";/g;
    while ((m = er.exec(src))) ends.push({ name: m[1], text: unq(m[2]) });
    ends.sort(function (a, b) { return b.text.length - a.text.length; });

    Object.keys(overrides || {}).forEach(function (k) {
      var v = overrides[k], done = false;
      if (typeof v !== "string" || v === k) return;
      // 1. a whole text in quotation marks
      var lit = '"' + q(k) + '"';
      if (src.indexOf(lit) > -1) { src = src.split(lit).join('"' + q(v) + '"'); done = true; }
      // 2. a text built from a body and an ending:  "body" + E
      if (!done) ends.forEach(function (e) {
        if (done || k.slice(-e.text.length) !== e.text) return;
        var kb = k.slice(0, k.length - e.text.length), pat = new RegExp('"' + re(q(kb)) + '"(\\s*\\+\\s*)' + e.name + "\\b", "g");
        if (!pat.test(src)) return;
        pat.lastIndex = 0;
        if (v.slice(-e.text.length) === e.text) {
          var vb = v.slice(0, v.length - e.text.length);   // ending unchanged: keep it shared
          src = src.replace(pat, function (_, plus) { return '"' + q(vb) + '"' + plus + e.name; });
        } else src = src.replace(pat, function () { return '"' + q(v) + '"'; });   // ending changed for this prayer only
        done = true;
      });
      (done ? applied : skipped).push(k);
    });
    return { src: src, applied: applied, skipped: skipped };
  }

  // Lets installed web copies (phones) fetch the changed files: a new cache name in sw.js.
  function bumpServiceWorker(src) {
    var d = new Date(), stamp = d.getFullYear() + "" + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + "-" + ("0" + d.getHours()).slice(-2) + ("0" + d.getMinutes()).slice(-2);
    return src.replace(/var VERSION = "[^"]*";/, 'var VERSION = "gunluk-dua-' + stamp + '";');
  }

  return { apply: apply, bumpServiceWorker: bumpServiceWorker };
})();
if (typeof module !== "undefined") module.exports = GD_APPLY;
