(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var OFFICE = { modern: GD_OFFICE_M, traditional: GD_OFFICE_T };
  var BOOK = { modern: "Ortak Dua Kitabı · 1979", traditional: "Ortak Dua Kitabı · 1662" };
  var CALBOOK = { modern: "1979 Ortak Dua Kitabı takvimi", traditional: "1662 Ortak Dua Kitabı takvimi" };
  var SOURCE = {
    modern: "Kaynak: Book of Common Prayer (1979, kamu malı) — sabah, öğle, akşam ve gece duası ile takvim ve okuma çizelgesi. Türkçe metin KKDEU'nun dilini izler.",
    traditional: "Kaynak: sabah ve akşam duası, takvim ve okuma çizelgesi Book of Common Prayer (1662); öğle ve gece duası Book of Common Prayer (1979). Türkçe metin 1941 Kitabı Mukaddes'in dilini izler; deuterokanonik okumalar Ali Ufkî Bey tercümesinden."
  };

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
  function autoOffice() { var h = new Date().getHours(); return h >= 4 && h < 11 ? "morning" : h >= 11 && h < 15 ? "midday" : h >= 15 && h < 20 ? "evening" : "compline"; }
  var state = {
    dn: todayDN(), office: autoOffice(), reg: load("reg", "traditional"), theme: load("theme", "light"), size: load("size", 21),
    rubrics: load("rubrics", "black"), twoEvening: load("twoEvening", true), roles: load("roles", { modern: "", traditional: "", deutero: "" }), editing: false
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
  function row(label, text, people) {
    return '<div class="row' + (people ? " people" : "") + '"><span class="left">' + esc(label) + "</span>" + el("span", "right", text) + "</div>";
  }
  function sourcesFor(book) {
    var lib = function (id) { return id && library[id] ? library[id] : null; };
    if (state.reg === "modern") return [lib(state.roles.modern)].filter(Boolean);
    if (book && book.deutero) return [lib(state.roles.deutero), lib(state.roles.traditional)].filter(Boolean);
    return [lib(state.roles.traditional)].filter(Boolean);
  }
  function lookup(ref) {
    var parts = GD_SCRIPTURE.parseAll(ref), all = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], got = null, src = sourcesFor(p.book);
      if (!p.book) return null;
      for (var j = 0; j < src.length && !got; j++) got = GD_SCRIPTURE.lookupPart(p, src[j]);
      if (!got) return null;
      all = all.concat(got);
    }
    return all.length ? all : null;
  }
  /* A psalm or canticle given as one block: break it into half-lines where a new line begins with a capital,
     as the 1941 psalter prints them ("…edelim; Kurtuluşumuz kayasına…"). */
  function splitPoetry(text) {
    return text.split(/(?<=[;:,.!?])\s+(?=[A-ZÇĞİÖŞÜÂÎÛ"“])/).filter(function (x) { return x.trim(); });
  }
  /* A Bible reference as a quiet link to the text (bible.com, or the Ali Ufkî PDF); opens outside the app. */
  function refLink(ref, text) {
    var l = GD_SCRIPTURE.links(ref, state.reg)[0];
    if (!l || state.editing) return esc(text);
    return '<a class="ref" href="' + esc(l.url) + '" target="_blank" rel="noopener" title="' + esc(l.label) + ' — metni aç">' + esc(text) + "</a>";
  }
  function scripture(b, T) {
    var S = GD_SCRIPTURE, reg = state.reg, lbl = S.label(b.ref, reg), parts = S.parseAll(b.ref), verses = lookup(b.ref);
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
    } else if (reg === "traditional" && parts.some(function (p) { return p.book && p.book.deutero; })) {
      h += el("p", "rubric", T.rub.deuteroMissing.replace("{bible}", T.bibleLabel));
    }
    if (b.alt) h += '<p class="rubric">' + esc(T.rub.altReading) + " " + refLink(b.alt, S.label(b.alt, reg)) + "</p>";
    return h + "</section>";
  }
  function block(b, T) {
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
      case "prayer": return (b.title ? el("h3", "", b.title) : "") + (b.note ? el("p", "note", b.note) : "") + (b.text.length >= 90 ? elDrop("p", "", b.text) : el("p", "", b.text));
      case "antiphon": return '<p class="antiphon"><span class="tag">' + esc(T.rub.antiphon || "Nakarat") + "</span>" + el("span", "", b.text) + "</p>";
      case "scripture": return scripture(b, T);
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
    var where = reg === "traditional" ? "Kitabı Mukaddes (1941) çevirisinden; deuterokanonik kitaplar Ali Ufkî Bey tercümesinden" : "Kutsal Kitap ve Deuterokanonik Kitaplar (KKDEU) çevirisinden";
    return '<div class="divider" aria-hidden="true">❦</div><section class="sources"><h2 class="sec-h">' + GD_ORN.svg("book", "orn orn--l") + '<span>Kutsal Kitap Bölümleri</span>' + GD_ORN.svg("book", "orn orn--r") + '</h2><p>Bu duadaki ayetler ' + where +
      ' okunur. Metinlerin uygulamanın içinde görünmesi için Ayarlar’dan bir çeviri yükleyebilirsiniz.</p><ol>' + items.join("") + "</ol></section>";
  }
  function fmtDate(n) { var t = GD_CAL79.ymd(n); return GD_NAMES.weekdays[t.dow] + ", " + t.d + " " + GD_NAMES.months[t.m - 1] + " " + t.y; }

  function render() {
    var T = GD_TEXTS[state.reg], O = OFFICE[state.reg];
    var built = O.build(state.office, state.dn, { twoEvening: state.twoEvening }), m = O.meta(state.dn);
    root.dataset.theme = state.theme; root.dataset.rubrics = state.rubrics; root.dataset.season = m.color;
    root.classList.toggle("editing", state.editing);
    root.style.setProperty("--main-font-size", state.size + "px");
    $("#bookName").textContent = BOOK[state.reg] + (EDIT ? " · Geliştirici" : "");
    $("#dateBtn").textContent = fmtDate(state.dn);
    $("#today").hidden = state.dn === todayDN();
    $("#officeName").textContent = built.title;
    var oi = GD_ORN.svg(GD_ORN.office[state.office], "orn"); $("#flL").innerHTML = oi; $("#flR").innerHTML = oi;

    $("#dayTitle").textContent = m.title;
    var comm = [];
    if (m.commemoration) comm.push((state.reg === "traditional" ? "Takvimde: " : "Anma: ") + m.commemoration);
    if (m.fast) comm.push(m.fast);
    if (state.office === "evening" && m.eveTitle) comm.push("Akşam: " + m.eveTitle);
    $("#dayComm").hidden = !comm.length; $("#dayComm").textContent = comm.join(" · ");
    var meta = [m.seasonName];
    if (state.reg === "modern" || state.office === "morning" || state.office === "evening") meta.push(m.sub);
    $("#dayMeta").textContent = meta.filter(Boolean).join(" · ");
    $$(".office-tab").forEach(function (b) { b.setAttribute("aria-current", String(b.dataset.office === state.office)); $(".t", b).textContent = T.officeShort[b.dataset.office]; });
    $$(".reg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.reg === state.reg)); });
    sources = []; originals = [];
    $("#office").innerHTML = built.blocks.map(function (b) { return block(b, T); }).join("") + sourceList(T);
    $("#footSource").textContent = SOURCE[state.reg];
    var src = sourcesFor(null).map(function (r) { return r.name; });
    $("#footBible").textContent = "Kutsal Kitap metni: " + (src.length ? src.join(", ") : T.bibleLabel + " (bağlantı ile)") + ".";
    document.title = built.title + " · " + m.title;
    settingsUI();
    if (!$("#calendarSheet").hidden) drawCalendar();
    if (!$("#findbar").hidden && $("#findInput").value) find($("#findInput").value, 0);
  }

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
  });
  $("#office").addEventListener("keydown", function (e) { if (state.editing && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.target.blur(); } });
  $("#editToggle").addEventListener("click", function () { hide("#displaySheet"); setEditing(!state.editing); });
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
    var R = GD_UPDATES.release;
    box.textContent = "Program sürümü " + R.version + (GD_UPDATES.textsDate() ? " · metinler: " + GD_UPDATES.textsDate() : "") + ". " +
      (GD_UPDATES.user ? "Uygulama her açılışta yeni metin olup olmadığına bakar ve varsa kendiliğinden alır (internet gerekir)."
        : "Geliştirici sürümü metin güncellemesi almaz; metinleri siz yayımlarsınız. Yeni program sürümü çıkınca haber verir.");
  }
  if (typeof GD_UPDATES !== "undefined") {
    updInfo();
    var updBtn = $("#updCheck");
    if (updBtn) updBtn.addEventListener("click", function () {
      var msg = $("#updMsg"); msg.textContent = "Denetleniyor…"; updBtn.disabled = true;
      GD_UPDATES.check(updHooks, true).then(function (r) {
        var t = r.texts === "new" ? "Yeni metinler alındı ve kullanılıyor." : r.texts === "reverted" ? "Uygulamayla gelen metinler en yenisi; onlara dönüldü." : GD_UPDATES.user ? "Metinler güncel." : "";
        var a = r.app === "newer" ? " Yeni program sürümü var: " + r.latest.app + " — indirme sayfasından kurabilirsiniz." : " Program güncel.";
        msg.textContent = (t + a).trim();
      }).catch(function () { msg.textContent = "Web sitesine ulaşılamadı. İnternet bağlantınızı denetleyip yeniden deneyin."; })
        .then(function () { updBtn.disabled = false; });
    });
    setTimeout(function () { GD_UPDATES.check(updHooks, false).catch(function () { /* offline: try again next time */ }); }, 1500);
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
  var calMonth = null;
  function openCalendar() { var t = GD_CAL79.ymd(state.dn); calMonth = { y: t.y, m: t.m }; drawCalendar(); show("#calendarSheet"); }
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
      var cls = "cal__day rank-" + m.rank + (dow ? " is-sunday" : "") + (n === today ? " is-today" : "") + (n === state.dn ? " is-selected" : "");
      h += '<button type="button" class="' + cls + '" data-dn="' + n + '" title="' + esc(tip) + '" aria-label="' + esc(d + " " + GD_NAMES.months[mo - 1] + ": " + tip) + '">' + d +
        '<span class="cal__bar" style="background:var(--season-' + m.color + ')"></span></button>';
    }
    $("#calGrid").innerHTML = h;
    var cur = O.meta(state.dn); $("#calHover").textContent = cur.title + (cur.commemoration ? " — " + cur.commemoration : "");
  }
  $("#calGrid").addEventListener("click", function (e) { var b = e.target.closest("[data-dn]"); if (b) { go(+b.dataset.dn); hide("#calendarSheet"); } });
  ["mouseover", "focusin"].forEach(function (ev) { $("#calGrid").addEventListener(ev, function (e) { var b = e.target.closest("[data-dn]"); if (b) $("#calHover").textContent = b.title; }); });
  $("#calPrev").addEventListener("click", function () { if (--calMonth.m < 1) { calMonth.m = 12; calMonth.y--; } drawCalendar(); });
  $("#calNext").addEventListener("click", function () { if (++calMonth.m > 12) { calMonth.m = 1; calMonth.y++; } drawCalendar(); });
  $("#calToday").addEventListener("click", function () { go(todayDN()); hide("#calendarSheet"); });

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
    /*EDIT*/
    if (EDIT) {
    $("#editToggle").textContent = state.editing ? "Düzenleme modunu kapat" : "Düzenleme modunu aç";
    $("#editCount").textContent = countOverrides();
    $("#openContent").hidden = !window.gdDesktop;
    $("#resetOriginal").hidden = !(android && android.hasChangedContent());
    $("#permanentHint").textContent = window.gdDesktop
      ? "Masaüstü uygulaması: dosyalar doğrudan değiştirilir; her kayıttan önce eski dosyalar content/yedek klasörüne kopyalanır."
      : android ? "Android uygulaması: metin dosyaları bu telefonda kalıcı olarak değiştirilir; her kayıttan önce eski hâlleri yedeklenir. “Orijinal metinlere dön” uygulamayla gelen metinleri geri getirir."
      : "Web sürümü: değiştirilmiş dosyalar indirilir; onları uygulama klasörüne ya da web sitenize koymanız gerekir.";
    }
    /*/EDIT*/
    var ids = Object.keys(library).sort(function (a, b) { return library[a].name.localeCompare(library[b].name, "tr"); });
    $$(".roles select").forEach(function (s) {
      var role = s.dataset.role;
      s.innerHTML = '<option value="">— yok (bağlantı göster) —</option>' + ids.map(function (id) { return '<option value="' + esc(id) + '">' + esc(library[id].name) + "</option>"; }).join("");
      s.value = library[state.roles[role]] ? state.roles[role] : "";
    });
    $("#library").innerHTML = ids.length ? ids.map(function (id) {
      var r = library[id];
      return "<li><span><b>" + esc(r.name) + "</b><small>" + esc(r.format || "") + " · " + r.stats.books + " kitap · " + (r.stats.passages ? (r.stats.verses - r.stats.passages).toLocaleString("tr") + " ayet, " + r.stats.passages + " parça" : r.stats.verses.toLocaleString("tr") + " ayet") + "</small></span>" +
        '<span><button type="button" class="btn small ghost" data-rename="' + esc(id) + '">Adını değiştir</button> <button type="button" class="btn small ghost" data-delete="' + esc(id) + '">Sil</button></span></li>';
    }).join("") : '<li class="empty">Henüz çeviri yüklenmedi.</li>';
  }
  $("#openDisplay").addEventListener("click", function () { settingsUI(); show("#displaySheet"); });
  $$("#themeSeg button").forEach(function (b) { b.addEventListener("click", function () { state.theme = b.dataset.theme; save("theme", state.theme); render(); }); });
  $$("#rubricSeg button").forEach(function (b) { b.addEventListener("click", function () { state.rubrics = b.dataset.rubrics; save("rubrics", state.rubrics); render(); }); });
  function setSize(v) { state.size = Math.max(15, Math.min(34, v)); save("size", state.size); render(); }
  $("#sizeRange").addEventListener("input", function () { setSize(+this.value); });
  $("#sizeDown").addEventListener("click", function () { setSize(state.size - 1); });
  $("#sizeUp").addEventListener("click", function () { setSize(state.size + 1); });
  $("#twoEvening").addEventListener("change", function () { state.twoEvening = this.checked; save("twoEvening", state.twoEvening); render(); });
  $$(".roles select").forEach(function (s) { s.addEventListener("change", function () { state.roles[s.dataset.role] = s.value; save("roles", state.roles); render(); }); });
  $("#library").addEventListener("click", function (e) {
    var del = e.target.closest("[data-delete]"), ren = e.target.closest("[data-rename]");
    if (del) {
      var id = del.dataset.delete;
      if (del.dataset.confirm !== "1") { del.dataset.confirm = "1"; del.textContent = "Silinsin mi?"; return; }
      delete library[id]; db.del(id).catch(function () { });
      Object.keys(state.roles).forEach(function (r) { if (state.roles[r] === id) state.roles[r] = ""; }); save("roles", state.roles); render();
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
    box.innerHTML = "<b>" + esc(r.format) + "</b> tanındı: " + r.stats.books + " kitap, " + (r.stats.passages ? (r.stats.verses - r.stats.passages).toLocaleString("tr") + " tek ayet ve " + r.stats.passages + " bölüm/parça" : r.stats.verses.toLocaleString("tr") + " ayet") +
      (r.stats.deutero ? " (" + r.stats.deutero + " deuterokanonik kitap)" : "") + "." +
      (r.extra || []).map(function (x) { return "<br>Ayrıca: <b>" + esc(x.name) + "</b> — " + x.stats.books + " kitap, " + x.stats.verses.toLocaleString("tr") + " ayet. Bu da kitaplığa eklenecek; Ayarlar’dan seçebilirsiniz."; }).join("");
    var role = r.role !== undefined ? r.role : (r.stats.deutero && r.stats.deutero === r.stats.books ? "deutero" : null);
    if (role !== null) $$('input[name="upRole"]').forEach(function (x) { x.checked = x.value === role; });
    $("#upSave").disabled = false;
  }
  function handleFiles(list) {
    var files = Array.prototype.slice.call(list || []); if (!files.length) return;
    var box = $("#upResult"); box.hidden = false; box.className = "up-result"; box.textContent = files.length + " dosya okunuyor…";
    pending = null; $("#upSave").disabled = true;
    var pdfs = files.filter(function (f) { return /\.pdf$/i.test(f.name) || f.type === "application/pdf"; });
    if (pdfs.length) {
      // PDF: read on this device with pdf.js (an Ali Ufkî Bey edition gives two translations).
      pdfs[0].arrayBuffer().then(function (buf) {
        return GD_PDF.read(buf, function (i, n) { box.textContent = "PDF okunuyor: sayfa " + i + " / " + n + "…"; });
      }).then(function (list) {
        if (!list.length) { box.className = "up-result is-error"; box.textContent = "Bu PDF’de ayet bulunamadı. Metni seçilebilir (taranmış resim olmayan) bir PDF olmalı ve ayetler “Kitap bölüm:ayet metin” biçiminde olmalı."; return; }
        var main = list[0]; main.extra = list.slice(1);
        showPending(main, pdfs[0].name.replace(/\.[^.]+$/, ""));
      }).catch(function (e) { box.className = "up-result is-error"; box.textContent = "PDF okunamadı: " + e.message; });
      return;
    }
    Promise.all(files.map(function (f) { return f.text().then(function (t) { return { name: f.name, text: t }; }); })).then(function (texts) {
      var r = GD_IMPORT.read(texts);
      if (!r.stats.verses) { box.className = "up-result is-error"; box.textContent = "Bu dosyalarda ayet bulunamadı. Desteklenen biçimler aşağıda yazılıdır; dosyanın kitap, bölüm ve ayet bilgisini içerdiğinden emin olun."; return; }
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
    if (role) { state.roles[role] = recs[0].id; save("roles", state.roles); }
    pending = null; hide("#uploadSheet"); render();
  });

  /* ---------- navigation and keys ---------- */
  function go(n) { state.dn = n; render(); window.scrollTo(0, 0); }
  $("#prevDay").addEventListener("click", function () { go(state.dn - 1); });
  $("#nextDay").addEventListener("click", function () { go(state.dn + 1); });
  $("#today").addEventListener("click", function () { go(todayDN()); });
  $("#home").addEventListener("click", function (e) { e.preventDefault(); state.office = autoOffice(); go(todayDN()); });
  $("#dateBtn").addEventListener("click", openCalendar);
  $("#openCalendar").addEventListener("click", openCalendar);
  $$(".office-tab").forEach(function (b) { b.addEventListener("click", function () { state.office = b.dataset.office; render(); }); });
  $$(".reg button").forEach(function (b) { b.addEventListener("click", function () { state.reg = b.dataset.reg; save("reg", state.reg); render(); }); });
  document.addEventListener("keydown", function (e) {
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === "f" || e.key === "F")) { e.preventDefault(); openFind(); return; }
    if (e.key === "Escape") { $$(".sheet").forEach(function (s) { s.hidden = true; }); if (!$("#findbar").hidden) closeFind(); return; }
    var typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable;
    if (typing || mod || $$(".sheet").some(function (s) { return !s.hidden; })) return;
    if (e.key === "ArrowLeft") go(state.dn - 1);
    if (e.key === "ArrowRight") go(state.dn + 1);
  });

  // office tabs: the same stained-glass roundels as the office title
  $$(".office-tab").forEach(function (b) { var ic = $(".office-tab__icon", b); if (ic) ic.outerHTML = GD_ORN.svg(GD_ORN.office[b.dataset.office], "orn office-tab__icon"); });
  render();
  db.all().then(function (rows) { (rows || []).forEach(function (r) { library[r.id] = r; }); render(); }).catch(function () { });
  if ("serviceWorker" in navigator && !window.gdDesktop && !window.gdAndroid && (location.protocol === "https:" || location.hostname === "localhost")) { try { navigator.serviceWorker.register("sw.js").catch(function () { }); } catch (e) { } }
})();
