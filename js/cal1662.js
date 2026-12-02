/* The 1662 calendar: moveable feasts, the governing Sunday, collects, and the day's lessons and psalms.
 * Day numbers are days since 1970-01-01 (UTC) so time zones never shift a date. */
var GD_CAL62 = (function () {
  var isNode = typeof module !== "undefined" && typeof window === "undefined";
  var L = isNode ? require("../data/lectionary1662.js") : GD_LECT1662;

  function dn(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
  function ymd(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), dow: t.getUTCDay() }; }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return dn(y, mo, da);
  }
  function advent1(y) { var x = dn(y, 12, 3); return x - ymd(x).dow; }
  function mdKey(t) { return t.m + "-" + t.d; }

  // Which collect key belongs to a saint's day.
  var HOLY_COLLECT = {
    "11-30": "andrew", "12-21": "thomas", "12-26": "stephen", "12-27": "john", "12-28": "innocents", "1-25": "paul",
    "2-2": "presentation", "2-24": "matthias", "3-25": "annunciation", "4-25": "mark", "5-1": "philipJames",
    "6-11": "barnabas", "6-24": "johnBaptist", "6-29": "peter", "7-25": "james", "8-24": "bartholomew",
    "9-21": "matthew", "9-29": "michael", "10-18": "luke", "10-28": "simonJude", "11-1": "allSaints"
  };
  var RED = { "12-26": 1, "12-28": 1, "11-30": 1, "12-21": 1, "1-25": 1, "2-24": 1, "4-25": 1, "5-1": 1, "6-11": 1, "6-29": 1, "7-25": 1, "8-24": 1, "9-21": 1, "10-18": 1, "10-28": 1 };
  // Sundays that keep their own lessons and collect when a saint's day falls on them.
  var STRONG = { advent1: 1, easter: 1, whitsunday: 1, trinity: 1, palm: 1, lent1: 1, easter1: 1 };

  /* The governing Sunday for the Sunday s (a day number that is a Sunday). */
  function sundayInfo(s) {
    var t = ymd(s), y = t.y, E = easter(y), A = advent1(y);
    if (t.m === 12 && t.d === 25) return { key: "christmasDay", season: "christmas" };
    if (t.m === 12 && t.d > 25) return { key: "christmas1", season: "christmas", collect: "christmas" };
    if (s >= A) return { key: "advent" + (Math.floor((s - A) / 7) + 1), season: "advent", n: Math.floor((s - A) / 7) + 1 };
    if (t.m === 1 && t.d <= 5) return { key: "christmas2", season: "christmas", collect: "circumcision" };
    if (t.m === 1 && t.d === 6) return { key: "epiphanyDay", season: "epiphany" };
    var jan6 = dn(y, 1, 6), epi1 = jan6 + (7 - ymd(jan6).dow);
    if (s < E - 63) { var k = Math.floor((s - epi1) / 7) + 1; return { key: "epiphany" + k, season: "epiphany", n: k }; }
    var off = (s - E) / 7;
    var map = { "-9": "septuagesima", "-8": "sexagesima", "-7": "quinquagesima", "-6": "lent1", "-5": "lent2", "-4": "lent3",
      "-3": "lent4", "-2": "lent5", "-1": "palm", "0": "easter", "1": "easter1", "2": "easter2", "3": "easter3", "4": "easter4",
      "5": "easter5", "6": "ascension1", "7": "whitsunday", "8": "trinity" };
    if (map[off]) {
      var key = map[off], season = off < -6 ? "pre" : off < -1 ? "lent" : off === -1 ? "holyweek" : off < 7 ? "easter" : off === 7 ? "whitsun" : "trinity";
      return { key: key, season: season, n: /\d/.test(key) ? +key.replace(/\D/g, "") : null };
    }
    var n = off - 8, lastN = (A - 7 - (E + 56)) / 7, info = { key: "trinity" + n, season: "trinity", n: n, lessons: "trinity" + Math.min(n, 26) };
    if (s === A - 7) { info.collect = "trinity25"; info.nextBeforeAdvent = true; }
    else if (n >= 25) { var extra = lastN - 25; info.collect = "epiphany" + (6 - extra + (n - 24)); }
    return info;
  }

  /* Full description of a day. */
  function day(n) {
    var t = ymd(n), y = t.y, E = easter(y), A = advent1(y), md = mdKey(t), s = n - t.dow;
    var sun = sundayInfo(s), r = { dn: n, date: t, sunday: sun, season: sun.season, md: md };
    var collects = [], seasonal = null, special = null, moveable = null, proper = null;

    // Seasons that override the week's Sunday.
    if (t.m === 12 && t.d >= 25) r.season = "christmas";
    if (t.m === 1 && t.d <= 5) r.season = "christmas";
    if (n >= E - 46 && n < E - 42) r.season = "lent";
    if (n >= E && n < E + 7) r.season = "easter";
    if (n >= E + 49 && n < E + 56) r.season = "whitsun";

    // Collect of the day.
    var c = sun.collect || sun.key;
    if (t.m === 12 && t.d >= 25) c = "christmas";
    else if (t.m === 1 && t.d <= 5) c = "circumcision";
    var jan6 = dn(y, 1, 6), epi1 = jan6 + (7 - ymd(jan6).dow);
    if (n >= jan6 && n < epi1) { c = "epiphany"; r.season = "epiphany"; r.epiphanyWeek = true; }
    if (n >= E - 46 && n < E - 42) c = "ashwed";
    if (n === E - 2) c = ["goodfriday1", "goodfriday2", "goodfriday3"];
    if (n === E - 1) c = "easterEven";
    if (n > E && n < E + 7) c = "easter";
    if (n >= E + 39 && n < E + 42) c = "ascension";
    if (n > E + 49 && n < E + 56) c = "whitsunday";
    if (sun.key === "christmasDay") c = "christmas";
    if (sun.key === "epiphanyDay") c = "epiphany";
    collects = [].concat(c);
    if (r.season === "advent" && sun.key !== "advent1") seasonal = "advent1";
    if ((r.season === "lent" || r.season === "holyweek") && n !== E - 46 && n < E) seasonal = "ashwed";

    // Special days.
    if (t.m === 12 && t.d === 25) special = "christmas";
    else if (t.m === 1 && t.d === 1) special = "circumcision";
    else if (t.m === 1 && t.d === 6) special = "epiphany";
    if (n === E - 46) { special = "ashwed"; moveable = "ashwed"; }
    if (n === E - 4) moveable = "holywed";
    if (n === E - 3) { special = "maundy"; moveable = "maundy"; }
    if (n === E - 2) { special = "goodfriday"; moveable = "goodfriday"; }
    if (n === E - 1) { special = "easterEven"; moveable = "easterEven"; }
    if (n === E + 1) moveable = "easterMon";
    if (n === E + 2) moveable = "easterTue";
    if (n === E + 39) { special = "ascension"; moveable = "ascension"; }
    if (n === E + 50) moveable = "whitMon";
    if (n === E + 51) moveable = "whitTue";
    r.special = special;

    // Saint's day.
    var holyKey = HOLY_COLLECT[md] ? md : null;
    if (holyKey && md !== "12-25" && md !== "1-1" && md !== "1-6") {
      var blocked = (t.dow === 0 && STRONG[sun.key]) || (n >= E - 7 && n <= E + 7);
      if (!blocked) {
        r.holy = holyKey;
        collects = [HOLY_COLLECT[holyKey]];
        if (t.dow === 0 || ["12-26", "12-27", "12-28"].indexOf(md) > -1) collects = collects.concat(c);
      }
    }
    r.collects = collects; r.seasonal = seasonal;

    // Lessons.
    var cal = L.calendar[md] || { m1: [], m2: [], e1: [], e2: [] };
    var les = { m1: cal.m1, m2: cal.m2, e1: cal.e1, e2: cal.e2 };
    function apply(p) { if (!p) return; ["m1", "m2", "e1", "e2"].forEach(function (k) { if (p[k] && p[k].length) les[k] = p[k]; }); }
    if (t.dow === 0) apply(L.sundays[sun.lessons || sun.key]);
    if (moveable) apply(L.moveable[moveable]);
    if (r.holy || special === "christmas" || special === "circumcision" || special === "epiphany") apply(L.holy[md]);
    else if (L.holy[md]) ["m1", "m2", "e1", "e2"].forEach(function (k) { if (!les[k].length && L.holy[md][k]) les[k] = L.holy[md][k]; });
    r.lessons = les;

    // Psalms: 30-day course, with the proper psalms on six days.
    var pd = Math.min(t.d, 30), ps = L.psalter[pd];
    var pp = special === "christmas" ? "christmas" : special === "ashwed" ? "ashwed" : special === "goodfriday" ? "goodfriday" :
      n === E ? "easter" : special === "ascension" ? "ascension" : n === E + 49 ? "whitsunday" : null;
    r.psalms = pp ? { morning: L.properPsalms[pp][0], evening: L.properPsalms[pp][1], proper: true } : { morning: ps[0], evening: ps[1], proper: false };
    r.psalterDay = pd;
    r.isEaster = n === E;

    // Liturgical colour (customary; the 1662 book itself prescribes none).
    var col = { advent: "purple", christmas: "white", epiphany: r.epiphanyWeek ? "white" : "green",
      pre: "purple", lent: "purple", holyweek: "red", easter: "white", whitsun: "red", trinity: "green" }[r.season] || "green";
    var why = col === "green" ? "ordinary" : r.season === "epiphany" ? "epiphanyDay" : r.season === "whitsun" ? "pentecost" : r.season;   // for Cranmer
    if (sun.key === "trinity" && t.dow === 0) { col = "white"; why = "trinity"; }
    if (n >= E + 56 && n < E + 63) { col = "white"; why = "trinity"; }
    if (r.holy) { col = RED[r.holy] ? "red" : "white"; why = "feast"; }
    if (special === "goodfriday") { col = "black"; why = "goodfriday"; }
    r.color = col; r.colorWhy = why;
    return r;
  }

  return { dn: dn, ymd: ymd, easter: easter, advent1: advent1, sundayInfo: sundayInfo, day: day };
})();
if (typeof module !== "undefined") module.exports = GD_CAL62;
