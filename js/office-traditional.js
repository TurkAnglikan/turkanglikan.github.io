/* GELENEKSEL: Morning and Evening Prayer from the 1662 Book of Common Prayer (with its calendar, table of lessons
 * and psalter) and Midday and Night Prayer from the 1979 BCP, in traditional Turkish.
 * Returns blocks for the UI; scripture appears as references only. */
var GD_OFFICE_T = (function () {
  var isNode = typeof module !== "undefined" && typeof window === "undefined";
  var CAL = isNode ? require("./cal1662.js") : GD_CAL62;
  var NAMES = isNode ? require("../content/names.js") : GD_NAMES;
  var CN = isNode ? require("../content/calendar-traditional.js") : GD_CALNAMES_T;
  function TX() { return (isNode ? require("../content/traditional.js") : GD_TEXTS).traditional; }

  var NOON = { psalms: ["119:105-112", "121", "124", "126"], readings: ["Rom 5:5", "2 Cor 5:17-18", "Mal 1:11"] };
  var COMPLINE = { psalms: ["4", "31:1-6", "91", "134"], readings: ["Jer 14:9, 22", "Matt 11:28-30", "Heb 13:20-21", "1 Pet 5:8-9"] };

  function pick(a, n) { return a[((n % a.length) + a.length) % a.length]; }
  function H(t) { return { type: "h2", text: t }; }
  function H3(t) { return { type: "h3", text: t }; }
  function R(t) { return { type: "rubric", text: t }; }
  function L(t) { return { type: "leader", text: t }; }
  function P(t) { return { type: "people", text: t }; }
  function VR(pairs) { return { type: "vr", pairs: pairs }; }
  function KY(lines) { return { type: "kyrie", lines: lines }; }
  function LINES(lines, people, title) { return { type: "lines", lines: lines, people: !!people, title: title || null }; }
  function PR(text, title, note) { return { type: "prayer", text: text, title: title || null, note: note || null }; }
  function S(ref, kind, title, extra) { var b = { type: "scripture", ref: ref, kind: kind, title: title || null }; if (extra) for (var k in extra) b[k] = extra[k]; return b; }

  /* ---- day title ---- */
  function ord(n) { return NAMES.ordinals[n] || n + "."; }
  function sundayName(sun) {
    var D = CN.days, key = sun.key, m;
    if (sun.nextBeforeAdvent) return D.nextBeforeAdvent;
    if ((m = key.match(/^advent(\d)$/))) return D.advent.replace("{n}", ord(+m[1]));
    if ((m = key.match(/^epiphany(\d)$/))) return D.epiphanyN.replace("{n}", ord(+m[1]));
    if ((m = key.match(/^lent(\d)$/))) return D.lentN.replace("{n}", ord(+m[1]));
    if (key === "easter5") return D.rogation;
    if ((m = key.match(/^easter(\d)$/))) return D.easterN.replace("{n}", ord(+m[1]));
    if ((m = key.match(/^trinity(\d+)$/))) return D.trinityN.replace("{n}", ord(+m[1]));
    if (key === "christmasDay") return D.christmas;
    if (key === "epiphanyDay") return D.epiphany;
    return D[key] || "";
  }

  function dayInfo(n) {
    var d = CAL.day(n), D = CN.days, t = d.date, wd = NAMES.weekdays[t.dow], E = CAL.easter(t.y), title;
    if (d.holy) title = CN.holy[d.holy];
    else if (d.special) title = D[d.special];
    else if (n === E) title = D.easter;
    else if (n > E && n < E + 7) title = D.easterWeek + " \u2014 " + wd;
    else if (n > E + 49 && n < E + 56) title = D.whitWeek + " \u2014 " + wd;
    else if (n > E - 7 && n < E - 3) title = D.holyweek + " \u2014 " + wd;
    else if (t.dow === 0) title = sundayName(d.sunday);
    else if (d.season === "christmas" || d.epiphanyWeek) title = CN.seasons[d.season] + " \u2014 " + t.d + " " + NAMES.months[t.m - 1];
    else if (n > E - 46 && n < E - 42) title = D.ashwed.split(":")[0] + " \u2014 " + wd;
    else title = wd + " \u00b7 " + sundayName(d.sunday) + D.weekSuffix;
    var md = t.m + "-" + t.d, major = !!(d.holy || d.special || n === E || n === E + 49 || n === E + 56 || CN.holy[md]);
    var minor = CN.minor[md] || null, fast = CN.fasts.indexOf(md) > -1;
    return { day: d, title: title, seasonName: CN.seasons[d.season] || "", color: d.color, colorWhy: d.colorWhy, psalterDay: d.psalterDay,
      rank: major ? "major" : minor ? "minor" : "none", commemoration: !major && minor ? minor : null, fast: fast ? CN.fastName : null };
  }

  function collectTitle(T, key, info) {
    return T.sec.collectOfDay;
  }

  /* ---- shared parts ---- */
  function penitential(T, info, out) {
    var n = info.day.dn;
    out.push(H(T.sec.sentences), R(T.rub.sentences), S(pick(T.sentences, n), "sentence"));
    out.push(H(T.sec.exhortation), L(T.exhortation));
    out.push(H(T.sec.confession), R(T.rub.confession), LINES(T.confession, true));
    out.push(H(T.sec.absolution), R(T.rub.absolution), PR(T.absolution), R(T.rub.absolutionLay), PR(T.absolutionLay));
    out.push(H(T.sec.lordsPrayer), R(T.rub.lordsPrayer), S(T.canticles.lordsPrayer.ref, "prayer", T.canticles.lordsPrayer.title, { people: true }));
  }

  function psalter(T, list, out) {
    out.push(H(T.sec.psalms), R(T.rub.psalms), P(T.r.gloria));
    list.forEach(function (p) { out.push(S(p, "psalm", null)); });
  }

  function lessonRefs(list) { return list.join("; "); }
  function readsLuke(list, ch) { return list.some(function (r) { return new RegExp("^Luke " + ch + "(\\b|:)").test(r); }); }

  function prayers(T, info, office, out) {
    var d = info.day;
    out.push(H(T.sec.creed), R(T.rub.creed), LINES(T.creed, true));
    out.push(H(T.sec.prayers), VR([T.r.lordBe]), L(T.r.letUsPray), KY(T.r.kyrie));
    out.push(S(T.canticles.lordsPrayer.ref, "prayer", T.canticles.lordsPrayer.title, { people: true }));
    out.push(H(T.sec.suffrages), VR(T.suffrages));
    out.push(H(T.sec.collects), R(office === "morning" ? T.rub.collects : T.rub.collectsEv));
    d.collects.forEach(function (c, i) { out.push(PR(T.collects[c], i === 0 ? T.sec.collectOfDay + " — " + info.title : null)); });
    if (d.seasonal) out.push(R(T.rub.seasonal), PR(T.collects[d.seasonal]));
    if (office === "morning") out.push(PR(T.fixed.peace.text, T.fixed.peace.title), PR(T.fixed.grace.text, T.fixed.grace.title));
    else out.push(PR(T.fixed.peaceEv.text, T.fixed.peaceEv.title), PR(T.fixed.aid.text, T.fixed.aid.title));
    out.push(R(T.rub.anthem));
    out.push(PR(T.fixed.rulers.text, T.fixed.rulers.title, T.rub.rulers), PR(T.fixed.clergy.text, T.fixed.clergy.title),
      PR(T.fixed.chrysostom.text, T.fixed.chrysostom.title), S(T.canticles.grace.ref, "sentence", T.canticles.grace.title));
  }

  /* ---- 1662 Morning Prayer ---- */
  function morning(T, info) {
    var d = info.day, out = [];
    penitential(T, info, out);
    out.push(H(T.sec.preces), VR([T.r.openLips, T.r.makeSpeed]), R(T.rub.stand), P(T.r.gloria), VR([T.r.praise]));
    if (d.isEaster) out.push(H(T.canticles.easterAnthems.title), S(T.canticles.easterAnthems.ref, "canticle", T.canticles.easterAnthems.title), P(T.r.gloria));
    else if (!(d.psalterDay === 19 && !d.psalms.proper)) out.push(H(T.sec.venite), R(T.rub.venite), S(T.canticles.venite.ref, "canticle", T.canticles.venite.title), P(T.r.gloria));
    psalter(T, d.psalms.morning, out);
    out.push(H(T.sec.firstLesson), R(T.rub.lesson), S(lessonRefs(d.lessons.m1), "lesson", null));
    out.push(R(T.rub.teDeum), LINES(T.teDeum.lines, true, T.teDeum.title));
    out.push(H(T.sec.secondLesson), R(T.rub.lesson), S(lessonRefs(d.lessons.m2), "lesson", null));
    var c2 = readsLuke(d.lessons.m2, 1) || d.md === "6-24" ? T.canticles.jubilate : T.canticles.benedictus;
    out.push(R(T.rub.canticleAfter2), S(c2.ref, "canticle", c2.title), P(T.r.gloria));
    prayers(T, info, "morning", out);
    return out;
  }

  /* ---- 1662 Evening Prayer ---- */
  function evening(T, info) {
    var d = info.day, out = [];
    penitential(T, info, out);
    out.push(H(T.sec.preces), VR([T.r.openLips, T.r.makeSpeed]), R(T.rub.stand), P(T.r.gloria), VR([T.r.praise]));
    psalter(T, d.psalms.evening, out);
    out.push(H(T.sec.firstLesson), R(T.rub.lesson), S(lessonRefs(d.lessons.e1), "lesson", null));
    var c1 = readsLuke(d.lessons.e1, 1) && d.psalterDay !== 19 ? T.canticles.cantate : T.canticles.magnificat;
    out.push(R(T.rub.canticleEv1), S(c1.ref, "canticle", c1.title), P(T.r.gloria));
    out.push(H(T.sec.secondLesson), R(T.rub.lesson), S(lessonRefs(d.lessons.e2), "lesson", null));
    var c2 = readsLuke(d.lessons.e2, 2) && d.psalterDay !== 12 ? T.canticles.deus : T.canticles.nunc;
    out.push(R(T.rub.canticleEv2), S(c2.ref, "canticle", c2.title), P(T.r.gloria));
    prayers(T, info, "evening", out);
    return out;
  }

  /* ---- Midday (from the 1979 BCP, public domain) ---- */
  function midday(T, info) {
    var d = info.day, w = d.date.dow, out = [], lent = d.season === "lent" || d.season === "holyweek" || d.season === "pre";
    out.push(H(T.sec.opening), VR([T.r.makeSpeed]), P(T.r.gloria));
    if (!lent) out.push(P(T.r.alleluia));
    out.push(R(T.rub.hymn), H(T.sec.psalm), S(pick(NOON.psalms, w), "psalm", null), P(T.r.gloria));
    out.push(H(T.sec.reading), S(pick(NOON.readings, w), "lesson", null), P(T.r.thanks), R(T.rub.silence));
    out.push(H(T.sec.prayers), KY(T.r.kyrie), S(T.canticles.lordsPrayer.ref, "prayer", T.canticles.lordsPrayer.title, { people: true }));
    out.push(VR([T.r.hear]), L(T.r.letUsPray), PR(pick(T.noonday.collects, w)), R(T.rub.intercessions));
    out.push(H(T.sec.closing), VR([T.r.blessLord]));
    return out;
  }

  /* ---- Night prayer / Compline (from the 1979 BCP, public domain) ---- */
  function compline(T, info) {
    var d = info.day, w = d.date.dow, K = T.compline, out = [], lent = d.season === "lent" || d.season === "holyweek" || d.season === "pre";
    out.push(H(T.sec.opening), P(K.opening), VR([K.help]));
    out.push(H(T.sec.confession), L(K.confessionInvite), R(T.rub.silence), P(K.confession), P(K.absolution));
    out.push(H(T.sec.preces), VR([T.r.makeSpeed]), P(T.r.gloria));
    if (!lent) out.push(P(T.r.alleluia));
    out.push(H(T.sec.psalm), S(pick(COMPLINE.psalms, w), "psalm", null), P(T.r.gloria));
    out.push(H(T.sec.reading), S(pick(COMPLINE.readings, w), "lesson", null), P(T.r.thanks), R(T.rub.hymn));
    out.push(H(T.sec.responsory), VR(K.responsory));
    out.push(H(T.sec.prayers), KY(T.r.kyrie), S(T.canticles.lordsPrayer.ref, "prayer", T.canticles.lordsPrayer.title, { people: true }));
    out.push(VR([T.r.hear]), L(T.r.letUsPray), PR(pick(K.collects, w)));
    if (w === 6) out.push(PR(K.saturday));
    out.push(PR(pick(K.prayers, w)), R(T.rub.silence));
    out.push({ type: "antiphon", text: K.antiphon }, S(T.canticles.nunc.ref, "canticle", T.canticles.nunc.title), P(T.r.gloria), { type: "antiphon", text: K.antiphon });
    out.push(H(T.sec.closing), VR([T.r.blessLord]), P(K.blessing));
    return out;
  }

  function build(office, n) {
    var T = TX(), info = dayInfo(n);
    var fn = { morning: morning, midday: midday, evening: evening, compline: compline }[office];
    return { info: info, title: T.office[office], blocks: fn(T, info) };
  }

  function meta(n) {
    var i = dayInfo(n);
    return { title: i.title, color: i.color, colorWhy: i.colorWhy, rank: i.rank, commemoration: i.commemoration, seasonName: i.seasonName,
      sub: (i.day.psalms ? "Mezmurlar: " + i.psalterDay + ". gün" + (i.day.psalms.proper ? " (hususî)" : "") : ""), fast: i.fast };
  }
  return { build: build, dayInfo: dayInfo, meta: meta };
})();
if (typeof module !== "undefined") module.exports = GD_OFFICE_T;
