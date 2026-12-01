/* Thomas Cranmer, the guide: a small pixel figure in the corner who explains the app the first time you use each part.
 * GD_CRANMER.init({enabled}), .tip(key) once per key, .say(text), .setEnabled(on), .resetTips()
 * Turned off completely in Settings → "Rehber: Thomas Cranmer". */
var GD_CRANMER = (function () {
  "use strict";
  // 28 × 33 pixels. k outline, c/C cap, s/S skin, h brows/hair, e eyes, m mouth, w/W beard, b/B chimere, r/R rochet, d/D book, g/G gold
  var ROWS = ["......kkkkkkkkkkkkkkkk......", ".....kcccccccCcccccccck.....", "....kcccCCcccccccccccccck...", "....kkkkcccccccccccccckkk...",
    "......kcccccccccccccck......", "......khcssssssssssshk......", "......khshhsssssshhshk......", "......ksssessssssesssk......",
    "......kssssssSSsssssskk.....", ".......kssssSSSSssssk.......", ".......kwwssssssssswwk......", "......kwwwwwmmmmmwwwwwk.....",
    "......kwwwwwwwwwwwwwwwk.....", ".....kbkwwwwwwwwwwwwwkbk....", "...kkbbkwwwwwwwwwwwwwkbbkk..", "..kbbbbbkwwwwwwwwwwwkbbbbbk.",
    "..kbbbbbbkwwwwwwwwWkbbbbbbk.", ".kbbbBbbbkwwwwwwwWWkbbbBbbbk", ".kbbBbbbbbkwwwwWWWkbbbbbBbbk", ".kbbbbbbbbbkwwWWWkbbbbbbbbbk",
    ".krrbbbbbbbbkWWWkbbbbbbbbrrk", "krrrrbbbbbbbbkkkbbbbbbbrrrrk", "krRrrrkddddddddddddddkrrrRrk", "krrRrrkddddddgdddddddkrrRrrk",
    ".krrrrkdddddgggddddddkrrrrk.", ".kkrsskddddddgdddddddksskkk.", "...kssskdddddgddddddDksssk..", "....kkbkGGGGGGGGGGGGGkbkk...",
    "....kbbbkkkkkkkkkkkkkbbbk...", "....kbbbbbbBbbbbbbbbbbbbk...", "....kbbbbbBbbbbbbbbbbbbbk...", "....kbbbbbbbbbbbbbbbbbbbk...",
    "....kkkkkkkkkkkkkkkkkkkkk..."];
  var PAL = { k: "#1b1714", c: "#24201e", C: "#4e4440", s: "#eabe96", S: "#c68c68", h: "#d6d2c8", e: "#1b1714", m: "#822e2e",
    w: "#f6f2e8", W: "#c8c0b0", b: "#262632", B: "#484a5c", r: "#faf7ee", R: "#d0c8b8", d: "#a8233b", D: "#6c1424", g: "#d4a64e", G: "#96702a" };

  function rects(rows, skip) {
    var out = "";
    rows.forEach(function (row, y) {
      var x = 0;
      while (x < row.length) {
        var ch = row[x], n = 1;
        if (ch === "." || (skip && skip.indexOf(ch) >= 0)) { x++; continue; }
        while (row[x + n] === ch) n++;
        out += '<rect x="' + x + '" y="' + y + '" width="' + n + '" height="1" fill="' + PAL[ch] + '"/>';
        x += n;
      }
    });
    return out;
  }
  function sprite() {
    // Separate layers so the eyes can blink and the mouth can move.
    var eyeRows = ROWS.map(function (r) { return r.replace(/[^e]/g, "."); });
    var eyesOpen = '<g class="cr-eyes">' + rects(eyeRows, null) + "</g>";
    var mouthOpen = '<g class="cr-mouth"><rect x="12" y="11" width="5" height="2" fill="' + PAL.m + '"/><rect x="13" y="12" width="3" height="1" fill="#4a1414"/></g>';
    return '<svg class="cr-sprite" viewBox="0 0 28 33" shape-rendering="crispEdges" aria-hidden="true">' +
      rects(ROWS.map(function (r) { return r.replace(/e/g, "s"); }), null) + eyesOpen + mouthOpen + "</svg>";
  }

  var TIPS = {
    welcome: "Selam! Ben Thomas Cranmer. 1549'da ilk Ortak Dua Kitabı'nı ben derledim. Bu uygulamada sana yol göstereyim. Beni istemezsen Ayarlar'dan kapatabilirsin.",
    home: "Burası ana sayfa. Günün dualarına buradan geçersin; kaç gündür üst üste dua ettiğini de burada görürsün.",
    city: "Nereden dua ettiğini yazarsan seni dua haritasına eklerim. Yalnızca şehrin görünür; adın ya da tam konumun paylaşılmaz.",
    map: "Haritadaki kırmızı noktalar şu anda uygulaması açık olan ve dua eden kardeşlerin. Altın nokta sensin.",
    office: "Kırmızı ya da italik satırlar yönergedir; okunmaz. “Okuyan” satırlarını biri okur, “Topluluk” (geleneksel biçimde “Cemaat”) satırlarını hep birlikte karşılık verirsiniz.",
    verses: "Altı noktalı ayet adlarına dokunursan metin açılır. Telefonunda YouVersion Kutsal Kitap uygulaması varsa onda, yoksa tarayıcıda.",
    chant: "Ezgili dua bölümü yakında geliyor: Gregoryen notalarla, dinleyebileceğin bir çalarla birlikte.",
    calendar: "Takvimde renkler bayramları gösterir. Bir güne dokunursan o günün dualarına gidersin.",
    settings: "Ayarlar'da yazı boyutunu, renkleri ve Kutsal Kitap çevirini seçebilirsin. Çeviri yüklersen okumalar duanın içinde görünür.",
    streak: "Bugünkü duan kaydedildi. Ne güzel! Yarın da gel, seriyi sürdürelim."
  };
  var GENERAL = ["home", "office", "verses", "calendar", "settings", "map"];
  var el = null, bubble = null, enabled = true, seen = {}, talkTimer = null, blinkTimer = null, typeTimer = null, queue = [], cycle = 0, hideTimer = null;

  function load() { try { seen = JSON.parse(localStorage.getItem("gd3.cranmerSeen")) || {}; } catch (e) { seen = {}; } }
  function store() { try { localStorage.setItem("gd3.cranmerSeen", JSON.stringify(seen)); } catch (e) { } }

  function build() {
    el = document.createElement("div");
    el.className = "cranmer"; el.id = "cranmer";
    el.innerHTML = '<div class="cr-bubble" role="status" aria-live="polite" hidden><p class="cr-text"></p>' +
      '<div class="cr-btns"><button type="button" class="cr-ok">Anladım</button><button type="button" class="cr-off">Rehberi kapat</button></div></div>' +
      '<button type="button" class="cr-body" aria-label="Thomas Cranmer — ipucu">' + sprite() + "</button>";
    document.body.appendChild(el);
    bubble = el.querySelector(".cr-bubble");
    el.querySelector(".cr-body").addEventListener("click", function () {
      if (!bubble.hidden) { close(); return; }
      var k = GENERAL[cycle++ % GENERAL.length]; say(TIPS[k]);
    });
    el.querySelector(".cr-ok").addEventListener("click", close);
    el.querySelector(".cr-off").addEventListener("click", function () {
      setEnabled(false);
      if (GD_CRANMER.onDisable) GD_CRANMER.onDisable();
    });
    blink();
  }
  function blink() {
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(function () {
      if (el) { el.classList.add("is-blink"); setTimeout(function () { if (el) el.classList.remove("is-blink"); }, 160); }
      blink();
    }, 2500 + Math.random() * 3000);
  }
  function say(text) {
    if (!enabled) return;
    if (!el) build();
    el.hidden = false; el.classList.remove("is-tucked");
    var p = el.querySelector(".cr-text"), i = 0;
    bubble.hidden = false; p.textContent = "";
    clearInterval(typeTimer); clearInterval(talkTimer); clearTimeout(hideTimer);
    el.classList.add("is-talking");
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { p.textContent = text; el.classList.remove("is-talking"); return; }
    talkTimer = setInterval(function () { el.classList.toggle("mouth-open"); }, 130);
    typeTimer = setInterval(function () {
      i += 2; p.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(typeTimer); clearInterval(talkTimer); el.classList.remove("is-talking", "mouth-open"); }
    }, 28);
  }
  function close() {
    if (!bubble) return;
    bubble.hidden = true; clearInterval(typeTimer); clearInterval(talkTimer);
    el.classList.remove("is-talking", "mouth-open");
    if (queue.length) setTimeout(function () { var k = queue.shift(); seen[k] = 1; store(); say(TIPS[k]); }, 350);
  }
  function tip(key) {
    if (!enabled || seen[key] || !TIPS[key]) return;
    if (bubble && !bubble.hidden) { if (queue.indexOf(key) < 0) queue.push(key); return; }
    seen[key] = 1; store(); say(TIPS[key]);
  }
  function setEnabled(on) {
    enabled = !!on;
    try { localStorage.setItem("gd3.cranmer", JSON.stringify(enabled)); } catch (e) { }
    if (!enabled) { queue = []; if (el) { el.remove(); el = null; bubble = null; } clearTimeout(blinkTimer); }
    else if (!el) build();
  }
  /* On phones he steps aside while you scroll down through a prayer, and comes back when you scroll up. */
  var lastY = 0;
  window.addEventListener("scroll", function () {
    if (!el) return;
    var y = window.scrollY, down = y > lastY + 4, up = y < lastY - 4;
    if (down && y > 120 && (!bubble || bubble.hidden)) el.classList.add("is-tucked");
    if (up || y < 60) el.classList.remove("is-tucked");
    if (down || up) lastY = y;
  }, { passive: true });

  return {
    init: function (opts) {
      load();
      var on = true; try { var v = localStorage.getItem("gd3.cranmer"); if (v !== null) on = JSON.parse(v); } catch (e) { }
      enabled = on && !(opts && opts.enabled === false);
      if (enabled) build();
      return enabled;
    },
    tip: tip, say: say, close: close, setEnabled: setEnabled, clearQueue: function () { queue = []; if (bubble && !bubble.hidden) close(); },
    isEnabled: function () { return enabled; },
    resetTips: function () { seen = {}; store(); },
    onDisable: null, TIPS: TIPS
  };
})();
