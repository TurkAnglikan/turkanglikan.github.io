/* Emblems in the manner of the stained-glass windows: each is a small roundel —
 * crimson rim with gold quarries, a blue diapered field with red dots, dark leading —
 * holding a filled emblem in gold, cream, crimson and teal. Colours are fixed (not seasonal).
 * Original drawings; used beside section headings and the office title.
 */
var GD_ORN = (function () {
  var C = { lead: "#1b1714", crimson: "#a8233b", deep: "#7e1a2c", gold: "#cfa24c", goldL: "#e6c57c", goldD: "#9c7432",
    teal: "#2b7480", tealD: "#1d5560", blue: "#22465f", blueL: "#335d78", cream: "#f1e7cf", creamD: "#d9c9a3" };
  var n = 0;
  function P(d, fill, sw) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + C.lead + '" stroke-width="' + (sw || 1) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function O(cx, cy, r, fill, sw) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + C.lead + '" stroke-width="' + (sw || 1) + '"/>'; }
  // a "leaded" line: dark lead under a coloured line, as in glass
  function L(d, color, w) { w = w || 1.5; return '<path d="' + d + '" fill="none" stroke="' + C.lead + '" stroke-width="' + (w + 1.1) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function starPts(cx, cy, k, r1, r2) {
    var d = "";
    for (var i = 0; i < k * 2; i++) { var a = Math.PI / k * i - Math.PI / 2, r = i % 2 ? r2 : r1; d += (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(2) + " " + (cy + r * Math.sin(a)).toFixed(2); }
    return d + "Z";
  }
  function rays(cx, cy, k, r1, r2) {
    var d = "";
    for (var i = 0; i < k; i++) { var a = 2 * Math.PI / k * i + Math.PI / k; d += "M" + (cx + r1 * Math.cos(a)).toFixed(2) + " " + (cy + r1 * Math.sin(a)).toFixed(2) + "L" + (cx + r2 * Math.cos(a)).toFixed(2) + " " + (cy + r2 * Math.sin(a)).toFixed(2); }
    return d;
  }
  var CROSS = "M10.3 2.6h3.4l-.4 5h5.1v3.4h-5.1l.6 10.4h-4l.6-10.4H5.4V7.6h5.1z";

  /* Emblems, drawn in a 24×24 box */
  var E = {
    cross: function () { return P(CROSS, C.gold) + O(12, 9.3, 1.5, C.crimson, .8); },
    crossNimbus: function () { return L("M12 4.2a5.6 5.6 0 1 1 0 11.2a5.6 5.6 0 1 1 0-11.2", C.goldL, 1.3) + P("M10.6 3h2.8l-.3 4.6h4.6v2.8h-4.6l.5 11h-3.2l.5-11H6.3V7.6h4.6z", C.gold) + O(12, 9, 1.1, C.crimson, .7); },
    candle: function () { return P("M6.8 19.6h10.4l-1.6 2.4H8.4z", C.gold) + P("M8.6 18.4h6.8v1.2H8.6z", C.goldD) + P("M9.6 9.6h4.8v8.8H9.6z", C.cream) + P("M10.6 10.4v6.8", "none", .5) + P("M12 9.4V8", "none", .8) + P("M12 8.2c-2-1.3-2.2-3.6-.2-6.4.3 1.7 1.6 2.3 1.9 3.6.3 1.4-.3 2.3-1.7 2.8z", C.goldL, .9) + P("M12 7.6c-.8-.6-.9-1.5-.1-2.6.2.8.7 1 .8 1.6.1.5-.2.8-.7 1z", C.crimson, .5); },
    lamp: function () { return P("M3.2 15.2h12.4c1.8 0 3.2-.8 4.6-2.5l-3.4.3C15.4 11.7 13.8 11 11.8 11c-3.5 0-6.6 1.6-8.6 4.2z", C.gold) + P("M3.2 15.2c-1.7-.2-2.4-1.5-2-2.7.3-.9 1.2-1.2 2-.9", "none", 1) + P("M8 15.2v1.6c0 1 1.8 1.8 4 1.8s4-.8 4-1.8v-1.6z", C.goldD) + P("M8.2 20h7.6", "none", 1.1) + P("M11.4 11.1c0-.9.3-1.5.6-1.5s.6.6.6 1.5", C.goldD, .8) + P("M20.3 12.6c-1-.9-1-2.4.2-4 .2 1 .9 1.4 1 2.2.2.9-.3 1.5-1.2 1.8z", C.goldL, .8) + P("M20.4 12.3c-.4-.4-.4-1 .1-1.6.1.4.4.6.4.9.1.4-.1.6-.5.7z", C.crimson, .4); },
    book: function () { return P("M2.4 6.4c2.8-1.2 6.7-1.2 9.6 1.3 2.9-2.5 6.8-2.5 9.6-1.3v13.2c-2.8-1.2-6.7-1.2-9.6 1.3-2.9-2.5-6.8-2.5-9.6-1.3z", C.crimson) + P("M3.8 7.4c2.5-.8 5.6-.6 8.2 1.3v10.7c-2.6-1.8-5.7-2-8.2-1.2zM20.2 7.4c-2.5-.8-5.6-.6-8.2 1.3v10.7c2.6-1.8 5.7-2 8.2-1.2z", C.cream, .8) + P("M5.4 10.4c1.5-.3 3-.1 4.6.7M5.4 12.8c1.5-.3 3-.1 4.6.7M5.4 15.2c1.5-.3 3-.1 4.6.7", "none", .45) + L("M16.1 10v5.6M14.2 12.2h3.8", C.crimson, .9); },
    lyre: function () { return L("M7 3.6c-1.8 2.6-1.8 6.4 0 9.8L9 17M17 3.6c1.8 2.6 1.8 6.4 0 9.8L15 17", C.gold, 1.7) + L("M7.6 8.4h8.8", C.gold, 1.3) + P("M10 8.4V17M12 8.4V17M14 8.4V17", "none", .9) + '<path d="M10 8.6V17M12 8.6V17M14 8.6V17" stroke="' + C.cream + '" stroke-width=".45"/>' + P("M8.4 17h7.2v3.6H8.4z", C.gold) + O(7, 3.4, 1.1, C.crimson, .7) + O(17, 3.4, 1.1, C.crimson, .7); },
    chalice: function () { return O(12, 4.6, 2.8, C.cream, .8) + L("M12 3.2v2.8M10.6 4.6h2.8", C.crimson, .7) + P("M6.2 6.6h11.6c0 4.4-2.6 7.2-5.8 7.2s-5.8-2.8-5.8-7.2z", C.gold) + P("M7.6 8.4h8.8", "none", .5) + P("M11 13.7h2v3.5h-2z", C.goldD) + O(12, 15.2, 1.1, C.crimson, .6) + P("M7.4 21.4c0-2.6 2-4.4 4.6-4.4s4.6 1.8 4.6 4.4z", C.gold); },
    censer: function () { return L("M12 1.8v2M9.2 3.8 7.4 10M14.8 3.8l1.8 6.2", C.goldL, .7) + P("M8.4 3.8h7.2", "none", 1) + P("M7.6 10.2c.4-2.4 2.2-4 4.4-4s4 1.6 4.4 4z", C.goldD) + P("M5.6 10.2h12.8c0 3.9-2.7 6.6-6.4 6.6s-6.4-2.7-6.4-6.6z", C.gold) + O(9.5, 12.8, .8, C.crimson, .5) + O(12, 13.4, .8, C.teal, .5) + O(14.5, 12.8, .8, C.crimson, .5) + P("M10 16.6l-1 2.6h6l-1-2.6z", C.goldD) + L("M19.2 4.6c1 .7 1 1.6 0 2.3s-1 1.6 0 2.3M4.8 4.6c-1 .7-1 1.6 0 2.3s1 1.6 0 2.3", C.cream, .8); },
    fish: function () { return P("M2.4 12c3-4.7 8.8-5.7 13.3-1l4.1-3.7v9.4l-4.1-3.7C11.2 17.7 5.4 16.7 2.4 12z", C.teal) + P("M6.4 9.6c1.4 1.3 1.4 3.5 0 4.8", "none", .7) + P("M9.4 12.2c1.6-.9 3.4-.9 5 0", "none", .5) + L("M15.7 11v2", C.goldL, .6) + O(4.9, 11.2, .9, C.cream, .6) + '<circle cx="4.9" cy="11.2" r=".35" fill="' + C.lead + '"/>' + P("M10 8.3c1-1.6 2.6-2.5 4.2-2.4l-.8 2.7", C.gold, .7); },
    dove: function () { return O(16.6, 8.2, 3.6, C.gold, .8) + P("M2.8 13c2.4.4 4.6-.2 6.5-1.8L13 7.8c1.1-1 2.8-1 3.7.1l2.4.4-1.7 1.2c.2 3-1.3 5.7-4.1 7.1l2.7 3.9c-3.1-.1-5.7-1.4-7.3-3.6-2.3-.2-4.1-1.4-4.9-3.9z", C.cream) + P("M9.6 11.4 7 5.4c2.9.4 4.9 1.9 6 3.8z", "#ffffff", .9) + P("M19 8.3l1.6.6-1.7.5", C.goldD, .6) + '<circle cx="16.2" cy="9.1" r=".45" fill="' + C.lead + '"/>' + L("M8.6 16.6c-.8 1.2-.9 2.4-.4 3.6", C.crimson, .6); },
    heart: function () { return P("M12 21s-8-4.9-8-11.1A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9C20 16.1 12 21 12 21z", C.crimson) + P("M8 9.6c.6-1.3 1.8-2 3-2", "none", .5) + L("M12 9.6v6.6M9.6 12h4.8", C.goldL, 1.2); },
    chiRho: function () { return L("M7.2 9.6l9.6 7.6M16.8 9.6l-9.6 7.6", C.gold, 1.7) + L("M12 2.8v18.4", C.goldL, 1.9) + L("M12 3h2.6a3.2 3.2 0 0 1 0 6.4H12", C.goldL, 1.6) + O(12, 13.4, 1.2, C.crimson, .6); },
    star8: function () { return P(starPts(12, 12, 8, 10, 4.9), C.gold) + P(starPts(12, 12, 8, 6.4, 3.4), C.goldL, .6) + O(12, 12, 2.3, C.crimson, .8) + '<circle cx="12" cy="12" r=".8" fill="' + C.cream + '"/>'; },
    lily: function () { return P("M12 2.4c-2.3 2.4-2.8 5.8-1.2 9.4h2.4c1.6-3.6 1.1-7-1.2-9.4z", C.gold) + P("M10.9 11.8C8.2 9 3.8 10 4.3 13.4c.4 2.3 3 2.7 4.5 1.4.9-.8.7-2-.2-2.3M13.1 11.8c2.7-2.8 7.1-1.8 6.6 1.6-.4 2.3-3 2.7-4.5 1.4-.9-.8-.7-2 .2-2.3", C.gold) + P("M7.4 14.4h9.2v2H7.4z", C.crimson, .9) + P("M12 16.4v5.2M10 21.6h4", "none", 1.2) + L("M12 16.4v5", C.gold, .9); },
    crown: function () { return P("M4 17.6 2.6 8l4.8 4L12 4.8l4.6 7.2L21.4 8 20 17.6z", C.gold) + P("M4 17.6h16v2.8H4z", C.crimson) + O(8, 19, .9, C.goldL, .5) + O(12, 19, .9, C.teal, .5) + O(16, 19, .9, C.goldL, .5) + O(2.6, 7.4, 1.2, C.crimson, .7) + O(12, 4, 1.3, C.teal, .7) + O(21.4, 7.4, 1.2, C.crimson, .7) + P("M7.5 15.6h9", "none", .5); },
    scroll: function () { return P("M6 4.4h11.6a2.3 2.3 0 0 1 0 4.6H8.4V19.6H6.2a2.3 2.3 0 0 1-2.3-2.3V6.7A2.3 2.3 0 0 1 6 4.4z", C.cream) + P("M8.4 9h11.4v10.6H8.4z", C.cream) + P("M6 4.4a2.3 2.3 0 0 1 2.4 2.3v12.9M19.8 19.6a2.3 2.3 0 0 0 0-4.6", C.creamD, .9) + L("M11 11.6h6.2M11 14h6.2M11 16.4h4", C.crimson, .6); },
    rosette: function () { return P("M12 7.6a3.7 3.7 0 1 1 4.4 4.4 3.7 3.7 0 1 1-4.4 4.4 3.7 3.7 0 1 1-4.4-4.4A3.7 3.7 0 1 1 12 7.6z", C.crimson) + O(12, 12, 2.2, C.gold, .8) + '<circle cx="12" cy="12" r=".8" fill="' + C.cream + '"/>' + O(12, 5.6, .7, C.goldL, .4) + O(18.4, 12, .7, C.goldL, .4) + O(12, 18.4, .7, C.goldL, .4) + O(5.6, 12, .7, C.goldL, .4); },
    sun: function () { return L(rays(12, 12, 12, 6.4, 10), C.goldL, 1.2) + O(12, 12, 5, C.gold) + O(12, 12, 2.6, C.goldL, .6) + '<circle cx="12" cy="12" r=".9" fill="' + C.crimson + '"/>'; },
    sunrise: function () { return L("M12 4.6v2.6M5.4 7.6l1.8 1.8M18.6 7.6l-1.8 1.8M2.6 12.8h2.6M18.8 12.8h2.6", C.goldL, 1.2) + P("M6.6 16.4a5.4 5.4 0 0 1 10.8 0z", C.gold) + P("M2.2 16.4h19.6v2.4H2.2z", C.teal) + P("M2.2 18.8h19.6v2.2H2.2z", C.tealD) + P("M9.4 14.2a2.6 2.6 0 0 1 5.2 0", "none", .5); },
    moon: function () { return P("M14 3a9 9 0 1 0 6.4 15.4A7.2 7.2 0 0 1 14 3z", C.cream) + P("M9 8.6c-1 1.8-1.1 4-.2 6", "none", .5) + P(starPts(18.2, 6, 4, 3.4, 1.1), C.gold, .7) + P(starPts(20.6, 12.4, 4, 1.8, .6), C.goldL, .5); }
  };

  function roundel(name) {
    var id = "gdr" + (++n), em = (E[name] || E.cross)();
    var quarries = "";
    for (var i = 0; i < 16; i++) {
      var a = i * 22.5;
      quarries += '<rect x="-1.15" y="-.8" width="2.3" height="1.6" fill="' + C.gold + '" transform="rotate(' + a + ' 24 24) translate(24 3.7)"/>';
    }
    var diaper = "";
    for (var k = -48; k <= 48; k += 6) diaper += "M" + k + " 0L" + (k + 48) + " 48M" + (k + 48) + " 0L" + k + " 48";
    var dots = "";
    for (var x = 3; x < 48; x += 6) for (var y = 0; y < 48; y += 6) dots += '<circle cx="' + ((x + (y / 6) % 2 * 3) % 48) + '" cy="' + y + '" r=".85"/>';
    return '<defs><clipPath id="' + id + '"><circle cx="24" cy="24" r="17.6"/></clipPath></defs>' +
      '<circle cx="24" cy="24" r="23.4" fill="' + C.lead + '"/><circle cx="24" cy="24" r="22.2" fill="' + C.crimson + '"/>' + quarries +
      '<circle cx="24" cy="24" r="18.6" fill="' + C.lead + '"/><circle cx="24" cy="24" r="17.6" fill="' + C.blue + '"/>' +
      '<g clip-path="url(#' + id + ')"><path d="' + diaper + '" stroke="' + C.blueL + '" stroke-width=".7" fill="none"/><g fill="' + C.crimson + '">' + dots + "</g>" +
      '<circle cx="24" cy="24" r="14" fill="' + C.blue + '" opacity=".55"/></g>' +
      '<circle cx="24" cy="24" r="17.6" fill="none" stroke="' + C.goldD + '" stroke-width=".6"/>' +
      '<g transform="translate(7.9 7.9) scale(1.342)">' + em + "</g>";
  }
  function svg(name, cls) {
    return '<svg class="' + (cls || "orn") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + roundel(name) + "</svg>";
  }

  /* Section headings → emblem (by the heading's key in the texts) */
  var SECTION = {
    opening: "candle", sentences: "candle", exhortation: "scroll", confession: "heart", absolution: "dove",
    invitatory: "lyre", venite: "lyre", psalter: "lyre", psalms: "lyre", psalm: "lyre", hymn: "lyre",
    lessons: "book", firstLesson: "book", secondLesson: "book", reading: "book",
    canticle: "star8", creed: "chiRho", prayers: "censer", suffrages: "censer", preces: "censer", responsory: "censer",
    lordsPrayer: "crossNimbus", collectOfDay: "chalice", collects: "lamp", mission: "fish", thanksgiving: "lily",
    chrysostom: "crown", closing: "cross", meditation: "lamp"
  };
  var OFFICE = { morning: "sunrise", midday: "sun", evening: "lamp", compline: "moon" };

  return { svg: svg, emblems: E, section: SECTION, office: OFFICE, colors: C };
})();
if (typeof module !== "undefined") module.exports = GD_ORN;
