/* Reading Bible texts from PDF files (on the user's own device; nothing is uploaded anywhere).
 *
 * 1. Ali Ufkî Bey's deuterocanonical books, in the edition by Hakkı Bayraktar and Kadir Akın
 *    (hakikat.net, 2016/2017): each verse is printed twice — first Ali Bey's 1664-65 Ottoman text in
 *    Latin letters, then Kadir Akın's modern Turkish version. Both are read, as two separate translations.
 * 2. Any other PDF with selectable text: its lines go to the text readers (one verse per line, or a laid-out
 *    Bible with book and chapter headings and verse numbers). Raised (superscript) verse numbers stay on their line.
 * 3. A scanned PDF (pictures of pages, no text) cannot be read; this is reported plainly.
 *
 * Uses pdf.js (lib/pdf.min.js, Apache 2.0), loaded only when a PDF is chosen.
 */
var GD_PDF = (function () {
  var NAMES = typeof GD_NAMES !== "undefined" ? GD_NAMES : require("../content/names.js");

  /* ---------- pdf.js loading (browser) ---------- */
  function loadScript(src) {
    // The single-file version carries pdf.js inside the page.
    var inline = typeof document !== "undefined" && document.querySelector('script[type="text/x-gd-lib"][data-src="' + src + '"]');
    if (inline) { var t = document.createElement("script"); t.textContent = inline.textContent; document.head.appendChild(t); return Promise.resolve(); }
    return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = function () { rej(new Error(src + " yüklenemedi")); }; document.head.appendChild(s); });
  }
  function lib() {
    if (typeof pdfjsLib !== "undefined") return Promise.resolve(pdfjsLib);
    // The worker script is loaded first so pdf.js runs on the main thread: this works everywhere,
    // including file:// pages, the desktop app and phone builds.
    return loadScript("lib/pdf.worker.min.js").then(function () { return loadScript("lib/pdf.min.js"); }).then(function () {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdf.worker.min.js"; return pdfjsLib;
    });
  }

  /* ---------- text extraction: pages → paragraphs → lines ---------- */
  function pages(pdfjs, data, onProgress) {
    return pdfjs.getDocument({ data: data, disableFontFace: true, isEvalSupported: false, useSystemFonts: false }).promise.then(function (doc) {
      var out = [], n = doc.numPages;
      function page(i) {
        if (i > n) { try { doc.destroy(); } catch (e) { } return out; }
        return doc.getPage(i).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
          // Each line also keeps the height of its largest letters (para.hs; for a line of digits only, of its digits),
          // so headings and chapter numbers set in a bigger type can be told apart. A big drop-cap number before the
          // first verse does not make its line a heading.
          var paras = [], para = [], hs = [], line = "", lineH = 0, lineD = 0, lastY = null, lastH = 0, chars = 0;
          function endLine() { if (line.trim()) { para.push(line.replace(/\s+/g, " ").trim()); hs.push(lineH || lineD); } line = ""; lineH = 0; lineD = 0; }
          function endPara() { endLine(); if (para.length) { para.hs = hs; paras.push(para); } para = []; hs = []; }
          tc.items.forEach(function (it) {
            var y = it.transform ? it.transform[5] : null, h = it.transform ? Math.abs(it.transform[3]) || it.height || 0 : 0;
            chars += (it.str || "").replace(/\s/g, "").length;
            // a new line only when the text moves down by more than half a line: raised verse numbers stay put
            if (lastY !== null && y !== null && Math.abs(y - lastY) > Math.max(3, 0.6 * Math.min(h || lastH, lastH || h)) && line.trim()) endLine();
            if (it.str === "" && it.hasEOL) { if (!line.trim()) endPara(); else endLine(); lastY = null; return; }
            if (line && it.str && !/\s$/.test(line) && !/^\s/.test(it.str) && lastY !== null && y !== null && Math.abs(y - lastY) > 1) line += " ";
            line += it.str; lastY = y; lastH = h || lastH;
            if (/[A-Za-zÇĞİÖŞÜÂÎÛçğıöşüâîû]/.test(it.str || "")) { if (h > lineH) lineH = h; }
            else if (/\d/.test(it.str || "") && h > lineD) lineD = h;
            if (it.hasEOL) { endLine(); lastY = null; }
          });
          endPara();
          out.push({ num: i, paras: paras, chars: chars });
          if (onProgress) onProgress(i, n);
          // let the page breathe between pages
          return new Promise(function (r) { setTimeout(r, 0); }).then(function () { return page(i + 1); });
        });
      }
      return page(1);
    });
  }

  /* ---------- Ali Ufkî Bey edition ---------- */
  var UFKI_BOOKS = [
    [/^YUD[İI]T/, "JDT"], [/S[ÜU]LEYMAN/, "WIS"], [/^TOB/, "TOB"], [/MANESSA/, "MAN"], [/K[İI]L[İI]SEN[İI]N/, "SIR"],
    [/YEREMYA|YER\. ?MEK/, "LJE"], [/^BAR/, "BAR"], [/^III\.? ?MAKABE/, "3MA"], [/^II\.? ?MAKABE/, "2MA"], [/^I\.? ?MAKABE/, "1MA"],
    [/^II\.? ?EZRA/, "2ES"], [/^I\.? ?EZRA/, "1ES"], [/^ESTER/, "ESG"], [/^DAN[İI]YEL/, "S3Y"], [/^S[ÛU]S|^SUZANNA/, "SUS"], [/^BEL /, "BEL"]
  ];
  var OTTOMAN = /[ŋḡėʿỉĩȯűʾâîûÂÎÛ]/g, PUNCT = /[.,;:!?”“"’]/g;
  function isUfki(pgs) {
    var hits = 0;
    for (var i = 0; i < Math.min(pgs.length, 40); i++) pgs[i].paras.forEach(function (p) { if (/AL[İI] BEY.{0,4}N 1664/.test(p.join(" "))) hits++; });
    return hits >= 3;
  }
  function headerOf(pg) {
    for (var i = 0; i < pg.paras.length; i++) { var t = pg.paras[i].join(" "); if (/AL[İI] BEY.{0,4}N 1664|TEM[İI]Z KOPYASI/.test(t)) return { i: i, text: t }; }
    return null;
  }
  // Last book named in the header ("BEL VE EJDERHA’NIN HİK./III.MAK 40-42" → the page starts in BEL, may move on to 3MA).
  function booksIn(h) {
    var parts = h.replace(/AL[İI] BEY.*$/, "").split(/[\/;]/), found = [];
    parts.forEach(function (p) {
      p = p.replace(/^\s*\d+\s+/, "").trim().toLocaleUpperCase("tr");
      for (var k = 0; k < UFKI_BOOKS.length; k++) if (UFKI_BOOKS[k][0].test(p)) { if (found.indexOf(UFKI_BOOKS[k][1]) < 0) found.push(UFKI_BOOKS[k][1]); break; }
    });
    return found;
  }
  function joinLines(lines) {
    var s = "";
    lines.forEach(function (l) {
      if (!s) { s = l; return; }
      if (/[-‐]$/.test(s)) {
        // "Kuds-" + "i Şerîfe" keeps the izafet hyphen; "kut-" + "sanmıştı" joins.
        if (/^[iı]\s/.test(l)) s = s + l; else s = s.slice(0, -1) + l;
      } else s += " " + l;
    });
    return s;
  }
  function cleanVerse(s) {
    return s.replace(/\(\*\)/g, "").replace(/(\S)\++(?=[\s.,;:!?)]|$)/g, "$1").replace(/(\S)\*+(?=[\s.,;:!?)]|$)/g, "$1").replace(/\s*∞\s*/g, " ").replace(/\s+([.,;:!?])/g, "$1").replace(/\s+/g, " ").trim();
  }
  function looksOttoman(text) {
    var o = (text.match(OTTOMAN) || []).length, p = (text.match(PUNCT) || []).length, end = /[.!?;:]\s*$/.test(text) ? 3 : 0;
    return o * 2 - p * 2 - end + (end ? 0 : 1);
  }

  // Verse numbers: "12*", "(12)*", "12-13*", and the editor's corrections "1(4)*" (= 14), "23(4)*" (= 24), "(14?)*".
  var VERSE_START = /^(?:\d*\(\d+\??\)\s*(?:-\s*\(?\d+\)?\s*)?(?:\*|(?=\s*[^\s:*]))|\d+\s*(?:-\s*\(?\d+\)?\s*)?\*)/;
  function verseNo(text, prev) {
    var m = text.match(/^(\d*)\((\d+)\??\)\s*(?:-\s*\(?\d+\)?\s*)?(?:\*\s*|(?=[^\s:*]))([\s\S]*)$/);
    if (m) {
      if (!m[1]) return { v: +m[2], body: m[3] };
      var cat = +(m[1] + m[2]), rep = +(m[1].slice(0, Math.max(0, m[1].length - m[2].length)) + m[2]);
      var v = [prev, prev + 1].indexOf(rep) > -1 && [prev, prev + 1].indexOf(cat) < 0 ? rep : cat;
      return { v: v, body: m[3] };
    }
    m = text.match(/^(\d+)\s*(?:-\s*\d+\s*)?\*\s*([\s\S]*)$/);
    return m ? { v: +m[1], body: m[2] } : null;
  }
  // Splits paragraphs at lines that start a verse ("12*…"), drops headings, page marks ("f") and footnotes.
  function segments(paras) {
    var out = [];
    paras.forEach(function (p) {
      var cur = [];
      for (var i = 0; i < p.length; i++) {
        var l = p[i];
        if (/^[fF]$/.test(l) || /^\d+$/.test(l) || /^[IVX]+\.?$/.test(l) || /^Türkçesi:?$/.test(l)) continue;
        if (/^(\S ){3,}\S$/.test(l) || /^(Evvelki|İkinci|Üçüncü|Dördüncü|Beşinci|[A-ZÇĞİÖŞÜa-zçğıöşüâîû]+inci|[A-ZÇĞİÖŞÜa-zçğıöşüâîû]+[ıiuü]nc[ıiuü]) B[âa]b\.?$/.test(l)) continue;
        if (/^[*+]|^\[\?\]|^\[\d+\]|^\(?\d+\)?\s*:|^\)?\s*(bkz\.|Veya:|Not:)/.test(l)) { if (cur.length) out.push(cur); cur = []; break; }      // footnote: the rest of the paragraph
        if (VERSE_START.test(l) && cur.length) { out.push(cur); cur = []; }
        cur.push(l);
      }
      if (cur.length) out.push(cur);
    });
    return out;
  }
  // pdf.js puts spaces inside some words of justified lines ("ikin ci", "yük sek likleri").
  // Two neighbours are joined when the joined form is a common word of the same book and the pair is not.
  function mendSpaces(allBooks) {
    var uni = {}, bi = {};
    function toks(t) { return t.split(" "); }
    function key(w) { return w.toLocaleLowerCase("tr").replace(/^[^\wçğıöşüâîûŋḡėʿỉĩȯűʾ’']+|[^\wçğıöşüâîûŋḡėʿỉĩȯűʾ’']+$/g, ""); }
    allBooks.forEach(function (books) { Object.keys(books).forEach(function (b) { Object.keys(books[b]).forEach(function (c) { Object.keys(books[b][c]).forEach(function (v) {
      var w = toks(books[b][c][v]).map(key);
      for (var i = 0; i < w.length; i++) { uni[w[i]] = (uni[w[i]] || 0) + 1; if (i) bi[w[i - 1] + " " + w[i]] = (bi[w[i - 1] + " " + w[i]] || 0) + 1; }
    }); }); }); });
    function ok(a, b) { var j = key(a) + key(b), pair = key(a) + " " + key(b); return /^[^\s]/.test(b) && !/[.,;:!?]$/.test(a) && (uni[j] || 0) >= 2 && (uni[j] || 0) > 2 * (bi[pair] || 0); }
    allBooks.forEach(function (books) { Object.keys(books).forEach(function (b) { Object.keys(books[b]).forEach(function (c) { Object.keys(books[b][c]).forEach(function (v) {
      var w = toks(books[b][c][v]), out = [];
      for (var i = 0; i < w.length; i++) {
        var cur = w[i];
        while (i + 1 < w.length && ok(cur, w[i + 1])) { cur += w[i + 1]; i++; }
        out.push(cur);
      }
      books[b][c][v] = out.join(" ");
    }); }); }); });
  }

  function ufki(pgs) {
    var T = {}, M = {}, book = null, chap = 1, last = null, count = {}, stats = { verses: 0 };
    var prevNum = 0, pendingSide = null, started = {};
    function put(dest, b, c, v, text) {
      if (!b || c < 1 || c > 60 || !text) return;
      var B = dest[b] || (dest[b] = {}), C = B[c] || (B[c] = {});
      C[v] = C[v] ? C[v] + " " + text : text;
    }
    function store(side, b, c, v, text) {
      text = cleanVerse(text); if (!text) return;
      put(side === "t" ? T : M, b, c, v, text);
      if (b === "LJE") put(side === "t" ? T : M, "BAR", 6, v, text);   // 1662 reads the Epistle of Jeremy as Baruch 6
    }
    pgs.forEach(function (pg) {
      var h = headerOf(pg);
      if (!h || !/AL[İI] BEY.{0,4}N 1664/.test(h.text)) return;           // facsimile pages carry no text
      var bks = booksIn(h.text), hm = h.text.match(/(?:^|[\s(])(\d+)\)?\s*:\s*(\d+)/), syncC = hm ? +hm[1] : null, syncV = hm ? +hm[2] : null;
      if (/\(6\)/.test(h.text) && bks.indexOf("LJE") > -1) { syncC = 1; }
      if (bks.length && bks[0] !== book && bks.indexOf(book) < 0) { book = bks[0]; chap = book === "SIR" ? -1 : 1; prevNum = 0; count = {}; last = null; }
      var paras = segments(pg.paras.filter(function (p, i) { return i !== h.i; })), seenModernHere = false;
      paras.forEach(function (lines, pi) {
        var text = joinLines(lines), m = verseNo(text, prevNum);
        if (/^\d+$/.test(text) || /^[fF]$/.test(text) || /^Türkçesi:?$/.test(text)) return;
        if (/^\*/.test(text)) return;                                              // footnote
        if (!m) {
          // headings ("Evvelki Bâb", "Kitâb-ı Tobit") and continuation of a verse from the previous column/page
          if (/^((Evvelki|İkinci|Üçüncü|[A-ZÇĞİÖŞÜÂÎÛa-zçğıöşüâîû]+) )?B[âa]b\.?$|^K[İi]t[âa]b|^Ėl hak|^Mâkabbî|^Hikmet|B[âa]b$/.test(text) && text.length < 60) return;
          if (!last) return;
          var words = text.split(/\s+/).length, ott = looksOttoman(text) > 0;
          if (/∞\s*$/.test(text) && words <= 4 && last.side === "m") return;      // catchword of the manuscript
          var side = last.side;
          if (pendingSide) { side = pendingSide; pendingSide = side === "t" && last.side === "t" && started[last.key + "m"] ? "m" : null; }
          else if (last.side === "t" && !ott && started[last.key + "m"]) side = "m";
          else if (last.side === "m" && ott && !seenModernHere && !started[last.key + "mDone"]) side = "t";
          store(side, last.b, last.c, last.v, text);
          return;
        }
        var v = m.v, body = m.body;
        // chapter: from the page header, or when verse numbers start again
        if (syncC !== null && v === syncV && (count[syncC + ":" + v] || 0) < 2 && chap !== syncC) { chap = syncC; }
        else if (v < prevNum && (count[chap + ":" + v] || 0) >= 2 || (v === 1 && prevNum > 1 && (count[chap + ":1"] || 0) >= 2)) {
          // numbers start again: the next book named in the page header, or the next chapter
          var nb = bks.indexOf(book) > -1 ? bks[bks.indexOf(book) + 1] : null;
          if (nb && v === 1) { book = nb; chap = book === "SIR" ? -1 : 1; count = {}; }
          else chap++;
        }
        else if (v < prevNum && v === 1 && !(count[chap + ":" + v] || 0)) { /* first verse of a book already synced */ }
        if (/^(LJE|SUS|BEL|MAN|S3Y)$/.test(book)) chap = 1;
        var key = chap + ":" + v, n = (count[key] || 0) + 1; count[key] = n;
        var s = n === 1 ? "t" : n === 2 ? "m" : (looksOttoman(body) > 0 ? "t" : "m");
        if (s === "m") seenModernHere = true;
        started[book + key + s] = true;
        if (last && s === "t" && last.side === "m") started[last.b + last.c + ":" + last.v + "mDone"] = true;
        store(s, book, chap, v, body);
        last = { b: book, c: chap, v: v, side: s, key: book + key };
        // at a page or column end, the next unnumbered paragraph may continue the other side of this verse
        pendingSide = null;
        prevNum = v;
      });
      // a new page: if the last paragraph was the Ottoman text of a verse whose modern text already began,
      // the first unnumbered paragraph continues the Ottoman text and the second the modern one.
      if (last && last.side === "m" && started[last.key + "t"]) pendingSide = null;
      if (last && last.side === "t") pendingSide = "t";
    });
    function finish(books) {
      var verses = 0;
      Object.keys(books).forEach(function (b) { Object.keys(books[b]).forEach(function (c) { verses += Object.keys(books[b][c]).length; }); });
      return { books: books, stats: { books: Object.keys(books).length, verses: verses, deutero: Object.keys(books).length } };
    }
    mendSpaces([T, M]);
    return { ottoman: finish(T), modern: finish(M) };
  }

  /* ---------- public ---------- */
  // data: ArrayBuffer/Uint8Array. Returns [{name, format, books, stats}] — one or two translations.
  function read(data, onProgress, pdfjs) {
    return (pdfjs ? Promise.resolve(pdfjs) : lib()).then(function (P) { return pages(P, new Uint8Array(data), onProgress); }).then(function (pgs) {
      if (isUfki(pgs)) {
        var r = ufki(pgs);
        return [
          { name: "Ali Ufkî Bey (1664-65)", format: "PDF · Ali Ufkî Bey, Osmanlıca metin (Latin harfleriyle)", books: r.ottoman.books, stats: r.ottoman.stats, role: "deutero" },
          { name: "Ali Ufkî Bey — günümüz Türkçesi (K. Akın)", format: "PDF · Kadir Akın'ın günümüz Türkçesi uyarlaması", books: r.modern.books, stats: r.modern.stats, role: "" }
        ];
      }
      // The body type is the height most of the text is set in. Lines in a much bigger type (half as big again)
      // are headings: they are marked so only they can start a new book ("Yakup", "Dan" or "Biz de" inside the text cannot).
      // Lone numbers in a bigger type are chapter numbers: marked so they are not taken for the next verse.
      var size = {};
      pgs.forEach(function (p) { p.paras.forEach(function (para) { para.forEach(function (l, k) { var h = Math.round(((para.hs || [])[k] || 0) * 2) / 2; size[h] = (size[h] || 0) + l.length; }); }); });
      var body = +Object.keys(size).sort(function (a, z) { return size[z] - size[a]; })[0] || 0;
      var text = pgs.map(function (p) { return p.paras.map(function (para) {
        return para.map(function (l, k) {
          var h = (para.hs || [])[k] || 0;
          if (body && h >= body * 1.45 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(l)) return "\u0001" + l;
          if (body && h >= body * 1.08 && /^\d{1,3}$/.test(l)) return "\u0002" + l;     // a chapter number in bigger type
          return l;
        }).join("\n");
      }).join("\n"); }).join("\n");
      var g = GD_IMPORT.read([{ name: "pdf.txt", text: text, pdf: true }]);
      var res = g.stats.verses ? [{ name: g.meta.name || "", format: "PDF (" + g.format + ")", books: g.books, stats: g.stats }] : [];
      // Pages with (almost) no text are pictures: a scanned book.
      var empty = pgs.filter(function (p) { return p.chars < 40; }).length;
      res.scanned = pgs.length > 0 && empty / pgs.length > 0.6;
      res.pages = pgs.length;
      res.sampleText = text.slice(0, 400).replace(/[\u0001\u0002]/g, "");
      return res;
    });
  }
  return { read: read, _pages: pages, _ufki: ufki };
})();
if (typeof module !== "undefined") module.exports = GD_PDF;
