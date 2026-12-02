/* Günlük Dua — Bible files from other Bible programs.
 * MyBible (Android: "….SQLite3"), e-Sword (Windows: ".bblx", ".bbli") and MySword (".bbl.mybible") keep a translation in a
 * small SQLite database. They are read here, on the device, with sql.js (lib/sql-wasm.js, MIT), loaded only when such a
 * file is chosen. Zipped modules are opened too. The result has the same shape as the other readers:
 * { name, format, books: { GEN: { "1": { "1": "…" } } }, stats }.
 */
var GD_MODULES = (function () {
  var NAMES = typeof GD_NAMES !== "undefined" ? GD_NAMES : require("../content/names.js");
  var IMPORT = typeof GD_IMPORT !== "undefined" ? GD_IMPORT : require("./bible-import.js");

  /* ---------- sql.js, loaded on demand (inside the page in the single-file version) ---------- */
  function loadScript(src) {
    var inline = typeof document !== "undefined" && document.querySelector('script[type="text/x-gd-lib"][data-src="' + src + '"]');
    if (inline) { var t = document.createElement("script"); t.textContent = inline.textContent; document.head.appendChild(t); return Promise.resolve(); }
    return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = function () { rej(new Error(src + " yüklenemedi")); }; document.head.appendChild(s); });
  }
  var sqlP = null;
  function sql() {
    if (sqlP) return sqlP;
    // The WebAssembly part travels as text (lib/sql-wasm-bin.js), so nothing has to be fetched: this works offline,
    // in the desktop app, on phones and in the single-file version alike.
    sqlP = (typeof initSqlJs !== "undefined" ? Promise.resolve() : loadScript("lib/sql-wasm.js"))
      .then(function () { return typeof GD_SQL_WASM !== "undefined" ? null : loadScript("lib/sql-wasm-bin.js"); })
      .then(function () {
        var bin = Uint8Array.from(atob(GD_SQL_WASM), function (c) { return c.charCodeAt(0); });
        return initSqlJs({ wasmBinary: bin });
      });
    sqlP.catch(function () { sqlP = null; });
    return sqlP;
  }

  /* ---------- recognising the files ---------- */
  function startsWith(u8, s) { for (var i = 0; i < s.length; i++) if (u8[i] !== s.charCodeAt(i)) return false; return true; }
  function isSqlite(u8) { return u8.length >= 16 && startsWith(u8, "SQLite format 3"); }
  function isZip(u8) { return u8.length > 4 && u8[0] === 0x50 && u8[1] === 0x4b && u8[2] === 3 && u8[3] === 4; }
  var MODULE_NAME = /\.(sqlite3?|bblx|bbli|mybible|bbl|db)$/i;
  /* Is this file one of ours? Looks at the name and at the first bytes. */
  function looksLike(name, head) { var u8 = new Uint8Array(head); return isSqlite(u8) || (isZip(u8) && /\.zip$/i.test(name)) || MODULE_NAME.test(name); }

  /* The first Bible database inside a zip (MyBible downloads come zipped). */
  function unzipModule(buf) {
    var d = new DataView(buf), u8 = new Uint8Array(buf), eocd = -1;
    for (var i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) if (d.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return Promise.reject(new Error("Zip dosyası açılamadı."));
    var cnt = d.getUint16(eocd + 10, true), off = d.getUint32(eocd + 16, true), found = [];
    for (var k = 0; k < cnt; k++) {
      var nlen = d.getUint16(off + 28, true), xlen = d.getUint16(off + 30, true), clen = d.getUint16(off + 32, true);
      var name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nlen));
      if (MODULE_NAME.test(name) && !/commentar|dictionar|lexicon|cross|devotion|\.cmt|\.dct|\.bok|\.top|\.map|\.harm/i.test(name))
        found.push({ name: name, method: d.getUint16(off + 10, true), csize: d.getUint32(off + 20, true), loc: d.getUint32(off + 42, true) });
      off += 46 + nlen + xlen + clen;
    }
    if (!found.length) return Promise.reject(new Error("Zip dosyasında MyBible, e-Sword ya da MySword Kutsal Kitap dosyası bulunamadı."));
    found.sort(function (a, b) { return b.csize - a.csize; });
    var e = found[0], start = e.loc + 30 + d.getUint16(e.loc + 26, true) + d.getUint16(e.loc + 28, true), data = u8.slice(start, start + e.csize);
    if (e.method === 0) return Promise.resolve({ name: e.name, buf: data.buffer });
    if (typeof DecompressionStream === "undefined") return Promise.reject(new Error("Bu tarayıcı zip dosyalarını açamıyor; önce zip'ten çıkarıp dosyanın kendisini yükleyin."));
    return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (b) { return { name: e.name, buf: b }; });
  }

  /* ---------- book numbers ---------- */
  var CANON = NAMES.order.filter(function (b) { return !b.deutero; }).map(function (b) { return b.usfm; });   // 1–66, Protestant order
  // MyBible's own numbering (10 = Genesis … 730 = Revelation; the New Testament in the Eastern order).
  var MYBIBLE = { 10: "GEN", 20: "EXO", 30: "LEV", 40: "NUM", 50: "DEU", 60: "JOS", 70: "JDG", 80: "RUT", 90: "1SA", 100: "2SA",
    110: "1KI", 120: "2KI", 130: "1CH", 140: "2CH", 150: "EZR", 160: "NEH", 170: "TOB", 180: "JDT", 190: "EST", 220: "JOB",
    230: "PSA", 240: "PRO", 250: "ECC", 260: "SNG", 270: "WIS", 280: "SIR", 290: "ISA", 300: "JER", 310: "LAM", 315: "LJE",
    320: "BAR", 330: "EZK", 340: "DAN", 350: "HOS", 360: "JOL", 370: "AMO", 380: "OBA", 390: "JON", 400: "MIC", 410: "NAM",
    420: "HAB", 430: "ZEP", 440: "HAG", 450: "ZEC", 460: "MAL", 462: "1MA", 464: "2MA", 470: "MAT", 480: "MRK", 490: "LUK",
    500: "JHN", 510: "ACT", 520: "JAS", 530: "1PE", 540: "2PE", 550: "1JN", 560: "2JN", 570: "3JN", 580: "JUD", 590: "ROM",
    600: "1CO", 610: "2CO", 620: "GAL", 630: "EPH", 640: "PHP", 650: "COL", 660: "1TH", 670: "2TH", 680: "1TI", 690: "2TI",
    700: "TIT", 710: "PHM", 720: "HEB", 730: "REV" };

  /* ---------- cleaning the verse text ---------- */
  function entities(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); }).replace(/&#(\d+);/g, function (_, n) { return String.fromCodePoint(+n); })
      .replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }
  // MyBible: <S>Strong</S>, <m>morphology</m>, <f>footnote mark</f>, <n>note</n>, <h>heading</h>, <pb/>, <br/>, <J>, <i>, <e>, <t>
  function cleanMyBible(t) {
    return entities(String(t).replace(/<(S|m|f|n|h)>[\s\S]*?<\/\1>/g, " ").replace(/<(?:br|pb)\s*\/?>/gi, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
  }
  // e-Sword: RTF inside the database (\par, {\cf2\super 1234} for Strong's numbers and notes, \'fe for Turkish letters)
  var CP1254 = typeof TextDecoder !== "undefined" ? (function () { try { return new TextDecoder("windows-1254"); } catch (e) { return null; } })() : null;
  function cleanRtf(t) {
    var s = String(t);
    s = s.replace(/\{[^{}]*\\super\b[^{}]*\}/g, " ").replace(/\{\\\*[^{}]*\}/g, "");
    s = s.replace(/\\'([0-9a-f]{2})/gi, function (_, h) { var b = parseInt(h, 16); return CP1254 ? CP1254.decode(new Uint8Array([b])) : String.fromCharCode(b); });
    s = s.replace(/\\u(-?\d+)\s?\??/g, function (_, n) { n = +n; if (n < 0) n += 65536; return String.fromCharCode(n); });
    s = s.replace(/\\(?:par|line|tab)\b ?/g, " ").replace(/\\[a-z]+-?\d* ?/gi, "").replace(/\\([{}\\])/g, "$1").replace(/[{}]/g, "");
    return s;
  }
  // MySword / theWord tags: <WG1234> <WH1234> <WT…> Strong's and morphology, <RF>note<Rf>, <TS>title<Ts>, <FI>…<Fi> italics …
  function cleanTheWord(t) {
    return String(t).replace(/<RF\b[^>]*>[\s\S]*?<Rf>/g, " ").replace(/<TS\b[^>]*>[\s\S]*?<Ts>/g, " ").replace(/<W[GHT][^>]*>/g, "").replace(/<(?:CM|CL|PF\d?|PI\d?)>/g, " ");
  }
  function cleanScripture(t) {
    var s = String(t);
    if (/\\[a-z]+/i.test(s)) s = cleanRtf(s);
    s = cleanTheWord(s);
    return entities(s.replace(/<(?:br|p)\s*\/?>/gi, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
  }

  /* ---------- reading the database ---------- */
  function rows(db, q) { var r = db.exec(q); return r.length ? r[0].values.map(function (v) { var o = {}; r[0].columns.forEach(function (c, i) { o[c.toLowerCase()] = v[i]; }); return o; }) : []; }
  function tables(db) { return rows(db, "SELECT name FROM sqlite_master WHERE type='table'").map(function (r) { return String(r.name).toLowerCase(); }); }
  function put(out, book, c, v, text) {
    if (!book || !(c > 0) || !(v > 0) || !text) return 0;
    var b = out[book] || (out[book] = {}), ch = b[String(c)] || (b[String(c)] = {}), k = String(v);
    ch[k] = ch[k] ? ch[k] + " " + text : text; return 1;
  }
  function stats(out) {
    var verses = 0; Object.keys(out).forEach(function (b) { Object.keys(out[b]).forEach(function (c) { verses += Object.keys(out[b][c]).length; }); });
    return { books: Object.keys(out).length, verses: verses, deutero: Object.keys(out).filter(function (b) { return NAMES.books[b] && NAMES.books[b].deutero; }).length, passages: 0 };
  }
  function blob(v) { return v && typeof v === "object" && typeof v.length === "number"; }
  var LOCKED = "Bu dosyadaki metin şifreli ya da sıkıştırılmış (ücretli veya kilitli modüllerde böyledir); okunamıyor. Aynı çevirinin başka bir biçimini deneyin.";

  function readMyBible(db, ts) {
    var out = {}, bookOf = {}, name = "", n = 0;
    ["books_all", "books"].forEach(function (t) {
      if (ts.indexOf(t) < 0) return;
      rows(db, "SELECT * FROM " + t).forEach(function (r) {
        var num = +r.book_number; if (bookOf[num]) return;
        bookOf[num] = MYBIBLE[num] || IMPORT.resolveTitle(r.long_name || "") || IMPORT.resolveTitle(r.short_name || "") || null;
      });
    });
    if (ts.indexOf("info") >= 0) rows(db, "SELECT name, value FROM info").forEach(function (r) { if (r.name === "description" && r.value) name = String(r.value); });
    var vs = rows(db, "SELECT book_number, chapter, verse, text FROM verses"), locked = 0;
    vs.forEach(function (r) {
      if (blob(r.text)) { locked++; return; }
      var book = bookOf[+r.book_number] || MYBIBLE[+r.book_number];
      n += put(out, book, +r.chapter, +r.verse, cleanMyBible(r.text));
    });
    if (!n && locked) throw new Error(LOCKED);
    return { name: name, format: "MyBible", books: out };
  }
  function readESword(db, ts, fileName) {
    var out = {}, name = "", n = 0, locked = 0;
    if (ts.indexOf("details") >= 0) {
      var d = rows(db, "SELECT * FROM Details")[0] || {};
      name = String(d.title || d.description || d.abbreviation || "");
    }
    rows(db, "SELECT Book, Chapter, Verse, Scripture FROM Bible").forEach(function (r) {
      if (blob(r.scripture)) { locked++; return; }
      var book = CANON[+r.book - 1];   // 1–66; other numbers (apocrypha numbering differs between programs) are skipped
      n += put(out, book, +r.chapter, +r.verse, cleanScripture(r.scripture));
    });
    if (!n && locked) throw new Error(LOCKED);
    return { name: name, format: /\.mybible$/i.test(fileName) ? "MySword" : "e-Sword", books: out };
  }

  /* buf: ArrayBuffer of the chosen file. Resolves to a reader result, or rejects with an explanation in Turkish. */
  function read(buf, fileName, SQL) {
    var u8 = new Uint8Array(buf), step = Promise.resolve({ name: fileName, buf: buf });
    if (isZip(u8)) step = unzipModule(buf);
    return step.then(function (f) {
      if (!isSqlite(new Uint8Array(f.buf, 0, Math.min(16, f.buf.byteLength)))) throw new Error(LOCKED);
      return (SQL ? Promise.resolve(SQL) : sql()).then(function (S) {
        var db = new S.Database(new Uint8Array(f.buf)), res;
        try {
          var ts = tables(db);
          if (ts.indexOf("verses") >= 0) res = readMyBible(db, ts);
          else if (ts.indexOf("bible") >= 0) res = readESword(db, ts, f.name);
          else if (ts.some(function (t) { return /commentar|dictionar|topics|words/.test(t); }))
            throw new Error("Bu bir açıklama ya da sözlük dosyası; Kutsal Kitap metni içermiyor. Çevirinin kendisini (MyBible'da “….SQLite3”, e-Sword'da “.bblx”) seçin.");
          else throw new Error("Bu veritabanında Kutsal Kitap metni bulunamadı.");
        } finally { db.close(); }
        res.stats = stats(res.books);
        if (!res.stats.verses) throw new Error("Bu dosyada okunabilir ayet bulunamadı.");
        res.fileName = f.name;
        return res;
      });
    });
  }

  return { read: read, looksLike: looksLike, _clean: { mybible: cleanMyBible, scripture: cleanScripture } };
})();
if (typeof module !== "undefined") module.exports = GD_MODULES;
