/* Sends text changes made in edit mode straight to GitHub (developer edition only).
 *
 * The changes are applied to the CURRENT files in the repository (not to this device's copy), so nobody else's newer
 * edits are overwritten, and both files go up in ONE commit — so the checks and the text update run once.
 *   Developer build: TurkAnglikan/gunluk-dua-gelistirici, branch "kaynak"  → the developer apps get the texts.
 *   Everyone:        TurkAnglikan/turkanglikan.github.io, branch "main" AND the developer branch above
 *                    (the developer build must never be behind the user build).
 * Needs a fine-grained GitHub token with Contents: Read and write on the repositories it sends to.
 */
var GD_GITHUB = (function () {
  var API = "https://api.github.com";
  var TARGETS = {
    dev: { repo: "TurkAnglikan/gunluk-dua-gelistirici", branch: "kaynak", label: "geliştirici deposu" },
    pub: { repo: "TurkAnglikan/turkanglikan.github.io", branch: "main", label: "herkese açık depo" }
  };
  var FILES = { modern: "content/modern.js", traditional: "content/traditional.js" };

  function token() { try { return localStorage.getItem("gd3.ghToken") || ""; } catch (e) { return ""; } }
  function GhError(message, kind, status) { var e = new Error(message); e.kind = kind; e.status = status; return e; }
  function call(method, path, body, raw) {
    var t = token();
    if (!t) return Promise.reject(GhError("GitHub anahtarı girilmemiş.", "notoken"));
    return fetch(API + path, {
      method: method, cache: "no-store",
      headers: Object.assign({ Authorization: "Bearer " + t, "X-GitHub-Api-Version": "2022-11-28", Accept: raw ? "application/vnd.github.raw" : "application/vnd.github+json" },
        body ? { "Content-Type": "application/json" } : {}),
      body: body ? JSON.stringify(body) : undefined
    }).catch(function () { throw GhError("GitHub'a ulaşılamadı. İnternet bağlantınızı denetleyin.", "offline"); })
      .then(function (r) {
        if (r.ok) return raw ? r.text() : r.json();
        return r.text().then(function (txt) {
          var msg = ""; try { msg = JSON.parse(txt).message || ""; } catch (e) { }
          if (r.status === 401) throw GhError("Anahtar geçersiz ya da süresi dolmuş.", "badtoken", 401);
          if (r.status === 403 || r.status === 404) throw GhError("Anahtarın bu depoya yazma izni yok (" + (msg || r.status) + ").", "noperm", r.status);
          if (r.status === 409 || r.status === 422) throw GhError("Depo bu sırada değişti.", "conflict", r.status);
          throw GhError("GitHub hatası " + r.status + (msg ? ": " + msg : ""), "http", r.status);
        });
      });
  }
  /* What the token may do: { dev: true/false, pub: true/false } (write access), or an error kind. */
  function check() {
    return Promise.all(Object.keys(TARGETS).map(function (k) {
      return call("GET", "/repos/" + TARGETS[k].repo).then(function (r) { return !!(r.permissions && (r.permissions.push || r.permissions.admin)); })
        .catch(function (e) { if (e.kind === "badtoken" || e.kind === "offline" || e.kind === "notoken") throw e; return false; });
    })).then(function (v) { return { dev: v[0], pub: v[1] }; });
  }
  /* One commit with both files on one branch. progress(step) is called with "read", "apply", "send". */
  function commitTo(target, overrides, message, progress, attempt) {
    var T = TARGETS[target], base, report = { applied: {}, skipped: {} };
    progress("read", T);
    return call("GET", "/repos/" + T.repo + "/git/ref/heads/" + T.branch).then(function (ref) {
      base = ref.object.sha;
      return call("GET", "/repos/" + T.repo + "/git/commits/" + base);
    }).then(function (commit) {
      var regs = Object.keys(FILES).filter(function (r) { return overrides[r] && Object.keys(overrides[r]).length; });
      return Promise.all(regs.map(function (r) {
        return call("GET", "/repos/" + T.repo + "/contents/" + FILES[r] + "?ref=" + base, null, true).then(function (src) {
          var res = GD_APPLY.apply(src, overrides[r]);
          report.applied[r] = res.applied; report.skipped[r] = res.skipped;
          return res.applied.length ? { path: FILES[r], mode: "100644", type: "blob", content: res.src } : null;
        });
      })).then(function (items) {
        items = items.filter(Boolean);
        progress("apply", T);
        if (!items.length) return { none: true };
        progress("send", T);
        return call("POST", "/repos/" + T.repo + "/git/trees", { base_tree: commit.tree.sha, tree: items })
          .then(function (tree) { return call("POST", "/repos/" + T.repo + "/git/commits", { message: message, tree: tree.sha, parents: [base] }); })
          .then(function (c) { return call("PATCH", "/repos/" + T.repo + "/git/refs/heads/" + T.branch, { sha: c.sha }).then(function () { return c; }); });
      });
    }).then(function (c) {
      report.target = target; report.repo = T.repo; report.branch = T.branch;
      if (c && !c.none) { report.sha = c.sha; report.url = "https://github.com/" + T.repo + "/commit/" + c.sha; report.actions = "https://github.com/" + T.repo + "/actions"; }
      return report;
    }).catch(function (e) {
      if (e.kind === "conflict" && !attempt) return commitTo(target, overrides, message, progress, 1);   // someone pushed meanwhile: start again once
      throw e;
    });
  }
  /* to: "dev" or "pub" (pub also sends to the developer repository, first). */
  function send(to, overrides, note, progress) {
    var n = { modern: Object.keys(overrides.modern || {}).length, traditional: Object.keys(overrides.traditional || {}).length };
    var parts = []; if (n.modern) parts.push("Çağdaş " + n.modern); if (n.traditional) parts.push("Geleneksel " + n.traditional);
    var lines = [];
    ["modern", "traditional"].forEach(function (r) {
      Object.keys(overrides[r] || {}).forEach(function (k) { lines.push("- " + (r === "modern" ? "Çağdaş" : "Geleneksel") + ": “" + cut(k) + "” → “" + cut(overrides[r][k]) + "”"); });
    });
    var message = "Metin düzenlemesi: " + (n.modern + n.traditional) + " değişiklik (" + parts.join(", ") + ")" + (note ? " — " + note : "") +
      "\n\nUygulamanın düzenleme modundan gönderildi.\n\n" + lines.join("\n");
    var order = to === "pub" ? ["dev", "pub"] : ["dev"], out = [];
    return order.reduce(function (p, t) { return p.then(function () { return commitTo(t, overrides, message, progress || function () { }).then(function (r) { out.push(r); }); }); }, Promise.resolve())
      .then(function () { return out; });
  }
  function cut(s) { s = String(s).replace(/\s+/g, " "); return s.length > 90 ? s.slice(0, 87) + "…" : s; }
  return { check: check, send: send, token: token, targets: TARGETS };
})();
