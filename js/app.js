(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var OFFICE = { modern: GD_OFFICE_M, traditional: GD_OFFICE_T };
  var BOOK = { modern: "Ortak Dua Kitabı · 1979", traditional: "Ortak Dua Kitabı · 1662" };
  var CALBOOK = { modern: "1979 Ortak Dua Kitabı takvimi", traditional: "1662 Ortak Dua Kitabı takvimi" };
  var SOURCE = {
    modern: "Çağdaş biçimin kaynağı: Sabah, Öğle, Akşam ve Gece Duası, takvim ve iki yıllık günlük okuma çizelgesi, ABD Episkopal Kilisesi'nin 1979 Ortak Dua Kitabı'ndan (Book of Common Prayer, 1979) alınmıştır. Türkçe metin, Kutsal Kitap ve Deuterokanonik Kitaplar (KKDEU) çevirisinin söz dağarcığını izler.",
    traditional: "Geleneksel biçimin kaynağı: Sabah ve Akşam Duası, takvim, okuma çizelgesi ve otuz günlük Mezmur düzeni 1662 Ortak Dua Kitabı'ndan (Book of Common Prayer, 1662); 1662 kitabında karşılığı olmayan Öğle ve Gece Duası 1979 Ortak Dua Kitabı'ndan alınmıştır. Türkçe metin 1941 Kitabı Mukaddes'in söz dağarcığını izler; bu çeviride bulunmayan deuterokanonik okumalar KKDEU çevirisine bağlanır."
  };
  /* About, sources and copyright notice (home page footer and under each prayer). */
  var ABOUT = {
    who: "Günlük Dua, İstanbul'daki Anglikan Kilisesi'nin üyeleri tarafından, günlük ibadette pratik kullanım için hazırlanmıştır. Ticari bir amacı yoktur ve ücretsizdir.",
    forms: "Uygulama Anglikan geleneğinin iki dua kitabını yan yana sunar. Geleneksel biçim, Anglikan Birliği'nin ortak mirası olan 1662 Ortak Dua Kitabı'na dayanır ve 1941 Kitabı Mukaddes'in ağırbaşlı dilini kullanır. Çağdaş biçim, ABD Episkopal Kilisesi'nin 1979 Ortak Dua Kitabı'na dayanır ve günümüz Türkçesiyle yazılmıştır. Her biçim kendi takvimini, bayramlarını ve okuma çizelgesini izler. Özel Dualar ve İbadetler bölümündeki metinler de aynı iki kitaptan alınmıştır; Anglikan tesbihi ve Çarmıh Yolu yalnız Kutsal Kitap'a dayanır.",
    design: "Tasarım, okunan metni öne çıkaran klasik dua kitabı düzenini izler: yönergeler kırmızı, cemaatin söyleyeceği satırlar kalın yazılır, gün liturjik rengiyle gösterilir. Sayfa düzeni dailyoffice2019.com'un açık kaynaklı (MIT) dua uygulamasından esinlenmiştir. Süslemeler, vitray duvar resmi ve Cranmer rehberi bu proje için Orta Çağ el yazması ve vitray geleneğinden esinlenerek çizilmiştir. Yazı tipleri: Libre Caslon Text ve Grenze Gotisch (SIL Açık Yazı Tipi Lisansı).",
    copyright: "Telif hakkı bildirimi: Bu uygulama telif hakkıyla korunan hiçbir metni dağıtmaz. 1979 Ortak Dua Kitabı kamu malıdır; 1662 Ortak Dua Kitabı Birleşik Krallık dışında kamu malıdır (Birleşik Krallık'ta Kraliyet ayrıcalığı altındadır). Türkçe çeviriler bu proje için yapılmıştır. Kutsal Kitap metni uygulamaya dahil değildir: ayet adları yalnızca bible.com'daki çevirilere bağlantı verir; isteyen kullanıcı kendi lisanslı çevirisini yalnız kendi cihazına yükleyebilir. Diğer bütün kaynaklar kamu malıdır ya da açık lisanslıdır: 1979 günlük okuma çizelgesi verisi (reubenlillie/daily-office, MIT), şehir verisi (GeoNames, CC BY 4.0), dünya haritası (Natural Earth, kamu malı). Dua haritası için yalnız şehir adı, ntfy.sh üzerinden ve kullanıcı izin verirse paylaşılır."
  };
  function aboutHTML(full) {
    var p = function (t) { return "<p>" + esc(t) + "</p>"; };
    return full ? '<h2 class="about__h">Hakkında</h2>' + p(ABOUT.who) + p(ABOUT.forms) + p(ABOUT.design) + p(ABOUT.copyright)
      : p(ABOUT.copyright) + p(ABOUT.who);
  }

  /* ---------- storage ---------- */
  function load(k, d) { try { var v = localStorage.getItem("gd3." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem("gd3." + k, JSON.stringify(v)); } catch (e) { } }
  var db = (function () {
    function open() {
      return new Promise(function (res, rej) {
        if (!window.indexedDB) return rej(new Error("IndexedDB yok"));
        var q = indexedDB.open("gunluk-dua-3", 1);
        q.onupgradeneeded = function () { q.result.createObjectStore("bibles", { keyPath: "id" }); };
        q.onsuccess = function () { res(q.result); }; q.onerror = function () { rej(q.error); };
      });
    }
    function tx(mode, fn) {
      return open().then(function (d) {
        return new Promise(function (res, rej) {
          var t = d.transaction("bibles", mode), r = fn(t.objectStore("bibles"));
          t.oncomplete = function () { res(r && r.result); }; t.onerror = function () { rej(t.error); };
        });
      });
    }
    return {
      all: function () { return tx("readonly", function (s) { return s.getAll(); }); },
      put: function (v) { return tx("readwrite", function (s) { return s.put(v); }); },
      del: function (id) { return tx("readwrite", function (s) { return s.delete(id); }); }
    };
  })();

  /* ---------- state ---------- */
  function todayDN() { var d = new Date(); return GD_CAL79.dn(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
  /* The app's day: today, or a day chosen in the calendar with "Bu güne geç" (until "Bugün" is pressed). */
  var appDN = null;
  function curDN() { return appDN != null ? appDN : todayDN(); }
  function setAppDay(n) { appDN = n == null || n === todayDN() ? null : n; }
  function autoOffice() { var h = new Date().getHours(); return h >= 4 && h < 11 ? "morning" : h >= 11 && h < 15 ? "midday" : h >= 15 && h < 20 ? "evening" : "compline"; }
  var state = {
    dn: todayDN(), office: autoOffice(), reg: load("reg", "traditional"), theme: load("theme", "light"), size: load("size", window.matchMedia && matchMedia("(max-width: 560px)").matches ? 19 : 21),
    rubrics: load("rubrics", "black"), twoEvening: load("twoEvening", true), roles: load("roles", { modern: "", traditional: "", deutero: "" }), trans: null, trFill: load("trFill", true), editing: false,
    view: load("homeStart", true) ? "home" : "office", chant: false, pick: null,
    devotion: null, devName: "", devPart: null, devDay: null, devPsalm: null, rosPos: 0, devOpen: false, mystSet: null
  };
  // Edition: "developer" keeps edit mode and permanent changes; "user" has no editing at all (set at build time in js/edition.js).
  var EDIT = typeof GD_EDITION === "undefined" || GD_EDITION !== "user";
  var overrides = EDIT ? load("overrides", { modern: {}, traditional: {} }) : { modern: {}, traditional: {} };
  var library = {};          // id -> record {id, name, format, stats, books}
  var sources = [];          // passages shown without text (listed at the bottom)
  var originals = [];        // text keys for edit mode

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* Text with user overrides; registers the original so it can be edited. */
  function tx(orig) {
    var o = overrides[state.reg] || {}, k = originals.length;
    originals.push(orig);
    var shown = Object.prototype.hasOwnProperty.call(o, orig) ? o[orig] : orig;
    return { k: k, html: esc(shown), edited: shown !== orig };
  }
  function el(tag, cls, orig, extra) {
    var t = tx(orig);
    return "<" + tag + ' class="' + (cls || "") + (t.edited ? " edited" : "") + '" data-k="' + t.k + '"' /*EDIT*/+ (state.editing ? ' contenteditable="true" spellcheck="false"' : "")/*/EDIT*/ + (extra || "") + ">" + t.html + "</" + tag + ">";
  }

  /* Drop cap (as in liturgical Bibles): a framed initial over two lines. Not in edit mode, so text stays editable. */
  function dropHtml(text) {
    var m = /^([\s"“‘'(«]*)(\p{L})([\s\S]*)$/u.exec(text);
    if (!m) return null;
    return esc(m[1]) + '<span class="dropcap"><span class="dropcap__l">' + esc(m[2]) + "</span></span>" + esc(m[3]);
  }
  function elDrop(tag, cls, orig) {
    var t = tx(orig), o = overrides[state.reg] || {}, shown = Object.prototype.hasOwnProperty.call(o, orig) ? o[orig] : orig;
    var d = state.editing ? null : dropHtml(shown);
    if (!d) { originals.pop(); return el(tag, cls, orig); }
    return "<" + tag + ' class="' + (cls || "") + ' has-drop' + (t.edited ? " edited" : "") + '" data-k="' + t.k + '">' + d + "</" + tag + ">";
  }
  /* Section headings with an emblem on each side */
  var secKey = {};
  function fillSecKeys() { secKey = {}; ["modern", "traditional"].forEach(function (r) { var S = GD_TEXTS[r].sec || {}; Object.keys(S).forEach(function (k) { secKey[S[k]] = k; }); }); }
  fillSecKeys();
  function heading(text) {
    var icon = GD_ORN.section[secKey[text]] || "rosette";
    return '<h2 class="sec-h">' + GD_ORN.svg(icon, "orn orn--l") + el("span", "sec-h__t", text) + GD_ORN.svg(icon, "orn orn--r") + "</h2>";
  }

  /* ---------- rendering ---------- */
  /* Speaker label: the word on wide screens; on phones the liturgical marks ℣ (reader) and ℟ (people), as in printed books. */
  function row(label, text, people) {
    var T = GD_TEXTS[state.reg], mark = label === T.who.people ? "℟" : label === T.who.leader ? "℣" : "";
    return '<div class="row' + (people ? " people" : "") + '"><span class="left" title="' + esc(label) + '"><span class="lw">' + esc(label) + "</span>" +
      (mark ? '<span class="lm" aria-hidden="true">' + mark + "</span>" : "") + "</span>" + el("span", "right", text) + "</div>";
  }
  /* The translations to read a book from: the one chosen for this form first, then — for books it lacks —
     any other translation in the library, except those chosen for the other form. */
  /* Translations per section (3.5.7): for each form a main translation and, per section, either "" (= the main one)
     or a translation of its own. Older installs had three roles (modern, traditional, deutero); they carry over. */
  var TR_SECS = ["psalms", "canticles", "ot", "deutero", "gospels", "nt"], GOSPELS = { MAT: 1, MRK: 1, LUK: 1, JHN: 1 };
  function loadTrans() {
    var t = load("trans", null), R = state.roles || {};
    if (!t) { t = { modern: { main: R.modern || "" }, traditional: { main: R.traditional || "", deutero: R.deutero || "" } }; }
    ["modern", "traditional"].forEach(function (r) { t[r] = t[r] || {}; t[r].main = t[r].main || ""; TR_SECS.forEach(function (k) { t[r][k] = t[r][k] || ""; }); });
    return t;
  }
  state.trans = loadTrans();
  function saveTrans() { save("trans", state.trans); }
  function secOf(book, kind) {
    if (kind === "psalm" || (book && book.usfm === "PSA")) return "psalms";
    if (kind === "canticle") return "canticles";
    if (!book) return "ot";
    if (book.deutero) return "deutero";
    if (GOSPELS[book.usfm]) return "gospels";
    return book.index <= 39 ? "ot" : "nt";
  }
  function preferredFor(book, kind, reg) {
    var t = state.trans[reg || state.reg], sec = secOf(book, kind);
    return t[sec] || t.main || "";
  }
  /* The translations to read a book from: the one chosen for this section first, then the form's main translation,
     then — for books those lack — any other translation in the library, except those chosen for the other form. */
  function sourcesFor(book, kind) {
    var lib = function (id) { return id && library[id] ? library[id] : null; }, t = state.trans[state.reg], o = state.trans[state.reg === "modern" ? "traditional" : "modern"];
    var first = [lib(preferredFor(book, kind)), lib(t.main)].filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    var other = [o.main].concat(TR_SECS.map(function (k) { return o[k]; })).filter(function (id) { return id && TR_SECS.every(function (k) { return t[k] !== id; }) && t.main !== id; });
    var rest = Object.keys(library).filter(function (id) { return other.indexOf(id) < 0 && !first.some(function (x) { return x.id === id; }); }).map(lib);
    if (!state.trFill) return first.slice(0, 1);   // "Bağlantı göster": only the translation chosen for this section
    return first.concat(rest.filter(function (x) { return x && book && x.books && x.books[book.usfm]; }));
  }
  var lookupUsed = null;   // which translation served the last lookup, and whether it was the preferred one
  function lookup(ref, kind) {
    var parts = GD_SCRIPTURE.parseAll(ref), all = [];
    lookupUsed = null;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], got = null, src = sourcesFor(p.book, kind), used = null;
      if (!p.book) return null;
      for (var j = 0; j < src.length && !got; j++) { got = GD_SCRIPTURE.lookupPart(p, src[j]); if (got) used = src[j]; }
      if (!got) return null;
      var want = preferredFor(p.book, kind);
      if (!lookupUsed && want && library[want] && used.id !== want) lookupUsed = { used: used.name, want: library[want].name };
      all = all.concat(got);
    }
    return all.length ? all : null;
  }
  /* A psalm or canticle given as one block: break it into half-lines where a new line begins with a capital,
     as the 1941 psalter prints them ("…edelim; Kurtuluşumuz kayasına…"). */
  function splitPoetry(text) {
    return text.split(/(?<=[;:,.!?])\s+(?=[A-ZÇĞİÖŞÜÂÎÛ"“])/).filter(function (x) { return x.trim(); });
  }
  /* A Bible reference as a quiet link to the text (bible.com); opens outside the app. */
  function refLink(ref, text) {
    var l = GD_SCRIPTURE.links(ref, state.reg)[0];
    if (!l || state.editing) return esc(text);
    return '<a class="ref" href="' + esc(l.url) + '" target="_blank" rel="noopener" title="' + esc(l.label) + ' — metni aç">' + esc(text) + "</a>";
  }
  function scripture(b, T) {
    var S = GD_SCRIPTURE, reg = state.reg, lbl = S.label(b.ref, reg), parts = S.parseAll(b.ref), verses = lookup(b.ref, b.kind), fellBack = lookupUsed;
    if (!verses) sources.push(b.ref);
    var h = '<section class="scripture">';
    if (b.kind === "psalm") h += state.editing ? el("h3", "", lbl) : "<h3>" + refLink(b.ref, lbl) + "</h3>";
    else {
      if (b.title) h += el("h3", "", b.title);
      if (!b.title || b.title.indexOf(lbl) < 0) h += "<h5>" + refLink(b.ref, lbl) + "</h5>";
    }
    if (b.intro) h += "<p>" + esc(b.intro) + " " + refLink(b.ref, lbl) + "</p>";
    if (verses) {
      var poetry = b.kind === "psalm" || b.kind === "canticle", multi = verses.some(function (v) { return v.c !== verses[0].c; });
      h += '<div class="verses' + (poetry ? " poetry" : "") + (b.people ? " people" : "") + ((b.kind === "canticle" || b.kind === "prayer") && !state.editing ? " with-drop" : "") + '">';
      var drop = (b.kind === "canticle" || b.kind === "prayer") && !state.editing;
      var lines = [];
      verses.forEach(function (v) {
        var num = b.kind === "sentence" || b.kind === "prayer" || v.range ? "" : "<sup>" + (multi ? v.c + ":" : "") + v.v + "</sup>";
        if (v.range && poetry) splitPoetry(v.text).forEach(function (t) { lines.push({ num: "", text: t }); });
        else lines.push({ num: num, text: v.text });
      });
      lines.forEach(function (l, i) {
        var num = l.num, body = esc(l.text);
        if (i === 0 && drop) { var d = dropHtml(l.text); if (d) { body = d; num = ""; } }
        h += poetry ? '<span class="vl' + (i === 0 && drop ? " has-drop" : "") + '">' + num + body + "</span>" : num + body + " ";
      });
      h += "</div>";
      if (fellBack && !state.editing) h += '<p class="tr-note">Bu okuma <b>' + esc(fellBack.used) + "</b> çevirisinden; seçtiğiniz <b>" + esc(fellBack.want) + "</b> çevirisinde bu bölüm yok.</p>";
    } else if (!state.trFill && parts[0] && parts[0].book && library[preferredFor(parts[0].book, b.kind)] && !state.editing) {
      h += '<p class="tr-note tr-note--link">Seçtiğiniz <b>' + esc(library[preferredFor(parts[0].book, b.kind)].name) + "</b> çevirisinde bu okuma yok. " + refLink(b.ref, lbl + " metnini aç ↗") + "</p>";
    } else if (reg === "traditional" && parts.some(function (p) { return p.book && p.book.deutero; })) {
      h += el("p", "rubric", T.rub.deuteroMissing.replace("{bible}", T.bibleLabel));
    }
    if (b.alt) h += '<p class="rubric">' + esc(T.rub.altReading) + " " + refLink(b.alt, S.label(b.alt, reg)) + "</p>";
    return h + "</section>";
  }
  var SHARE_ICON = '<svg class="share-ic" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="4.6" width="12.4" height="16.4" rx="1.3" fill="#f1e7cf" stroke="#1b1714" stroke-width="1.3"/><rect x="5" y="6.6" width="8.4" height="12.4" rx=".5" fill="none" stroke="#cfa24c" stroke-width=".9" stroke-dasharray="1.6 1"/><path d="M8.45 8.6h1.5v2.3h2.3v1.5h-2.3v4.6h-1.5v-4.6h-2.3v-1.5h2.3z" fill="#a8233b" stroke="#1b1714" stroke-width=".55" stroke-linejoin="round"/><path d="M12.6 12.2L19.4 5.4" stroke="#1b1714" stroke-width="3.7" stroke-linecap="round"/><path d="M12.6 12.2L19.4 5.4" stroke="#cfa24c" stroke-width="2" stroke-linecap="round"/><path d="M21.4 2.6l-1 7.1-6.1-6.1z" fill="#e6c57c" stroke="#1b1714" stroke-width="1" stroke-linejoin="round"/></svg>';
  var SHARE_BTN = '<button type="button" class="share-btn" data-share-collect aria-label="Günün duasını paylaş" title="Günün duasını paylaş">' + SHARE_ICON + "</button>";
  var shownCollect = null;
  /* ---------- chant (js/chant.js): which parts are sung, and to which tone ---------- */
  var chanting = false;
  function chantable(b) {
    if (typeof GD_CHANT === "undefined") return false;
    var T = GD_TEXTS[state.reg];
    return b.type === "vr" || b.type === "kyrie" || b.type === "litany" || (b.type === "people" && (b.text === T.r.gloria || b.text === T.r.alleluia));
  }
  function same(a, b) { return !!a && !!b && a[0] === b[0] && a[1] === b[1]; }
  function vrParts(pair, T) {
    var L = (T.devotions || {}).litany || {}, lit = state.devotion === "litany", lead = { role: "leader", label: T.who.leader, text: ov(pair[0]) },
      peop = { role: "people", label: T.who.people, text: ov(pair[1]) };
    if (same(pair, T.r.openLips)) { lead.tone = peop.tone = "open"; lead.arg = true; peop.arg = false; }
    else if (same(pair, T.r.makeSpeed)) { lead.tone = peop.tone = "speed"; lead.arg = true; peop.arg = false; }
    else if (T.r.praise && same(pair, T.r.praise)) { lead.tone = "praise"; peop.tone = "speed"; peop.arg = false; }
    else if (lit && (L.invocations || []).some(function (q) { return same(q, pair); })) { lead.tone = peop.tone = "litany"; lead.arg = "invocation"; peop.arg = "people"; }
    else if (lit && [L.spare, L.sonOfGod, L.christHear].concat(L.lamb || []).some(function (q) { return same(q, pair); })) { lead.tone = peop.tone = "litany"; lead.arg = "petition"; peop.arg = "people"; }
    else { lead.tone = peop.tone = "suffrage"; }
    return [lead, peop].filter(function (x) { return x.text; });
  }
  function chantBlock(b, T) {
    var P = GD_CHANT.placeholder;
    switch (b.type) {
      case "vr": return P(b.pairs.reduce(function (a, pair) { return a.concat(vrParts(pair, T)); }, []));
      case "kyrie": return P(b.lines.map(function (l, i) { return { role: i === 1 ? "people" : "leader", label: i === 1 ? T.who.people : T.who.leader, text: ov(l), tone: "kyrie", arg: i === b.lines.length - 1 }; }));
      case "litany": return '<div class="litany ch-litany">' + b.petitions.map(function (pt) {
        return P([{ role: "leader", label: T.who.leader, text: ov(pt), tone: "litany", arg: "petition" }, { role: "people", label: T.who.people, text: ov(b.response), tone: "litany", arg: "people" }]);
      }).join("") + "</div>";
      case "people": return P([{ role: "people", label: null, text: ov(b.text), tone: b.text === T.r.alleluia ? "praise" : "gloria" }]);
    }
    return "";
  }
  function chantBar() {
    var c = GD_CHANT.settings;
    return '<div class="ch-bar" role="group" aria-label="Ezgi ayarları"><span class="ch-bar__t">Ezgili okuma</span>' +
      '<label title="Notaların hangi sesle çalınacağı">Ses rengi: insan sesi <input type="range" min="0" max="100" value="' + c.mix + '" data-ch="mix" aria-label="Ses rengi: insan sesi ile org arasında"> org</label>' +
      '<span class="ch-pitch" title="Ezginin yüksekliği">Perde <button type="button" class="btn small ghost" data-ch-pitch="-1" aria-label="Ezgiyi yarım ses alçalt">−</button><b>' + (c.pitch > 0 ? "+" : "") + c.pitch + '</b><button type="button" class="btn small ghost" data-ch-pitch="1" aria-label="Ezgiyi yarım ses yükselt">+</button></span>' +
      '<label title="Ezginin çabukluğu">Hız: yavaş <input type="range" min="70" max="130" value="' + c.speed + '" data-ch="speed" aria-label="Hız: yavaştan çabuğa"> çabuk</label>' +
      '<details class="ch-help"><summary>Bu düğmeler ne işe yarar?</summary><p><b>Ses rengi</b>: notaların neyle çalındığı — sola doğru söz söylemeyen bir insan sesi (“aaa”), sağa doğru kilise orgu. Sözleri siz söylersiniz; ses size perdeyi ve ritmi verir.</p><p><b>Perde</b>: bütün ezgiyi yarım ses yarım ses alçaltır ya da yükseltir; sesinize rahat gelen yere getirin.</p><p><b>Hız</b>: ezginin ne kadar ağır ya da çabuk çalınacağı.</p><p>Ezgiler: John Merbecke, <i>The Booke of Common Praier Noted</i> (1550) ve Büyük Litani için geleneksel İngiliz Litani ezgisi. Notalar metnin kendisinden hesaplanır; metin değişirse ezgi de onunla değişir.</p></details></div>';
  }
  function block(b, T) {
    if (chanting && chantable(b)) return chantBlock(b, T);
    switch (b.type) {
      case "h2": return heading(b.text);
      case "h3": return el("h3", "", b.text);
      case "rubric": return el("p", "rubric", b.text);
      case "leader": return el("p", "", b.text);
      case "people": return el("p", "people", b.text);
      case "vr": return b.pairs.map(function (p) { return row(T.who.leader, p[0]) + row(T.who.people, p[1], true); }).join("");
      case "kyrie": return row(T.who.leader, b.lines[0]) + row(T.who.people, b.lines[1], true) + row(T.who.leader, b.lines[2]);
      case "litany": return '<div class="litany">' + b.petitions.map(function (p) { return row(T.who.leader, p) + row(T.who.people, b.response, true); }).join("") + "</div>";
      case "lines": var dropL = b.lines.length >= 3 && b.lines.join(" ").length >= 90;
        return (b.title ? el("h3", "", b.title) : "") + '<div class="lines' + (b.people ? " people" : "") + (dropL && !state.editing ? " with-drop" : "") + '">' + b.lines.map(function (l, i) { return i === 0 && dropL ? elDrop("span", "", l) : el("span", "", l); }).join("") + "</div>";
      case "prayer":
        if (b.title && T.sec.collectOfDay && b.title.indexOf(T.sec.collectOfDay) === 0) {
          shownCollect = { text: b.text, title: b.title };
          return '<div class="collect-head">' + el("h3", "", b.title) + SHARE_BTN + "</div>" + (b.note ? el("p", "note", b.note) : "") + (b.text.length >= 90 ? elDrop("p", "", b.text) : el("p", "", b.text));
        }
        return (b.title ? el("h3", "", b.title) : "") + (b.note ? el("p", "note", b.note) : "") + (b.text.length >= 90 ? elDrop("p", "", b.text) : el("p", "", b.text));
      case "antiphon": return '<p class="antiphon"><span class="tag">' + esc(T.rub.antiphon || "Nakarat") + "</span>" + el("span", "", b.text) + "</p>";
      case "scripture": return scripture(b, T);
      case "rosary": return rosaryHTML(b, T);
    }
    return "";
  }
  function sourceList(T) {
    if (!sources.length) return "";
    var S = GD_SCRIPTURE, reg = state.reg, seen = {}, items = [];
    sources.forEach(function (r) {
      var lbl = S.label(r, reg); if (seen[lbl]) return; seen[lbl] = 1;
      var ls = S.links(r, reg).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join(", ");
      items.push("<li>" + esc(lbl) + (ls ? " — " + ls : "") + "</li>");
    });
    var where = reg === "traditional" ? "Kitabı Mukaddes (1941) çevirisinden; bu çeviride bulunmayan deuterokanonik kitaplar KKDEU çevirisinden" : "Kutsal Kitap ve Deuterokanonik Kitaplar (KKDEU) çevirisinden";
    return '<div class="divider" aria-hidden="true">❦</div><section class="sources"><h2 class="sec-h">' + GD_ORN.svg("book", "orn orn--l") + '<span>Kutsal Kitap Bölümleri</span>' + GD_ORN.svg("book", "orn orn--r") + '</h2><p>Bu duadaki ayetler ' + where +
      ' okunur. Metinlerin uygulamanın içinde görünmesi için Ayarlar’dan bir çeviri yükleyebilirsiniz.</p><ol>' + items.join("") + "</ol></section>";
  }
  function fmtDate(n) { var t = GD_CAL79.ymd(n); return GD_NAMES.weekdays[t.dow] + ", " + t.d + " " + GD_NAMES.months[t.m - 1] + " " + t.y; }

  function render() {
    var T = GD_TEXTS[state.reg], O = OFFICE[state.reg];
    var isDev = !!state.devotion && typeof GD_DEVOTIONS !== "undefined";
    var built = isDev ? GD_DEVOTIONS.build(state.devotion, state.reg, state.dn, devOpts()) : O.build(state.office, state.dn, { twoEvening: state.twoEvening }), m = O.meta(state.dn);
    root.dataset.theme = state.theme; root.dataset.rubrics = state.rubrics; root.dataset.season = m.color;
    root.classList.toggle("editing", state.editing);
    root.dataset.view = state.view;
    $("#homeView").hidden = state.view !== "home"; $("#officeView").hidden = state.view !== "office";
    chanting = !!state.chant && !state.editing && typeof GD_CHANT !== "undefined";
    $("#chantBtn").setAttribute("aria-pressed", String(chanting));
    root.style.setProperty("--main-font-size", state.size + "px");
    $("#bookName").textContent = BOOK[state.reg] + (EDIT ? " · Geliştirici" : "") + (typeof GD_RELEASE !== "undefined" && /-deneme/.test(GD_RELEASE.version) ? " · Deneme" : "");
    $("#dateBtn").textContent = fmtDate(state.dn);
    $("#today").hidden = state.dn === todayDN();
    $("#officeName").textContent = built.title;
    var oi = GD_ORN.svg(isDev ? GD_DEVOTIONS.ICON[built.real] || "rosette" : GD_ORN.office[state.office], "orn"); $("#flL").innerHTML = oi; $("#flR").innerHTML = oi;
    $(".office-tabs").hidden = isDev; $("#chantBtn").hidden = !built.blocks.some(chantable) || state.editing; root.classList.toggle("is-devotion", isDev);
    $("#devControls").hidden = !isDev; if (isDev) $("#devControls").innerHTML = devControls(built);

    $("#dayTitle").textContent = shortTitle(m.title);   // the weekday is already in the date above
    var comm = [];
    if (m.commemoration) comm.push((state.reg === "traditional" ? "Takvimde: " : "Anma: ") + m.commemoration);
    if (m.fast) comm.push(m.fast);
    if (state.office === "evening" && m.eveTitle) comm.push("Akşam: " + m.eveTitle);
    $("#dayComm").hidden = !comm.length; $("#dayComm").textContent = comm.join(" · ");
    var meta = [m.seasonName];
    if (state.reg === "modern" || state.office === "morning" || state.office === "evening") meta.push(m.sub);
    $("#dayMeta").textContent = meta.filter(Boolean).join(" · ");
    $("#dayKey").textContent = "℣ " + T.who.leader + " · ℟ " + T.who.people;
    $$(".office-tab").forEach(function (b) { b.setAttribute("aria-current", String(b.dataset.office === state.office)); $(".t", b).textContent = T.officeShort[b.dataset.office]; });
    $$(".reg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.reg === state.reg)); });
    sources = []; originals = []; shownCollect = null;
    if (typeof GD_CHANT !== "undefined") GD_CHANT.reset();
    $("#office").innerHTML = (chanting ? chantBar() : "") + built.blocks.map(function (b) { return block(b, T); }).join("") + sourceList(T);
    if (chanting) GD_CHANT.mount($("#office"));
    $("#footSource").textContent = SOURCE[state.reg];
    if (!$("#footAbout").innerHTML) $("#footAbout").innerHTML = aboutHTML(false);
    var src = sourcesFor(null).map(function (r) { return r.name; });
    $("#footBible").textContent = "Kutsal Kitap metni: " + (src.length ? src.join(", ") : T.bibleLabel + " (bağlantı ile)") + ".";
    document.title = built.title + " · " + m.title;
    if (isDev && state.devotion === "rosary") rosaryUpdate();
    settingsUI();
    if (state.view === "home") renderHome();
    if (!$("#calendarSheet").hidden) drawCalendar();
    if (!$("#findbar").hidden && $("#findInput").value) find($("#findInput").value, 0);
    keepAwake(state.view === "office");
    placeWall();
    /*EDIT*/ if (EDIT && $("#editBadge")) { $("#editBadge").textContent = countOverrides(); $("#editbar").classList.toggle("has-edits", countOverrides() > 0); } /*/EDIT*/
  }

  /* ---------- sharing the day's collect as a card (js/share-card.js) ----------
   * The card is drawn anew each time from the text as it is now: the chosen form, text updates and edits included. */
  function collectFor(dn) {
    var T = GD_TEXTS[state.reg], r = OFFICE[state.reg].build("morning", dn, {}), bl = (r && r.blocks) || [];
    for (var i = 0; i < bl.length; i++) if (bl[i].type === "prayer" && bl[i].title && bl[i].title.indexOf(T.sec.collectOfDay) === 0) return { text: bl[i].text, title: bl[i].title };
    return null;
  }
  var shareBlob = null, shareName = "", shareCaption = "";
  function openShare(c, dn) {
    if (!c || typeof GD_SHARE === "undefined") { toast("Bu gün için paylaşılacak bir dua bulunamadı.", 4000); return; }
    var T = GD_TEXTS[state.reg], m = OFFICE[state.reg].meta(dn), cut = c.title.indexOf(" — "), day = cut > 0 ? c.title.slice(cut + 3) : m.title;
    var isToday = dn === todayDN(), ymd = GD_CAL79.ymd(dn);
    $("#shareTitle").textContent = isToday ? "Bugünün duasını paylaş" : "Günün duasını paylaş";
    $("#sharePreview").innerHTML = '<span class="share-wait">Kart hazırlanıyor…</span>'; $("#shareMsg").textContent = ""; $("#shareGo").disabled = true;
    shareBlob = null; show("#shareSheet");
    shareName = "gunun-duasi-" + ymd.y + "-" + ("0" + ymd.m).slice(-2) + "-" + ("0" + ymd.d).slice(-2) + ".png";
    shareCaption = T.sec.collectOfDay + " — " + day + " · " + fmtDate(dn) + "\nGünlük Dua · https://turkanglikan.github.io/";
    GD_SHARE.card({ text: ov(c.text), label: T.sec.collectOfDay, day: day, form: state.reg === "traditional" ? "Geleneksel" : "Çağdaş", color: m.color }).then(function (blob) {
      shareBlob = blob;
      var img = new Image(); img.alt = T.sec.collectOfDay + " — " + day; img.src = URL.createObjectURL(blob);
      $("#sharePreview").innerHTML = ""; $("#sharePreview").appendChild(img);
      $("#shareGo").disabled = false;
      guide("share");
    }).catch(function (e) { $("#sharePreview").innerHTML = ""; $("#shareMsg").textContent = "Kart hazırlanamadı: " + e.message; });
  }
  $("#homeShare").addEventListener("click", function () { openShare(collectFor(curDN()), curDN()); });
  $("#backTodayBtn").addEventListener("click", function () { setAppDay(null); state.dn = todayDN(); state.pick = null; render(); });
  $("#office").addEventListener("click", function (e) {
    if (!e.target.closest("[data-share-collect]")) return;
    openShare(shownCollect || collectFor(state.dn), state.dn);
  });
  $("#shareGo").addEventListener("click", function () {
    if (!shareBlob) return;
    GD_SHARE.share(shareBlob, shareName, shareCaption).then(function (how) {
      if (how === "shared") hide("#shareSheet");
      else if (how === "saved+copied") $("#shareMsg").textContent = "Kart resim olarak kaydedildi ve panoya kopyalandı; istediğiniz uygulamaya yapıştırabilirsiniz.";
      else if (how === "saved") $("#shareMsg").textContent = "Kart resim olarak kaydedildi (İndirilenler klasörü). İstediğiniz uygulamadan gönderebilirsiniz.";
    }).catch(function (e) { $("#shareMsg").textContent = "Paylaşılamadı: " + e.message; });
  });

  /* ---------- the screen stays on while an office or devotion is open ---------- */
  var wakeLock = null, wantAwake = false;
  function androidAwake() { return typeof gdAndroid !== "undefined" && typeof gdAndroid.keepAwake === "function"; }
  function requestWake() {
    if (!("wakeLock" in navigator)) return;
    navigator.wakeLock.request("screen").then(function (l) {
      if (!wantAwake) { l.release().catch(function () { }); return; }
      wakeLock = l; l.addEventListener("release", function () { if (wakeLock === l) wakeLock = null; });
    }).catch(function () { });
  }
  function keepAwake(on) {
    if (on === wantAwake) return;
    wantAwake = on;
    if (androidAwake()) { try { gdAndroid.keepAwake(on); } catch (e) { } return; }
    if (on) requestWake(); else if (wakeLock) { wakeLock.release().catch(function () { }); wakeLock = null; }
  }
  // the browser lets go of the lock when the app is hidden; take it again on return
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && wantAwake && !wakeLock && !androidAwake()) requestWake(); });

  /* ---------- edit mode (developer edition only) ---------- */
  function setEditing(on) { if (!EDIT) return; state.editing = on; $("#editbar").hidden = !on; render(); }
  /*EDIT*/
  if (EDIT) {
  $("#office").addEventListener("focusout", function (e) {
    var node = e.target.closest && e.target.closest("[data-k]"); if (!node || !state.editing) return;
    var orig = originals[+node.dataset.k], now = node.textContent.replace(/\s+/g, " ").trim(), o = overrides[state.reg] || (overrides[state.reg] = {});
    if (orig === undefined) return;
    if (now === orig || now === "") delete o[orig]; else o[orig] = now;
    save("overrides", overrides);
    node.classList.toggle("edited", Object.prototype.hasOwnProperty.call(o, orig));
    $("#editBadge").textContent = countOverrides(); $("#editbar").classList.toggle("has-edits", countOverrides() > 0);
  });
  $("#office").addEventListener("keydown", function (e) { if (state.editing && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.target.blur(); } });
  $("#editToggle").addEventListener("click", function () {
    hide("#displaySheet");
    if (!state.editing && state.view === "home") { state.editing = true; $("#editbar").hidden = false; showView("office", state.pick || autoOffice()); toast("Düzenleme modu açık: değiştirmek istediğiniz metne dokunun.", 4000); return; }
    setEditing(!state.editing);
  });
  /* ---- review the changes waiting on this device ---- */
  function reviewUI() {
    var items = [];
    ["modern", "traditional"].forEach(function (r) { Object.keys(overrides[r] || {}).forEach(function (k) { items.push({ r: r, k: k, v: overrides[r][k] }); }); });
    var sent = load("sentEdits", []);
    $("#reviewIntro").textContent = items.length ? items.length + " değişiklik bu cihazda bekliyor. İstemediğiniz birini “Geri al” ile kaldırabilirsiniz." : "Bu cihazda bekleyen değişiklik yok. Düzenleme modunda bir metni değiştirince burada görünür.";
    $("#editList").innerHTML = items.map(function (it, i) {
      var wasSent = sent.some(function (x) { return x.r === it.r && x.k === it.k; });
      return '<li class="edit-item"><div class="edit-item__h"><span class="edit-item__f">' + (it.r === "modern" ? "Çağdaş" : "Geleneksel") + "</span>" + (wasSent ? '<span class="edit-item__s">gönderildi · güncelleme bekleniyor</span>' : "") +
        '<button type="button" class="btn small ghost" data-undo="' + i + '">Geri al</button></div><p class="edit-item__o">' + esc(it.k) + '</p><p class="edit-item__n">' + esc(it.v) + "</p></li>";
    }).join("");
    $("#editList")._items = items;
    $("#reviewSend").disabled = !items.length;
  }
  function openReview() { reviewUI(); show("#reviewSheet"); }
  $("#editReview").addEventListener("click", openReview);
  $("#editReviewSet").addEventListener("click", function () { hide("#displaySheet"); openReview(); });
  $("#editList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-undo]"); if (!b) return;
    var it = $("#editList")._items[+b.dataset.undo]; delete overrides[it.r][it.k]; save("overrides", overrides);
    var sent = load("sentEdits", []).filter(function (x) { return !(x.r === it.r && x.k === it.k); }); save("sentEdits", sent);
    render(); reviewUI();
  });
  /* ---- send to GitHub ---- */
  var SEND_STEP = { read: "Güncel metin dosyaları alınıyor", apply: "Değişiklikler dosyalara uygulanıyor", send: "GitHub’a kaydediliyor" };
  function openSend() {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    var n = { modern: Object.keys(overrides.modern || {}).length, traditional: Object.keys(overrides.traditional || {}).length }, all = n.modern + n.traditional;
    $("#sendSum").innerHTML = all ? "<b>" + all + "</b> değişiklik gönderilecek" + (n.modern && n.traditional ? " (Çağdaş " + n.modern + ", Geleneksel " + n.traditional + ")" : n.modern ? " (Çağdaş)" : " (Geleneksel)") + "." : "Gönderilecek değişiklik yok.";
    $("#sendSteps").hidden = true; $("#sendSteps").innerHTML = ""; $("#sendResult").hidden = true; $("#sendGo").disabled = !all; $("#sendGo").textContent = "Gönder";
    $$('input[name="sendTo"]').forEach(function (x) { x.disabled = false; });
    if (!GD_GITHUB.token()) { $("#sendResult").hidden = false; $("#sendResult").className = "send-result is-warn"; $("#sendResult").innerHTML = "Göndermek için önce Ayarlar → Metinleri düzenle → <b>GitHub anahtarı</b> bölümüne yazma izni olan bir anahtar girin."; $("#sendGo").disabled = true; }
    show("#sendSheet");
  }
  $("#editSendBar").addEventListener("click", openSend);
  $("#editSendSet").addEventListener("click", function () { hide("#displaySheet"); openSend(); });
  $("#reviewSend").addEventListener("click", function () { hide("#reviewSheet"); openSend(); });
  $("#sendGo").addEventListener("click", function () {
    var to = ($('input[name="sendTo"]:checked') || {}).value || "dev", go = this, steps = $("#sendSteps"), res = $("#sendResult");
    if (to === "pub" && go.dataset.confirm !== "1") { go.dataset.confirm = "1"; go.textContent = "Bütün kullanıcılara gönderilsin mi?"; setTimeout(function () { go.dataset.confirm = ""; if (!go.disabled) go.textContent = "Gönder"; }, 6000); return; }
    go.dataset.confirm = ""; go.disabled = true; go.textContent = "Gönderiliyor…"; $$('input[name="sendTo"]').forEach(function (x) { x.disabled = true; });
    steps.hidden = false; steps.innerHTML = ""; res.hidden = true;
    var snapshot = JSON.parse(JSON.stringify(overrides));
    GD_GITHUB.send(to, snapshot, $("#sendNote").value.trim(), function (step, T) {
      $$(".send-steps li.is-now").forEach(function (li) { li.className = "is-done"; });
      steps.insertAdjacentHTML("beforeend", '<li class="is-now">' + SEND_STEP[step] + " — " + T.label + "</li>");
    }).then(function (reports) {
      $$(".send-steps li.is-now").forEach(function (li) { li.className = "is-done"; });
      var applied = 0, skipped = 0, sent = load("sentEdits", []);
      reports.forEach(function (r, i) {
        ["modern", "traditional"].forEach(function (reg) {
          (r.applied[reg] || []).forEach(function (k) { if (i === 0) { applied++; sent = sent.filter(function (x) { return !(x.r === reg && x.k === k); }); sent.push({ r: reg, k: k, at: Date.now(), h: textsHash(reg) }); } });
          if (i === 0) skipped += (r.skipped[reg] || []).length;
        });
      });
      save("sentEdits", sent);
      var dev = reports[0], pub = reports[1];
      res.hidden = false;
      if (!applied) {
        res.className = "send-result is-warn";
        res.innerHTML = "<b>Hiçbir şey gönderilmedi.</b> Değiştirdiğiniz metinler GitHub’daki dosyalarda bulunamadı; büyük olasılıkla bu metinler orada başka biri tarafından değiştirilmiş. Değişiklikleriniz bu cihazda duruyor: “Değişiklikler” listesinden bakabilir, gerekirse yeniden yazabilirsiniz.";
        go.disabled = false; go.textContent = "Gönder"; $$('input[name="sendTo"]').forEach(function (x) { x.disabled = false; }); return;
      }
      res.className = "send-result is-ok";
      res.innerHTML = "<b>Gönderildi.</b> " + applied + " değişiklik " + (pub ? "hem geliştirici deposuna hem herkese açık depoya" : "geliştirici deposuna") + " kaydedildi." +
        (skipped ? " " + skipped + " değişiklik GitHub’daki dosyada bulunamadı (metin başka biri tarafından değiştirilmiş olabilir); bunlar bu cihazda bekliyor." : "") +
        "<br>Metinler denetlenip " + (pub ? "birkaç dakika içinde bütün kullanıcılara ve geliştirici uygulamalarınıza" : "birkaç dakika içinde geliştirici uygulamalarınıza") + " gelecek. Yeni metinler gelince bu cihazdaki kopyalar kendiliğinden silinir." +
        '<span class="send-links">' + (dev && dev.url ? '<a href="' + dev.url + '" target="_blank" rel="noopener">Geliştirici değişikliği</a>' : "") + (pub && pub.url ? '<a href="' + pub.url + '" target="_blank" rel="noopener">Herkese açık değişiklik</a>' : "") +
        (dev && dev.actions ? '<a href="' + dev.actions + '" target="_blank" rel="noopener">Denetim durumu</a>' : "") + "</span>";
      go.textContent = "Gönderildi ✓"; render();
    }).catch(function (e) {
      $$(".send-steps li.is-now").forEach(function (li) { li.className = "is-fail"; });
      res.hidden = false; res.className = "send-result is-fail";
      var fix = { notoken: "Ayarlar → Metinleri düzenle → GitHub anahtarı bölümüne bir anahtar girin.", badtoken: "Yeni bir anahtar oluşturup kaydedin.", noperm: "Anahtara bu depo için <b>Contents: Read and write</b> izni verin.", offline: "Bağlantı gelince yeniden deneyin; değişiklikleriniz bu cihazda duruyor.", conflict: "Bir dakika sonra yeniden deneyin." }[e.kind] || "Bir dakika sonra yeniden deneyin.";
      res.innerHTML = "<b>Gönderilemedi.</b> " + esc(e.message) + " " + fix + " Hiçbir şey kaybolmadı: değişiklikler bu cihazda duruyor.";
      go.disabled = false; go.textContent = "Yeniden dene"; $$('input[name="sendTo"]').forEach(function (x) { x.disabled = false; });
    });
  });
  /* Sent changes clean themselves up: once the new texts have arrived, the old text is no longer in the files. */
  /* Sent changes clean themselves up: when the text files have changed since sending (the update arrived) and the old text
     no longer exists as a whole text, the copy on this device is no longer needed. */
  function textsHash(reg) { var t = JSON.stringify(GD_TEXTS[reg] || {}), h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h; }
  function allTexts(reg) {
    var set = {}, walk = function (v) { if (typeof v === "string") set[v.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()] = 1; else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { walk(v[k]); }); };
    walk(GD_TEXTS[reg]); return set;
  }
  (function cleanSent() {
    var sent = load("sentEdits", []); if (!sent.length) return;
    var H = { modern: textsHash("modern"), traditional: textsHash("traditional") }, S = {}, keep = [], gone = 0;
    sent.forEach(function (x) {
      if (!overrides[x.r] || !(x.k in overrides[x.r])) return;
      if (x.h === H[x.r]) { keep.push(x); return; }                       // no new texts yet
      S[x.r] = S[x.r] || allTexts(x.r);
      if (S[x.r][x.k.replace(/\s+/g, " ").trim()]) { keep.push(x); return; }   // the old text is still used somewhere
      delete overrides[x.r][x.k]; gone++;
    });
    save("sentEdits", keep); if (gone) { save("overrides", overrides); setTimeout(function () { toast(gone + " gönderilmiş değişiklik artık metinlerde; bu cihazdaki kopyaları silindi.", 5000); }, 1500); }
  })();
  $("#editDone").addEventListener("click", function () { setEditing(false); });
  $("#editReset").addEventListener("click", function () {
    var n = Object.keys(overrides.modern || {}).length + Object.keys(overrides.traditional || {}).length;
    if (!n) { $("#editMsg").textContent = "Değiştirilmiş metin yok."; return; }
    if ($("#editReset").dataset.confirm !== "1") { $("#editReset").dataset.confirm = "1"; $("#editReset").textContent = n + " değişikliği sil — emin misiniz?"; return; }
    overrides = { modern: {}, traditional: {} }; save("overrides", overrides);
    $("#editReset").dataset.confirm = ""; $("#editReset").textContent = "Tümünü sıfırla"; $("#editMsg").textContent = "Bütün değişiklikler silindi."; render();
  });
  $("#editExport").addEventListener("click", function () {
    var data = JSON.stringify({ app: "gunluk-dua", type: "text-overrides", overrides: overrides }, null, 2);
    if (window.gdAndroid) { window.gdAndroid.shareText("gunluk-dua-degisiklikler.json", data); $("#editMsg").textContent = "Paylaşım menüsü açıldı."; return; }
    try {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = "gunluk-dua-degisiklikler.json";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      $("#editMsg").textContent = "Dosya indirildi: gunluk-dua-degisiklikler.json";
    } catch (e) { /* fall through */ }
    if (navigator.clipboard) navigator.clipboard.writeText(data).then(function () { $("#editMsg").textContent += " (Panoya da kopyalandı.)"; }).catch(function () { });
  });
  $("#editImport").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return;
    f.text().then(function (t) {
      var o = JSON.parse(t).overrides; if (!o) throw new Error("dosyada değişiklik yok");
      ["modern", "traditional"].forEach(function (r) { overrides[r] = Object.assign(overrides[r] || {}, o[r] || {}); });
      save("overrides", overrides); $("#editMsg").textContent = "Değişiklikler içe aktarıldı."; render();
    }).catch(function (err) { $("#editMsg").textContent = "İçe aktarılamadı: " + err.message; });
    e.target.value = "";
  });
  }
  /*/EDIT*/

  /* ---------- messages ---------- */
  function toast(msg, ms) {
    var t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, ms || 7000);
    var em = $("#editMsg"); if (em) em.textContent = msg;
  }
  function countOverrides() { return Object.keys(overrides.modern || {}).length + Object.keys(overrides.traditional || {}).length; }
  var android = window.gdAndroid || null;

  /*EDIT*/
  /* ---------- permanent changes: edit mode → content files (developer edition only) ---------- */
  if (EDIT) {
  var desktop = window.gdDesktop || (android ? {
    // Android app: the text files live in the app's private folder; the page applies the changes and the app saves them.
    android: true,
    saveTexts: function (ov) {
      var result = { applied: { modern: [], traditional: [] }, skipped: { modern: [], traditional: [] }, backup: null };
      return Promise.all(["modern", "traditional"].map(function (reg) {
        var o = (ov && ov[reg]) || {};
        if (!Object.keys(o).length) return null;
        return fetch("content/" + reg + ".js", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (src) {
          var r = GD_APPLY.apply(src, o);
          if (r.applied.length) { var w = android.writeContent(reg + ".js", r.src); if (w !== "ok") throw new Error(w); }
          result.applied[reg] = r.applied; result.skipped[reg] = r.skipped;
        });
      })).then(function () { result.backup = "uygulamanın içinde (yedek)"; return result; }).catch(function (e) { result.error = e.message; return result; });
    }
  } : null);
  function download(name, text) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript;charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function makePermanent() {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    var n = countOverrides();
    if (!n) { toast("Kalıcı yapılacak değişiklik yok. Önce düzenleme modunda bir metni değiştirin."); return; }
    if (desktop) {
      desktop.saveTexts(overrides).then(function (r) {
        if (r.error) { toast("Kaydedilemedi: " + r.error, 12000); return; }
        var applied = 0, skipped = 0;
        ["modern", "traditional"].forEach(function (reg) {
          (r.applied[reg] || []).forEach(function (k) { delete overrides[reg][k]; applied++; });
          skipped += (r.skipped[reg] || []).length;
        });
        save("overrides", overrides);
        if (applied && GD_UPDATES.markLocalSave) GD_UPDATES.markLocalSave();
        var msg = applied + " değişiklik metin dosyalarına yazıldı." + (r.backup ? " Önceki dosyalar yedeklendi: " + r.backup : "") +
          (skipped ? " " + skipped + " değişiklik dosyada bulunamadı; bunlar bu cihazda düzenleme olarak kalmaya devam ediyor." : "");
        try { sessionStorage.setItem("gd3.flash", msg); } catch (e) { }
        location.reload();
      }).catch(function (e) { toast("Kaydedilemedi: " + e.message, 12000); });
      return;
    }
    // Web version: the files on the website can't be changed from here, so the updated files are downloaded.
    Promise.all(["modern", "traditional"].map(function (reg) {
      var o = overrides[reg] || {};
      if (!Object.keys(o).length) return null;
      return fetch("content/" + reg + ".js", { cache: "no-store" }).then(function (res) { if (!res.ok) throw new Error(res.status); return res.text(); })
        .then(function (src) { var r = GD_APPLY.apply(src, o); if (r.applied.length) download(reg + ".js", r.src); return r; });
    })).then(function (rs) {
      var applied = 0, skipped = 0; rs.forEach(function (r) { if (r) { applied += r.applied.length; skipped += r.skipped.length; } });
      toast(applied + " değişiklik içeren dosyalar indirildi (modern.js / traditional.js). Bunları uygulamanın content klasörüne koyun ya da web sitenize yükleyin; sonra bu cihazdaki kopyaları “Tümünü sıfırla” ile temizleyebilirsiniz." +
        (skipped ? " " + skipped + " değişiklik dosyada bulunamadı." : ""), 15000);
    }).catch(function () { toast("Metin dosyaları okunamadı. Uygulamayı bir web sunucusundan ya da masaüstü uygulamasından açın; dosya olarak açılan sayfa kendi dosyalarını okuyamaz.", 12000); });
  }
  $$("[data-permanent]").forEach(function (b) {
    b.addEventListener("click", function () {
      var n = countOverrides();
      if (n && b.dataset.confirm !== "1") {
        b.dataset.confirm = "1"; b.classList.add("is-confirm"); b._label = b._label || b.textContent;
        b.textContent = desktop ? n + " değişiklik dosyalara yazılsın mı?" : n + " değişiklik için dosyalar indirilsin mi?";
        setTimeout(function () { b.dataset.confirm = ""; b.classList.remove("is-confirm"); b.textContent = b._label; }, 6000);
        return;
      }
      b.dataset.confirm = ""; b.classList.remove("is-confirm"); if (b._label) b.textContent = b._label;
      makePermanent();
    });
  });
  $("#openContent").addEventListener("click", function () { if (window.gdDesktop) window.gdDesktop.openContentFolder(); });

  $("#resetOriginal").addEventListener("click", function () {
    var b = this;
    if (b.dataset.confirm !== "1") { b.dataset.confirm = "1"; b.classList.add("is-confirm"); b.textContent = "Kalıcı değişiklikler silinsin mi?"; setTimeout(function () { b.dataset.confirm = ""; b.classList.remove("is-confirm"); b.textContent = "Orijinal metinlere dön"; }, 6000); return; }
    android.resetContent();
    try { sessionStorage.setItem("gd3.flash", "Uygulamayla gelen orijinal metinler geri getirildi."); } catch (e) { }
    location.reload();
  });
  }
  /*/EDIT*/
  // Android Back button: close what is open first.
  window.gdBack = function () {
    var open = $$(".sheet").filter(function (x) { return !x.hidden; });
    if (open.length) { open.forEach(function (x) { x.hidden = true; }); return true; }
    if (!$("#findbar").hidden) { closeFind(); return true; }
    if (state.editing) { setEditing(false); return true; }
    if (state.chant) { setChant(false); return true; }
    if (state.view === "office") { showView("home"); return true; }
    return false;
  };
  /* ---------- updates from the website (js/updates.js) ---------- */
  var updHooks = {
    refresh: function () { fillSecKeys(); render(); updInfo(); },
    toast: function (m) { toast(m, 6000); },
    banner: function (v, url) {
      var b = $("#updateBar"); if (!b) { b = document.createElement("div"); b.id = "updateBar"; b.className = "update-bar"; b.setAttribute("role", "status"); document.body.appendChild(b); }
      b.innerHTML = '<span>Yeni sürüm var: <b>' + esc(v) + '</b></span><a class="btn small" href="' + esc(url) + '" target="_blank" rel="noopener">İndir</a><button type="button" class="update-bar__x" aria-label="Kapat">×</button>';
      b.hidden = false;
      $(".update-bar__x", b).addEventListener("click", function () { b.hidden = true; GD_UPDATES.dismiss(v); });
    }
  };
  function updInfo() {
    var box = $("#updInfo"); if (!box || typeof GD_UPDATES === "undefined") return;
    var R = GD_UPDATES.release, dl = $("#dlPage");
    if (dl && !GD_UPDATES.user) { dl.href = "https://github.com/TurkAnglikan/gunluk-dua-gelistirici/releases/latest"; dl.textContent = "Son geliştirici sürümünü indir (GitHub)"; }
    box.textContent = "Program sürümü " + R.version + (GD_UPDATES.textsDate() ? " · metinler: " + GD_UPDATES.textsDate() : "") + ". " +
      (GD_UPDATES.user ? "Uygulama her açılışta turkanglikan.github.io'ya bakar (internet gerekir). Yeni metinler varsa kendiliğinden alınır ve hemen kullanılır; yeniden kurmanız gerekmez. Yeni bir program sürümü çıktığında ise ekranın altında “Yeni sürüm var” çubuğu görünür: İndir'e basıp kurulum dosyasını eskisinin üzerine kurmanız yeter, ayarlarınız ve dua günleriniz korunur. Web sitesini kullanıyorsanız program da kendiliğinden yenilenir."
        : "Bu geliştirici sürümü bütün güncellemelerini gizli geliştirici deposundan alır: “Geliştirici deposuna gönder” ile yüklediğiniz metinler her açılışta kendiliğinden gelir ve uygulamanın metin dosyalarına kaydedilir; yeni bir geliştirici programı yapıldığında da burada haber verilir. Herkese açık depodaki kullanıcı güncellemeleri bu sürüme gelmez." + (localStorage.getItem("gd3.ghToken") ? "" : " Bunun için önce aşağıdaki “Geliştirici sürümünün güncellemeleri” bölümüne GitHub anahtarını girin."));
  }
  if (typeof GD_UPDATES !== "undefined") {
    updInfo();
    var updBtn = $("#updCheck");
    if (updBtn) updBtn.addEventListener("click", function () {
      var msg = $("#updMsg"); msg.textContent = "Denetleniyor…"; updBtn.disabled = true;
      if (!GD_UPDATES.user) {
        Promise.all([GD_UPDATES.checkDevTexts(updHooks, true), GD_UPDATES.checkDev(updHooks, true)]).then(function (x) {
          var t = x[0].texts, d = x[1];
          msg.textContent = (t === "new" ? "Yeni geliştirici metinleri alındı" + (x[0].saved ? " ve metin dosyalarına kaydedildi." : " ve kullanılıyor.") : t === "same" || t === "localNewer" ? "Metinler güncel." : t === "none" ? "Geliştirici deposunda henüz metin güncellemesi yok." : "") + " " +
            (d.dev === "newer" ? "Yeni geliştirici programı var: " + d.latest + "." : d.dev === "same" ? "Geliştirici programı güncel." : d.dev === "notoken" ? "Geliştirici güncellemeleri için GitHub anahtarı girilmemiş." : d.dev === "badtoken" ? "GitHub anahtarı geçersiz ya da izni yok." : "Geliştirici deposuna ulaşılamadı.");
          msg.textContent = msg.textContent.trim();
        }).then(function () { updBtn.disabled = false; });
        return;
      }
      GD_UPDATES.check(updHooks, true).then(function (r) {
        var t = r.texts === "new" ? "Yeni metinler alındı ve kullanılıyor." : r.texts === "reverted" ? "Uygulamayla gelen metinler en yenisi; onlara dönüldü." : GD_UPDATES.user ? "Metinler güncel." : "";
        var a = !GD_UPDATES.user ? "" : r.app === "newer" ? " Yeni program sürümü var: " + r.latest.app + " — indirme sayfasından kurabilirsiniz." : " Program güncel.";
        msg.textContent = (t + a).trim();
      }).catch(function () { msg.textContent = "Web sitesine ulaşılamadı. İnternet bağlantınızı denetleyip yeniden deneyin."; })
        .then(function () { updBtn.disabled = false; });
    });
    setTimeout(function () {
      if (GD_UPDATES.user) GD_UPDATES.check(updHooks, false).catch(function () { /* offline: try again next time */ });
      else { GD_UPDATES.checkDevTexts(updHooks, false); GD_UPDATES.checkDev(updHooks, false); }
    }, 1500);
  }

  try { var flash = sessionStorage.getItem("gd3.flash"); if (flash) { sessionStorage.removeItem("gd3.flash"); setTimeout(function () { toast(flash, 12000); }, 300); } } catch (e) { }

  /* ---------- find (Ctrl+F) ---------- */
  var hits = [], hitIndex = 0;
  function clearHits() {
    $$("#office mark.hit").forEach(function (m) { var p = m.parentNode; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); });
    hits = [];
  }
  function find(q, step) {
    clearHits();
    q = q.trim(); if (!q) { $("#findCount").textContent = ""; return; }
    var needle = q.toLocaleLowerCase("tr"), walker = document.createTreeWalker($("#office"), NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var text = node.nodeValue, low = text.toLocaleLowerCase("tr"), idx = low.indexOf(needle), last = 0, frag = null;
      if (idx < 0 || low.length !== text.length) return;
      frag = document.createDocumentFragment();
      while (idx > -1) {
        frag.appendChild(document.createTextNode(text.slice(last, idx)));
        var mk = document.createElement("mark"); mk.className = "hit"; mk.textContent = text.slice(idx, idx + q.length); frag.appendChild(mk); hits.push(mk);
        last = idx + q.length; idx = low.indexOf(needle, last);
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
    if (!hits.length) { $("#findCount").textContent = "0 sonuç"; return; }
    hitIndex = ((hitIndex + (step || 0)) % hits.length + hits.length) % hits.length;
    hits.forEach(function (h, i) { h.classList.toggle("is-current", i === hitIndex); });
    hits[hitIndex].scrollIntoView({ block: "center", behavior: "smooth" });
    $("#findCount").textContent = (hitIndex + 1) + " / " + hits.length;
  }
  function openFind() { $("#findbar").hidden = false; var i = $("#findInput"); i.focus(); i.select(); }
  function closeFind() { $("#findbar").hidden = true; clearHits(); $("#findCount").textContent = ""; }
  $("#openFind").addEventListener("click", function () { if ($("#findbar").hidden) openFind(); else closeFind(); });
  $("#findInput").addEventListener("input", function () { hitIndex = 0; find(this.value, 0); });
  $("#findInput").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); find(this.value, e.shiftKey ? -1 : 1); } if (e.key === "Escape") closeFind(); });
  $("#findNext").addEventListener("click", function () { find($("#findInput").value, 1); });
  $("#findPrev").addEventListener("click", function () { find($("#findInput").value, -1); });
  $("#findClose").addEventListener("click", closeFind);

  /* ---------- calendar ---------- */
  var calMonth = null, calPick = null;
  var COLOR_NAME = { white: "Beyaz", red: "Kırmızı", green: "Yeşil", purple: "Mor", violet: "Mor", rose: "Pembe", black: "Siyah", blue: "Mavi", gold: "Altın" };
  var SEASON_NAME = { advent: "Advent", christmas: "Noel", epiphany: "Epifani", pre: "Büyük Perhizden önceki haftalar", lent: "Büyük Perhiz", holyweek: "Kutsal Hafta", easter: "Paskalya dönemi", pentecost: "Pentekost", ordinary: "Olağan dönem" };
  var RANK_NAME = { major: "Büyük bayram", minor: "Küçük bayram / anma" };
  function openCalendar() { var t = GD_CAL79.ymd(state.dn); calMonth = { y: t.y, m: t.m }; calPick = state.dn; drawCalendar(); show("#calendarSheet"); guide("calendar"); }
  /* A tapped day is shown here first; tapping it again (or the button) opens its prayers. */
  function calInfo(n) {
    var m = OFFICE[state.reg].meta(n), se = typeof GD_DEVOTIONS !== "undefined" ? GD_DEVOTIONS.season(state.reg, n) : null;
    var bits = [COLOR_NAME[m.color] ? "Renk: " + COLOR_NAME[m.color] : "", SEASON_NAME[se] || "", RANK_NAME[m.rank] || ""].filter(Boolean);
    $("#calInfo").innerHTML = '<p class="cal__date">' + esc(fmtDate(n)) + (n === todayDN() ? " · bugün" : "") + "</p>" +
      '<p class="cal__name"><span class="cal__dot" style="background:var(--season-' + esc(m.color) + ')"></span>' + esc(shortTitle(m.title) + (m.commemoration ? " — " + m.commemoration : "") + (m.fast ? " — " + m.fast : "")) + "</p>" +
      (bits.length ? '<p class="cal__meta">' + esc(bits.join(" · ")) + "</p>" : "") +
      '<p class="cal__go"><span class="cal__btns"><button type="button" class="btn" id="calGo">Bu günün dualarını aç</button>' +
      (n === curDN() ? "" : '<button type="button" class="btn ghost" id="calSet">' + (n === todayDN() ? "Bugüne dön" : "Bu güne geç") + "</button>") + "</span>" +
      "<span>Dualarını açmak için güne yeniden de dokunabilirsiniz. “" + (n === todayDN() ? "Bugüne dön" : "Bu güne geç") + "” uygulamanın gününü değiştirir: ana sayfa, renk ve pencereler o güne göre olur.</span></p>";
  }
  function drawCalendar() {
    var y = calMonth.y, mo = calMonth.m, first = GD_CAL79.dn(y, mo, 1), days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    var lead = (GD_CAL79.ymd(first).dow + 6) % 7, today = todayDN(), O = OFFICE[state.reg], h = "";
    $("#calTitle").textContent = GD_NAMES.months[mo - 1] + " " + y;
    $("#calBook").textContent = CALBOOK[state.reg];
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) { h += '<div class="cal__dow" role="columnheader">' + GD_NAMES.weekdaysShort[d] + "</div>"; });
    for (var i = 0; i < lead; i++) h += "<div></div>";
    for (var d = 1; d <= days; d++) {
      var n = first + d - 1, m = O.meta(n), dow = (lead + d - 1) % 7 === 6;
      var tip = m.title + (m.commemoration ? " — " + m.commemoration : "") + (m.fast ? " — " + m.fast : "");
      var cls = "cal__day rank-" + m.rank + (dow ? " is-sunday" : "") + (n === today ? " is-today" : "") + (n === state.dn ? " is-selected" : "") + (n === calPick && n !== state.dn ? " is-picked" : "");
      h += '<button type="button" class="' + cls + '" data-dn="' + n + '" title="' + esc(tip) + '" aria-label="' + esc(d + " " + GD_NAMES.months[mo - 1] + ": " + tip) + '">' + d +
        '<span class="cal__bar" style="background:var(--season-' + m.color + ')"></span></button>';
    }
    $("#calGrid").innerHTML = h;
    calInfo(calPick || state.dn);
  }
  function calOpen(n) { state.view = "office"; hide("#calendarSheet"); go(n); }
  $("#calGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-dn]"); if (!b) return;
    var n = +b.dataset.dn;
    if (n === calPick) { calOpen(n); return; }
    calPick = n; drawCalendar();
    var again = $('#calGrid [data-dn="' + n + '"]'); if (again) again.focus();
  });
  $("#calGrid").addEventListener("dblclick", function (e) { var b = e.target.closest("[data-dn]"); if (b) calOpen(+b.dataset.dn); });
  $("#calInfo").addEventListener("click", function (e) {
    if (e.target.closest("#calGo")) { calOpen(calPick || state.dn); return; }
    if (e.target.closest("#calSet")) {   // make the picked day the app's day, wherever the person is
      var n = calPick || state.dn; setAppDay(n); state.dn = n; state.pick = null; hide("#calendarSheet"); render(); window.scrollTo(0, 0);
      var t = GD_CAL79.ymd(n); toast(n === todayDN() ? "Bugüne dönüldü." : "Uygulama " + t.d + " " + GD_NAMES.months[t.m - 1] + " " + GD_NAMES.weekdays[t.dow] + " gününe geçti. Bugüne dönmek için takvimde “Bugün”e basın.", 4500);
    }
  });
  $("#calPrev").addEventListener("click", function () { if (--calMonth.m < 1) { calMonth.m = 12; calMonth.y--; } drawCalendar(); });
  $("#calNext").addEventListener("click", function () { if (++calMonth.m > 12) { calMonth.m = 1; calMonth.y++; } drawCalendar(); });
  $("#calToday").addEventListener("click", function () {   // back to the real date: the app's day too
    setAppDay(null); hide("#calendarSheet");
    if (state.view === "home") { state.dn = todayDN(); render(); window.scrollTo(0, 0); } else { state.view = "office"; go(todayDN()); }
  });

  /* ---------- sheets ---------- */
  function show(sel) { $(sel).hidden = false; var f = $(sel + " button"); if (f) f.focus(); }
  function hide(sel) { $(sel).hidden = true; }
  $$(".sheet").forEach(function (s) { s.addEventListener("click", function (e) { if (e.target === s || e.target.closest("[data-close]")) s.hidden = true; }); });

  /* ---------- settings ---------- */
  function settingsUI() {
    $$("#themeSeg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.theme === state.theme)); });
    $$("#rubricSeg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.rubrics === state.rubrics)); });
    $("#sizeRange").value = state.size; $("#sizeVal").textContent = state.size + " px";
    $("#twoEvening").checked = !!state.twoEvening; $("#twoEveningRow").hidden = state.reg !== "modern";
    $("#optHomeStart").checked = !!load("homeStart", true);
    var city = load("city", null);
    $("#optShare").checked = !!(city && load("share", true)); $("#optShare").disabled = !city;
    $("#optCity").textContent = city ? "(" + city.name + ")" : "(şehir seçilmedi)";
    $("#optCityClear").hidden = !city;
    $("#optCranmer").checked = typeof GD_CRANMER !== "undefined" && GD_CRANMER.isEnabled();
    /*EDIT*/
    if (EDIT) {
    $("#editToggle").textContent = state.editing ? "Düzenleme modunu kapat" : "Düzenleme modunu aç";
    $("#editCount").textContent = countOverrides();
    $("#openContent").hidden = !window.gdDesktop;
    $("#editPermanent").textContent = window.gdDesktop ? "Bu bilgisayardaki dosyalara yaz" : android ? "Bu telefondaki dosyalara yaz" : "Dosya olarak indir";
    $("#resetOriginal").hidden = !(android && android.hasChangedContent());
    $("#permanentHint").textContent = window.gdDesktop
      ? "Masaüstü uygulaması: dosyalar doğrudan değiştirilir; her kayıttan önce eski dosyalar content/yedek klasörüne kopyalanır."
      : android ? "Android uygulaması: metin dosyaları bu telefonda kalıcı olarak değiştirilir; her kayıttan önce eski hâlleri yedeklenir. “Orijinal metinlere dön” uygulamayla gelen metinleri geri getirir."
      : "Web sürümü: değiştirilmiş dosyalar indirilir; onları uygulama klasörüne ya da web sitenize koymanız gerekir.";
    }
    /*/EDIT*/
    var ids = Object.keys(library).sort(function (a, b) { return library[a].name.localeCompare(library[b].name, "tr"); });
    var opts = function (first) { return '<option value="">' + first + "</option>" + ids.map(function (id) { return '<option value="' + esc(id) + '">' + esc(library[id].name) + "</option>"; }).join(""); };
    $$("#trTable select").forEach(function (sel) {
      var r = sel.dataset.reg, k = sel.dataset.sec, v = state.trans[r][k];
      sel.innerHTML = opts(k === "main" ? "— yok (bağlantı göster) —" : "Ana çeviri");
      sel.value = library[v] ? v : "";
      var id = k === "main" ? sel.value : sel.value || state.trans[r].main, c = $('[data-cov="' + r + "-" + k + '"]');
      if (!id || !library[id]) { c.textContent = k === "main" ? "" : "—"; c.className = "tr-cov"; return; }
      var cv = coverage(library[id], k === "main" ? null : k);
      c.textContent = cv.have === cv.all ? "✓ tam" : cv.have ? cv.have + "/" + cv.all + " kitap" : "bu bölüm yok";
      c.className = "tr-cov " + (cv.have === cv.all ? "is-full" : cv.have ? "is-part" : "is-none");
      if (k === "main") c.textContent = cv.have + " kitap";
    });
    $("#trBoth").innerHTML = opts("— seçin —");
    $$("#trFillSeg button").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.fill === "1") === !!state.trFill)); });
    if ($("#editCountShort") && $("#editCount")) $("#editCountShort").textContent = $("#editCount").textContent;
    $("#library").innerHTML = ids.length ? ids.map(function (id) {
      var r = library[id], bars = [["Eski Antlaşma", "otAll"], ["Yeni Antlaşma", "ntAll"], ["Deuterokanonik", "deutero"]].map(function (x) {
        var cv = coverage(r, x[1]), pc = Math.round(100 * cv.have / cv.all);
        return '<span class="cov"><span class="cov__l">' + x[0] + '</span><span class="cov__bar"><i style="width:' + pc + '%"></i></span><span class="cov__n">' + cv.have + "/" + cv.all + "</span></span>";
      }).join("");
      var uses = [];
      ["modern", "traditional"].forEach(function (rg) { var t = state.trans[rg]; if (t.main === id) uses.push((rg === "modern" ? "Çağdaş" : "Geleneksel") + " ana çeviri"); TR_SECS.forEach(function (k) { if (t[k] === id) uses.push((rg === "modern" ? "Çağdaş" : "Geleneksel") + " · " + SEC_NAME[k]); }); });
      return '<li class="tr-card"><div class="tr-card__h"><b>' + esc(r.name) + "</b><small>" + esc(r.format || "") + " · " + r.stats.books + " kitap · " + r.stats.verses.toLocaleString("tr") + " ayet" + (r.copyright ? " · " + esc(r.copyright) : "") + "</small></div>" +
        '<div class="tr-card__cov">' + bars + "</div>" + (uses.length ? '<p class="tr-card__use">Kullanıldığı yerler: ' + esc(uses.join(", ")) + "</p>" : '<p class="tr-card__use">Şu an hiçbir bölümde kullanılmıyor.</p>') +
        '<div class="tr-card__sample" data-sample-for="' + esc(id) + '" hidden></div>' +
        '<div class="tr-card__b"><button type="button" class="btn small ghost" data-sample="' + esc(id) + '">Örnek göster</button><button type="button" class="btn small ghost" data-rename="' + esc(id) + '">Adını değiştir</button><button type="button" class="btn small ghost" data-delete="' + esc(id) + '">Sil</button></div></li>';
    }).join("") : '<li class="empty">Henüz çeviri yüklenmedi. Okumaların uygulamanın içinde görünmesi için bir çeviri yükleyin.</li>';
    // summaries in the section list
    var n = ids.length, sum = {
      look: { light: "Açık", sepia: "Sepya", dark: "Koyu" }[state.theme] + " tema · " + state.size + " px · yönergeler " + (state.rubrics === "red" ? "kırmızı" : "siyah"),
      prayer: state.twoEvening ? "Akşamda iki okuma" : "Akşamda bir okuma",
      bible: n ? n + " çeviri yüklü" + (state.trans.modern.main && library[state.trans.modern.main] ? " · Çağdaş: " + library[state.trans.modern.main].name : "") : "Çeviri yüklenmedi",
      home: (load("homeStart", true) ? "Ana sayfayla açılır" : "Duayla açılır") + " · Cranmer " + (typeof GD_CRANMER !== "undefined" && GD_CRANMER.isEnabled() ? "açık" : "kapalı"),
      upd: "Sürüm " + (typeof GD_RELEASE !== "undefined" ? GD_RELEASE.version : ""), edit: countOverrides() ? countOverrides() + " değişiklik gönderilmeyi bekliyor" : "Bekleyen değişiklik yok"
    };
    $$("[data-sum]").forEach(function (el) { el.textContent = sum[el.dataset.sum] || ""; });
    // a live sample of the prayer text in the chosen look
    var T = GD_TEXTS[state.reg];
    $("#setPreview").innerHTML = '<p class="rubric">' + esc("Okuyan başlar, topluluk karşılık verir:") + "</p>" +
      row(T.who.leader, state.reg === "modern" ? "Ya Rab, dudaklarımı aç," : "Ya Rab, dudaklarımızı aç,") + row(T.who.people, state.reg === "modern" ? "ağzım senin övgünü duyuracak." : "ve ağzımız senin hamdini ilân edecektir.", true) +
      '<p class="set-preview__c"><span class="drop">R</span>ab, bu gün de bizi esirgeyen ve yol gösteren, sevgin ve lütfunla bize ışık ol; Rabbimiz İsa Mesih aracılığıyla. Âmin.</p>';
  }
  var SEC_NAME = { psalms: "Mezmurlar", canticles: "Kantikalar", ot: "Eski Antlaşma", deutero: "Deuterokanonik", gospels: "İnciller", nt: "Yeni Antlaşma" };
  /* How many of a section's books a translation has. */
  var bookList = null;
  function coverage(rec, sec) {
    if (!bookList) { var seen = {}; bookList = Object.keys(GD_NAMES.books).map(function (k) { return GD_NAMES.books[k]; }).filter(function (b) { if (seen[b.usfm]) return false; seen[b.usfm] = 1; return true; }); }
    var want = bookList.filter(function (b) {
      if (!sec) return !b.deutero; if (sec === "ntAll") return !b.deutero && b.index > 39; if (sec === "otAll") return !b.deutero && b.index <= 39;
      if (sec === "psalms") return b.usfm === "PSA"; if (sec === "canticles") return b.usfm === "LUK";
      return secOf(b) === sec;
    });
    return { all: want.length, have: want.filter(function (b) { return rec.books && rec.books[b.usfm]; }).length };
  }
  /* Settings pages: on wide screens the list sits beside the open section; on phones the list comes first. */
  var setPane = "";
  /* glass roundels for the settings list and headings, as elsewhere in the book */
  var SET_ICON = { look: "sun", prayer: "candle", bible: "book", home: "lamp", upd: "sunrise", edit: "scroll" };
  function dressSettings() {
    if ($("#setNav").dataset.dressed) return; $("#setNav").dataset.dressed = "1";
    $$(".set-nav__i").forEach(function (b) { var ic = b.querySelector("svg"); if (ic) ic.outerHTML = GD_ORN.svg(SET_ICON[b.dataset.pane] || "rosette", "orn set-nav__orn"); });
    $$(".set-pane").forEach(function (p) { var t = p.querySelector(".set-pane__t"); if (t) t.insertAdjacentHTML("afterbegin", GD_ORN.svg(SET_ICON[p.dataset.pane] || "rosette", "orn set-pane__orn")); });
    var h = $("#dispTitle"); h.insertAdjacentHTML("beforebegin", GD_ORN.svg("rosette", "orn set-head__orn")); h.insertAdjacentHTML("afterend", GD_ORN.svg("rosette", "orn set-head__orn"));
  }
  function openPane(k) {
    dressSettings();
    setPane = k || ""; var body = $("#setBody"), wide = window.matchMedia("(min-width: 760px)").matches;
    if (!setPane && wide) setPane = "look";
    body.dataset.open = setPane;
    $$(".set-pane").forEach(function (p) { p.hidden = p.dataset.pane !== setPane; });
    $$(".set-nav__i").forEach(function (b) { b.setAttribute("aria-current", String(b.dataset.pane === setPane)); });
    if (setPane === "edit" && window.gdTokenPerms && !$("#ghPerm").dataset.done) { $("#ghPerm").dataset.done = "1"; window.gdTokenPerms(); }
    $("#setBack").hidden = wide || !setPane;
    $("#dispTitle").textContent = !wide && setPane ? ($('.set-nav__i[data-pane="' + setPane + '"] b') || {}).textContent || "Ayarlar" : "Ayarlar";
    var sc = $("#setBody"); if (sc) sc.scrollTop = 0; var pn = $("#displaySheet .sheet__panel"); if (pn) pn.scrollTop = 0;
  }
  $("#openDisplay").addEventListener("click", function () { settingsUI(); openPane(""); show("#displaySheet"); guide("settings"); });
  $("#setNav").addEventListener("click", function (e) { var b = e.target.closest("[data-pane]"); if (b) openPane(b.dataset.pane); });
  $("#setBack").addEventListener("click", function () { openPane(""); });
  window.addEventListener("resize", function () { if (!$("#displaySheet").hidden) openPane(setPane); });
  $$("#trTable select").forEach(function (sel) { sel.addEventListener("change", function () { state.trans[sel.dataset.reg][sel.dataset.sec] = sel.value; saveTrans(); render(); settingsUI(); }); });
  $$("#trFillSeg button").forEach(function (b) { b.addEventListener("click", function () { state.trFill = b.dataset.fill === "1"; save("trFill", state.trFill); render(); settingsUI(); }); });
  $("#trBothGo").addEventListener("click", function () {
    var id = $("#trBoth").value; if (!id) return;
    ["modern", "traditional"].forEach(function (r) { state.trans[r].main = id; TR_SECS.forEach(function (k) { state.trans[r][k] = ""; }); });
    saveTrans(); render(); settingsUI(); toast("Her iki biçimde de bütün bölümler “" + library[id].name + "” çevirisini kullanıyor.", 3500);
  });
  $$("[data-reset]").forEach(function (b) { b.addEventListener("click", function () {
    var k = b.dataset.reset;
    if (k === "look") { state.theme = "light"; state.rubrics = "black"; state.size = window.matchMedia("(max-width: 560px)").matches ? 19 : 21; ["theme", "rubrics", "size"].forEach(function (x) { save(x, state[x]); }); }
    if (k === "prayer") { state.twoEvening = true; save("twoEvening", true); }
    if (k === "bible") { ["modern", "traditional"].forEach(function (r) { TR_SECS.forEach(function (s2) { state.trans[r][s2] = ""; }); }); saveTrans(); }
    render(); settingsUI(); toast("Varsayılan ayarlara dönüldü.", 2500);
  }); });
  $$("#themeSeg button").forEach(function (b) { b.addEventListener("click", function () { state.theme = b.dataset.theme; save("theme", state.theme); render(); }); });
  $$("#rubricSeg button").forEach(function (b) { b.addEventListener("click", function () { state.rubrics = b.dataset.rubrics; save("rubrics", state.rubrics); render(); }); });
  function setSize(v) { state.size = Math.max(15, Math.min(34, v)); save("size", state.size); render(); }
  $("#sizeRange").addEventListener("input", function () { setSize(+this.value); });
  $("#sizeDown").addEventListener("click", function () { setSize(state.size - 1); });
  $("#sizeUp").addEventListener("click", function () { setSize(state.size + 1); });
  $("#twoEvening").addEventListener("change", function () { state.twoEvening = this.checked; save("twoEvening", state.twoEvening); render(); });
  $("#library").addEventListener("click", function (e) {
    var del = e.target.closest("[data-delete]"), ren = e.target.closest("[data-rename]"), smp = e.target.closest("[data-sample]");
    if (smp) {
      var box = $('[data-sample-for="' + smp.dataset.sample + '"]'), rec = library[smp.dataset.sample];
      if (!box.hidden) { box.hidden = true; smp.textContent = "Örnek göster"; return; }
      box.innerHTML = [["Ps 23:1-3", "Mezmur 23:1-3"], ["John 3:16", "Yuhanna 3:16"]].map(function (x) {
        var got = GD_SCRIPTURE.lookupPart(GD_SCRIPTURE.parseAll(x[0])[0], rec);
        return "<p><b>" + x[1] + "</b> " + (got ? got.map(function (v) { return esc(v.text); }).join(" ") : "<i>Bu çeviride bu ayet yok.</i>") + "</p>";
      }).join("");
      box.hidden = false; smp.textContent = "Örneği gizle"; return;
    }
    if (del) {
      var id = del.dataset.delete;
      if (del.dataset.confirm !== "1") { del.dataset.confirm = "1"; del.textContent = "Silinsin mi?"; return; }
      delete library[id]; db.del(id).catch(function () { });
      ["modern", "traditional"].forEach(function (r) { ["main"].concat(TR_SECS).forEach(function (k) { if (state.trans[r][k] === id) state.trans[r][k] = ""; }); }); saveTrans(); render(); settingsUI();
    }
    if (ren) {
      var li = ren.closest("li"), rid = ren.dataset.rename, input = document.createElement("input");
      input.type = "text"; input.value = library[rid].name; input.className = "rename"; li.firstChild.replaceWith(input); input.focus(); input.select();
      var done = function () { var v = input.value.trim(); if (v) { library[rid].name = v; db.put(library[rid]).catch(function () { }); } render(); };
      input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") done(); if (ev.key === "Escape") render(); });
      input.addEventListener("blur", done);
    }
  });

  /* ---------- upload a translation ---------- */
  var pending = null;
  $("#openUpload").addEventListener("click", function () { hide("#displaySheet"); resetUpload(); show("#uploadSheet"); });
  function resetUpload() { pending = null; $("#upResult").hidden = true; $("#upSave").disabled = true; $("#upName").value = ""; $("#upFiles").value = ""; }
  function showPending(r, fallbackName) {
    var box = $("#upResult");
    pending = r;
    if (!$("#upName").value) $("#upName").value = r.name || fallbackName;
    box.className = "up-result";
    var sv = GD_IMPORT.survey(r.books, state.reg), list = function (a) { return a.length > 8 ? a.slice(0, 8).join(", ") + " ve " + (a.length - 8) + " kitap daha" : a.join(", "); };
    box.innerHTML = "<b>Okundu.</b> Biçim: " + esc(r.format.replace(/ biçimi$/, "")) + ". " + r.stats.books + " kitap, " + (r.stats.passages ? (r.stats.verses - r.stats.passages).toLocaleString("tr") + " tek ayet ve " + r.stats.passages + " bölüm/parça" : r.stats.verses.toLocaleString("tr") + " ayet") + "." +
      '<ul class="up-sum"><li>Eski Antlaşma: ' + sv.ot.length + " / 39 kitap" + (sv.ot.length && sv.missOT.length ? " (eksik: " + esc(list(sv.missOT)) + ")" : "") + "</li>" +
      "<li>Yeni Antlaşma: " + sv.nt.length + " / 27 kitap" + (sv.nt.length && sv.missNT.length ? " (eksik: " + esc(list(sv.missNT)) + ")" : "") + "</li>" +
      (sv.dc.length ? "<li>Deuterokanonik kitaplar: " + sv.dc.length + "</li>" : "") + "</ul>" +
      (!sv.ot.length || !sv.nt.length ? '<p class="up-note">Bu çeviride ' + (!sv.ot.length ? "Eski Antlaşma (Mezmurlar dahil)" : "Yeni Antlaşma") + " yok. O okumalar kitaplıktaki başka bir çeviriden alınır; hiçbirinde yoksa bağlantı olarak gösterilir.</p>" : "") +
      (sv.gaps.length ? '<p class="up-note">Eksik ayetleri olabilecek bölümler: ' + esc(sv.gaps.slice(0, 6).join(", ")) + (sv.gaps.length > 6 ? " …" : "") + ".</p>" : "") +
      (sv.sample ? '<p class="up-sample"><b>Örnek — ' + esc(sv.sample.ref) + ":</b> " + esc(sv.sample.text.length > 180 ? sv.sample.text.slice(0, 180) + "…" : sv.sample.text) + "</p>" : "") +
      (r.extra || []).map(function (x) { return "<br>Ayrıca: <b>" + esc(x.name) + "</b> — " + x.stats.books + " kitap, " + x.stats.verses.toLocaleString("tr") + " ayet. Bu da kitaplığa eklenecek; Ayarlar’dan seçebilirsiniz."; }).join("");
    var role = r.role !== undefined ? r.role : (r.stats.deutero && r.stats.deutero === r.stats.books ? "deutero" : null);
    if (role !== null) $$('input[name="upRole"]').forEach(function (x) { x.checked = x.value === role; });
    $("#upSave").disabled = false;
  }
  /* When nothing was found: show what the file begins with and what the reader looks for. */
  function notFoundHelp(sample) {
    var first = String(sample || "").replace(/<[^>]+>/g, " ").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).slice(0, 5);
    return (first.length ? "<p>Dosyanın ilk satırları:</p><pre class=\"up-pre\">" + esc(first.join("\n").slice(0, 400)) + "</pre>" : "") +
      "<p>Okuyabilmek için dosyada şunlar bulunmalı: kitap adları (ör. <i>Yaratılış</i>, <i>Matta</i>), bölüm başlıkları ya da numaraları, ve ayet numaraları. “Hangi dosyalar okunur?” bölümündeki örneğe bakın.</p>";
  }
  function handleFiles(list) {
    var files = Array.prototype.slice.call(list || []); if (!files.length) return;
    var box = $("#upResult"); box.hidden = false; box.className = "up-result"; box.textContent = files.length + " dosya okunuyor…";
    pending = null; $("#upSave").disabled = true;
    // MyBible / e-Sword / MySword files (SQLite databases, possibly zipped): recognised by name or by their first bytes.
    Promise.all(files.map(function (f) { return f.slice(0, 16).arrayBuffer().catch(function () { return new ArrayBuffer(0); }); })).then(function (heads) {
      var mod = typeof GD_MODULES !== "undefined" && files.filter(function (f, i) { return GD_MODULES.looksLike(f.name, heads[i]); })[0];
      if (mod) readModule(mod, box); else readFiles(files, box);
    });
  }
  function readModule(f, box) {
    box.textContent = f.name + " okunuyor…";
    f.arrayBuffer().then(function (buf) { return GD_MODULES.read(buf, f.name); }).then(function (r) {
      showPending({ name: r.name, format: r.format + " biçimi", books: r.books, stats: r.stats }, f.name.replace(/\.(zip|sqlite3?|bblx|bbli|mybible|bbl)$/ig, ""));
    }).catch(function (e) { box.className = "up-result is-error"; box.innerHTML = "<b>Bu dosya okunamadı.</b> " + esc(e.message); });
  }
  function readFiles(files, box) {
    var pdfs = files.filter(function (f) { return /\.pdf$/i.test(f.name) || f.type === "application/pdf"; });
    if (pdfs.length) {
      // PDF: read on this device with pdf.js (an Ali Ufkî Bey edition gives two translations).
      pdfs[0].arrayBuffer().then(function (buf) {
        return GD_PDF.read(buf, function (i, n) { box.textContent = "PDF okunuyor: sayfa " + i + " / " + n + "…"; });
      }).then(function (list) {
        if (!list.length) {
          box.className = "up-result is-error";
          box.innerHTML = list.scanned
            ? "<b>Bu PDF taranmış sayfa resimlerinden oluşuyor.</b> İçinde seçilebilir metin olmadığı için okunamıyor. Yapabilecekleriniz:<ul><li>aynı çevirinin metin içeren bir PDF'ini, Word ya da metin dosyasını, veya USFM / OSIS / JSON sürümünü bulmak;</li><li>sayfaları bir yazı tanıma (OCR) programından geçirip çıkan metni .txt olarak yüklemek.</li></ul>"
            : "<b>Bu PDF'de ayet bulunamadı.</b>" + notFoundHelp(list.sampleText);
          return;
        }
        var main = list[0]; main.extra = list.slice(1);
        showPending(main, pdfs[0].name.replace(/\.[^.]+$/, ""));
      }).catch(function (e) { box.className = "up-result is-error"; box.textContent = "PDF okunamadı: " + e.message; });
      return;
    }
    Promise.all(files.map(GD_IMPORT.fileText)).then(function (texts) {
      var r = GD_IMPORT.read(texts);
      if (!r.stats.verses) { box.className = "up-result is-error"; box.innerHTML = "<b>Bu dosyalarda ayet bulunamadı.</b>" + notFoundHelp(texts[0] && texts[0].text); return; }
      showPending({ name: r.meta.name, format: r.format + " biçimi", books: r.books, ranges: r.ranges, stats: r.stats }, files[0].name.replace(/\.[^.]+$/, ""));
    }).catch(function (e) { box.className = "up-result is-error"; box.textContent = "Dosya okunamadı: " + e.message; });
  }
  $("#upFiles").addEventListener("change", function () { handleFiles(this.files); });
  var drop = $("#drop");
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("is-over"); }); });
  drop.addEventListener("drop", function (e) { handleFiles(e.dataTransfer.files); });
  $("#upSave").addEventListener("click", function () {
    if (!pending) return;
    var role = ($('input[name="upRole"]:checked') || {}).value || "", t = Date.now();
    var recs = [{ id: "b" + t.toString(36), name: $("#upName").value.trim() || pending.name || "Yüklenen çeviri", format: pending.format, stats: pending.stats, books: pending.books, ranges: pending.ranges || null }];
    (pending.extra || []).forEach(function (x, i) { recs.push({ id: "b" + (t + i + 1).toString(36), name: x.name, format: x.format, stats: x.stats, books: x.books }); });
    recs.forEach(function (rec) {
      library[rec.id] = rec;
      db.put(rec).catch(function () { $("#upResult").textContent = "Bu tarayıcı kalıcı saklamaya izin vermiyor; çeviri yalnız bu oturumda kullanılacak."; });
    });
    if (role === "modern" || role === "traditional") state.trans[role].main = recs[0].id;
    if (role === "deutero") state.trans.traditional.deutero = recs[0].id;
    if (role) saveTrans();
    pending = null; hide("#uploadSheet"); render();
  });


  /* ---------- views: home page and the prayers ---------- */
  var OFFICE_NAME = { morning: "Sabah Duası", midday: "Öğle Duası", evening: "Akşam Duası", compline: "Gece Duası" };
  var OFFICE_HINT = { morning: "Sabahleyin", midday: "Öğle vakti", evening: "Akşamüstü", compline: "Yatmadan önce" };
  function showView(v, office) {
    state.devotion = null;
    if (typeof GD_CRANMER !== "undefined") GD_CRANMER.clearQueue();
    state.view = v; state.chant = false;
    if (office) { state.office = office; state.dn = curDN(); }
    if (v === "home") state.pick = null;
    render(); window.scrollTo(0, 0);
    if (v === "office") { startPrayTimer(); guide("office"); setTimeout(function () { guide("verses"); bibleHint(); }, 400); }
    else { stopPrayTimer(); homeGuide(); }
    presence();
  }
  function guide(k) { if (typeof GD_CRANMER !== "undefined") GD_CRANMER.tip(k); }

  /* ---------- consecutive days of prayer ---------- */
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dayBefore(k, n) { var p = k.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2] - (n === undefined ? 1 : n)); return dayKey(d); }
  function prayLog() { return load("prayLog", {}); }   // { "2026-12-01": ["morning", …] }
  function markPrayed() {
    var log = prayLog(), k = dayKey(), first = !log[k];
    log[k] = log[k] || [];
    var what = state.devotion ? "dev:" + state.devotion : state.office;
    if (log[k].indexOf(what) >= 0) return;
    log[k].push(what);
    var keys = Object.keys(log).sort(); while (keys.length > 800) delete log[keys.shift()];
    save("prayLog", log);
    if (first) {
      var st = streak(); toast("Bugünkü duanız kaydedildi · " + (st.n === 1 ? "seriniz başladı: 1 gün." : "kesintisiz " + st.n + " gün."), 5000);
      if (!(st.n === 3 && cr("streak3")) && !(st.n === 7 && cr("streak7")) && !(st.n === 30 && cr("streak30"))) guide("streak");
    }
  }
  function streak() {
    var log = prayLog(), today = dayKey(), k = log[today] ? today : dayBefore(today), n = 0;
    while (log[k]) { n++; k = dayBefore(k); }
    var best = 0, run = 0, prev = null;
    Object.keys(log).sort().forEach(function (d) { run = prev && dayBefore(d) === prev ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return { n: n, today: !!log[today], best: best, log: log };
  }
  var prayTimer = null;
  function startPrayTimer() {
    stopPrayTimer();
    if (state.view !== "office") return;
    // A prayer counts once it has been open for a minute, or read to the end.
    prayTimer = setTimeout(function () { if (state.view === "office" && !document.hidden) markPrayed(); }, 60000);
  }
  function stopPrayTimer() { clearTimeout(prayTimer); prayTimer = null; }
  window.addEventListener("scroll", function () {
    if (state.view !== "office" || state.chant) return;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400 && window.scrollY > 800) markPrayed();
  }, { passive: true });

  /* ---------- home page ---------- */
  function greeting() { var h = new Date().getHours(); return h >= 5 && h < 11 ? "Günaydın" : h >= 11 && h < 17 ? "İyi günler" : h >= 17 && h < 22 ? "İyi akşamlar" : "İyi geceler"; }
  function dnKey(n) { var t = GD_CAL79.ymd(n); return t.y + "-" + ("0" + t.m).slice(-2) + "-" + ("0" + t.d).slice(-2); }
  var CAL_IC = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8.5" cy="13.5" r="1.1" fill="currentColor"/><circle cx="12" cy="13.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="13.5" r="1.1" fill="currentColor"/><circle cx="8.5" cy="17" r="1.1" fill="currentColor"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg>';
  // The day's name without its weekday ("Perşembe · …" in the traditional form, "… — Perşembe" in the contemporary one).
  function shortTitle(t) {
    var i = t.indexOf(" · "), j = t.lastIndexOf(" — ");
    if (i > 0 && GD_NAMES.weekdays.indexOf(t.slice(0, i)) >= 0) return t.slice(i + 3);
    if (j > 0 && GD_NAMES.weekdays.indexOf(t.slice(j + 3)) >= 0) return t.slice(0, j);
    return t;
  }
  function renderHome() {
    var O = OFFICE[state.reg], today = todayDN(), dn = curDN(), isToday = dn === today,
      m = O.meta(dn), st = streak(), now = autoOffice(), done = isToday ? (st.log[dayKey()] || []) : (st.log[dnKey(dn)] || []);
    $("#homeBook").textContent = "Ortak Dua Kitabı’na göre sabah, öğle, akşam ve gece duaları";
    $("#homeGreet").textContent = greeting() + (load("city", null) ? " · " + load("city", null).name : "");
    var se = typeof GD_DEVOTIONS !== "undefined" ? GD_DEVOTIONS.season(state.reg, dn) : null;
    var tdy = GD_CAL79.ymd(dn); $("#todayDate").textContent = (isToday ? "" : "Seçilen gün · ") + GD_NAMES.weekdays[tdy.dow] + ", " + tdy.d + " " + GD_NAMES.months[tdy.m - 1] + (isToday || tdy.y === GD_CAL79.ymd(today).y ? "" : " " + tdy.y);
    $("#todayCard").classList.toggle("is-chosen", !isToday); $("#backToday").hidden = isToday;
    $("#homeShare").querySelector("span").textContent = isToday ? "Bugünün duasını paylaş" : "Bu günün duasını paylaş";
    $("#todayTitle").textContent = shortTitle(m.title);
    $("#todaySub").textContent = m.commemoration || "";
    $("#todaySub").hidden = !m.commemoration;
    $("#todayMeta").innerHTML = [esc(m.color === "white" ? "Beyaz ve altın" : COLOR_NAME[m.color] || ""), esc(SEASON_NAME[se] || ""), m.rank === "major" ? esc(RANK_NAME.major) : ""].filter(Boolean).map(function (t) { return '<span title="Bu renk neden?">' + t + "</span>"; }).join("");
    $("#todayCard").style.setProperty("--day", "var(--season-" + m.color + ")");
    $("#todayCard").classList.toggle("is-feast", m.rank === "major"); $("#todayCard").dataset.color = m.color;
    // the roundel follows the season: Advent candle, Christmas star, Lent cross, Easter lily, Pentecost dove …
    var ic = m.rank === "major" && m.color === "red" && se !== "pentecost" ? "crown" : ({ advent: "candle", christmas: "star8", epiphany: "crown", pre: "scroll", lent: "crossNimbus", holyweek: "cross",
      easter: "lily", pentecost: "dove", ordinary: "fish" })[se] || (m.color === "purple" ? "candle" : m.color === "white" ? "lily" : "fish");
    if ($("#todayOrn").dataset.ic !== ic) { $("#todayOrn").innerHTML = GD_ORN.svg(ic, "orn"); $("#todayOrn").dataset.ic = ic; }
    var pick = state.pick || now;
    $("#nowKind").textContent = isToday && pick === now ? "Şimdi" : "Seçtiğiniz dua";
    $("#homeFeast").textContent = OFFICE_NAME[pick];
    var eve = (pick === "evening" || pick === "compline") && m.eveTitle;
    $("#nowSub").textContent = eve ? m.eveTitle : done.indexOf(pick) >= 0 ? (isToday ? "Bugün okundu ✓" : "Okundu ✓") : OFFICE_HINT[pick];
    $("#nowCard").style.setProperty("--day", "var(--season-" + m.color + ")");
    $("#streakN").textContent = st.n;
    $("#streakTitle").textContent = st.n === 0 ? "Kesintisiz Dua" : st.today ? "Kesintisiz Dua · Bugünkü duanız kaydedildi" : "Kesintisiz Dua · Bugün dua ederseniz " + (st.n + 1) + " gün";
    $("#streakSub").textContent = (st.best > st.n ? "En uzun seriniz: " + st.best + " gün. " : "") +
      "Bir dua en az bir dakika açık kaldığında ya da sonuna kadar okunduğunda o gün sayılır; hiç okumadan bir gün geçerse seri sıfırdan başlar.";
    $("#homeGrid").innerHTML = ["morning", "midday", "evening", "compline"].map(function (o) {
      var hint = done.indexOf(o) >= 0 ? "Okundu ✓" : isToday && o === now ? "Şimdi" : OFFICE_HINT[o];
      return '<button type="button" role="radio" aria-checked="' + (o === pick) + '" class="home-office' + (o === pick ? " is-picked" : "") + (isToday && o === now ? " is-now" : "") + (done.indexOf(o) >= 0 ? " is-done" : "") + '" data-office="' + o + '">' + GD_ORN.svg(GD_ORN.office[o], "orn") +
        '<span class="home-office__t">' + OFFICE_NAME[o].replace(" Duası", "") + '</span><span class="home-office__h">' + hint + "</span></button>";
    }).join("");
    ["#mapTitle", "#askTitle"].forEach(function (id) {
      var h = $(id); if (h && !h.querySelector(".orn")) { var ic = id === "#mapTitle" ? "star8" : "candle";
        h.insertAdjacentHTML("afterbegin", GD_ORN.svg(ic, "orn orn--l")); h.insertAdjacentHTML("beforeend", GD_ORN.svg(ic, "orn orn--r")); }
    });
    if (typeof GD_DEVOTIONS !== "undefined") devList();
    if (!$("#homeAbout").innerHTML) $("#homeAbout").innerHTML = '<details class="about-fold"><summary>Hakkında · telif bildirimi</summary>' + aboutHTML(true) + "</details>";
    var city = load("city", null);
    $("#mapAsk").hidden = !!city || load("askLater", "") === dayKey();
    $("#mapBox").hidden = !city;
    drawMap();
  }
  /* ---------- seasonal wallpaper: chosen by the day shown, placed where every window is fully visible ---------- */
  var WALL = { col: [640, 1874], top: [1290, 564], bot: [1290, 856] }, wallKey = "";
  function wallSeason(dn) {
    var y = GD_CAL79.ymd(dn).y, E = GD_CAL79.easter(y);
    if (dn >= E + 39 && dn <= E + 55) return "pentecost";   // Ascension Day to the end of Pentecost week
    var se = typeof GD_DEVOTIONS !== "undefined" ? GD_DEVOTIONS.season(state.reg, dn) : "ordinary";
    return { advent: "advent", christmas: "christmas", epiphany: "epiphany", pre: "lent", lent: "lent", holyweek: "holyweek", easter: "easter", pentecost: "pentecost" }[se] || "ordinary";
  }
  function placeWall() {
    var wall = $("#wall"); if (!wall || !WALL) return;
    var root = document.documentElement, vw = window.innerWidth, vh = window.innerHeight;
    var pg = state.view === "home" ? $("#homeView") : $("#officeView"), hd = $(".app-header");
    var H = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0, side = pg ? Math.max(0, pg.getBoundingClientRect().left) : 0, avail = vh - H;
    var key = wallSeason(state.view === "office" && !state.devotion ? state.dn : curDN());
    if (key !== wallKey) {
      wallKey = key;
      ["l", "r", "t", "b"].forEach(function (k) { wall.querySelector(".wall__" + k).style.backgroundImage = 'url("img/wall-' + key + "-" + k + '.webp")'; });
    }
    var A = WALL.col[0] / WALL.col[1], h = Math.min(avail * .95, (side - 12) / A);
    var mode = side >= 110 && h >= avail * .68 ? "sides" : "bands";
    root.dataset.wall = mode; root.dataset.wallShape = vw > vh ? "wide" : "tall";
    var put = function (el, x, y, w, hh) { el.style.left = x + "px"; el.style.top = y + "px"; el.style.width = w + "px"; el.style.height = hh + "px"; };
    if (mode === "sides") {
      var w = h * A, y = H + (avail - h) / 2;
      put(wall.querySelector(".wall__l"), (side - w) / 2, y, w, h);
      put(wall.querySelector(".wall__r"), vw - side + (side - w) / 2, y, w, h);
    } else {
      var st = Math.min(vw / WALL.top[0], vh * .24 / WALL.top[1]), tw = WALL.top[0] * st, th = WALL.top[1] * st;
      var sb = Math.min(vw / WALL.bot[0], vh * .34 / WALL.bot[1]), bw = WALL.bot[0] * sb, bh = WALL.bot[1] * sb;
      put(wall.querySelector(".wall__t"), (vw - tw) / 2, H, tw, th);
      put(wall.querySelector(".wall__b"), (vw - bw) / 2, vh - bh, bw, bh);
      root.style.setProperty("--wall-top", th.toFixed(1) + "px"); root.style.setProperty("--wall-bottom", bh.toFixed(1) + "px");
    }
  }
  window.addEventListener("resize", placeWall);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeWall);
  function homeGuide() {
    guide("welcome"); guide("home"); if (!$("#mapAsk").hidden) guide("city");
    // When the day box changes colour (or for a new reason), Cranmer says why once — after any first-visit tips.
    var m = OFFICE[state.reg].meta(curDN()), why = m.colorWhy === "feast" ? (m.color === "red" ? "feastRed" : "feastWhite") : m.colorWhy;
    if (load("colourSaid", "") !== state.reg + ":" + why + ":" + m.color)
      setTimeout(function () { if (state.view === "home" && !(document.querySelector(".cr-bubble") && !document.querySelector(".cr-bubble").hidden)) colourTalk(curDN(), true); }, 1600);
  }
  $("#prayNow").addEventListener("click", function () { var o = state.pick || autoOffice(); state.pick = null; showView("office", o); });
  $("#todayCard").addEventListener("click", function (e) {
    if (e.target.closest("#todayOrn, .today-card__m span")) { colourTalk(curDN()); return; }   // the roundel and the tags: Cranmer explains the colour
    state.dn = curDN(); openCalendar();
  });
  $("#homeStreak").addEventListener("click", function () { var o = $("#streakMore").hidden; $("#streakMore").hidden = !o; this.setAttribute("aria-expanded", o); });
  $("#homeGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-office]"); if (!b) return;
    state.pick = b.dataset.office; renderHome();
    var k = { morning: "pickMorning", midday: "pickMidday", evening: "pickEvening", compline: "pickCompline" }[state.pick];
    if (typeof GD_CRANMER !== "undefined") GD_CRANMER.react(k);
    var go2 = $("#prayNow"); go2.classList.remove("is-nudge"); void go2.offsetWidth; go2.classList.add("is-nudge");
  });
  $("#homeGrid").addEventListener("dblclick", function (e) { var b = e.target.closest("[data-office]"); if (b) { state.pick = null; showView("office", b.dataset.office); } });

  /* ---------- prayer map ---------- */
  var mapZoom = 1;
  function drawMap() {
    if (typeof GD_MAP === "undefined" || $("#mapBox").hidden) return;
    var city = load("city", null), people = GD_MAP.people(), sharing = GD_MAP.sharing();
    $("#mapFrame").innerHTML = GD_MAP.svg(people, city, mapZoom);
    var n = people.length + (sharing ? 1 : 0), on = GD_MAP.online();
    $("#mapCount").textContent = on === false ? "Çevrimiçi bilgiye şu an ulaşılamıyor; haritada yalnız siz görünüyorsunuz."
      : on === null ? "Dua edenler aranıyor…"
      : n <= 1 ? (sharing ? "Şu anda dua eden olarak haritada siz varsınız. Başkaları uygulamayı açtığında burada görünecek." : "Şu anda haritada kimse görünmüyor.")
      : "Şu anda " + n + " kişi dua ediyor" + (sharing ? " (siz de dahil)" : "") + ".";
    var by = {}; people.forEach(function (p) { by[p.n] = (by[p.n] || 0) + 1; });
    var top = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }).slice(0, 8);
    $("#mapCities").textContent = top.length ? "Dua edilen yerler: " + top.map(function (c) { return c + (by[c] > 1 ? " (" + by[c] + ")" : ""); }).join(", ") : "";
    $("#mapShare").checked = sharing;
    $("#mapZoom").textContent = mapZoom > 1 ? "Bütün dünya" : "Yakınlaştır";
  }
  function presence() {
    if (typeof GD_MAP === "undefined") return;
    var city = load("city", null);
    GD_MAP.setMe(city, city && load("share", true));
    // Announce while the app is open (any page); read the others only while the map is on screen.
    if (city && load("share", true)) GD_MAP.start(); else if (state.view === "home" && city) GD_MAP.start(); else GD_MAP.stop();
  }
  if (typeof GD_MAP !== "undefined") GD_MAP.onChange(function () { if (state.view === "home") drawMap(); });
  function chooseCity(c) {
    save("city", { name: c.name, cc: c.cc, lat: c.lat, lon: c.lon }); save("share", true);
    $("#cityInput").value = ""; $("#citySug").hidden = true;
    render(); presence();
    setTimeout(function () { var b = $("#mapBox"); if (b && b.scrollIntoView) b.scrollIntoView({ behavior: "smooth", block: "start" }); guide("map"); }, 200);
  }
  var sugList = [];
  $("#cityInput").addEventListener("input", function () {
    sugList = GD_MAP.search(this.value);
    var ul = $("#citySug");
    ul.innerHTML = sugList.map(function (c, i) { return '<li role="option"><button type="button" data-i="' + i + '"><b>' + esc(c.name) + "</b>" + (c.other ? " (" + esc(c.other) + ")" : "") + "<small>" + esc(c.country) + "</small></button></li>"; }).join("") ||
      (this.value.trim().length >= 2 ? '<li class="empty">Bulunamadı. Yakındaki büyük bir şehri deneyin.</li>' : "");
    ul.hidden = !ul.innerHTML;
  });
  $("#cityInput").addEventListener("keydown", function (e) { if (e.key === "Enter" && sugList.length) { e.preventDefault(); chooseCity(sugList[0]); } });
  $("#citySug").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) chooseCity(sugList[+b.dataset.i]); });
  $("#askLater").addEventListener("click", function () { save("askLater", dayKey()); render(); });
  $("#mapZoom").addEventListener("click", function () { mapZoom = mapZoom > 1 ? 1 : 3; drawMap(); });
  function askCity() { save("askLater", ""); var c = load("city", null); showView("home"); $("#mapAsk").hidden = false; if (c) $("#cityInput").value = c.name; setTimeout(function () { $("#mapAsk").scrollIntoView({ block: "center" }); $("#cityInput").focus(); }, 50); }
  $("#mapCity").addEventListener("click", askCity);
  $("#mapShare").addEventListener("change", function () { save("share", this.checked); presence(); drawMap(); });

  /* ---------- chant view: the sung parts with their notes, everything else as usual ---------- */
  GD_CHANT_SETTINGS();
  function GD_CHANT_SETTINGS() { if (typeof GD_CHANT !== "undefined") GD_CHANT.setSettings(load("chant", {})); }
  function setChant(on) {
    state.chant = on; render();
    if (on) { guide("chant"); var first = $("#office .ch-block"); if (first && first.getBoundingClientRect().top > window.innerHeight) first.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }
  $("#chantBtn").addEventListener("click", function () { setChant(!state.chant); });
  $("#office").addEventListener("click", function (e) {
    if (typeof GD_CHANT === "undefined") return;
    if (GD_CHANT.onClick(e, $("#office"))) return;
    var pb = e.target.closest("[data-ch-pitch]");
    if (pb) { var c = GD_CHANT.settings, v = Math.max(-9, Math.min(7, c.pitch + (+pb.dataset.chPitch))); GD_CHANT.setSettings({ pitch: v }); save("chant", GD_CHANT.settings); pb.parentNode.querySelector("b").textContent = (v > 0 ? "+" : "") + v; }
  });
  $("#office").addEventListener("input", function (e) {
    var k = e.target.dataset && e.target.dataset.ch; if (!k || typeof GD_CHANT === "undefined") return;
    var o = {}; o[k] = e.target.value; GD_CHANT.setSettings(o); save("chant", GD_CHANT.settings);
  });
  if (typeof ResizeObserver !== "undefined") { var chW = 0; new ResizeObserver(function (en) { var w = Math.round(en[0].contentRect.width); if (chanting && w !== chW && typeof GD_CHANT !== "undefined") GD_CHANT.redraw($("#office")); chW = w; }).observe($("#office")); }

  /* ---------- settings for home, map and guide ---------- */
  $("#optHomeStart").addEventListener("change", function () { save("homeStart", this.checked); });
  $("#optShare").addEventListener("change", function () { save("share", this.checked); presence(); render(); });
  $("#optCityChange").addEventListener("click", function () { hide("#displaySheet"); askCity(); });
  $("#optCityClear").addEventListener("click", function () { save("city", null); save("share", false); GD_MAP.stop(); GD_MAP.setMe(null, false); render(); });
  $("#optCranmer").addEventListener("change", function () { GD_CRANMER.setEnabled(this.checked); if (this.checked) GD_CRANMER.say("Yeniden buradayım! Bir şey sormak istersen bana dokun."); });
  $("#optTips").addEventListener("click", function () { GD_CRANMER.resetTips(); if (!GD_CRANMER.isEnabled()) { GD_CRANMER.setEnabled(true); } settingsUI(); hide("#displaySheet"); GD_CRANMER.tip(state.view === "home" ? "home" : "office"); });
  if (typeof GD_CRANMER !== "undefined") { GD_CRANMER.init(); GD_CRANMER.onDisable = function () { settingsUI(); toast("Rehber kapatıldı. İsterseniz Ayarlar’dan yeniden açabilirsiniz.", 5000); }; }

  /* ---------- the guide explains what you tap, and reacts to what you do ---------- */
  function cr(k, t) { if (typeof GD_CRANMER !== "undefined") return GD_CRANMER.react(k, t); return false; }
  if (typeof GD_CRANMER !== "undefined") GD_CRANMER.where = function () {
    var open = $$(".sheet").filter(function (x) { return !x.hidden; })[0];
    if (open) return open.id === "calendarSheet" ? "calendar" : "settings";
    if (state.view === "home") return "home";
    if (state.chant) return "chant";
    return state.devotion === "rosary" ? "rosary" : state.devotion ? "devotion" : "office";
  };
  if (typeof GD_CRANMER !== "undefined") GD_CRANMER.canIdle = function () { return state.view === "home" || (state.view === "office" && window.scrollY < 150 && !state.chant); };
  $("#officeView").addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || state.editing || t.closest("a, button, input, select, label")) return;
    var sel = window.getSelection && window.getSelection(); if (sel && !sel.isCollapsed) return;   // selecting text to copy
    var h = t.closest(".sec-h"), key;
    if (h) { var tt = $(".sec-h__t", h) || h; key = secKey[tt.textContent.trim()]; var rp = typeof GD_REHBER !== "undefined" && GD_REHBER.prayers[key];
      if (key && (rp || GD_CRANMER.PARTS[key])) { cr("part:" + key, rp || GD_CRANMER.PARTS[key]); return; } }
    var h3 = t.closest(".book h3"); if (h3) { var pk = namedPrayer(h3.textContent.trim()); if (pk && GD_REHBER.prayers[pk]) { cr("prayer:" + pk, GD_REHBER.prayers[pk]); return; } }
    if (t.closest(".sources")) { cr("importBible", GD_CRANMER.TIPS.importBible); return; }
    if (t.closest(".dropcap")) { cr("dropcap"); return; }
    if (t.closest(".rubric")) { cr("rubric"); return; }
    if (t.closest(".row.people") || t.closest(".people")) { cr("people"); return; }
    if (t.closest(".row")) { cr("leader"); return; }
    if (t.closest(".antiphon")) { cr("antiphon"); return; }
    if (t.closest(".verses")) { cr("verses"); return; }
    if (t.closest(".office-title__feast, .office-title__meta, .office-title__comm")) { dayTalk(state.dn); return; }
    if (t.closest(".office-title__name") && state.devotion) { var bd = GD_DEVOTIONS.build(state.devotion, state.reg, state.dn, devOpts()); cr("dev:" + bd.real, GD_REHBER.devotions[bd.real]); return; }
    if (t.closest(".office-tabs")) { cr("tabs"); return; }
    if (t.closest(".day-line")) { cr("dayline"); return; }
    if (t.closest(".book h3, .book h5")) { cr("title"); return; }
    if (t.closest(".book p, .book .lines")) { cr("prayer"); return; }
  });
  $$("#themeSeg button").forEach(function (b) { b.addEventListener("click", function () { cr({ dark: "themeDark", sepia: "themeSepia", light: "themeLight" }[b.dataset.theme]); }); });
  $("#sizeUp").addEventListener("click", function () { cr("sizeUp"); });
  $$(".reg button").forEach(function (b) { b.addEventListener("click", function () { cr(b.dataset.reg === "traditional" ? "regTraditional" : "regModern"); }); });
  $("#openFind").addEventListener("click", function () { cr("search"); });
  $("#openUpload").addEventListener("click", function () { setTimeout(function () { cr("upload", GD_CRANMER.TIPS.upload); }, 200); });
  if (typeof GD_MAP !== "undefined") GD_MAP.onChange(function () { if (state.view === "home" && GD_MAP.people().length) cr("others"); });
  function bibleHint() { if (state.view === "office" && !sourcesFor(null).length) setTimeout(function () { guide("importBible"); }, 600); }


  /*EDIT*/
  if (EDIT && $("#ghTokenSave")) {
    $("#ghTokenSave").addEventListener("click", function () {
      var v = $("#ghToken").value.trim(); if (!v) return;
      try { localStorage.setItem("gd3.ghToken", v); } catch (e) { }
      $("#ghToken").value = ""; $("#ghTokenMsg").textContent = "Denetleniyor…";
      GD_UPDATES.checkDevTexts(updHooks, false);
      GD_UPDATES.checkDev(updHooks, true).then(function (d) {
        $("#ghTokenMsg").textContent = d.dev === "badtoken" ? "Anahtar çalışmadı: izinleri denetleyin (gunluk-dua-gelistirici ve turkanglikan.github.io · Contents: Read and write)." : d.dev === "offline" ? "Anahtar kaydedildi; şu an depoya ulaşılamadı." :
          "Anahtar kaydedildi. Son geliştirici sürümü: " + d.latest + (d.dev === "newer" ? " — yeni!" : " (güncelsiniz).");
        updInfo(); tokenPerms();
      });
    });
    function tokenPerms() {
      var box = $("#ghPerm"); if (!box) return;
      if (!GD_GITHUB.token()) { box.innerHTML = '<span class="gh-perm__i is-no">Anahtar yok</span>'; return; }
      box.innerHTML = '<span class="gh-perm__i">Denetleniyor…</span>';
      GD_GITHUB.check().then(function (p) {
        box.innerHTML = '<span class="gh-perm__i ' + (p.dev ? "is-ok" : "is-no") + '">' + (p.dev ? "✓" : "✗") + " Geliştirici deposuna gönderebilir</span>" +
          '<span class="gh-perm__i ' + (p.pub ? "is-ok" : "is-no") + '">' + (p.pub ? "✓" : "✗") + " Herkese yayımlayabilir</span>";
      }).catch(function (e) { box.innerHTML = '<span class="gh-perm__i is-no">' + esc(e.message) + "</span>"; });
    }
    window.gdTokenPerms = tokenPerms;
    $("#ghTokenClear").addEventListener("click", function () { try { localStorage.removeItem("gd3.ghToken"); } catch (e) { } $("#ghTokenMsg").textContent = "Anahtar silindi."; updInfo(); tokenPerms(); });
  }
  /*/EDIT*/

  /* ---------- Özel Dualar ve İbadetler (devotions) ---------- */
  function devOpts() {
    return { marian: GD_DEVOTIONS.opt("marian", true), rite1979: GD_DEVOTIONS.opt("rite1979", false), name: state.devName, raw: state.editing,
      part: state.devPart || familyPart(), day: state.devDay, psalm: state.devPsalm, set: GD_DEVOTIONS.opt("set", "jesus"),
      mysteries: GD_DEVOTIONS.opt("mysteries", false), mystSet: state.mystSet };
  }
  function devSet(k, v) { try { localStorage.setItem("gd3.dev." + k, JSON.stringify(v)); } catch (e) { } }
  function familyPart() { var h = new Date().getHours(); return h < 11 ? "morning" : h < 16 ? "noon" : h < 20 ? "evening" : "night"; }
  function openDevotion(id) {
    state.devotion = id; state.view = "office"; state.chant = false; state.dn = curDN(); state.rosPos = 0;
    state.devPart = null; state.devDay = null; state.devPsalm = null;
    if (typeof GD_CRANMER !== "undefined") GD_CRANMER.clearQueue();
    render(); window.scrollTo(0, 0); startPrayTimer(); presence();
    var bd = GD_DEVOTIONS.build(id, state.reg, state.dn, devOpts());
    if (typeof GD_REHBER !== "undefined") cr("dev:" + bd.real, GD_REHBER.devotions[bd.real]);
  }
  function devList() {
    var D = GD_TEXTS[state.reg].devotions;
    $("#devTitle").textContent = D.title; $("#devSub").textContent = D.sub;
    if (!$("#devIcon").innerHTML) $("#devIcon").innerHTML = GD_ORN.svg("book", "orn");
    $("#devListIn").innerHTML = GD_DEVOTIONS.list(state.reg, curDN()).map(function (d) {
      return '<button type="button" class="dev-item" data-dev="' + d.id + '">' + GD_ORN.svg(d.icon, "orn") + '<span class="dev-item__txt"><span class="dev-item__t">' + esc(d.name) +
        '</span><span class="dev-item__h">' + esc(d.hint) + (d.note ? ' · <b>' + esc(d.note) + "</b>" : "") + "</span></span></button>";
    }).join("");
    $(".dev-wrap").classList.toggle("is-open", state.devOpen); $("#devToggle").setAttribute("aria-expanded", String(state.devOpen));
  }
  $("#devToggle").addEventListener("click", function () { state.devOpen = !state.devOpen; devList(); });
  $("#devListIn").addEventListener("click", function (e) { var b = e.target.closest("[data-dev]"); if (b) openDevotion(b.dataset.dev); });

  function chk(id, on, label) { return '<label class="dev-check"><input type="checkbox" id="' + id + '"' + (on ? " checked" : "") + "> " + esc(label) + "</label>"; }
  function devControls(built) {
    var D = GD_TEXTS[state.reg].devotions, id = state.devotion, o = "", note = D.when && D.when[id];
    if (id === "departed") {
      o += '<label class="dev-field"><span>' + esc(D.nameLabel) + '</span><input type="text" id="devName" maxlength="40" placeholder="' + esc(D.namePlaceholder) + '" value="' + esc(state.devName) + '"></label>';
      if (state.reg === "traditional") o += chk("devRite", GD_DEVOTIONS.opt("rite1979", false), D.form1979);
    }
    if (id === "angelus" || id === "rosary") o += chk("devMarian", GD_DEVOTIONS.opt("marian", true), D.marian);
    if (id === "family") { var F = D.family, cur = state.devPart || familyPart();
      o += '<div class="dev-seg" role="group">' + ["morning", "noon", "evening", "night"].map(function (p) { return '<button type="button" data-part="' + p + '" aria-pressed="' + (p === cur) + '">' + esc(F.parts[p]) + "</button>"; }).join("") + "</div>"; }
    if (id === "psalter") { var X = D.psalter, day = state.devDay || GD_DEVOTIONS.psalterDay(null, state.dn);
      o += '<div class="dev-days" role="group" aria-label="' + esc(X.pick) + '"><span class="dev-days__l">' + esc(X.pick) + "</span>";
      for (var i = 1; i <= 30; i++) o += '<button type="button" data-day="' + i + '" aria-pressed="' + (!state.devPsalm && i === day) + '">' + i + "</button>";
      o += '</div><form class="dev-one" id="devOne"><label>' + esc(X.one) + ' <input type="number" id="devPsalm" min="1" max="150" inputmode="numeric" value="' + (state.devPsalm || "") + '"></label><button type="submit" class="btn small">' + esc(X.go) + "</button></form>"; }
    if (id === "rosary") { var Rz = D.rosary, set = GD_DEVOTIONS.opt("set", "jesus"), mar = GD_DEVOTIONS.opt("marian", true);
      o += '<div class="dev-seg dev-seg--sets" role="group">' + Object.keys(Rz.sets).filter(function (k) { return !Rz.sets[k].marian || mar; }).map(function (k) {
        return '<button type="button" data-set="' + k + '" aria-pressed="' + (k === set || (Rz.sets[set] && Rz.sets[set].marian && !mar && k === "jesus")) + '">' + esc(Rz.sets[k].name) + "</button>"; }).join("") + "</div>";
      var rb = built.blocks[0] || {}, MY = Rz.mysteries;
      if (MY && (rb.set === "hail" || rb.set === "seasonal")) {
        o += chk("devMyst", GD_DEVOTIONS.opt("mysteries", false), MY.label) + '<p class="dev-note">' + esc(MY.hint) + "</p>";
        if (rb.mysteries && rb.set === "hail") { var today = GD_DEVOTIONS.marianOfDay(state.dn);
          o += '<div class="dev-seg dev-seg--sets" role="group" aria-label="' + esc(MY.pick) + '">' + Object.keys(MY.marian).map(function (k) {
            return '<button type="button" data-mset="' + k + '" aria-pressed="' + (k === rb.mystSet) + '"' + (k === today ? ' title="' + esc(MY.today) + '"' : "") + ">" + esc(MY.marian[k].name) + (k === today ? " ·" : "") + "</button>"; }).join("") + "</div>"; }
      } }
    if (note) o += '<p class="dev-note">' + esc(note) + "</p>";
    return o;
  }
  var nameT = null;
  $("#devControls").addEventListener("input", function (e) {
    if (e.target.id === "devName") { state.devName = e.target.value; clearTimeout(nameT); nameT = setTimeout(function () { renderKeepFocus("#devName"); }, 350); }
  });
  function renderKeepFocus(sel) { var el = $(sel), pos = el ? el.selectionStart : 0; render(); var n = $(sel); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } }
  $("#devControls").addEventListener("change", function (e) {
    if (e.target.id === "devRite") { devSet("rite1979", e.target.checked); render(); }
    if (e.target.id === "devMarian") { devSet("marian", e.target.checked); state.rosPos = 0; render(); }
    if (e.target.id === "devMyst") { devSet("mysteries", e.target.checked); state.rosPos = 0; render(); }
  });
  $("#devControls").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.part) { state.devPart = b.dataset.part; render(); }
    if (b.dataset.day) { state.devDay = +b.dataset.day; state.devPsalm = null; render(); }
    if (b.dataset.set) { devSet("set", b.dataset.set); state.rosPos = 0; render(); }
    if (b.dataset.mset) { state.mystSet = b.dataset.mset; state.rosPos = 0; render(); }
  });
  $("#devControls").addEventListener("submit", function (e) {
    e.preventDefault(); var n = parseInt($("#devPsalm").value, 10);
    if (n >= 1 && n <= 150) { state.devPsalm = n; render(); }
  });

  /* ---------- Anglican rosary: bead diagram and stepping ---------- */
  function rosarySet() { var Rz = GD_TEXTS[state.reg].devotions.rosary, k = GD_DEVOTIONS.opt("set", "jesus"); if (!Rz.sets[k] || (Rz.sets[k].marian && !GD_DEVOTIONS.opt("marian", true))) k = "jesus"; return Rz.sets[k]; }
  function rosarySeq() {
    var q = [{ k: "cross" }, { k: "invitatory" }];
    for (var r = 1; r <= 3; r++) for (var g = 0; g < 4; g++) { q.push({ k: "cruciform", g: g, r: r }); for (var i = 1; i <= 7; i++) q.push({ k: "week", g: g, i: i, r: r }); }
    q.push({ k: "cruciform", g: 0, r: 3, last: true }, { k: "invitatory", last: true }, { k: "cross", last: true });
    return q;
  }
  function rosaryText(step, set, season) {
    var Rz = GD_TEXTS[state.reg].devotions.rosary;
    if (step.k === "cross") return ov(step.last ? Rz.end : set.cross);
    if (step.k === "invitatory") return ov(set.invitatory);
    if (step.k === "cruciform") return ov(set.cruciform);
    if (set.weekList) return ov(set.weekList[step.i - 1]);
    if (set.weeks) return ov(set.weeks[season] || set.weeks.ordinary);
    return ov(set.week);
  }
  function beadPos(k) { var a = (90 + 11.25 * (k + 0.5)) * Math.PI / 180; return { x: 150 + 108 * Math.cos(a), y: 140 + 108 * Math.sin(a) }; }
  function rosarySVG() {
    var s = '<svg class="ros-svg" viewBox="0 0 300 350" role="img" aria-label="Tesbih"><circle cx="150" cy="140" r="108" class="ros-cord"/><path d="M150 248V318" class="ros-cord"/>';
    for (var k = 0; k < 32; k++) { var p = beadPos(k), cru = k % 8 === 0;
      s += '<circle data-b="' + (cru ? "c" + (k / 8) : "w" + Math.floor(k / 8) + "-" + (k % 8)) + '" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (cru ? 10.5 : 7.2) + '" class="ros-bead ' + (cru ? "ros-cru" : "ros-week") + '"/>'; }
    s += '<circle data-b="inv" cx="150" cy="272" r="9.5" class="ros-bead ros-inv"/>';
    s += '<g data-b="cross" class="ros-bead ros-cross"><path d="M144 290h12v14h12v12h-12v26h-12v-26h-12v-12h12z"/></g></svg>';
    return s;
  }
  function beadId(step) { return step.k === "cross" ? "cross" : step.k === "invitatory" ? "inv" : step.k === "cruciform" ? "c" + step.g : "w" + step.g + "-" + step.i; }
  function mini(cls, r) { return '<svg viewBox="0 0 28 28" class="ros-mini"><circle cx="14" cy="14" r="' + r + '" class="ros-bead ' + cls + '"/></svg>'; }
  var rosB = {};
  function ov(t) { var o = overrides[state.reg] || {}; return t && Object.prototype.hasOwnProperty.call(o, t) ? o[t] : t; }
  /* Edit mode: every prayer of every rosary set (and the mysteries) listed as editable lines. */
  function rosaryEditList(Rz) {
    var h = '<section class="ros-edit"><h3>Tesbih metinleri (düzenleme)</h3>';
    Object.keys(Rz.sets).forEach(function (k) { var S = Rz.sets[k];
      h += el("h4", "", S.name);
      ["cross", "invitatory", "cruciform", "week"].forEach(function (f) { if (S[f]) h += el("p", "ros-edit__line", S[f]); });
      (S.weekList || []).forEach(function (t) { h += el("p", "ros-edit__line", t); });
      if (S.weeks) Object.keys(S.weeks).forEach(function (w) { h += el("p", "ros-edit__line", S.weeks[w]); });
    });
    h += el("h4", "", Rz.endTitle) + el("p", "ros-edit__line", Rz.end);
    var MY = Rz.mysteries;
    if (MY) {
      h += el("h4", "", MY.label) + el("p", "ros-edit__line", MY.hint);
      Object.keys(MY.marian).forEach(function (k) { var M = MY.marian[k]; h += el("h4", "", M.name);
        M.list.forEach(function (x) { h += el("p", "ros-edit__t", x.title) + el("p", "ros-edit__line", x.line); }); });
      var SN = { advent: "Advent", christmas: "Noel", epiphany: "Epifani", pre: "Perhizden önceki haftalar", lent: "Büyük Perhiz", holyweek: "Kutsal Hafta", easter: "Paskalya", pentecost: "Pentekost", ordinary: "Olağan dönem" };
      Object.keys(MY.seasons).forEach(function (k) { h += "<h4>" + esc(SN[k] || k) + "</h4>";
        MY.seasons[k].forEach(function (x) { h += el("p", "ros-edit__t", x.title) + el("p", "ros-edit__line", x.line); }); });
    }
    return h + "</section>";
  }
  function rosaryHTML(b, T) {
    var Rz = T.devotions.rosary; rosB = b;
    var parts = '<div class="ros-parts"><h3>' + esc(Rz.partsTitle) + "</h3><ul>" +
      '<li><svg viewBox="0 0 28 28" class="ros-mini"><g class="ros-bead ros-cross"><path d="M11 3h6v6h6v5h-6v11h-6V14H5V9h6z"/></g></svg>' + el("span", "", Rz.parts.cross) + "</li>" +
      "<li>" + mini("ros-inv", 8) + el("span", "", Rz.parts.invitatory) + "</li><li>" + mini("ros-cru", 9.5) + el("span", "", Rz.parts.cruciform) + "</li><li>" + mini("ros-week", 6.5) + el("span", "", Rz.parts.week) + "</li></ul>" +
      "<ol>" + Rz.how.map(function (h) { return el("li", "", h); }).join("") + "</ol></div>";
    return el("p", "rubric", Rz.intro) + '<div class="rosary" id="rosary"><div class="ros-stage">' + rosarySVG() + '</div><div class="ros-panel"><div class="ros-myst" id="rosMyst" hidden></div><p class="ros-where" id="rosWhere"></p><p class="ros-text" id="rosText"></p>' +
      '<div class="ros-btns"><button type="button" class="btn ghost small" data-ros="back">' + esc(Rz.back) + '</button><button type="button" class="btn" data-ros="next">' + esc(Rz.next) + '</button><button type="button" class="btn ghost small" data-ros="reset">' + esc(Rz.reset) + "</button></div></div></div>" + parts + (state.editing ? rosaryEditList(Rz) : "");
  }
  function rosaryUpdate() {
    var box = $("#rosary"); if (!box) return;
    var Rz = GD_TEXTS[state.reg].devotions.rosary, q = rosarySeq(), pos = Math.max(0, Math.min(state.rosPos, q.length)), set = rosarySet(), se = GD_DEVOTIONS.season(state.reg, state.dn);
    $$(".ros-bead", box).forEach(function (n) { n.classList.remove("is-cur", "is-done"); });
    var my = $("#rosMyst"); my.hidden = true; my.innerHTML = "";
    if (pos >= q.length) { $("#rosWhere").textContent = ""; $("#rosText").textContent = Rz.done; return; }
    var step = q[pos], cur = $('[data-b="' + beadId(step) + '"]', box); if (cur) cur.classList.add("is-cur");
    // beads already prayed in this round
    for (var j = 0; j < pos; j++) { var sj = q[j]; if (sj.r === step.r && sj.k !== "cross" && sj.k !== "invitatory") { var dn = $('[data-b="' + beadId(sj) + '"]', box); if (dn && dn !== cur) dn.classList.add("is-done"); } }
    $("#rosWhere").textContent = (step.r ? Rz.round + " " + step.r + Rz.of + "3 · " : "") + Rz.beadNames[step.k] + (step.k === "week" ? " " + step.i + Rz.of + "7" : "");
    $("#rosText").textContent = rosaryText(step, set, se);
    // Mysteries: one scene on each cruciform bead (the Marian fifth on the closing one); the week's collect on the invitatory.
    var MY = Rz.mysteries, list = null, x = null, n = -1;
    if (rosB.mysteries && MY) {
      if (rosB.set === "hail") list = MY.marian[rosB.mystSet] && MY.marian[rosB.mystSet].list;
      else if (rosB.set === "seasonal") list = MY.seasons[rosB.season] || MY.seasons.ordinary;
      if (step.k === "cruciform") { n = step.last ? (rosB.set === "hail" ? 4 : -1) : step.g; x = list && list[n]; }
      if (x) { var lbl = GD_SCRIPTURE.label(x.ref, state.reg);
        my.innerHTML = '<span class="ros-myst__k">' + esc(MY.ordinals[n]) + (rosB.set === "hail" ? " · " + esc(ov(MY.marian[rosB.mystSet].name)) : "") + "</span><b>" + esc(ov(x.title)) + "</b>" +
          '<span class="ros-myst__ref">' + esc(MY.read) + ": " + refLink(x.ref, lbl) + "</span><i>" + esc(ov(x.line)) + "</i>";
        my.hidden = false; }
      else if (step.k === "invitatory" && !step.last && rosB.set === "seasonal" && rosB.collect) {
        my.innerHTML = '<span class="ros-myst__k">' + esc(MY.collectTitle) + "</span><i>" + esc(ov(rosB.collect)) + "</i>"; my.hidden = false; }
    }
  }
  $("#office").addEventListener("click", function (e) {
    if (state.devotion !== "rosary" || state.editing) return;
    var b = e.target.closest("[data-ros]"), onBeads = e.target.closest(".ros-stage"); if (!b && !onBeads) return;
    var n = rosarySeq().length, act = b ? b.dataset.ros : "next";
    state.rosPos = act === "back" ? Math.max(0, state.rosPos - 1) : act === "reset" ? 0 : Math.min(n, state.rosPos + 1);
    rosaryUpdate();
    if (state.rosPos >= n) markPrayed();
  });

  /* ---------- the guide: named prayers and the saints of the day ---------- */
  function namedPrayer(title) {
    var T = GD_TEXTS[state.reg], key = null;
    Object.keys(T.canticles || {}).forEach(function (k) { if (T.canticles[k].title === title) key = k; });
    if (key) return key;
    if (T.teDeum && T.teDeum.title === title) return "teDeum";
    if ((T.phos && T.phos.title === title) || (T.devotions.family.phos && T.devotions.family.phos.title === title)) return "phos";
    if (T.fixed) Object.keys(T.fixed).forEach(function (k) { if (T.fixed[k].title === title) key = k === "peaceEv" ? "peace" : k; });
    if (key) return key;
    if (/Altınağızlı/.test(title)) return "chrysostom";
    if (/Trisagion/.test(title)) return "trisagion";
    if (/Şükran|Şükür/.test(title)) return "thanksgiving";
    return null;
  }
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  /* Cranmer on the day box's colour. The reasons follow the calendars' own rules (see colorWhy in both office files), so they
     never contradict what he says about a saint: a lesser saint's day keeps the season's colour, a holy day brings its own. */
  var COLOUR_WHY = {
    advent: "Kutunun rengi mor, çünkü Advent'teyiz. Mor, Kral'ın gelişine hazırlanmanın ve tövbenin rengidir; umutla bekleme zamanı.",
    lent: "Kutunun rengi mor, çünkü Büyük Perhiz'deyiz. Mor tövbenin ve orucun rengidir; kırk gün boyunca kendimizi Paskalya'ya hazırlarız.",
    pre: "Kutunun rengi mor, çünkü Büyük Perhiz'e hazırlık haftalarındayız; tövbenin rengini şimdiden giyiyoruz.",
    christmas: "Kutu altın renginde, çünkü Noel dönemindeyiz ve bu dönemin rengi beyazdır. Beyaz ile altın sevincin ve ışığın renkleridir: Söz insan oldu, karanlıkta ışık parladı.",
    epiphanyDay: "Kutu altın renginde, çünkü Epifani bayramındayız ve bayramın rengi beyazdır: Mesih'in ışığı uluslara göründü. Bayram sevinci beyaz ve altınla kutlanır.",
    easter: "Kutu altın renginde, çünkü Paskalya dönemindeyiz ve bu dönemin rengi beyazdır. Beyaz ile altın boş mezarın, dirilişin ve sevincin renkleridir; elli gün boyunca onları giyeriz.",
    trinity: "Kutu altın renginde, çünkü Üçlü Birlik bayramındayız ve bayramın rengi beyazdır: Baba, Oğul ve Kutsal Ruh'u kutlarız. Böyle bir bayram beyazdan ve altından başka renk istemez.",
    pentecost: "Kutunun rengi kırmızı, çünkü Pentekost'tayız. Kutsal Ruh elçilerin üzerine alev dilleri gibi indi; kırmızı o ateşin rengidir.",
    holyweek: "Kutunun rengi kırmızı, çünkü Kutsal Hafta'dayız. Kırmızı Rab'bin tutkusunun ve bizim için dökülen kanının rengidir.",
    goodfriday: "Kutunun rengi siyah, çünkü bugün Kutsal Cuma: Rab'bin ölümünün yasını tutarız. Kilise bu gün süslerini çıkarır.",
    ordinary: "Kutunun rengi yeşil, çünkü büyük bayramların dışındaki haftalardayız. Yeşil büyümenin rengidir: sabırla, gün gün imanda büyüme zamanı.",
    cross: "Kutunun rengi kırmızı, çünkü bugün Kutsal Haç günü: Rab'bin haç üzerinde bizim için döktüğü kanı anarız.",
    feastRed: "Kutunun rengi kırmızı, çünkü bugün bir bayram: %s. Kilise elçilerin, müjde yazarlarının ve şehitlerin bayramlarının çoğunu kırmızıyla kutlar: kırmızı, Mesih için dökülen kanın ve müjdeyi dünyaya taşıyan Kutsal Ruh ateşinin rengidir.",
    feastWhite: "Kutu altın renginde, çünkü bugün bir bayram: %s. Bayram günlerinde dönemin rengi bir günlüğüne kenara bırakılır ve beyaz giyilir; beyaz ile altın sevincin ve Rab'bin ışığının renkleridir."
  };
  function colourTalk(dn, auto) {
    var m = OFFICE[state.reg].meta(dn), why = m.colorWhy || "ordinary", key = why === "feast" ? (m.color === "red" ? "feastRed" : "feastWhite") : why;
    var t = (COLOUR_WHY[key] || "").replace("%s", shortTitle(m.title));
    if (m.color === "white" || m.color === "gold") t += " Kilise büyük bayramlarda beyazın yerine altın da giyer; vitrayda beyaz günleri bu yüzden altın camla gösteriyorum.";
    if (!t) return false;
    if (m.commemoration && why !== "feast" && why !== "cross")
      t += " Bugün ayrıca " + m.commemoration + " anılıyor; ama küçük anmalar dönemin rengini değiştirmez. Azizi merak edersen duayı açınca başlıktaki gün adına dokun, anlatayım.";
    if (auto) save("colourSaid", state.reg + ":" + key + ":" + m.color);
    return cr("colour:" + state.reg + dn + (auto ? ":auto" : ""), t);
  }
  function dayTalk(dn) {
    if (typeof GD_REHBER === "undefined") return;
    var Rg = GD_REHBER, t = GD_CAL79.ymd(dn), md = t.m + "-" + t.d, mon = MON[t.m - 1] + " " + t.d, slug, extra = null;
    if (state.reg === "modern") { slug = Rg.keys.M[mon]; extra = Rg.keys.M[md]; if (!slug) { slug = extra; extra = null; } }
    else slug = Rg.keys.T[md];
    var text = slug === "eve" ? Rg.eve : slug && Rg.saints[slug];
    if (text && extra && Rg.saints[extra]) text += " Bugün ayrıca anılan: " + Rg.saints[extra];
    if (!text) text = Rg.seasons[GD_DEVOTIONS.season(state.reg, dn)] || "";
    if (text) cr("day:" + state.reg + dn, text);
  }

  /* ---------- Bible links on Android phones in the browser: the YouVersion app if installed, otherwise the web page ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href*='bible.com/']"); if (!a || window.gdAndroid || window.gdDesktop) return;
    if (!/Android/i.test(navigator.userAgent)) return;   // iPhone/iPad open bible.com links in the app by themselves when it is installed
    e.preventDefault();
    var url = a.href, rest = url.replace(/^https?:\/\//, "");
    location.href = "intent://" + rest + "#Intent;scheme=https;package=com.sirma.mobile.bible.android;S.browser_fallback_url=" + encodeURIComponent(url) + ";end";
  });

  /* ---------- navigation and keys ---------- */
  function go(n) { state.dn = n; render(); window.scrollTo(0, 0); }
  $("#prevDay").addEventListener("click", function () { go(state.dn - 1); });
  $("#nextDay").addEventListener("click", function () { go(state.dn + 1); });
  $("#today").addEventListener("click", function () { setAppDay(null); go(todayDN()); });
  $("#home").addEventListener("click", function (e) { e.preventDefault(); showView("home"); });
  $("#goHome").addEventListener("click", function () { showView("home"); });
  $("#dateBtn").addEventListener("click", openCalendar);
  $("#openCalendar").addEventListener("click", openCalendar);
  $$(".office-tab").forEach(function (b) { b.addEventListener("click", function () { state.office = b.dataset.office; state.devotion = null; render(); startPrayTimer(); }); });
  $$(".reg button").forEach(function (b) { b.addEventListener("click", function () { state.reg = b.dataset.reg; save("reg", state.reg); render(); }); });
  document.addEventListener("keydown", function (e) {
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === "f" || e.key === "F")) { e.preventDefault(); openFind(); return; }
    if (e.key === "Escape") { $$(".sheet").forEach(function (s) { s.hidden = true; }); if (!$("#findbar").hidden) closeFind(); return; }
    var typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable;
    if (typing || mod || $$(".sheet").some(function (s) { return !s.hidden; })) return;
    if (state.view !== "office") return;
    if (e.key === "ArrowLeft") go(state.dn - 1);
    if (e.key === "ArrowRight") go(state.dn + 1);
  });

  // office tabs: the same stained-glass roundels as the office title
  $$(".office-tab").forEach(function (b) { var ic = $(".office-tab__icon", b); if (ic) ic.outerHTML = GD_ORN.svg(GD_ORN.office[b.dataset.office], "orn office-tab__icon"); });
  render();
  if (state.view === "home") { stopPrayTimer(); setTimeout(homeGuide, 800); } else startPrayTimer();
  presence();
  db.all().then(function (rows) { (rows || []).forEach(function (r) { library[r.id] = r; }); render(); }).catch(function () { });
  if ("serviceWorker" in navigator && !window.gdDesktop && !window.gdAndroid && (location.protocol === "https:" || location.hostname === "localhost")) { try { navigator.serviceWorker.register("sw.js").catch(function () { }); } catch (e) { } }
})();
