/* Günlük Dua — chant (ezgili okuma).
 * The sung parts of an office or devotion are shown with their notes above the words and can be played; every other
 * text stays as it is. Nothing is stored as fixed notes: each tone is a rule over syllables and word stress, so the
 * music follows the text as it is now — edits, text updates and either form (Çağdaş / Geleneksel).
 *
 * Tones (all public domain as music):
 *  - John Merbecke, The Booke of Common Praier Noted (1550), from Andrew Dunning's CC0 transcription
 *    (github.com/sarum-chant/bcp-noted): "O Lord, open thou my lips", "O God, make speed to save me", Gloria Patri,
 *    "Praise ye the Lord" (also for Alleluia), Kyrie, and the suffrages (used for other versicles and responses).
 *  - The Great Litany: the plainsong setting of The Hymnal 1982, S 67 (© 1927 Wallace Goodrich, now public domain),
 *    the traditional English Litany chant. Officiant: reciting note; at the end the two syllables before the last stress
 *    step down, the stress rises a step and stays there. People: reciting note, the two syllables before the last stress
 *    fall a third and rise, back to the reciting note on the stress.
 * Turkish fitting: Turkish phrases mostly end on a stressed syllable, so an English cadence's unstressed tail is not
 * needed; the long closing note goes on the stressed final syllable. Unstressed endings (-dir/-tir, optative -sin/-sun)
 * leave the stress on the syllable before them.
 *
 * Notation (as in Merbecke's book): breve "b" (long), semibreve "s" (square), minim "m" (short, diamond),
 * close "c" (end of a verse); dot = one and a half. Pitches are letters a…m on a four-line staff (gabc style).
 */
var GD_CHANT = (function () {
  "use strict";

  /* ---------- Turkish syllables ---------- */
  var VOW = "aeıioöuüâîûAEIİOÖUÜÂÎÛ";
  function isV(c) { return VOW.indexOf(c) >= 0; }
  function isL(c) { return /[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]/.test(c); }
  function lower(s) { return s.toLocaleLowerCase("tr-TR"); }

  /* One word (with its punctuation) → syllable strings that join back to the word. */
  function splitWord(w) {
    var idx = [], letters = [];
    for (var i = 0; i < w.length; i++) if (isL(w[i])) { idx.push(i); letters.push(w[i]); }
    var vs = []; letters.forEach(function (c, k) { if (isV(c)) vs.push(k); });
    if (vs.length < 2) return [w];
    var cuts = [];   // letter positions where a new syllable starts: V.V, V.CV, VC.CV, VCC.CV
    for (var j = 0; j < vs.length - 1; j++) {
      var a = vs[j], b = vs[j + 1], cons = b - a - 1;
      cuts.push(cons === 0 ? b : cons === 1 ? a + 1 : b - 1);
    }
    var out = [], from = 0;
    cuts.forEach(function (lc) { var pos = idx[lc]; out.push(w.slice(from, pos)); from = pos; });   // an apostrophe stays with the syllable before (Rab'-be)
    out.push(w.slice(from));
    return out;
  }

  /* Text → syllables: { t: text shown, w: word number, first: starts a word, word: bare word (lower case) } */
  function syllables(text) {
    var words = String(text).replace(/\s+/g, " ").trim().split(" "), out = [], wn = -1;
    words.forEach(function (w) {
      if (!/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]/.test(w)) { if (out.length) out[out.length - 1].t += " " + w; return; }
      wn++;
      var bare = lower(w.replace(/[^A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû'’]/g, "")).replace(/['’].*$/, function (m) { return m.replace(/['’]/g, ""); });
      splitWord(w).forEach(function (s, k) { out.push({ t: s, w: wn, first: k === 0, word: bare, raw: w }); });
    });
    return out;
  }

  /* ---------- word stress ---------- */
  var PARTICLES = { ey: 1, ya: 1, ve: 1, de: 1, da: 1, ile: 1, ki: 1, bir: 1, o: 1, bu: 1, ne: 1, ha: 1 };
  var AUX = { et: 1, eyle: 1, etsin: 1, eylesin: 1, ol: 1, edin: 1, eyleyin: 1, kıl: 1, ediniz: 1 };
  var FIXED = { allah: 1, isa: 0, anma: 0, verme: 0, etme: 0, eyleme: 0, bırakma: 0 };
  function stressOf(syls, start, end, prevWord) {   // index (absolute) of the stressed syllable of the word [start, end]
    var n = end - start + 1, w = syls[start].word.replace(/['’]/g, "");
    if (n === 1) return start;
    if (Object.prototype.hasOwnProperty.call(FIXED, w)) return start + Math.min(FIXED[w], n - 1);
    if (prevWord === "ey" || prevWord === "ya") return start;                      // vocative: Ey TAN-rı
    if (n > 2 && /[dt][ıiuü]r$/.test(w)) return end - 1;                          // -dir/-tir (bildireCEKtir)
    if (/s[ıiuü]n$/.test(w) && !/^(insan|hasın)/.test(w)) return end - 1;          // optative -sin/-sun (OLsun, duYURsun)
    return end;
  }
  /* Word boundaries and the stress of every word. */
  function analyse(syls) {
    var words = [];
    syls.forEach(function (s, i) { if (s.first) words.push({ start: i, end: i, word: s.word }); else words[words.length - 1].end = i; });
    words.forEach(function (wd, k) { wd.acc = stressOf(syls, wd.start, wd.end, k ? words[k - 1].word : null); });
    var last = words[words.length - 1], fin = last;
    if (AUX[last.word] && words.length > 1) fin = words[words.length - 2];          // merhaMET et / eyle
    var prev = null;
    for (var k = words.indexOf(fin) - 1; k >= 0; k--) if (!PARTICLES[words[k].word]) { prev = words[k]; break; }
    return { words: words, last: syls.length - 1, acc: fin.acc, finalOxy: fin === last && fin.acc === syls.length - 1, prevAcc: prev ? prev.acc : -1 };
  }

  /* ---------- the tones ---------- */
  function N(p, d, x) { var o = { p: p, d: d || "s" }; if (x) for (var k in x) o[k] = x[k]; return o; }
  function fill(syls, p) { return syls.map(function () { return [N(p)]; }); }

  // Merbecke, "O lorde open thou my lippes": all on one note; first syllable long; the close on the last syllable,
  // and when the last syllable is unstressed a long note on the stress before it.
  function tOpen(syls, versicle) {
    var A = analyse(syls), n = fill(syls, "d");
    if (versicle) n[0][0].d = "b";
    if (A.acc < A.last && A.acc > 0) n[A.acc][0].d = "b";
    n[A.last][0].d = "c";
    return { clef: "c3", notes: n };
  }
  // Merbecke, "O God make spede to saue me" / "O lorde make hast to helpe me".
  function tSpeed(syls, versicle) {
    var A = analyse(syls), n = fill(syls, "h");
    if (versicle) {
      n[0] = [N("f", "b")];
      if (A.prevAcc > 0) n[A.prevAcc] = [N("i", "b")];
    } else n[0][0].d = "b";
    var br = A.finalOxy ? (versicle ? -1 : A.prevAcc) : A.acc;
    if (br > 0 && br < A.last && n[br][0].p === "h") n[br][0].d = "b";
    n[A.last] = [N("h", "c")];
    return { clef: "c3", notes: n };
  }
  // Merbecke, "Prayse ye the lorde" (also Alleluia): a rising long note two syllables before the end, and two notes
  // on the last syllable, the second a semitone lower than the reciting note (flat).
  function tPraise(syls) {
    var n = fill(syls, "h"), L = syls.length - 1, pk = Math.max(L > 1 ? 1 : 0, L - 2);
    if (pk < L) n[pk] = [N("i", "b")];
    n[L] = [N("f"), N("g", "c", { flat: true })];
    return { clef: "c3", notes: n };
  }
  // Merbecke's Gloria Patri: all on the reciting note; a long note at the last pause inside each half, the close at the
  // end of each half; "Âmin" long–close.
  function tGloria(syls) {
    var n = fill(syls, "h"), halves = [[0, syls.length - 1]];
    for (var i = 0; i < syls.length - 1; i++) if (/[;:]\s*$/.test(syls[i].t)) { halves = [[0, i], [i + 1, syls.length - 1]]; break; }
    var amen = -1, lw = syls[syls.length - 1].word;
    if (/^[aâ]m[iı]n$/.test(lw)) { for (amen = syls.length - 1; amen > 0 && !syls[amen].first; amen--); }
    halves.forEach(function (h) {
      var a = h[0], b = h[1];
      if (amen > a && amen <= b) { n[amen][0].d = "b"; n[b][0].d = "c"; b = amen - 1; }
      else n[b][0].d = "c";
      // the inner division: the last comma, or the word before the last "ve", away from both ends of the half
      for (var k = b - 3; k >= a + 3; k--) {
        var div = /,\s*$/.test(syls[k].t) || (syls[k + 1] && syls[k + 1].first && syls[k + 1].word === "ve");
        if (!div) continue;
        var ws = k; while (ws > a && !syls[ws].first) ws--;
        n[stressOf(syls, ws, k, null)][0].d = "b"; break;
      }
    });
    return { clef: "c3", notes: n };
  }
  // Merbecke's Kyrie in the suffrages: on one note, long before the close; the last line falls (la) and ends on ti.
  function tKyrie(syls, lastLine) {
    var n = fill(syls, "f"), L = syls.length - 1;
    if (L > 0) n[L - 1] = [N(lastLine ? "d" : "f", "b")];
    n[L] = [N(lastLine ? "e" : "f", "c")];
    return { clef: "c2", notes: n };
  }
  // Merbecke's suffrages ("O lorde shew thy mercy vpon vs" / "O lord saue thy people"): on one note; a stressed last
  // syllable is approached from below (la) and ends on ti; otherwise the stress is long and the rest falls to la.
  function tSuffrage(syls) {
    var A = analyse(syls), n = fill(syls, "f"), L = A.last;
    if (L === 0) { n[0] = [N("f", "c")]; return { clef: "c2", notes: n }; }
    if (A.acc === L) { n[L - 1] = [N("d")]; n[L] = [N("e", "c")]; }
    else {
      n[A.acc] = [N("f", "b")];
      for (var k = A.acc + 1; k < L; k++) n[k] = [N("d", k < L - 1 ? "m" : "s")];
      n[L] = [N("d", "c")];
    }
    return { clef: "c2", notes: n };
  }
  // The Great Litany (Hymnal 1982, S 67). Reciting note h; G = i, E = g, D = f.
  function tLitany(syls, part) {
    var A = analyse(syls), n = fill(syls, "h"), L = A.last, a = A.acc;
    if (part === "people") {
      if (a - 2 >= 0) n[a - 2] = [N("f")];
      if (a - 1 >= 0) n[a - 1] = [N("g")];
      n[L] = [N("h", "c")];
    } else {
      if (part === "petition") { if (a - 2 >= 0) n[a - 2] = [N("g")]; if (a - 1 >= 0) n[a - 1] = [N("f")]; }
      for (var k = Math.max(a, 0); k <= L; k++) n[k] = [N("i")];
      n[L] = [N("i", "c")];
    }
    if (part !== "people" && n[0][0].p === "h") n[0][0].d = "b";   // the officiant's reciting note begins long
    return { clef: "c3", notes: n };
  }
  var TONES = { open: tOpen, speed: tSpeed, praise: tPraise, gloria: tGloria, kyrie: tKyrie, suffrage: tSuffrage, litany: tLitany };

  /* A part: { role: "leader"|"people", label, text, tone, arg } → { syls, notes, clef, role, label } */
  function setPart(part) {
    var syls = syllables(part.text);
    if (!syls.length) return null;
    var r = TONES[part.tone](syls, part.arg);
    return { syls: syls, notes: r.notes, clef: r.clef, role: part.role, label: part.label };
  }

  /* ---------- pitch and time ---------- */
  var DO = { c2: 5, c3: 7, c4: 9 };
  function semis(n, clef) {
    var st = (n.p.charCodeAt(0) - 97) - DO[clef], o = Math.floor(st / 7), r = ((st % 7) + 7) % 7;
    return 12 * o + [0, 2, 4, 5, 7, 9, 11][r] - (n.flat && r === 6 ? 1 : 0);
  }
  var DUR = { s: 1, m: 0.5, b: 2, c: 2.4 };
  function beats(n) { return DUR[n.d] * (n.dot ? 1.5 : 1); }

  /* ---------- drawing: red four-line staff, black square notes ---------- */
  var mctx = null;
  function tw(s, px, bold) { mctx = mctx || document.createElement("canvas").getContext("2d"); mctx.font = (bold ? "700 " : "400 ") + px + 'px "Libre Caslon Text", Georgia, serif'; return mctx.measureText(s).width; }
  function nw(n) { return n.d === "b" ? 18 : n.d === "c" ? 13 : 11; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* The reciting note is drawn once and the words run on beneath it, as in chant books; notes appear again over the
     syllables where the melody moves. Returns which drawn note and word stand for each syllable (for highlighting). */
  function plainNote(ns, rp) { return ns.length === 1 && ns[0].d === "s" && !ns[0].dot && !ns[0].flat && ns[0].p === rp; }
  function reciting(pt) {   // the most frequent pitch of the part
    var c = {}, best = null; pt.notes.forEach(function (ns) { ns.forEach(function (n) { c[n.p] = (c[n.p] || 0) + 1; if (!best || c[n.p] > c[best]) best = n.p; }); });
    return best;
  }
  function draw(el, parts, id) {
    var W = Math.max(260, el.clientWidth), px = Math.max(14, Math.min(20, parseFloat(getComputedStyle(el).fontSize) || 17)),
      ROW = Math.round(px * 3.2 + 46), L = 28, cols = [], map = { note: {}, text: {} };
    parts.forEach(function (pt, pi) {
      if (pi) cols.push({ bar: true, w: 18 });
      var rp = reciting(pt), bold = pt.role === "people", si = 0, inRun = false;
      while (si < pt.syls.length) {
        var ws = si, we = si; while (we + 1 < pt.syls.length && !pt.syls[we + 1].first) we++;
        var all = true; for (var k = ws; k <= we; k++) if (k === 0 || !plainNote(pt.notes[k], rp)) all = false;
        if (all) {   // a whole recited word: one column, its note only at the start of the run
          var txt = pt.syls.slice(ws, we + 1).map(function (x) { return x.t; }).join("");
          cols.push({ pi: pi, si: ws, to: we, s: { t: txt }, notes: inRun ? [] : [pt.notes[ws][0]], bold: bold, hy: false, clef: pt.clef, recite: true, head: inRun ? null : ws,
            w: Math.max(inRun ? 0 : 14, tw(txt, px * 0.92, bold) + px * 0.5) });
          inRun = true;
        } else {
          for (var q = ws; q <= we; q++) {
            var notes = pt.notes[q], hy = q < we;
            var w1 = notes.reduce(function (a, n) { return a + nw(n) + (n.dot ? 6 : 0) + (n.flat ? 9 : 0) + 3; }, 0);
            cols.push({ pi: pi, si: q, to: q, s: pt.syls[q], notes: notes, bold: bold, hy: hy, label: q === 0 ? pt.label : null, clef: pt.clef,
              w: Math.max(w1, tw(pt.syls[q].t + (hy ? " -" : ""), px * 0.92, bold) + px * 0.55, 22) });
          }
          inRun = false;
        }
        si = we + 1;
      }
    });
    cols.push({ bar: true, end: true, w: 14 });
    var x = L, row = 0, pos = [], runHead = {};
    cols.forEach(function (c) { if (x + c.w > W - 4 && x > L) { row++; x = L; } pos.push({ c: c, x: x, row: row }); x += c.w; });
    var rows = row + 1, H = rows * ROW + 4, svg = "";
    for (var r = 0; r < rows; r++) {
      var y0 = r * ROW + 24;
      for (var l = 0; l < 4; l++) svg += '<line class="ch-st" x1="2" x2="' + (W - 2) + '" y1="' + (y0 + l * 10) + '" y2="' + (y0 + l * 10) + '"/>';
      var first = pos.filter(function (p) { return p.row === r && !p.c.bar; })[0], clef = first ? first.c.clef : "c3", cl = { c2: 1, c3: 2, c4: 3 }[clef];
      var cy = y0 + 30 - cl * 10;
      svg += '<path class="ch-clef" d="M17 ' + (cy - 5) + "h-6v10h6" + '"/>';
    }
    pos.forEach(function (q, qi) {
      var c = q.c, x0 = q.x, y0 = q.row * ROW + 24, Y = function (p) { return y0 + (9 - p) * 5; };
      if (c.bar) {
        svg += '<line class="ch-bl" x1="' + (x0 + 7) + '" x2="' + (x0 + 7) + '" y1="' + y0 + '" y2="' + (y0 + 30) + '"/>' +
          (c.end ? '<line class="ch-bl" x1="' + (x0 + 11) + '" x2="' + (x0 + 11) + '" y1="' + y0 + '" y2="' + (y0 + 30) + '"/>' : "");
        return;
      }
      var nx = x0 + 3, key0 = c.pi + "-" + c.si;
      if (c.label) svg += '<text class="ch-role" x="' + x0 + '" y="' + (y0 - 9) + '">' + esc(c.label) + "</text>";
      // a recited word whose run began on an earlier line gets the reciting note again at the start of this line
      if (c.recite && !c.notes.length && (qi === 0 || pos[qi - 1].row !== q.row)) c.notes = [{ p: runHead[c.pi] || "h", d: "s" }];
      if (c.recite && c.head !== null) runHead[c.pi] = c.notes[0].p;
      var drawn = null;
      c.notes.forEach(function (n, j) {
        var p = n.p.charCodeAt(0) - 97, y = Y(p), nid = id + "-" + c.pi + "-" + c.si + "-" + j;
        drawn = drawn || nid;
        if (n.flat) { svg += '<text class="ch-n" x="' + nx + '" y="' + (y + 5) + '" font-size="14">♭</text>'; nx += 9; }
        for (var lp = 1; lp >= p; lp -= 2) svg += '<line class="ch-st" x1="' + (nx - 3) + '" x2="' + (nx + nw(n) + 1) + '" y1="' + Y(lp) + '" y2="' + Y(lp) + '"/>';
        for (var hp = 11; hp <= p; hp += 2) svg += '<line class="ch-st" x1="' + (nx - 3) + '" x2="' + (nx + nw(n) + 1) + '" y1="' + Y(hp) + '" y2="' + Y(hp) + '"/>';
        if (n.d === "m") svg += '<path id="' + nid + '" class="ch-n" d="M' + (nx + 5) + " " + (y - 5) + 'l5 5-5 5-5-5z"/>';
        else if (n.d === "b") svg += '<g id="' + nid + '" class="ch-n"><rect x="' + nx + '" y="' + (y - 4) + '" width="16" height="8"/><rect x="' + (nx - 1.5) + '" y="' + (y - 7) + '" width="1.6" height="14"/><rect x="' + (nx + 15.9) + '" y="' + (y - 7) + '" width="1.6" height="14"/></g>';
        else if (n.d === "c") svg += '<g id="' + nid + '" class="ch-n"><rect x="' + nx + '" y="' + (y - 4) + '" width="11" height="8"/><rect x="' + (nx + 9.6) + '" y="' + (y - 4) + '" width="1.6" height="15"/></g>';
        else svg += '<rect id="' + nid + '" class="ch-n" x="' + nx + '" y="' + (y - 4) + '" width="9" height="8"/>';
        nx += nw(n);
        if (n.dot) { svg += '<circle class="ch-n" cx="' + (nx + 1) + '" cy="' + (y - 1) + '" r="1.7"/>'; nx += 6; }
        nx += 3;
      });
      var tid = id + "-t-" + key0;
      svg += '<text id="' + tid + '" class="ch-sy' + (c.bold ? " is-people" : "") + '" x="' + (x0 + 1) + '" y="' + (y0 + 32 + px * 1.45) + '" font-size="' + (px * 0.92).toFixed(1) + '">' + esc(c.s.t) + (c.hy ? " -" : "") + "</text>";
      for (var s2 = c.si; s2 <= c.to; s2++) {
        map.text[c.pi + "-" + s2] = tid;
        if (c.recite) map.note[c.pi + "-" + s2 + "-0"] = drawn || map.note[c.pi + "-" + (c.si - 1) + "-0"] || null;
      }
      if (!c.recite) c.notes.forEach(function (n, j) { map.note[c.pi + "-" + c.si + "-" + j] = id + "-" + c.pi + "-" + c.si + "-" + j; });
    });
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Nota yazısı">' + svg + "</svg>";
    return map;
  }

  /* ---------- sound: a wordless sung "a" and a soft organ, in a stone church ----------
   * The whole piece is computed once into a sound buffer (additive synthesis from one-period wavetables, a small
   * Schroeder reverb), then played back like a recording. Nothing is synthesised live, so slow phones cannot fall
   * behind (that caused crackling in 3.5.2), and no sounds are left running when playback stops. */
  var SR = 32000, TABLE = 2048, tables = {}, AC = null, playing = null, cache = {};
  var settings = { mix: 25, pitch: 0, speed: 100 };
  var FORMANTS = [[650, 90, 1], [1080, 110, 0.55], [2650, 160, 0.22]];
  function formant(F) { var a = 0.02; FORMANTS.forEach(function (v) { var x = (F - v[0]) / v[1]; a += v[2] / (1 + x * x); }); return a; }
  function table(kind, f) {   // one period; for the organ the fundamental is an octave below (16′ + 8′ + 4′ + 2′)
    var key = kind + Math.round(f * 10), t = tables[key]; if (t) return t;
    t = new Float32Array(TABLE + 1); var h = [], k;
    if (kind === "v") { for (k = 1; k * f < 5200; k++) h.push([k, formant(k * f) / Math.sqrt(k)]); }
    else h = [[1, 0.35], [2, 0.6], [4, 0.28], [8, 0.1]];
    var mx = 0;
    for (var i = 0; i <= TABLE; i++) { var x = 0, ph = 2 * Math.PI * i / TABLE; h.forEach(function (q) { x += q[1] * Math.sin(q[0] * ph); }); t[i] = x; if (Math.abs(x) > mx) mx = Math.abs(x); }
    for (i = 0; i <= TABLE; i++) t[i] /= mx || 1;
    tables[key] = t; return t;
  }
  function addNote(out, tab, f, t0, d, lvl, vib) {
    var s0 = Math.floor(t0 * SR), att = 0.05 * SR, rel = 0.1 * SR, len = Math.floor(d * SR), end = Math.min(out.length, s0 + len + rel), ph = 0, inc = f * TABLE / SR;
    for (var i = s0; i < end; i++) {
      var k = i - s0, env = k < att ? k / att : k < len ? 1 : 1 - (k - len) / rel;
      var fm = vib ? 1 + 0.004 * Math.min(1, k / (0.5 * SR)) * Math.sin(2 * Math.PI * 5.1 * k / SR) : 1;
      var j = ph | 0, fr = ph - j; out[i] += lvl * env * (tab[j] + (tab[j + 1] - tab[j]) * fr);
      ph += inc * fm; if (ph >= TABLE) ph -= TABLE;
    }
  }
  function reverb(x) {   // four parallel combs and two allpasses (Schroeder)
    var out = new Float32Array(x.length), combs = [[0.0297, 0.80], [0.0371, 0.79], [0.0411, 0.78], [0.0437, 0.77]];
    combs.forEach(function (c) { var n = Math.round(c[0] * SR), buf = new Float32Array(n), p = 0; for (var i = 0; i < x.length; i++) { var y = buf[p]; buf[p] = x[i] + y * c[1]; p = (p + 1) % n; out[i] += y * 0.25; } });
    [[0.005, 0.7], [0.0017, 0.7]].forEach(function (a) { var n = Math.round(a[0] * SR), buf = new Float32Array(n), p = 0; for (var i = 0; i < out.length; i++) { var bv = buf[p], y = -a[1] * out[i] + bv; buf[p] = out[i] + a[1] * y; p = (p + 1) % n; out[i] = y; } });
    return out;
  }
  function render(parts) {
    var m = settings.mix / 100, beat = 0.46 / (settings.speed / 100), base = 220 * Math.pow(2, settings.pitch / 12), t = 0.15, marks = [], seq = [];
    parts.forEach(function (pt, pi) {
      if (pi) t += beat * 0.9;
      pt.notes.forEach(function (ns, si) { ns.forEach(function (n, j) { var d = beats(n) * beat; seq.push({ f: base * Math.pow(2, semis(n, pt.clef) / 12), t: t, d: d }); marks.push({ t: t, d: d, k: pi + "-" + si + "-" + j, s: pi + "-" + si }); t += d; }); });
    });
    var total = t + 2.2, dry = new Float32Array(Math.ceil(total * SR)), vL = 0.55 * (1 - m) + 0.03, oL = 0.4 * m + 0.05;
    seq.forEach(function (q) { addNote(dry, table("v", q.f), q.f, q.t, q.d * 0.97, vL, true); addNote(dry, table("o", q.f / 2), q.f / 2, q.t, q.d, oL * 0.6, false); });
    if (seq.length) { var fin = seq[seq.length - 1].f / 2; addNote(dry, table("o", fin / 2), fin / 2, 0.15, t - 0.15, oL * 0.25, false); }   // a quiet drone on the final
    var wet = reverb(dry), pk = 0, i;
    for (i = 0; i < dry.length; i++) { dry[i] = dry[i] + 0.3 * wet[i]; var a = Math.abs(dry[i]); if (a > pk) pk = a; }
    var g = pk > 0 ? 0.8 / pk : 1; for (i = 0; i < dry.length; i++) dry[i] *= g;
    return { data: dry, marks: marks, total: total, end: t };
  }
  function audio() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); return AC; }
  function stop() {
    if (!playing) return;
    var p = playing; playing = null; cancelAnimationFrame(p.raf);
    try { p.gain.gain.setTargetAtTime(0, AC.currentTime, 0.04); p.src.stop(AC.currentTime + 0.2); } catch (e) { }
    p.btn.setAttribute("aria-pressed", "false"); p.btn.querySelector(".ch-play__t").textContent = "Çal";
    p.root.querySelectorAll(".is-on").forEach(function (e) { e.classList.remove("is-on"); });
  }
  function play(parts, id, btn, root, map, ckey) {
    stop(); audio(); if (AC.resume) AC.resume();   // resumed inside the tap, as phones require
    map = map || { note: {}, text: {} };
    var sig = ckey + "|" + settings.mix + "|" + settings.pitch + "|" + settings.speed, r = cache[sig];
    if (!r) { r = render(parts); var keys = Object.keys(cache); if (keys.length > 8) delete cache[keys[0]]; cache[sig] = r; }
    var buf = AC.createBuffer(1, r.data.length, SR); (buf.copyToChannel ? buf.copyToChannel(r.data, 0) : buf.getChannelData(0).set(r.data));
    var src = AC.createBufferSource(), gain = AC.createGain(); src.buffer = buf; src.connect(gain); gain.connect(AC.destination);
    var t0 = AC.currentTime + 0.05; src.start(t0);
    btn.setAttribute("aria-pressed", "true"); btn.querySelector(".ch-play__t").textContent = "Durdur";
    var p = { src: src, gain: gain, btn: btn, root: root, raf: 0 }; playing = p;
    src.onended = function () { if (playing === p) stop(); };
    var marks = r.marks.map(function (mk) { return { t: t0 + mk.t, d: mk.d, n: map.note[mk.k], s: map.text[mk.s] }; }), endT = t0 + r.end;
    var tick = function () {
      if (playing !== p) return;
      var now = AC.currentTime, cur = null;
      marks.forEach(function (mk) { if (now >= mk.t && now < mk.t + mk.d) cur = mk; });
      root.querySelectorAll(".is-on").forEach(function (e) { if (!cur || (e.id !== cur.s && e.id !== cur.n)) e.classList.remove("is-on"); });
      if (cur) { [cur.s, cur.n].forEach(function (x) { var e = x && document.getElementById(x); if (e) e.classList.add("is-on"); }); }
      if (now < endT + 0.1) p.raf = requestAnimationFrame(tick);
      else root.querySelectorAll(".is-on").forEach(function (e) { e.classList.remove("is-on"); });
    };
    p.raf = requestAnimationFrame(tick);
  }

  /* ---------- in the page ---------- */
  var specs = [], built = [], maps = [];
  function reset() { stop(); specs = []; built = []; maps = []; cache = {}; }
  /* Returns a placeholder; mount() draws it once it is in the page. */
  function placeholder(parts) {
    var id = specs.length; specs.push(parts);
    return '<div class="ch-block" data-chant="' + id + '"><button type="button" class="ch-play" aria-pressed="false" data-chant-play="' + id + '"><span class="ch-play__i" aria-hidden="true"></span><span class="ch-play__t">Çal</span></button><div class="ch-score"></div></div>';
  }
  function mount(root) {
    built = specs.map(function (parts) { return parts.map(setPart).filter(Boolean); });
    redraw(root);
  }
  function redraw(root) { root.querySelectorAll("[data-chant]").forEach(function (el) { var k = +el.dataset.chant; if (built[k] && built[k].length) maps[k] = draw(el.querySelector(".ch-score"), built[k], "ch" + k); }); }
  function onClick(e, root) {
    var b = e.target.closest && e.target.closest("[data-chant-play]"); if (!b) return false;
    var k = +b.dataset.chantPlay;
    if (playing && playing.btn === b) stop(); else if (built[k]) { try { play(built[k], "ch" + k, b, root, maps[k], "b" + k); } catch (err) { b.querySelector(".ch-play__t").textContent = "Ses çalınamadı"; } }
    return true;
  }
  function setSettings(s) { for (var k in s) if (Object.prototype.hasOwnProperty.call(settings, k)) settings[k] = +s[k]; }

  return { syllables: syllables, splitWord: splitWord, analyse: analyse, setPart: setPart, placeholder: placeholder, mount: mount, redraw: redraw,
    onClick: onClick, reset: reset, stop: stop, settings: settings, setSettings: setSettings, _tones: TONES, _render: render };
})();
if (typeof module !== "undefined") module.exports = GD_CHANT;
