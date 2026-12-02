/* Günlük Dua — the day's collect as a picture to share.
 * Drawn on the device each time from the text currently shown (edits, text updates and the chosen form included), in
 * the look of the office page: paper inside the crimson band with gold quarries between dark leading, a fine gold
 * rule, the chalice roundel of the collect, the gothic drop cap on its blue diapered field, the liturgical colour,
 * and the app's name. The card grows with the text; very long prayers get slightly smaller type.
 *   GD_SHARE.card({ text, label, day, form, color }) → Promise<Blob> (PNG, 1080 px wide)
 */
var GD_SHARE = (function () {
  var C = { lead: "#1b1714", crimson: "#a8233b", gold: "#cfa24c", goldL: "#e6c57c", blue: "#22465f", blueL: "#335d78",
    paper: "#fdfcf9", ink: "#1c1a17", soft: "#55504a", faint: "#857e74", rule: "#e7e2d9" };
  var SEASON = { red: "#a8241c", green: "#2f6a3b", purple: "#5b2b84", white: "#9a7a22", black: "#3a3733", rose: "#b5577a", blue: "#2b4f86" };
  var BOOK = '"Libre Caslon Text", Georgia, "Times New Roman", serif', GOTH = '"Grenze Gotisch", "Libre Caslon Text", Georgia, serif';
  var W = 1080, BAND = 30;

  function fonts(text) {
    if (typeof document === "undefined" || !document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = "ÇĞİÖŞÜçğıöşüâîû" + String(text).slice(0, 200);
    return Promise.all([
      document.fonts.load("400 40px " + BOOK, sample), document.fonts.load("700 40px " + BOOK, sample),
      document.fonts.load("600 90px " + GOTH, sample.slice(0, 40))
    ]).catch(function () { });
  }
  function image(src) {
    return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; });
  }
  function roundel(name) {
    if (typeof GD_ORN === "undefined") return Promise.resolve(null);
    var svg = GD_ORN.svg(name, "orn").replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" ');
    return image("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
  }
  function logo() {
    var el = typeof document !== "undefined" && document.querySelector(".wordmark__logo");
    return image(el && el.src ? el.src : "img/logo.png");
  }

  /* Words → lines; the first `indentLines` lines are narrower (beside the drop cap). */
  function wrap(ctx, text, width, indent, indentLines) {
    var words = text.split(/\s+/).filter(Boolean), lines = [], cur = [];
    function avail() { return lines.length < indentLines ? width - indent : width; }
    words.forEach(function (w) {
      var test = cur.concat(w).join(" ");
      if (cur.length && ctx.measureText(test).width > avail()) { lines.push(cur); cur = [w]; }
      else cur.push(w);
    });
    if (cur.length) lines.push(cur);
    return lines;
  }
  /* A heading in balanced lines (no lone last word), as text-wrap: balance does on the page. */
  function balance(ctx, text, width) {
    var lines = wrap(ctx, text, width, 0, 0);
    if (lines.length < 2) return lines;
    var lo = width * 0.4, hi = width, best = lines;
    for (var i = 0; i < 18; i++) { var mid = (lo + hi) / 2, t = wrap(ctx, text, mid, 0, 0); if (t.length > lines.length) lo = mid; else { hi = mid; best = t; } }
    return best;
  }
  function spaced(ctx, s, cx, y, track) {
    var chars = Array.from(s), widths = chars.map(function (c) { return ctx.measureText(c).width; }), total = widths.reduce(function (a, b) { return a + b; }, 0) + track * (chars.length - 1), x = cx - total / 2;
    chars.forEach(function (c, i) { ctx.fillText(c, x, y); x += widths[i] + track; });
  }

  /* The frame of the page: crimson band, dashed gold quarries, dark leading, fine gold rule inside. */
  function frame(ctx, H) {
    ctx.fillStyle = C.lead; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.crimson; ctx.fillRect(3, 3, W - 6, H - 6);
    ctx.fillStyle = C.paper; ctx.fillRect(BAND, BAND, W - 2 * BAND, H - 2 * BAND);
    ctx.strokeStyle = C.lead; ctx.lineWidth = 3; ctx.strokeRect(BAND - 1.5, BAND - 1.5, W - 2 * BAND + 3, H - 2 * BAND + 3);
    ctx.save(); ctx.setLineDash([16, 9]); ctx.strokeStyle = C.gold; ctx.lineWidth = 9;
    ctx.strokeRect(BAND / 2 + 1, BAND / 2 + 1, W - BAND - 2, H - BAND - 2); ctx.restore();
    ctx.strokeStyle = "rgba(207,162,76,.7)"; ctx.lineWidth = 2; ctx.strokeRect(BAND + 22, BAND + 22, W - 2 * BAND - 44, H - 2 * BAND - 44);
  }
  /* The drop cap: crimson frame with gold quarries, blue diapered field, gothic initial in gold. */
  function dropCap(ctx, letter, x, y, s) {
    ctx.fillStyle = C.lead; ctx.fillRect(x - 2, y - 2, s + 4, s + 4);
    ctx.fillStyle = C.crimson; ctx.fillRect(x, y, s, s);
    ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = C.gold; ctx.lineWidth = 3.5; ctx.strokeRect(x + 3.5, y + 3.5, s - 7, s - 7); ctx.restore();
    var f = 11, fx = x + f, fy = y + f, fs = s - 2 * f;
    ctx.fillStyle = C.lead; ctx.fillRect(fx - 2, fy - 2, fs + 4, fs + 4);
    ctx.save(); ctx.beginPath(); ctx.rect(fx, fy, fs, fs); ctx.clip();
    ctx.fillStyle = C.blue; ctx.fillRect(fx, fy, fs, fs);
    ctx.strokeStyle = C.blueL; ctx.lineWidth = 1.6;
    for (var d = -fs; d < fs * 2; d += 16) { ctx.beginPath(); ctx.moveTo(fx + d, fy); ctx.lineTo(fx + d + fs, fy + fs); ctx.moveTo(fx + d, fy + fs); ctx.lineTo(fx + d + fs, fy); ctx.stroke(); }
    ctx.fillStyle = C.crimson;
    for (var i = 8; i < fs; i += 16) for (var j = 8; j < fs; j += 16) { ctx.beginPath(); ctx.arc(fx + i, fy + j, 2, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.font = "600 " + Math.round(s * 0.74) + "px " + GOTH; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = C.lead; ctx.strokeText(letter, x + s / 2, y + s / 2 + s * 0.04);
    ctx.fillStyle = C.goldL; ctx.fillText(letter, x + s / 2, y + s / 2 + s * 0.04);
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  }

  function card(o) {
    var text = String(o.text || "").replace(/\s+/g, " ").trim();
    return Promise.all([fonts(text + (o.day || "")), roundel("chalice"), logo()]).then(function (r) {
      var orn = r[1], lg = r[2];
      var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d");
      var X = BAND + 84, TW = W - 2 * X, m = /^([\s"“‘'(«]*)(\p{L})([\s\S]*)$/u.exec(text), lead = m ? m[1] : "", letter = m ? m[2] : "", rest = m ? m[3] : text;
      var dayLines, size = 40, lh, lines, cap, indent, body, H;
      function layout() {
        lh = Math.round(size * 1.56); cap = lh * 2 - 10; indent = letter ? cap + Math.round(size * 0.55) : 0;
        ctx.font = "400 " + size + "px " + BOOK;
        lines = wrap(ctx, lead + rest, TW, indent, letter ? 2 : 0);
        ctx.font = "400 46px " + BOOK; dayLines = o.day ? balance(ctx, o.day, TW - 40) : [];
        body = Math.max(lines.length * lh, letter ? cap + 6 : 0);
        return BAND + 60 + 132 + 30 + 34 + 26 + dayLines.length * 60 + 34 + 8 + 50 + body + 56 + 90 + BAND + 40;
      }
      H = layout();
      while (H > 1920 && size > 30) { size -= 2; H = layout(); }
      var extra = Math.max(0, 1080 - H); H = Math.max(H, 1080);
      canvas.width = W; canvas.height = H;
      frame(ctx, H);
      var y = BAND + 60 + Math.round(extra / 2);
      if (orn) ctx.drawImage(orn, W / 2 - 66, y, 132, 132);
      y += 132 + 30;
      ctx.fillStyle = C.soft; ctx.font = "400 26px " + BOOK; ctx.textBaseline = "top";
      spaced(ctx, (o.label || "Günün Duası").toLocaleUpperCase("tr-TR"), W / 2, y, 5);
      y += 34 + 26;
      ctx.fillStyle = C.ink; ctx.font = "400 46px " + BOOK; ctx.textAlign = "center";
      dayLines.forEach(function (l) { ctx.fillText(l.join(" "), W / 2, y); y += 60; });
      ctx.textAlign = "left";
      y += 34;
      ctx.fillStyle = SEASON[o.color] || "#8a2c25"; ctx.fillRect(W / 2 - 60, y, 120, 8);
      y += 8 + 50;
      if (letter) dropCap(ctx, letter, X, y + 6, cap);
      ctx.fillStyle = C.ink; ctx.font = "400 " + size + "px " + BOOK; ctx.textBaseline = "alphabetic";
      lines.forEach(function (words, i) {
        ctx.fillText(words.join(" "), i < 2 && letter ? X + indent : X, y + i * lh + size);   // left-aligned, as on the page
      });
      y += body + 56;
      ctx.strokeStyle = C.rule; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X, y); ctx.lineTo(W - X, y); ctx.stroke();
      y += 30;
      var fy = y + 30, lx = X;
      if (lg) { ctx.drawImage(lg, X, y, 60, 60); lx = X + 76; }
      ctx.textBaseline = "middle"; ctx.fillStyle = C.ink; ctx.font = "400 32px " + BOOK; ctx.fillText("Günlük Dua", lx, fy);
      var nw = ctx.measureText("Günlük Dua").width;
      ctx.fillStyle = C.faint; ctx.font = "400 26px " + BOOK; if (o.form) ctx.fillText("· " + o.form, lx + nw + 14, fy);
      ctx.textAlign = "right"; ctx.fillText("turkanglikan.github.io", W - X, fy); ctx.textAlign = "left";
      return new Promise(function (res, rej) { canvas.toBlob(function (b) { b ? res(b) : rej(new Error("Resim oluşturulamadı")); }, "image/png"); });
    });
  }

  /* Hands the picture to the device: the phone's share menu (Android app or the browser), otherwise saves it and
     copies it, so it can be pasted into any program. Resolves to "shared", "saved" or "cancelled". */
  function share(blob, fileName, caption) {
    if (typeof gdAndroid !== "undefined" && typeof gdAndroid.shareImage === "function") {
      return new Promise(function (res, rej) {
        var fr = new FileReader();
        fr.onload = function () { var r = gdAndroid.shareImage(String(fr.result).split(",")[1], fileName, caption); r === "ok" ? res("shared") : rej(new Error(r)); };
        fr.onerror = function () { rej(new Error("Resim hazırlanamadı")); };
        fr.readAsDataURL(blob);
      });
    }
    var file = typeof File !== "undefined" ? new File([blob], fileName, { type: "image/png" }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], text: caption }).then(function () { return "shared"; }, function (e) { if (e && e.name === "AbortError") return "cancelled"; throw e; });
    }
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    var copy = navigator.clipboard && typeof ClipboardItem !== "undefined"
      ? navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]).then(function () { return "saved+copied"; }, function () { return "saved"; })
      : Promise.resolve("saved");
    return copy;
  }

  return { card: card, share: share };
})();
