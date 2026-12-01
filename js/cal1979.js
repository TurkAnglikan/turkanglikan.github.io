/* Liturgical calendar for the BCP (1979) Daily Office Lectionary.
 * Dates are handled as integer day numbers (days since 1970-01-01, UTC) to avoid time-zone drift.
 */
var GD_CAL79 = (function () {
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  // Feasts of our Lord that take precedence over a Sunday.
  // Feasts that replace a Sunday: feasts of our Lord, and All Saints (a Principal Feast).
  var LORD_FEASTS = { "Feb 2": 1, "Aug 6": 1, "Nov 1": 1 };

  function dn(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
  function ymd(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), dow: t.getUTCDay() }; }
  function dow(n) { return ((n % 7) + 11) % 7; } // 1970-01-01 was a Thursday (4)
  function md(n) { var t = ymd(n); return MON[t.m - 1] + " " + t.d; }

  function easter(y) { // Anonymous Gregorian algorithm
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return dn(y, month, day);
  }
  function advent1(y) { var x = dn(y, 12, 3); return x - dow(x); } // Sunday between Nov 27 and Dec 3

  /* Returns the lectionary key and liturgical context for a day. */
  function locate(n) {
    var t = ymd(n), y = t.y, wd = DOW[t.dow], E = easter(y), A = advent1(y);
    var r = { dn: n, date: t, dow: t.dow, weekday: wd };
    // Lectionary year: Year One begins on Advent Sunday preceding odd-numbered years.
    var startYear = n >= A ? y : y - 1;
    r.year = (startYear + 1) % 2 === 1 ? 1 : 2;

    var dayKey = md(n);
    if (n >= A) {
      if (t.m === 12 && t.d === 24) { set("advent", "Week of 4 Advent|Dec 24"); r.week = 4; if (t.dow === 0) r.morningKey = "Week of 4 Advent|Sunday"; }
      else if (t.m === 12 && t.d >= 25) christmas();
      else { var w = Math.floor((n - A) / 7) + 1; r.week = w; set("advent", "Week of " + w + " Advent|" + wd); }
      return r;
    }
    if (t.m === 1 && t.d <= 5) { christmas(); return r; }
    var jan6 = dn(y, 1, 6), epi1 = jan6 + (7 - dow(jan6)); // Sunday after Jan 6
    var ash = E - 46, lastEpi = E - 49, lent1 = E - 42, palm = E - 7, pent = E + 49, trin = E + 56;
    if (n < epi1) {
      set("epiphany", "The Epiphany and Following|" + dayKey); r.week = 0;
      if (t.dow === 6 && n === epi1 - 1) r.eveningKey = "The Epiphany and Following|Saturday";
      return r;
    }
    if (n < ash) {
      if (n >= lastEpi) { set("epiphany", "Week of Last Epiphany|" + wd); r.week = "last"; }
      else { var we = Math.floor((n - epi1) / 7) + 1; r.week = we; set("epiphany", "Week of " + we + " Epiphany|" + wd); }
      return r;
    }
    if (n < lent1) { set("lent", "Ash Wednesday and Following|" + wd); r.week = 0; return r; }
    if (n < palm) { var wl = Math.floor((n - lent1) / 7) + 1; r.week = wl; set("lent", "Week of " + wl + " Lent|" + wd); return r; }
    if (n < E) { set("holyweek", "Holy Week|" + wd); return r; }
    if (n < E + 7) { set("easter", "Easter Week|" + wd); r.week = 1; r.easterWeek = true; return r; }
    if (n < pent) {
      var wz = Math.floor((n - E) / 7) + 1; r.week = wz; set("easter", "Week of " + wz + " Easter|" + wd);
      r.ascensiontide = n >= E + 39;
      return r;
    }
    if (n === pent) { set("easter", "Pentecost|Sunday"); r.pentecost = true; return r; }
    if (n === trin) { set("pentecost", "Trinity|Sunday"); r.trinity = true; return r; }
    // Season after Pentecost: Proper determined by the Sunday on or before this date.
    var sun = n - t.dow, p = Math.floor((sun - dn(y, 5, 8)) / 7) + 1;
    if (p < 1) p = 1; if (p > 29) p = 29;
    r.proper = p; r.week = p; set("pentecost", "Proper " + p + "|" + wd);
    if (n === trin - 1) r.eveningKey = "Trinity|Saturday";
    return r;

    function set(season, key) { r.season = season; r.key = key; }
    function christmas() {
      r.season = "christmas";
      if (t.m === 12 && t.d === 25) { r.key = "Christmas Day and Following|Dec 25"; return; }
      if (t.m === 1 && t.d === 1) { r.key = "Christmas Day and Following|Jan 1"; return; }
      if (t.dow === 0) { r.key = "Christmas Day and Following|Sunday#" + (t.m === 12 ? 1 : 2); return; }
      if (t.m === 12 && t.d <= 28) { r.key = null; return; } // St Stephen, St John, Holy Innocents
      r.key = "Christmas Day and Following|" + dayKey;
    }
  }

  /* Holy day for this date, if it takes precedence. */
  function holyDay(n, L, ctx) {
    var k = md(n), h = L.holy[k];
    if (!h) return null;
    var isEve = /^Eve of/.test(h.title);
    if (isEve) {
      var nx = locate(n + 1), feast = holyDay(n + 1, L, nx);
      return feast ? { key: k, entry: h, eve: true } : null;
    }
    if (ctx.season === "holyweek" || ctx.easterWeek) return null;
    if (ctx.dow === 0 && !LORD_FEASTS[k]) return null;
    if (ctx.pentecost || ctx.trinity) return null;
    return { key: k, entry: h, eve: false };
  }

  return { dn: dn, ymd: ymd, dow: dow, md: md, easter: easter, advent1: advent1, locate: locate, holyDay: holyDay };
})();
if (typeof module !== "undefined") module.exports = GD_CAL79;
