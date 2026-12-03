/* Reads Bible texts in common formats and converts them to the app's format:
 *   { meta: { name }, books: { USFM: { "chapter": { "verse": "text" } } } }
 * Supported: the app's own JSON; other JSON layouts (nested objects, verse lists, getBible-style);
 * USFM (.usfm/.sfm, one or many files); USX; OSIS XML; Zefania XML; CSV/TSV (book, chapter, verse, text);
 * plain text lines such as "Yaratılış 1:1 Başlangıçta..." or "GEN 1:1 ...";
 * laid-out text as printed Bibles have it (book heading, chapter headings, verse numbers at line starts or inside
 * paragraphs), which is also what PDF, Word (.docx) and web pages (.html) turn into.
 */
var GD_IMPORT = (function () {
  var NAMES = typeof GD_NAMES !== "undefined" ? GD_NAMES : require("../content/names.js");

  function entities(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(+d); })
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  }
  function clean(s) { return entities(String(s).replace(/<note\b[\s\S]*?<\/note>/gi, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim(); }
  function merge(out, src) { Object.keys(src).forEach(function (b) { Object.keys(src[b]).forEach(function (c) { Object.keys(src[b][c]).forEach(function (v) { put(out, b, c, v, src[b][c][v]); }); }); }); }
  function mergeRanges(r, src) { Object.keys(src).forEach(function (b) { var x = r[b] || (r[b] = {}); Object.keys(src[b]).forEach(function (c) { var y = x[c] || (x[c] = {}); Object.keys(src[b][c]).forEach(function (v) { y[v] = src[b][c][v]; }); }); }); }
  function put(out, book, c, v, text) {
    if (!book || !c || !v) return;
    text = String(text).replace(/\s+/g, " ").trim(); if (!text) return;
    var b = out[book] || (out[book] = {}), ch = b[String(+c)] || (b[String(+c)] = {});
    var key = String(parseInt(v, 10));
    ch[key] = ch[key] ? ch[key] + " " + text : text;
  }
  function attr(tag, name) { var m = tag.match(new RegExp("\\b" + name + "\\s*=\\s*[\"']([^\"']*)[\"']", "i")); return m ? m[1] : null; }

  /* ---------- USFM ---------- */
  function usfm(text, out) {
    var id = text.match(/\\id\s+([A-Z0-9]{3})/);
    if (!id) return 0;
    var book = id[1], n = 0, c = null;
    text = text.replace(/\\f\s[\s\S]*?\\f\*/g, "").replace(/\\x\s[\s\S]*?\\x\*/g, "").replace(/\\fe\s[\s\S]*?\\fe\*/g, "")
      .replace(/\\w\s+([^|\\]*)\|[^\\]*\\w\*/g, "$1");
    text.split(/(?=\\c\s)|(?=\\v\s)/).forEach(function (tok) {
      var cm = tok.match(/^\\c\s+(\d+)/); if (cm) { c = cm[1]; return; }
      var vm = tok.match(/^\\v\s+(\d+)(?:-\d+)?\s*([\s\S]*)/);
      if (vm && c) { put(out, book, c, vm[1], vm[2].replace(/\\\+?[a-z0-9]+\*?/gi, " ")); n++; }
    });
    return n;
  }

  /* ---------- USX ---------- */
  function usx(text, out) {
    var bm = text.match(/<book\b[^>]*\bcode\s*=\s*"([A-Z0-9]{3})"/); if (!bm) return 0;
    var book = bm[1], n = 0, c = null, cur = null, buf = "";
    text = text.replace(/<note\b[\s\S]*?<\/note>/gi, "");
    var re = /<(chapter|verse)\b([^>]*)\/?>/g, last = 0, m;
    function flush(upto) { if (cur) { buf += text.slice(last, upto); put(out, book, c, cur, clean(buf)); n++; } buf = ""; }
    while ((m = re.exec(text))) {
      var kind = m[1], a = m[2];
      if (kind === "chapter") { if (attr(a, "eid")) continue; flush(m.index); cur = null; c = attr(a, "number"); last = re.lastIndex; continue; }
      if (attr(a, "eid")) { flush(m.index); cur = null; last = re.lastIndex; continue; }
      flush(m.index); cur = (attr(a, "number") || "").split("-")[0]; last = re.lastIndex;
    }
    flush(text.length);
    return n;
  }

  /* ---------- OSIS ---------- */
  function osis(text, out) {
    var n = 0, re = /<verse\b([^>]*?)(\/?)>/g, m;
    text = text.replace(/<note\b[\s\S]*?<\/note>/gi, "");
    while ((m = re.exec(text))) {
      var a = m[1], self = m[2] === "/", id = attr(a, "osisID") || attr(a, "sID");
      if (attr(a, "eID") || !id) continue;
      var start = re.lastIndex, end;
      if (self) { var e = text.indexOf("eID=\"" + (attr(a, "sID") || id) + "\"", start); end = e > -1 ? text.lastIndexOf("<", e) : text.indexOf("<verse", start); }
      else end = text.indexOf("</verse>", start);
      if (end < 0) end = text.length;
      id.split(/\s+/).slice(0, 1).forEach(function (one) {
        var p = one.split("."), book = NAMES.resolve(p[0]);
        if (book && p[1] && p[2]) { put(out, book, p[1], p[2], clean(text.slice(start, end))); n++; }
      });
    }
    return n;
  }

  /* ---------- Zefania ---------- */
  function zefania(text, out) {
    var n = 0, bre = /<BIBLEBOOK\b([^>]*)>([\s\S]*?)<\/BIBLEBOOK>/gi, bm;
    while ((bm = bre.exec(text))) {
      var a = bm[1], num = attr(a, "bnumber"), book = (attr(a, "bname") && NAMES.resolve(attr(a, "bname"))) || (attr(a, "bsname") && NAMES.resolve(attr(a, "bsname"))) || (num && +num <= 66 ? NAMES.resolve(num) : null);
      if (!book) continue;
      var cre = /<CHAPTER\b([^>]*)>([\s\S]*?)<\/CHAPTER>/gi, cm;
      while ((cm = cre.exec(bm[2]))) {
        var c = attr(cm[1], "cnumber"), vre = /<VERS\b([^>]*)>([\s\S]*?)<\/VERS>/gi, vm;
        while ((vm = vre.exec(cm[2]))) { put(out, book, c, attr(vm[1], "vnumber"), clean(vm[2])); n++; }
      }
    }
    return n;
  }

  /* ---------- JSON ---------- */
  function json(obj, out) {
    var n = 0;
    function fromNested(books) {
      Object.keys(books).forEach(function (bk) {
        var book = NAMES.resolve(bk); if (!book) return;
        var chs = books[bk];
        if (Array.isArray(chs)) chs.forEach(function (vs, ci) { (Array.isArray(vs) ? vs : []).forEach(function (t, vi) { put(out, book, ci + 1, vi + 1, t); n++; }); });
        else Object.keys(chs).forEach(function (c) {
          var vs = chs[c];
          if (Array.isArray(vs)) vs.forEach(function (t, vi) { put(out, book, c, vi + 1, typeof t === "object" ? (t.text || t.t) : t); n++; });
          else Object.keys(vs).forEach(function (v) { put(out, book, c, v, vs[v]); n++; });
        });
      });
    }
    function fromList(list) {
      list.forEach(function (r) {
        var bk = r.book || r.book_id || r.book_name || r.b || r.bookName || r.kitap, c = r.chapter || r.c || r.bolum, v = r.verse || r.v || r.ayet, t = r.text || r.t || r.metin;
        var book = bk !== undefined ? NAMES.resolve(String(bk)) : null;
        if (book) { put(out, book, c, v, t); n++; }
      });
    }
    if (obj.books && !Array.isArray(obj.books)) fromNested(obj.books);
    else if (Array.isArray(obj.books)) {               // getBible-style
      obj.books.forEach(function (b) {
        var book = NAMES.resolve(String(b.name || b.nr || b.book)); if (!book) return;
        (b.chapters || []).forEach(function (ch) { (ch.verses || []).forEach(function (v) { put(out, book, ch.chapter || v.chapter, v.verse, v.text); n++; }); });
      });
    }
    else if (Array.isArray(obj.verses)) fromList(obj.verses);
    else if (obj.resultset && obj.resultset.row) obj.resultset.row.forEach(function (r) { var f = r.field || r; var book = NAMES.resolve(String(f[1])); if (book) { put(out, book, f[2], f[3], f[4]); n++; } });
    else if (Array.isArray(obj) && obj.length && obj[0] && Array.isArray(obj[0].chapters)) {
      // [{ name|abbrev|book, chapters: [["v1", "v2"], …] or [{chapter, verses:[…]}] }]
      obj.forEach(function (bk, i) {
        var book = NAMES.resolve(String(bk.name || bk.book || bk.abbrev || bk.id || "")) || (obj.length === 66 || obj.length === 27 && i < 27 ? NAMES.order[(obj.length === 27 ? 39 : 0) + i].usfm : null);
        if (!book) return;
        bk.chapters.forEach(function (chp, ci) {
          if (Array.isArray(chp)) chp.forEach(function (t, vi) { put(out, book, ci + 1, vi + 1, typeof t === "object" ? (t.text || t.t) : t); n++; });
          else (chp.verses || []).forEach(function (vv, vi) { put(out, book, chp.chapter || ci + 1, vv.verse || vi + 1, typeof vv === "object" ? vv.text : vv); n++; });
        });
      });
    }
    else if (Array.isArray(obj)) fromList(obj);
    else fromNested(obj);
    return n;
  }

  /* ---------- CSV / TSV / plain text ---------- */
  function splitRow(line, d) {
    var out = [], cur = "", q = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === d) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur); return out;
  }
  function table(text, out) {
    var lines = text.split(/\r?\n/).filter(function (l) { return l.trim(); }); if (!lines.length) return 0;
    var d = ["\t", ";", "|", ","].filter(function (x) { return lines[0].split(x).length >= 4; })[0];
    if (!d) return 0;
    var head = splitRow(lines[0], d).map(function (h) { return NAMES.norm(h); });
    var idx = { b: head.findIndex(function (h) { return /^(book|kitap|b|bookname|bookid)$/.test(h); }), c: head.findIndex(function (h) { return /^(chapter|bolum|c)$/.test(h); }),
      v: head.findIndex(function (h) { return /^(verse|ayet|v)$/.test(h); }), t: head.findIndex(function (h) { return /^(text|metin|t|versetext)$/.test(h); }) };
    var hasHead = idx.b > -1 && idx.c > -1 && idx.v > -1;
    if (!hasHead) idx = { b: 0, c: 1, v: 2, t: 3 };
    if (idx.t < 0) idx.t = 3;
    var n = 0;
    lines.slice(hasHead ? 1 : 0).forEach(function (l) {
      var r = splitRow(l, d), book = NAMES.resolve(r[idx.b] || "");
      if (book && /^\d+$/.test((r[idx.c] || "").trim()) && /^\d+/.test((r[idx.v] || "").trim())) { put(out, book, r[idx.c].trim(), r[idx.v].trim(), r.slice(idx.t).join(d)); n++; }
    });
    return n;
  }
  /* Plain text, one entry per line:
   *   "Yaratılış 1:1 Başlangıçta…"            one verse
   *   "Matta 6:9–13 Ey göklerde olan…"         a passage (verses without numbers)
   *   "Mezmur 95 Gelin, RAB'be…"               a whole chapter
   * Passages and chapters are kept under their first verse, with their extent in `ranges`. */
  var BOOK = "((?:[1-3]|I{1,3})?\\.?\\s*[^\\d\\s:][^\\d:]*?)";
  var RE_VERSE = new RegExp("^\\s*" + BOOK + "\\s*(\\d+)\\s*[:.,]\\s*(\\d+)[a-z]?\\s+(.+?)\\s*$");
  var RE_RANGE = new RegExp("^\\s*" + BOOK + "\\s*(\\d+)\\s*[:.,]\\s*(\\d+)[a-z]?\\s*[-–—]\\s*(?:(\\d+)\\s*[:.]\\s*)?(\\d+)[a-z]?\\s+(.+?)\\s*$");
  var RE_CHAPTER = new RegExp("^\\s*" + BOOK + "\\s*(\\d+)\\s+(?![\\d:.,–—-])(.+?)\\s*$");
  function plain(text, out, ranges) {
    var n = 0;
    function mark(book, c, v, end) { var b = ranges[book] || (ranges[book] = {}), ch = b[String(+c)] || (b[String(+c)] = {}); ch[String(+v)] = end; }
    text.split(/\r?\n/).forEach(function (l) {
      var m, book;
      if ((m = l.match(RE_VERSE)) && (book = NAMES.resolve(m[1]))) { put(out, book, m[2], m[3], m[4]); n++; return; }
      if ((m = l.match(RE_RANGE)) && (book = NAMES.resolve(m[1]))) {
        put(out, book, m[2], m[3], m[6]); mark(book, m[2], m[3], (m[4] && +m[4] !== +m[2] ? m[4] + ":" : "") + m[5]); n++; return;
      }
      if ((m = l.match(RE_CHAPTER)) && (book = NAMES.resolve(m[1])) && m[3].length > 20) {
        put(out, book, m[2], 1, m[3]); mark(book, m[2], 1, "all"); n++;
      }
    });
    return n;
  }

  /* ---------- book titles as printed ("MATTA İNCİLİ", "Pavlus'un Romalılar'a Mektubu", "Yuhanna'nın Birinci Mektubu") ---------- */
  var ORD = { birinci: "1", ikinci: "2", ucuncu: "3", first: "1", second: "2", third: "3" };
  function resolveTitle(line) {
    var l = String(line).replace(/[“”"«»]/g, "").replace(/\s+/g, " ").trim();
    if (!l || l.length > 70 || /^\d+$/.test(l) || /[.;!?]$/.test(l) && l.split(" ").length > 4) return null;
    var direct = NAMES.resolve(l); if (direct) return direct;
    var words = l.split(" ").filter(Boolean), ord = "";
    var keep = words.map(function (w) { return w.replace(/[’'][a-zçğıöşüâîû]+$/i, "").replace(/[’']$/, ""); }).filter(function (w) {
      var k = NAMES.norm(w);
      if (ORD[k]) { ord = ORD[k]; return false; }
      return !/^(incili|incil|kitabi|kitap|mektubu|mektup|mektuplari|elci|elcinin|gelen|uyarinca|gore|the|book|of|gospel|according|to|epistle|letter|st|saint|aziz|kutsal|mukaddes|tarafindan|yazilan|kisim|pavlus|paul)$/.test(k);
    });
    if (!keep.length || keep.length > 3) return null;
    return NAMES.resolve((ord ? ord + " " : "") + keep.join(" ")) || (keep.length > 1 && NAMES.resolve((ord ? ord + " " : "") + keep[keep.length - 1])) || null;
  }

  /* ---------- laid-out text: the way Bibles are printed ----------
   * Book headings on their own line; chapter headings ("1. Bölüm", "BÖLÜM 1", "Bap 1", "Chapter 1", "Yaratılış 1",
   * or a lone number); verse numbers at the start of lines or inside paragraphs ("1 Başlangıçta … 2 Yer …",
   * also "1.", "(1)", "[1]" or glued "2Yer"). Numbers are only taken as verse numbers when they continue the
   * sequence, so ordinary numbers in the text are left alone. Short title lines just before a verse are dropped. */
  var RE_CH_HEAD = /^(?:(\d{1,3})\s*\.?\s*(?:bölüm|bolum|bap|bab|kısım|fasıl|fasil|chapter|kapitel|ch\.?)|(?:bölüm|bolum|bap|bab|kısım|fasıl|fasil|chapter|kapitel|ch\.?)\s*(\d{1,3}))\s*\.?$/i;
  function laidOut(text, out) {
    var lines = text.split(/\r?\n/).map(function (l) { return l.replace(/[\u00a0\t]+/g, " ").replace(/\s+/g, " ").trim(); }).filter(Boolean);
    // A PDF marks the lines set in big type with \u0001. When it has such marks, only they may start a new book:
    // names of people that are also book names ("Yakup", "Yahuda", "Dan") and short words ("de", "mi?") stay text.
    // Lone numbers in a bigger type are marked \u0002: when there are such marks, they and only they are chapter numbers.
    var big = lines.map(function (l) { return l.charAt(0) === "\u0001"; });
    var marked = lines.filter(function (l, i) { return big[i] && resolveTitle(l.slice(1).trim()); }).length >= 3;
    var chm = lines.map(function (l) { return l.charAt(0) === "\u0002"; }), chMarked = chm.filter(Boolean).length >= 10;
    lines = lines.map(function (l) { return l.replace(/^[\u0001\u0002]\s*/, ""); });
    var book = null, ch = 0, v = 0, n = 0, pending = null, buf = "";
    function flush() { if (book && ch && v && buf.trim()) { put(out, book, ch, v, buf); n++; } buf = ""; }
    function newChapter(c) { flush(); ch = c; v = 0; pending = null; }
    function startVerse(num) { flush(); v = num; if (num !== 1) pending = null; }
    // A token is a verse number if it continues the sequence (a missing verse or two is allowed).
    function isNext(num) { if (pending && num === 1) return true; return v > 0 ? num > v && num <= v + 3 : num === 1; }
    function startsWithVerse(l) { var m = l.match(/^[\[(]?(\d{1,3})[\])]?[.:)]?\s*(?=\S)/); return m && isNext(+m[1]) ? m : null; }
    function feed(l) {
      // split a paragraph at verse numbers that continue the sequence
      var re = /(^|[\s(\[])[\[(]?(\d{1,3})[\])]?(?:[.:)]\s*|\s+|(?=[A-ZÇĞİÖŞÜa-zçğıöşü"“'‘(]))/g, last = 0, m;
      while ((m = re.exec(l))) {
        var num = +m[2], at = m.index + m[1].length;
        if (!ch || !isNext(num)) continue;
        if (at > 0 && v > 0 && num !== v + 1) continue;   // inside a line only the very next number counts
        if (pending && num === 1) newChapter(pending);
        buf += " " + l.slice(last, at); startVerse(num); last = re.lastIndex;
      }
      buf += " " + l.slice(last);
    }
    // Does a verse 1 follow soon (after a title line or two)? Then a lone number before it is a chapter number.
    function verseOneAhead(i) {
      for (var k = i + 1; k < Math.min(lines.length, i + 4); k++) {
        var t = lines[k];
        if (/^[\[(]?1(?:[\])]|[.:)])?\s+\S/.test(t) || /^[\[(]?1[\])]?[.:)]?$/.test(t)) return true;   // "1 text", or "1" on its own line
        if (/^\d{1,3}$/.test(t) || (t.split(" ").length <= 7 && !/[.,;:!?…]$/.test(t))) continue;
        return false;
      }
      return false;
    }
    // Without marks: a heading that changes the book must look like a title and be followed soon by the first chapter.
    function chapterOneAhead(i) {
      for (var k = i + 1; k < Math.min(lines.length, i + 5); k++) {
        var t = lines[k], hm = t.match(RE_CH_HEAD);
        if (/^[\[(]?1[\])]?\.?$/.test(t) || (hm && +(hm[1] || hm[2]) === 1) || /^[\[(]?1(?:[\])]|[.:)])?\s+\S/.test(t) || /^1\s*[:.]\s*1\b/.test(t)) return true;
        if (t.split(" ").length <= 7 && !/[.,;:!?…]$/.test(t)) continue;
        return false;
      }
      return false;
    }
    function headingOk(i, b) {
      if (marked) return big[i];
      var l = lines[i];
      if (/[,;:?!]$/.test(l) || /^[a-zçğıöşü]/.test(l)) return false;
      return !book || b === book || chapterOneAhead(i);
    }
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i], next = lines[i + 1] || "", m, b;
      // another title in big type (not a verse set large)
      if (marked && big[i] && !resolveTitle(l) && !/^(.{2,40}?)\s+(\d{1,3})$/.test(l) && l.split(" ").length <= 8 && !/[,;:]$/.test(l) && !/^\d/.test(l)) continue;
      // "1:1 text" inside a known book
      if (book && (m = l.match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})\s+(.+)$/)) && (+m[1] === ch || +m[1] === ch + 1 || !ch)) {
        if (+m[1] !== ch) newChapter(+m[1]); startVerse(+m[2]); feed(m[3]); continue;
      }
      // chapter heading
      if ((m = l.match(RE_CH_HEAD))) { if (book) newChapter(+(m[1] || m[2])); continue; }
      // "Book 3" — a chapter heading, or a running page header
      if ((m = l.match(/^(.{2,40}?)\s+(\d{1,3})$/)) && (b = resolveTitle(m[1])) && (b === book || headingOk(i, b))) {
        var c = +m[2];
        if (b !== book) { flush(); book = b; ch = 0; v = 0; newChapter(c); }
        else if (c === ch + 1) pending = c;          // confirmed by the next verse 1
        continue;
      }
      // book heading
      if (l.length <= 60 && !/\d/.test(l.replace(/^(?:[1-3]|I{1,3})\.?\s/, "")) && (b = resolveTitle(l)) && headingOk(i, b)) {
        if (b !== book) { flush(); book = b; ch = 0; v = 0; pending = null; }
        continue;
      }
      if (!book) continue;
      // lone number: a chapter number, a verse number on its own line, or a page number
      if ((m = l.match(/^[\[(]?(\d{1,3})[\])]?\.?$/))) {
        var num = +m[1];
        if (chMarked && chm[i]) { newChapter(num); continue; }
        if (chMarked) { if (ch && v && num > v && num <= v + 3) startVerse(num); continue; }   // a verse number, or a page number
        if (ch && num === ch + 1 && verseOneAhead(i)) { newChapter(num); continue; }
        if (ch && v && num > v && num <= v + 3) { startVerse(num); continue; }
        if (!ch) { newChapter(num); continue; }
        if (num === ch + 1) { pending = num; continue; }
        continue;                                     // page number
      }
      if (!ch) { if (startsWithVerse(l)) newChapter(1); else continue; }
      // a short title line right before a verse is a section heading, not text
      if (l.split(" ").length <= 7 && !/[.,;:!?…]$/.test(l) && startsWithVerse(next) && !startsWithVerse(l) && (v || /^[\[(]?1\b/.test(next))) continue;
      // verse 1 again with no heading: a new chapter has begun
      var sm = l.match(/^[\[(]?(\d{1,3})[\])]?[.:)]?\s*(?=\S)/);
      if (sm && +sm[1] === 1 && v > 1 && !pending && !chMarked) newChapter(ch + 1);
      // a large chapter number printed at the start of the first line of a chapter ("2 Gök ile yer…")
      if (sm && +sm[1] === ch + 1 && v > 1 && !isNext(+sm[1]) && !chMarked) { newChapter(ch + 1); startVerse(1); feed(l.slice(sm[0].length)); continue; }
      // text right after a chapter number with no verse number: that is verse 1
      if (pending && !startsWithVerse(l)) { newChapter(pending); startVerse(1); feed(l); continue; }
      if (!v && !startsWithVerse(l)) { startVerse(1); feed(l); continue; }
      feed(l);
    }
    flush();
    return n;
  }
  /* Web pages and Word documents become plain lines first. */
  function htmlToText(t) {
    return entities(t.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/gi, "").replace(/<sup\b[^>]*>/gi, " ").replace(/<\/sup>/gi, " ")
      .replace(/<(br|\/p|\/div|\/h[1-6]|\/li|\/tr|p|div|h[1-6]|li|tr)\b[^>]*>/gi, "\n").replace(/<[^>]+>/g, ""));
  }
  function docxToText(xml) {
    return entities(xml.replace(/<w:tab\/>/g, " ").replace(/<w:br\/>/g, "\n").replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, ""));
  }

  /* Read one or more {name, text} files. Returns {books, meta, stats, format}. */
  function read(files) {
    var out = {}, formats = {}, meta = {}, ranges = {};
    files.forEach(function (f) {
      var t = f.text.replace(/^\uFEFF/, ""), n = 0, fmt = null, head = t.slice(0, 2000);
      if (/^\s*[\[{]/.test(t)) {
        try { var obj = JSON.parse(t); if (obj.meta && obj.meta.name) meta.name = obj.meta.name; n = json(obj, out); fmt = "JSON"; } catch (e) { fmt = null; }
      }
      if (!n && /\\id\s+[A-Z0-9]{3}/.test(head)) { n = usfm(t, out); fmt = "USFM"; }
      if (!n && /<usx\b/i.test(head)) { n = usx(t, out); fmt = "USX"; }
      if (!n && /<osis\b/i.test(head)) { n = osis(t, out); fmt = "OSIS"; var w = t.match(/<title>([^<]+)<\/title>/); if (w && !meta.name) meta.name = clean(w[1]); }
      if (!n && /<XMLBIBLE\b/i.test(head)) { n = zefania(t, out); fmt = "Zefania XML"; var z = t.match(/<title>([^<]+)<\/title>/i); if (z && !meta.name) meta.name = clean(z[1]); }
      if (!n && f.docx) { t = docxToText(t); }
      else if (!n && /^\s*<(?:!doctype html|html|body|p|div)\b/i.test(head)) { t = htmlToText(t); }
      if (!n) { n = table(t, out); if (n) fmt = "CSV/TSV"; }
      if (!n) {
        // Try both text readers and keep whichever finds more: one line per verse, or a laid-out Bible.
        var a = {}, ar = {}, na = plain(t, a, ar), b = {}, nb = laidOut(t, b);
        if (nb > na * 1.2 && nb > 0) { merge(out, b); n = nb; fmt = f.docx ? "Word belgesi" : f.html ? "Web sayfası" : f.pdf ? "PDF metni" : "Düzenli metin (kitap, bölüm ve ayet numaraları)"; }
        else if (na) { merge(out, a); mergeRanges(ranges, ar); n = na; fmt = "Düz metin (her satırda bir ayet)"; }
      }
      if (fmt && n) formats[fmt] = (formats[fmt] || 0) + n;
    });
    var bookCount = Object.keys(out).length, verses = 0;
    Object.keys(out).forEach(function (b) { Object.keys(out[b]).forEach(function (c) { verses += Object.keys(out[b][c]).length; }); });
    var deutero = Object.keys(out).filter(function (b) { return NAMES.books[b] && NAMES.books[b].deutero; }).length;
    var passages = 0; Object.keys(ranges).forEach(function (b) { Object.keys(ranges[b]).forEach(function (c) { passages += Object.keys(ranges[b][c]).length; }); });
    return { books: out, ranges: passages ? ranges : null, meta: meta, format: Object.keys(formats).join(", "), stats: { books: bookCount, verses: verses, deutero: deutero, passages: passages } };
  }

  /* What a translation contains, for the report shown after reading: the Old and New Testament books found,
     the missing ones, chapters that look incomplete, and a sample verse. */
  function survey(books, reg) {
    var ot = [], nt = [], dc = [], missOT = [], missNT = [], gaps = [];
    NAMES.order.forEach(function (b, i) {
      var have = books[b.usfm], name = reg === "traditional" ? b.t : b.m;
      if (b.deutero) { if (have) dc.push(name); return; }
      if (i < 39) (have ? ot : missOT).push(name); else (have ? nt : missNT).push(name);
      if (have) Object.keys(have).forEach(function (c) {
        var vs = Object.keys(have[c]).map(Number).sort(function (a, z) { return a - z; });
        if (vs.length && vs[vs.length - 1] - vs.length > 2) gaps.push(name + " " + c);
      });
    });
    var sample = null;
    [["JHN", "3", "16"], ["PSA", "23", "1"], ["GEN", "1", "1"], ["MAT", "1", "1"]].some(function (x) {
      var t = books[x[0]] && books[x[0]][x[1]] && books[x[0]][x[1]][x[2]];
      if (t) sample = { ref: (reg === "traditional" ? NAMES.books[x[0]].t : NAMES.books[x[0]].m) + " " + x[1] + ":" + x[2], text: t };
      return !!t;
    });
    return { ot: ot, nt: nt, dc: dc, missOT: missOT, missNT: missNT, gaps: gaps, sample: sample };
  }
  /* Text files saved in old Turkish Windows encoding become readable too. */
  function decode(buf) {
    var u = new TextDecoder("utf-8").decode(buf), bad = (u.match(/\uFFFD/g) || []).length;
    if (bad > 3) { try { return new TextDecoder("windows-1254").decode(buf); } catch (e) { } }
    return u;
  }
  /* Word (.docx): read word/document.xml from the zip with the browser's own decompressor. */
  function unzipEntry(buf, wanted) {
    var d = new DataView(buf), u8 = new Uint8Array(buf), eocd = -1;
    for (var i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) if (d.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return Promise.reject(new Error("Word dosyası açılamadı"));
    var cnt = d.getUint16(eocd + 10, true), off = d.getUint32(eocd + 16, true);
    for (var k = 0; k < cnt; k++) {
      var nlen = d.getUint16(off + 28, true), xlen = d.getUint16(off + 30, true), clen = d.getUint16(off + 32, true);
      var name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nlen));
      if (name === wanted) {
        var method = d.getUint16(off + 10, true), size = d.getUint32(off + 20, true), loc = d.getUint32(off + 42, true);
        var start = loc + 30 + d.getUint16(loc + 26, true) + d.getUint16(loc + 28, true), data = u8.subarray(start, start + size);
        if (method === 0) return Promise.resolve(new TextDecoder().decode(data));
        if (typeof DecompressionStream === "undefined") return Promise.reject(new Error("Bu tarayıcı Word dosyalarını açamıyor; metni .txt olarak kaydedin"));
        var ds = new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw")));
        return ds.text();
      }
      off += 46 + nlen + xlen + clen;
    }
    return Promise.reject(new Error("Word dosyasında metin bulunamadı"));
  }
  /* Browser entry point: File objects in, {name, text, docx, html} out. */
  function fileText(f) {
    if (/\.docx$/i.test(f.name)) return f.arrayBuffer().then(function (b) { return unzipEntry(b, "word/document.xml"); }).then(function (x) { return { name: f.name, text: x, docx: true }; });
    return f.arrayBuffer().then(function (b) { return { name: f.name, text: decode(b), html: /\.html?$/i.test(f.name) }; });
  }

  return { read: read, survey: survey, fileText: fileText, resolveTitle: resolveTitle, _laidOut: laidOut };
})();
if (typeof module !== "undefined") module.exports = GD_IMPORT;
