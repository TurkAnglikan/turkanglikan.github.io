/* Scripture references: parsing, Turkish display, reading links, and lookup in the Bible translations the
 * user has loaded (see js/bible-import.js). Internal Bible format:
 *   { "meta": { "name": "..." }, "books": { "PSA": { "95": { "1": "verse text" } } } }  (USFM book codes)
 */
var GD_SCRIPTURE = (function () {
  var NAMES = typeof GD_NAMES !== "undefined" ? GD_NAMES : require("../content/names.js");

  function parse(raw) {
    var s = String(raw).trim(), optional = false;
    if (/^\[.*\]$/.test(s)) { optional = true; s = s.slice(1, -1).trim(); }
    var book = NAMES.books.Ps, rest = s;
    var m = s.match(/^((?:[1-3]\s)?[A-Za-z]+)\s+(.+)$/);
    if (m) {
      book = NAMES.books[m[1]] || NAMES.books[m[1].charAt(0).toUpperCase() + m[1].slice(1)];
      if (!book) return { raw: raw, book: null, segments: [], optional: optional, display: s };
      rest = m[2];
    }
    var display = rest;
    // Suggested lengthenings "(6-7)" become ordinary ranges for lookup.
    var spec = rest.replace(/\(([^)]*)\)/g, ", $1, ").replace(/:\s*,\s*/g, ":").replace(/,\s*,/g, ",").replace(/,\s*$/, "").replace(/^\s*,/, "");
    var segments = [];
    spec.split(";").forEach(function (group) {
      var chap = book.single ? 1 : null;
      group.split(",").forEach(function (part) {
        part = part.trim().replace(/(\d)[a-c]\b/g, "$1");
        if (!part) return;
        var a, b, seg;
        var range = part.split("-");
        a = range[0].trim(); b = range.length > 1 ? range[1].trim() : null;
        if (a.indexOf(":") > -1) {
          var ac = a.split(":"); chap = +ac[0];
          seg = { c1: chap, v1: +ac[1], c2: chap, v2: +ac[1] };
        } else if (chap === null) {
          seg = { c1: +a, v1: null, c2: +a, v2: null }; // whole chapter
        } else {
          seg = { c1: chap, v1: +a, c2: chap, v2: +a };
        }
        if (b !== null) {
          if (b.indexOf(":") > -1) { var bc = b.split(":"); seg.c2 = +bc[0]; seg.v2 = +bc[1]; chap = seg.c2; }
          else if (seg.v1 === null) { seg.c2 = +b; }
          else { seg.v2 = +b; }
        }
        segments.push(seg);
      });
    });
    // "Bel 1", "Phlm 1": in the lectionaries a lone 1 after a one-chapter book means the whole book.
    if (book.single && segments.length === 1 && /^\s*1\s*$/.test(spec)) segments[0] = { c1: 1, v1: null, c2: 1, v2: null };
    return { raw: raw, book: book, segments: segments, optional: optional, display: display };
  }

  /* Splits "1 Cor 5:7-8; Rom 6:9-11" into one parsed reference per book. */
  function parseAll(raw) {
    var groups = String(raw).split(";"), out = [], cur = null;
    groups.forEach(function (g) {
      g = g.trim();
      if (cur === null || /^(?:[1-3]\s)?[A-Za-z]/.test(g)) { if (cur !== null) out.push(cur); cur = g; }
      else cur += "; " + g;
    });
    if (cur !== null) out.push(cur);
    return out.map(parse);
  }

  function bookName(book, reg) { return book ? (reg === "traditional" ? book.t : book.m) : ""; }

  function label(ref, reg) {
    if (typeof ref === "string") return parseAll(ref).map(function (p) { return label(p, reg); }).join("; ");
    var p = ref;
    if (!p.book) return p.display;
    return (bookName(p.book, reg) + " " + p.display.replace(/\s+/g, " ")).replace(/-/g, "–");
  }

  function chapters(p) {
    var out = [];
    p.segments.forEach(function (s) { for (var c = s.c1; c <= s.c2; c++) if (out.indexOf(c) < 0) out.push(c); });
    return out;
  }

  var ALI_UFKI_PDF = "http://www.hakikat.net/indir/Apokrafiler_Transliterasyon05%2002%202016.pdf";

  /* Reading links: KKDEU (bible.com 2308) for the modern form; Kitabı Mukaddes 1941 (bible.com 2028) for the
     traditional form, whose deuterocanonical readings come from Ali Ufkî Bey's translation. */
  function links(ref, reg) {
    if (typeof ref === "string") {
      var all = [].concat.apply([], parseAll(ref).map(function (p) { return links(p, reg); })), seen = {};
      return all.filter(function (l) { if (seen[l.url + l.label]) return false; seen[l.url + l.label] = 1; return true; });
    }
    var p = ref;
    if (!p.book) return [];
    var b = p.book;
    if (reg === "traditional" && b.deutero) return [{ label: "Ali Ufkî Bey tercümesi (PDF)", url: ALI_UFKI_PDF, aliUfki: true }];
    var ver = reg === "traditional" ? { id: 2028, code: "KMEYA", name: b.t } : { id: 2308, code: "KKDEU", name: b.m };
    // a reading within one chapter links straight to its verses, e.g. LUK.1.68-79
    var s0 = p.segments.length === 1 ? p.segments[0] : null;
    if (s0 && s0.v1 !== null && s0.c1 === s0.c2) {
      var vv = s0.v1 + (s0.v2 && s0.v2 !== s0.v1 ? "-" + s0.v2 : "");
      return [{ label: ver.name + " " + s0.c1 + ":" + vv.replace("-", "–"), url: "https://www.bible.com/bible/" + ver.id + "/" + b.usfm + "." + s0.c1 + "." + vv + "." + ver.code }];
    }
    return chapters(p).map(function (c) {
      return { label: ver.name + " " + c, url: "https://www.bible.com/bible/" + ver.id + "/" + b.usfm + "." + c + "." + ver.code };
    });
  }

  /* Returns [{c, v, text}] from the first loaded translation that has the book, or null.
     sources: array of Bible objects in order of preference. */
  function lookup(ref, sources) {
    if (!sources || !sources.length) return null;
    if (!Array.isArray(sources)) sources = [sources];
    var parts = parseAll(ref), all = [];
    for (var j = 0; j < parts.length; j++) {
      var p = parts[j], got = null;
      if (!p.book) return null;
      for (var k = 0; k < sources.length && !got; k++) got = lookupOne(p, sources[k]);
      if (!got) return null;
      all = all.concat(got);
    }
    return all.length ? all : null;
  }
  function lookupOne(p, bible) {
    if (!bible || !bible.books) return null;
    var bk = bible.books[p.book.usfm];
    if (!bk) return null;
    var out = [];
    for (var i = 0; i < p.segments.length; i++) {
      var s = p.segments[i];
      for (var c = s.c1; c <= s.c2; c++) {
        var ch = bk[String(c)];
        if (!ch) return null;
        var nums = Object.keys(ch).map(Number).sort(function (x, y) { return x - y; });
        var from = (c === s.c1 && s.v1 !== null) ? s.v1 : nums[0];
        var to = (c === s.c2 && s.v2 !== null) ? Math.min(s.v2, nums[nums.length - 1]) : nums[nums.length - 1];
        var rg = bible.ranges && bible.ranges[p.book.usfm] && bible.ranges[p.book.usfm][String(c)];
        for (var v = from; v <= to; v++) if (ch[String(v)] !== undefined) out.push({ c: c, v: v, text: ch[String(v)], range: rg && rg[String(v)] || null });
        // a passage or chapter kept under an earlier verse that covers the start of this reading
        if (!out.length && rg) Object.keys(rg).forEach(function (k) {
          var start = +k, end = rg[k] === "all" ? Infinity : (String(rg[k]).indexOf(":") > -1 ? Infinity : +rg[k]);
          if (start < from && end >= from && ch[k] !== undefined) out.push({ c: c, v: start, text: ch[k], range: rg[k] });
        });
      }
    }
    return out.length ? out : null;
  }

  return { parse: parse, parseAll: parseAll, label: label, links: links, lookup: lookup, lookupPart: lookupOne, bookName: bookName };
})();
if (typeof module !== "undefined") module.exports = GD_SCRIPTURE;
