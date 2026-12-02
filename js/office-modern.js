/* ÇAĞDAŞ: assembles the four offices of the 1979 BCP (Rite II) for a date, with the 1979 calendar and the
 * two-year Daily Office Lectionary. Returns blocks for the UI; scripture appears as references. */
var GD_OFFICE_M = (function () {
  var isNode = typeof module !== "undefined" && typeof window === "undefined";
  var CAL = isNode ? require("./cal1979.js") : GD_CAL79;
  var LECT = isNode ? require("../data/lectionary1979.js") : GD_LECTIONARY;
  var CN = isNode ? require("../content/calendar-modern.js") : GD_CALNAMES_M;
  var NAMES = isNode ? require("../content/names.js") : GD_NAMES;
  function T() { return (isNode ? require("../content/modern.js") : GD_TEXTS).modern; }

  var SENTENCES = {
    morning: { advent: ["Mark 13:35-36", "Isa 40:3"], christmas: ["Luke 2:10-11"], epiphany: ["Isa 60:3", "Mal 1:11"], lent: ["Joel 2:13", "Ps 51:17"],
      holyweek: ["Lam 1:12"], easter: ["Mark 16:6", "1 Cor 15:57"], ascension: ["Heb 9:24"], pentecost: ["Acts 1:8"], trinity: ["Isa 6:3"],
      saints: ["Heb 12:1-2"], ordinary: ["Ps 122:1", "Phil 1:2", "Ps 19:14", "Ps 43:3"] },
    evening: { advent: ["Isa 40:5"], christmas: ["Rev 21:3"], epiphany: ["Isa 49:6"], lent: ["Ps 51:3", "Ps 103:12"], holyweek: ["Isa 53:6"],
      easter: ["1 Cor 15:57", "Col 3:1"], ascension: ["Heb 4:14, 16"], pentecost: ["Rev 22:17", "Ps 46:4"], trinity: ["Rev 4:8"],
      saints: ["Col 1:12"], ordinary: ["Ps 26:8", "Ps 141:2", "Ps 139:11-12", "Amos 5:8"] }
  };
  var CLOSING = ["2 Cor 13:14", "Rom 15:13", "Eph 3:20-21"];
  var NOON = { psalms: ["119:105-112", "121", "124", "126"], readings: ["Rom 5:5", "2 Cor 5:17-18", "Mal 1:11"] };
  var COMPLINE = { psalms: ["4", "31:1-6", "91", "134"], readings: ["Jer 14:9, 22", "Matt 11:28-30", "Heb 13:20-21", "1 Pet 5:8-9"] };
  var HOLY_COLLECT = { "Nov 30": "andrew", "Dec 21": "thomas", "Dec 26": "stephen", "Dec 27": "john", "Dec 28": "innocents", "Jan 18": "confessionPeter",
    "Jan 25": "paul", "Feb 2": "presentation", "Feb 24": "matthias", "Mar 19": "joseph", "Mar 25": "annunciation", "Apr 25": "mark", "May 1": "philipJames",
    "May 31": "visitation", "Jun 11": "barnabas", "Jun 24": "johnBaptist", "Jun 29": "peterPaul", "Jul 22": "maryMagdalene", "Jul 25": "james",
    "Aug 6": "transfiguration", "Aug 15": "mary", "Aug 24": "bartholomew", "Sep 14": "holyCross", "Sep 21": "matthew", "Sep 29": "michael",
    "Oct 18": "luke", "Oct 23": "jamesJerusalem", "Oct 28": "simonJude", "Nov 1": "allSaints" };
  // Red for martyrs, apostles and evangelists (as on dailyoffice2019); white for other holy days.
  var RED_DAYS = { "Nov 30": 1, "Dec 21": 1, "Dec 26": 1, "Dec 28": 1, "Feb 24": 1, "Apr 25": 1, "May 1": 1, "Jun 11": 1, "Jun 29": 1, "Jul 25": 1, "Aug 24": 1, "Sep 14": 1, "Sep 21": 1, "Oct 18": 1, "Oct 23": 1, "Oct 28": 1 };

  function pick(a, n) { return a[((n % a.length) + a.length) % a.length]; }
  function H(t) { return { type: "h2", text: t }; }
  function R(t) { return { type: "rubric", text: t }; }
  function L(t) { return { type: "leader", text: t }; }
  function P(t) { return { type: "people", text: t }; }
  function VR(p) { return { type: "vr", pairs: p }; }
  function KY(l) { return { type: "kyrie", lines: l }; }
  function LINES(l, people, title) { return { type: "lines", lines: l, people: !!people, title: title || null }; }
  function PR(text, title, optional) { return { type: "prayer", text: text, title: title || null, optional: !!optional }; }
  function S(ref, kind, title, extra) { var b = { type: "scripture", ref: ref, kind: kind, title: title || null }; if (extra) for (var k in extra) b[k] = extra[k]; return b; }

  /* ---------- day ---------- */
  function mdKey(t) { return t.m + "-" + t.d; }
  function dayInfo(n) {
    var ctx = CAL.locate(n), holy = CAL.holyDay(n, LECT, ctx), t = ctx.date;
    var main = ctx.key ? LECT[String(ctx.year)][ctx.key] : null;
    var info = { ctx: ctx, holy: holy, main: main, year: ctx.year, feast: holy && !holy.eve ? holy : null };
    var mood = ctx.season;
    if (mood === "easter" && ctx.ascensiontide) mood = "ascension";
    if (ctx.pentecost) mood = "pentecost";
    if (ctx.trinity) mood = "trinity";
    if (mood === "epiphany" && ctx.week !== 0) mood = ctx.dow === 0 ? "epiphany" : "ordinary";
    if (mood === "pentecost" && !ctx.pentecost) mood = "ordinary";
    info.mood = mood;
    info.title = info.feast ? CN.holy[holy.key] : titleFor(ctx, main);
    info.seasonName = CN.seasons[ctx.season] || "";
    if (holy && holy.eve) info.eveTitle = CN.holy[holy.key];
    else if (ctx.eveningKey) { var eve = LECT[String(ctx.year)][ctx.eveningKey]; if (eve && eve.title && CN.titles[eve.title]) info.eveTitle = CN.titles[eve.title]; }
    var col = { advent: "purple", christmas: "white", epiphany: ctx.week === 0 ? "white" : "green", lent: "purple", holyweek: "red", easter: "white", pentecost: "green" }[ctx.season];
    // why the day has its colour, for Cranmer's explanation of the day box
    var why = col === "green" ? "ordinary" : ctx.season === "epiphany" ? "epiphanyDay" : ctx.season;
    if (ctx.pentecost) { col = "red"; why = "pentecost"; }
    if (ctx.trinity) { col = "white"; why = "trinity"; }
    if (info.feast) { col = RED_DAYS[holy.key] ? "red" : "white"; why = holy.key === "Sep 14" ? "cross" : "feast"; }
    if (main && main.title === "Good Friday") { col = "black"; why = "goodfriday"; }
    info.color = col; info.colorWhy = why;
    // Feast rank for the calendar: major = principal feasts and holy days; minor = lesser feasts.
    var principal = info.feast || /Christmas Day|Holy Name|Epiphany, or|Easter Day|Ascension Day|Day of Pentecost|Trinity Sunday|Ash Wednesday|Good Friday/.test((main && main.title) || "");
    // Lesser feasts are not kept on Sundays, in Holy Week, in Easter Week or on a holy day (1979 rubrics, p. 17).
    var lesser = ctx.dow === 0 || ctx.season === "holyweek" || ctx.easterWeek || (main && main.title === "The First Day of Lent, or Ash Wednesday") ? null : CN.lesser[mdKey(t)];
    info.rank = principal ? "major" : lesser ? "minor" : "none";
    info.commemoration = !principal && lesser ? lesser : null;
    info.collect = collectKey(ctx, info);
    return info;
  }

  function titleFor(ctx, main) {
    if (ctx.proper === 29 && ctx.dow === 0) return CN.titles["Proper 29 Sunday"];
    if (main && main.title && CN.titles[main.title]) return CN.titles[main.title];
    var wd = NAMES.weekdays[ctx.dow], s = ctx.season;
    if (s === "holyweek") return CN.other.holyweek + " — " + wd;
    if (s === "easter" && ctx.easterWeek) return CN.other.easterWeek + " — " + wd;
    if (s === "christmas" || (s === "epiphany" && ctx.week === 0) || (ctx.key && /\|Dec 24$/.test(ctx.key))) return CN.seasons[s] + " — " + ctx.date.d + " " + NAMES.months[ctx.date.m - 1];
    if (s === "lent" && ctx.week === 0) return CN.other.afterAsh + " — " + wd;
    if (s === "pentecost") return ctx.dow === 0 ? CN.sundayOf.pentecost + " (" + ctx.proper + ". Özel Bölüm)" : CN.weekOf.pentecost + " (" + ctx.proper + ". Özel Bölüm) — " + wd;
    if (ctx.week === "last") return CN.other.lastEpiphanyWeek + " — " + wd;
    if (ctx.dow === 0) return CN.sundayOf[s].replace("{n}", NAMES.ordinals[ctx.week] || ctx.week + ".");
    return CN.weekOf[s].replace("{n}", ctx.week) + " — " + wd;
  }

  /* Collect of the day (the Sunday collect serves the week unless the day has its own). */
  function collectKey(ctx, info) {
    if (info.feast && HOLY_COLLECT[info.feast.key]) return HOLY_COLLECT[info.feast.key];
    var t = ctx.date, wd = ctx.dow, s = ctx.season, key = ctx.key || "";
    if (s === "advent") return "advent" + Math.min(ctx.week, 4);
    if (s === "christmas") {
      if (t.m === 12 && t.d === 25) return "christmas";
      if (t.m === 1 && t.d === 1) return "holyName";
      if (/#1$/.test(key) || (t.m === 12 && t.d > 25 && t.d - wd > 25)) return "christmas1";
      if (/#2$/.test(key) || (t.m === 1 && t.d - wd >= 2)) return "christmas2";
      return t.m === 12 ? "christmas" : "holyName";
    }
    if (s === "epiphany") { if (ctx.week === 0) return "epiphany"; if (ctx.week === "last") return "lastEpiphany"; return "epiphany" + Math.min(ctx.week, 8); }
    if (s === "lent") return ctx.week === 0 ? "ashwed" : "lent" + ctx.week;
    if (s === "holyweek") return ["palm", "holyMon", "holyTue", "holyWed", "maundy", "goodFriday", "holySaturday"][wd];
    if (s === "easter") {
      if (ctx.pentecost) return "pentecost";
      if (ctx.easterWeek) return ["easter", "easterMon", "easterTue", "easterWed", "easterThu", "easterFri", "easterSat"][wd];
      if (/Ascension Day/.test((info.main && info.main.title) || "") || (ctx.ascensiontide && ctx.week === 6)) return "ascension";
      return "easter" + ctx.week;
    }
    if (s === "pentecost") {
      if (ctx.trinity) return "trinity";
      // weekdays of Pentecost week and Trinity week keep that Sunday's collect
      var E = CAL.easter(t.y), n = ctx.dn;
      if (n > E + 49 && n < E + 56) return "pentecost";
      if (n > E + 56 && n < E + 63) return "trinity";
      return "proper" + ctx.proper;
    }
    return null;
  }

  /* ---------- lectionary ---------- */
  function entryFor(info, office) {
    var ctx = info.ctx, table = LECT[String(ctx.year)];
    if (office === "evening") {
      if (info.holy) return { e: info.holy.entry, split: true };
      if (ctx.eveningKey && table[ctx.eveningKey]) return { e: table[ctx.eveningKey], eveOnly: true };
      return { e: info.main, key: ctx.key };
    }
    if (info.feast) return { e: info.feast.entry, split: true };
    var k = ctx.morningKey || ctx.key;
    return { e: k ? table[k] : null, key: k };
  }
  function psalmsFor(info, office) { var x = entryFor(info, office); return (x.e && x.e.psalms && x.e.psalms[office]) || []; }
  function lessonsFor(info, office, opts) {
    var x = entryFor(info, office), e = x.e, out = [];
    if (!e || !e.lessons) return out;
    var Ls = e.lessons;
    function add(ref, alt) { if (ref) out.push({ ref: ref, alt: alt || null }); }
    if (Ls.morning || Ls.evening) { var p = Ls[office]; if (!p) return out; add(p.first, p.altFirst); add(p.second, p.altSecond); add(p.gospel || p.third, p.altGospel); return out; }
    var G = Ls.gospel || Ls.third;
    if (x.eveOnly) { add(Ls.first, Ls.altFirst); add(Ls.second, Ls.altSecond); add(G, Ls.altGospel); return out; }
    function altYearFirst() {
      if (!opts || !opts.twoEvening || !x.key) return;
      var other = LECT[info.year === 1 ? "2" : "1"][x.key];
      if (other && other.lessons && other.lessons.first) add(other.lessons.first, other.lessons.altFirst);
    }
    if (info.year === 1) { if (office === "morning") { add(Ls.first, Ls.altFirst); add(Ls.second, Ls.altSecond); } else { altYearFirst(); add(G, Ls.altGospel); } }
    else { if (office === "morning") { add(Ls.first, Ls.altFirst); add(G, Ls.altGospel); } else { altYearFirst(); add(Ls.second, Ls.altSecond); } }
    return out;
  }

  /* ---------- parts ---------- */
  function gloria(t, info, alleluia) {
    var o = [P(t.r.gloria)];
    if (alleluia && info.ctx.season !== "lent" && info.ctx.season !== "holyweek") o.push(P(t.r.alleluia));
    return o;
  }
  function lordsPrayer(t) { var o = [S(t.canticles.lordsPrayer.ref, "prayer", t.canticles.lordsPrayer.title, { people: true })]; if (t.r.doxology) o.push(P(t.r.doxology)); return o; }
  function antiphon(t, info) {
    if (info.feast) return t.antiphons.saints;
    var a = info.mood === "holyweek" ? t.antiphons.lent : t.antiphons[info.mood];
    if (!a || info.mood === "ordinary") a = pick(t.antiphons.ordinary, info.ctx.dn);
    return a;
  }
  function sentence(office, info) { var set = SENTENCES[office], m = info.feast ? "saints" : info.mood; return pick(set[m] || set.ordinary, info.ctx.dn); }
  function canticleOT(info) {
    var c = info.ctx, s = c.season;
    if (c.dow === 0 || info.feast) return { advent: "isa60", lent: "isa55", holyweek: "isa55", easter: "exod15" }[s] || "rev4";
    return ["rev4", "isa12", "isa55", "isa60", "exod15", "rev15", "rev4"][c.dow];
  }
  function canticleNT(info) {
    var c = info.ctx, s = c.season;
    if ((c.dow === 0 || info.feast) && s !== "advent" && s !== "lent" && s !== "holyweek") return "teDeum";
    return "benedictus";
  }
  function canticle(t, id) {
    if (id === "teDeum") return [LINES(t.teDeum.lines, true, t.teDeum.title)];
    var c = t.canticles[id]; return [S(c.ref, "canticle", c.title), P(t.r.gloria)];
  }
  function lessonBlocks(t, lessons, ids) {
    var o = [];
    lessons.forEach(function (l, i) {
      o.push(S(l.ref, "lesson", null, { intro: t.r.readingIntro, alt: l.alt }), R(t.rub.afterReading), VR([[t.r.wordOfLord, t.r.thanks]]), R(t.rub.silence));
      if (ids[i]) o = o.concat(canticle(t, ids[i]));
    });
    return o;
  }
  function psalmBlocks(t, psalms) {
    var o = [R(t.rub.gloriaAfter), P(t.r.gloria)];
    psalms.forEach(function (p) { o.push(S(p, "psalm", null)); });
    return o;
  }
  function prayers(t, info, office) {
    var c = info.ctx, o = [H(t.sec.prayers), VR([t.r.lordBe]), L(t.r.letUsPray), KY(t.r.kyrie)];
    o = o.concat(lordsPrayer(t));
    if (office === "morning") o.push(VR(t.suffragesA)); else o.push({ type: "litany", petitions: t.suffragesB.petitions, response: t.suffragesB.response });
    if (info.collect && t.proper[info.collect]) o.push(PR(t.proper[info.collect], t.sec.collectOfDay + " — " + info.title));
    o.push(R(t.rub.choose));
    var C = t.collects, col = office === "morning" ? [C.sunday, C.renewal, C.peace, C.grace, C.guidance, C.friday, C.saturday][c.dow] : [C.sundayEv, C.peaceEv, C.aid, C.protection, C.presence, C.fridayEv, C.saturdayEv][c.dow];
    o.push(PR(col.text, col.title), PR(pick(t.mission[office], c.dn), t.sec.mission), R(t.rub.intercessions));
    o.push(PR(t.thanksgiving, t.sec.thanksgiving, true), PR(t.chrysostom, t.sec.chrysostom, true));
    return o;
  }

  function morning(t, info, opts) {
    var c = info.ctx, o = [];
    o.push(H(t.sec.opening), R(t.rub.sentence), S(sentence("morning", info), "sentence"));
    o.push(H(t.sec.confession), R(t.rub.confessionOptional), L(t.confession.invite), R(t.rub.silence), R(t.rub.kneel), LINES(t.confession.text, true), R(t.rub.absolution), P(t.confession.absolution));
    o.push(H(t.sec.invitatory), R(t.rub.stand), VR([t.r.openLips]));
    o = o.concat(gloria(t, info, true));
    if (c.season === "easter") o.push(S(t.canticles.pascha.ref, "canticle", t.canticles.pascha.title), P(t.r.gloria));
    else { var a = antiphon(t, info); o.push({ type: "antiphon", text: a }, S(t.canticles.venite.ref, "canticle", t.canticles.venite.title), P(t.r.gloria), { type: "antiphon", text: a }); }
    o.push(H(t.sec.psalter)); o = o.concat(psalmBlocks(t, psalmsFor(info, "morning")));
    o.push(H(t.sec.lessons)); o = o.concat(lessonBlocks(t, lessonsFor(info, "morning", opts), [canticleOT(info), canticleNT(info)]));
    o.push(H(t.sec.creed), R(t.rub.all), LINES(t.creed, true));
    o = o.concat(prayers(t, info, "morning"));
    o.push(H(t.sec.closing), VR([t.r.blessLord]), S(pick(CLOSING, c.dn), "sentence"));
    return o;
  }
  function evening(t, info, opts) {
    var c = info.ctx, o = [];
    o.push(H(t.sec.opening), R(t.rub.sentence), S(sentence("evening", info), "sentence"));
    o.push(H(t.sec.confession), R(t.rub.confessionOptional), L(t.confession.invite), R(t.rub.silence), R(t.rub.kneel), LINES(t.confession.text, true), R(t.rub.absolution), P(t.confession.absolution));
    o.push(H(t.sec.invitatory), R(t.rub.stand), VR([t.r.makeSpeed]));
    o = o.concat(gloria(t, info, true));
    o.push(LINES(t.phos.lines, true, t.phos.title));
    o.push(H(t.sec.psalter)); o = o.concat(psalmBlocks(t, psalmsFor(info, "evening")));
    o.push(H(t.sec.lessons)); o = o.concat(lessonBlocks(t, lessonsFor(info, "evening", opts), ["magnificat", "nunc"]));
    o.push(H(t.sec.creed), R(t.rub.all), LINES(t.creed, true));
    o = o.concat(prayers(t, info, "evening"));
    o.push(H(t.sec.closing), VR([t.r.blessLord]), S(pick(CLOSING, c.dn + 1), "sentence"));
    return o;
  }
  function midday(t, info) {
    var w = info.ctx.dow, o = [H(t.sec.opening), VR([t.r.makeSpeed])];
    o = o.concat(gloria(t, info, true));
    o.push(R(t.rub.hymn), H(t.sec.psalm), S(pick(NOON.psalms, w), "psalm", null), P(t.r.gloria));
    o.push(H(t.sec.reading), S(pick(NOON.readings, w), "lesson", null), P(t.r.thanks), R(t.sec.meditation));
    o.push(H(t.sec.prayers), KY(t.r.kyrie)); o = o.concat(lordsPrayer(t));
    o.push(VR([t.r.hear]), L(t.r.letUsPray), PR(pick(t.noonday.collects, w)), R(t.rub.intercessions), H(t.sec.closing), VR([t.r.blessLord]));
    return o;
  }
  function compline(t, info) {
    var w = info.ctx.dow, K = t.compline, o = [];
    o.push(H(t.sec.opening), P(K.opening), VR([K.help]));
    o.push(H(t.sec.confession), L(K.confessionInvite), R(t.rub.silence), P(K.confession), P(K.absolution));
    o.push(H(t.sec.preces), VR([t.r.makeSpeed])); o = o.concat(gloria(t, info, true));
    o.push(H(t.sec.psalm), S(pick(COMPLINE.psalms, w), "psalm", null), P(t.r.gloria));
    o.push(H(t.sec.reading), S(pick(COMPLINE.readings, w), "lesson", null), P(t.r.thanks), R(t.rub.hymn));
    o.push(H(t.sec.responsory), VR(K.responsory));
    o.push(H(t.sec.prayers), KY(t.r.kyrie)); o = o.concat(lordsPrayer(t));
    o.push(VR([t.r.hear]), L(t.r.letUsPray), PR(pick(K.collects, w)));
    if (w === 6) o.push(PR(K.saturday));
    o.push(PR(pick(K.prayers, w)), R(t.rub.silence));
    o.push({ type: "antiphon", text: K.antiphon }, S(t.canticles.nunc.ref, "canticle", t.canticles.nunc.title), P(t.r.gloria), { type: "antiphon", text: K.antiphon });
    o.push(H(t.sec.closing), VR([t.r.blessLord]), P(K.blessing));
    return o;
  }

  function build(office, n, opts) {
    var t = T(), info = dayInfo(n);
    var fn = { morning: morning, midday: midday, evening: evening, compline: compline }[office];
    return { info: info, title: t.office[office], blocks: fn(t, info, opts || {}) };
  }
  function meta(n) {
    var i = dayInfo(n);
    return { title: i.title, color: i.color, colorWhy: i.colorWhy, rank: i.rank, commemoration: i.commemoration, seasonName: i.seasonName,
      sub: (i.year === 1 ? "Birinci Yıl" : "İkinci Yıl"), eveTitle: i.eveTitle || null };
  }
  return { build: build, dayInfo: dayInfo, meta: meta, lessonsFor: lessonsFor };
})();
if (typeof module !== "undefined") module.exports = GD_OFFICE_M;
