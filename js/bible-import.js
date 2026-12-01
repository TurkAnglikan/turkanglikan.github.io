/* Reads Bible texts in common formats and converts them to the app's format:
 *   { meta: { name }, books: { USFM: { "chapter": { "verse": "text" } } } }
 * Supported: the app's own JSON; other JSON layouts (nested objects, verse lists, getBible-style);
 * USFM (.usfm/.sfm, one or many files); USX; OSIS XML; Zefania XML; CSV/TSV (book, chapter, verse, text);
 * plain text lines such as "Yaratılış 1:1 Başlangıçta..." or "GEN 1:1 ...".
 */
var GD_IMPORT = (function () {
  var NAMES = typeof GD_NAMES !== "undefined" ? GD_NAMES : require("../content/names.js");

  function entities(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(+d); })
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  }
  function clean(s) { return entities(String(s).replace(/<note\b[\s\S]*?<\/note>/gi, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim(); }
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
      if (!n) { n = table(t, out); if (n) fmt = "CSV/TSV"; }
      if (!n) { n = plain(t, out, ranges); if (n) fmt = "Düz metin"; }
      if (fmt && n) formats[fmt] = (formats[fmt] || 0) + n;
    });
    var bookCount = Object.keys(out).length, verses = 0;
    Object.keys(out).forEach(function (b) { Object.keys(out[b]).forEach(function (c) { verses += Object.keys(out[b][c]).length; }); });
    var deutero = Object.keys(out).filter(function (b) { return NAMES.books[b] && NAMES.books[b].deutero; }).length;
    var passages = 0; Object.keys(ranges).forEach(function (b) { Object.keys(ranges[b]).forEach(function (c) { passages += Object.keys(ranges[b][c]).length; }); });
    return { books: out, ranges: passages ? ranges : null, meta: meta, format: Object.keys(formats).join(", "), stats: { books: bookCount, verses: verses, deutero: deutero, passages: passages } };
  }

  return { read: read };
})();
if (typeof module !== "undefined") module.exports = GD_IMPORT;
