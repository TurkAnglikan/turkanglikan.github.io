/* Özel Dualar ve İbadetler: builds the devotions in the same block format as the daily prayers.
 * Each language form follows its own calendar: traditional = the 1662 calendar (GD_CAL62), contemporary = 1979 (GD_CAL79).
 *   GD_DEVOTIONS.list(reg, dn)               → [{id, name, hint, note, icon}]
 *   GD_DEVOTIONS.build(id, reg, dn, opts)    → {title, blocks}
 * opts: {marian, rite1979, name, part (family), day (psalter), psalm (one psalm), set (rosary)}
 */
var GD_DEVOTIONS = (function () {
  "use strict";
  var ORDER = ["litany", "psalter", "stations", "angelus", "rosary", "family", "departed"];
  var ICON = { litany: "censer", psalter: "lyre", stations: "crossNimbus", angelus: "lily", reginaCaeli: "lily", rosary: "rosette", family: "lamp", departed: "candle" };
  var L62 = typeof GD_LECT1662 !== "undefined" ? GD_LECT1662 : null;

  function H(t) { return { type: "h2", text: t }; }
  function R(t) { return { type: "rubric", text: t }; }
  function P(t) { return { type: "people", text: t }; }
  function LD(t) { return { type: "leader", text: t }; }
  function VR(p) { return { type: "vr", pairs: p }; }
  function KY(l) { return { type: "kyrie", lines: l }; }
  function LIT(petitions, response) { return { type: "litany", petitions: petitions, response: response }; }
  function LINES(l, people, title) { return { type: "lines", lines: l, people: !!people, title: title || null }; }
  function PR(text, title) { return { type: "prayer", text: text, title: title || null }; }
  function S(ref, kind, title, extra) { var b = { type: "scripture", ref: ref, kind: kind, title: title || null }; if (extra) for (var k in extra) b[k] = extra[k]; return b; }
  function cap(t) { return t ? t.charAt(0).toLocaleUpperCase("tr") + t.slice(1) : t; }
  function lordsPrayer(T) { return S(T.canticles.lordsPrayer.ref, "prayer", T.canticles.lordsPrayer.title, { people: true }); }
  function grace(T) { return S("2 Cor 13:14", "prayer", T.id === "traditional" ? "Takdis" : "Lütuf"); }

  /* ---------- the church year, from each form's own calendar ---------- */
  function season(reg, dn) {
    if (reg === "traditional" && typeof GD_CAL62 !== "undefined") {
      var s = GD_CAL62.day(dn).season;
      return s === "whitsun" ? "pentecost" : s === "trinity" ? "ordinary" : s;
    }
    var l = GD_CAL79.locate(dn);
    if (l.season === "easter" && l.pentecost) return "pentecost";
    return { advent: 1, christmas: 1, epiphany: 1, lent: 1, holyweek: 1, easter: 1 }[l.season] ? l.season : "ordinary";
  }
  function eastertide(reg, dn) { var s = season(reg, dn); return s === "easter" || s === "pentecost" && reg === "traditional" || (reg === "modern" && GD_CAL79.locate(dn).season === "easter"); }
  function dow(dn) { return GD_CAL79.ymd(dn).dow; }
  function rogation(dn) { var y = GD_CAL79.ymd(dn).y, e = GD_CAL79.easter(y); return dn >= e + 36 && dn <= e + 38; }

  function list(reg, dn) {
    var D = GD_TEXTS[reg].devotions, se = season(reg, dn), d = dow(dn), t = GD_CAL79.ymd(dn), hour = new Date().getHours();
    return ORDER.map(function (id) {
      var real = id === "angelus" && eastertide(reg, dn) && opt("marian", true) ? "reginaCaeli" : id, note = "";
      if (id === "litany" && (reg === "traditional" ? (d === 0 || d === 3 || d === 5) : (se === "lent" || se === "holyweek" || rogation(dn)))) note = "Bugün okunması uygun";
      if (id === "stations" && d === 5 && (se === "lent" || se === "holyweek")) note = "Bugün okunması uygun";
      if (id === "departed" && reg === "modern" && t.m === 11 && t.d === 2) note = "Bugün: ölmüş bütün imanlılar";
      if (id === "angelus" && (hour === 6 || hour === 12 || hour === 18)) note = "Şimdi Angelus vakti";
      return { id: id, real: real, name: D.names[real], hint: D.hints[real], note: note, icon: ICON[real] };
    });
  }
  function opt(k, def) { try { var v = localStorage.getItem("gd3.dev." + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } }

  /* ---------- the devotions ---------- */
  function litany(T, D) {
    var L = D.litany, o = [R(L.rubric)];
    o.push(VR(L.invocations), VR([L.spare]));
    o.push(LIT(L.deprecations, L.deliver), LIT(L.obsecrations, L.deliver), LIT(L.intercessions, L.hear));
    o.push(VR([L.sonOfGod]), VR(L.lamb));
    if (T.id === "traditional") {
      o.push(VR([L.christHear]), KY(T.r.kyrie), lordsPrayer(T), VR([L.deal]), LD(T.r.letUsPray), PR(L.supplication));
      o.push(VR([L.arise1]), LD(L.heard), VR([L.arise2]), VR([[T.r.gloria.split(";")[0] + ";", cap(T.r.gloria.slice(T.r.gloria.indexOf(";") + 1).trim())]]));
      o.push(VR(L.versicles), VR([L.mercy]), LD(T.r.letUsPray), PR(L.infirmities), PR(T.fixed.chrysostom.text, T.fixed.chrysostom.title), grace(T));
    } else {
      o.push(KY(T.r.kyrie), R(L.rubEnd), lordsPrayer(T), VR([L.mercy]), LD(T.r.letUsPray), PR(L.collect), PR(T.chrysostom, "Altınağızlı Yuhanna'nın Duası"), grace(T));
    }
    return o;
  }
  function departed(T, D, opts) {
    var X = D.departed, o = [R(X.rubric)];
    if (T.id === "traditional" && !opts.rite1979) {
      o.push(H(X.sentencesTitle)); X.sentences.forEach(function (s) { o.push(LD(s)); });
      o.push(H("Mezmurlar")); X.psalms.forEach(function (p) { o.push(S(p, "psalm", null)); }); o.push(P(T.r.gloria));
      o.push(H("Okuma"), S(X.reading, "reading", null));
      o.push(H("Ağıt"), PR(X.anthem), PR(X.voice));
      o.push(H(T.sec.prayers), KY(T.r.kyrie), lordsPrayer(T), LD(T.r.letUsPray), PR(X.thanks), PR(X.collect), grace(T));
      return o;
    }
    if (T.id === "traditional") {
      var Y = X.rite1;
      o.push(H(X.sentencesTitle)); Y.anthems.forEach(function (s) { o.push(LD(s)); });
      o.push(VR([T.r.lordBe]), LD(T.r.letUsPray), PR(Y.collect));
      o.push(H("Mezmurlar")); Y.psalms.forEach(function (p) { o.push(S(p, "psalm", null)); }); o.push(P(T.r.gloria));
      o.push(H("Okumalar")); Y.readings.forEach(function (r) { o.push(S(r, "reading", null)); });
      o.push(H(T.sec.creed), R(Y.creedIntro), LINES(T.creed, true));
      o.push(H(T.sec.prayers), lordsPrayer(T)); Y.prayers.forEach(function (p) { o.push(PR(p)); });
      o.push(H("Emanet"), PR(Y.rest), VR([Y.eternal]), P(Y.final), grace(T));
      return o;
    }
    o.push(H(X.anthemsTitle)); X.anthems.forEach(function (s) { o.push(LD(s)); });
    o.push(VR([T.r.lordBe]), LD(T.r.letUsPray), PR(X.collect));
    o.push(H("Mezmurlar")); X.psalms.forEach(function (p) { o.push(S(p, "psalm", null)); }); o.push(P(T.r.gloria));
    o.push(H("Okumalar")); X.readings.forEach(function (r) { o.push(S(r, "reading", null)); });
    o.push(H(T.sec.creed), R(X.creedIntro), LINES(T.creed, true));
    o.push(H(T.sec.prayers), R(X.prayersIntro), LIT(X.prayers, X.prayersResponse), lordsPrayer(T));
    o.push(H("Emanet"), PR(X.rest), VR([X.eternal]), P(X.final), grace(T));
    return o;
  }
  function stations(T, D) {
    var X = D.stations, o = [R(X.rubric), H(X.openingTitle), PR(T.id === "traditional" ? T.collects.palm : T.proper.palm)];
    X.list.forEach(function (st, i) {
      o.push(H(X.stationWord + " " + (i + 1) + ": " + st.title), VR([X.adore]), S(st.ref, "reading", null), R(T.id === "traditional" ? "Kısa bir sükût." : "Kısa bir sessizlik."), PR(st.prayer), VR([X.mercy]));
    });
    o.push(H(X.closingTitle), LINES(X.trisagion, true, "Trisagion"), PR(X.closing), grace(T));
    return o;
  }
  function angelus(T, D, opts, dn) {
    var A = D.angelus, marian = opts.marian !== false, o = [];
    if (marian && eastertide(T.id, dn)) {
      var Q = D.reginaCaeli; o.push(R(Q.rubric), LINES(Q.lines, false), VR([Q.v]), LD(T.r.letUsPray), PR(T.id === "traditional" ? T.collects.easter : T.proper.easter));
      return o;
    }
    var hail = A.hail + (marian ? " " + A.hailMarian : "");
    o.push(R(A.rubric), VR([A.v1]), P(hail), VR([A.v2]), P(hail), VR([A.v3]), P(hail), VR([marian ? A.v4 : A.v4alt]), LD(T.r.letUsPray),
      PR(T.id === "traditional" ? T.collects.annunciation : T.proper.annunciation));
    return o;
  }
  function family(T, D, opts) {
    var F = D.family, part = opts.part || "morning", X = F[part], o = [R(F.rubric), H(F.parts[part])];
    if (part === "morning") o.push(VR([T.r.openLips]));
    if (part === "night") o.push(VR([T.r.makeSpeed || T.compline.help]));
    if (X.psalm) o.push(S(X.psalm, "psalm", null), P(T.r.gloria));
    var phos = F.phos || T.phos; if (part === "evening" && phos) o.push(LINES(phos.lines, true, phos.title));
    o.push(S(X.reading, "reading", null), R(X.silence), lordsPrayer(T), PR(X.collect));
    if (part === "night") o.push(S(T.canticles.nunc.ref, "canticle", T.canticles.nunc.title), PR(T.compline.blessing));
    return o;
  }
  function psalterDay(T, dn) { var t = GD_CAL79.ymd(dn); return Math.min(t.d, 30); }
  function psalter(T, D, opts, dn) {
    var X = D.psalter, o = [R(X.intro)];
    if (opts.psalm) { o.push(H(T.sec.psalm + " " + opts.psalm), S(String(opts.psalm), "psalm", null), P(T.r.gloria)); return o; }
    var day = opts.day || psalterDay(T, dn), ps = L62 ? L62.psalter[day] : null;
    if (!ps) return o;
    o.push(H(day + ". " + X.day + " — " + X.morning)); ps[0].forEach(function (p) { o.push(S(p, "psalm", null)); }); o.push(P(T.r.gloria));
    o.push(H(day + ". " + X.day + " — " + X.evening)); ps[1].forEach(function (p) { o.push(S(p, "psalm", null)); }); o.push(P(T.r.gloria));
    return o;
  }
  function rosary(T, D, opts, dn) {
    var X = D.rosary, set = opts.set || "jesus";
    if (X.sets[set] && X.sets[set].marian && opts.marian === false) set = "jesus";
    var b = { type: "rosary", set: set, season: season(T.id, dn), mysteries: !!opts.mysteries && (set === "hail" || set === "seasonal") };
    if (b.mysteries && set === "hail") b.mystSet = opts.mystSet && X.mysteries.marian[opts.mystSet] ? opts.mystSet : marianOfDay(dn);
    if (b.mysteries && set === "seasonal") b.collect = weekCollect(T, dn);
    return [b];
  }
  /* The Marian mysteries by weekday, as is customary: Sunday and Wednesday glorious, Monday and Saturday joyful,
     Tuesday and Friday sorrowful, Thursday the mysteries of light. */
  function marianOfDay(dn) { return ["glorious", "joyful", "sorrowful", "glorious", "light", "sorrowful", "joyful"][dow(dn)]; }
  /* The collect of the day from that form's own Morning Prayer (the Sunday collect serves the week). */
  function weekCollect(T, dn) {
    try {
      var O = T.id === "traditional" ? GD_OFFICE_T : GD_OFFICE_M, r = O.build("morning", dn, {}), bl = (r && r.blocks) || r || [], pre = T.sec.collectOfDay;
      for (var i = 0; i < bl.length; i++) if (bl[i].type === "prayer" && bl[i].title && bl[i].title.indexOf(pre) === 0) return bl[i].text;
    } catch (e) { }
    return null;
  }

  function build(id, reg, dn, opts) {
    var T = GD_TEXTS[reg], D = T.devotions; opts = opts || {};
    var real = id === "angelus" && eastertide(reg, dn) && opts.marian !== false ? "reginaCaeli" : id, blocks;
    switch (id) {
      case "litany": blocks = litany(T, D); break;
      case "departed": blocks = departed(T, D, opts); break;
      case "stations": blocks = stations(T, D); break;
      case "angelus": blocks = angelus(T, D, opts, dn); break;
      case "family": blocks = family(T, D, opts); break;
      case "psalter": blocks = psalter(T, D, opts, dn); break;
      case "rosary": blocks = rosary(T, D, opts, dn); break;
      default: blocks = [];
    }
    if (opts.raw) return { title: D.names[real], blocks: blocks, real: real };
    var name = (opts.name || "").trim().replace(/[<>{}]/g, "").slice(0, 40);
    blocks.forEach(function (b) {
      ["text"].forEach(function (k) { if (typeof b[k] === "string" && b[k].indexOf("{N}") >= 0) b[k] = fillName(b[k], name); });
      if (b.petitions) b.petitions = b.petitions.map(function (p) { return fillName(p, name); });
    });
    return { title: D.names[real], blocks: blocks, real: real };
  }
  function fillName(s, name) { return (name ? s.split("{N}").join(name) : s.split(" {N}").join("").split("{N} ").join("").split("{N}").join("")).replace(/\s{2,}/g, " "); }

  return { marianOfDay: marianOfDay, list: list, build: build, season: season, eastertide: eastertide, psalterDay: psalterDay, ICON: ICON, ORDER: ORDER, opt: opt };
})();
