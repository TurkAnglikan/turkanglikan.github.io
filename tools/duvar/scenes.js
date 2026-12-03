/* Scene pieces and the seven liturgical seasons for the wallpapers. */
const L = require('./lib');
const { C, path, line, circ, g, shade, figure, P, dove, lamb, star, rays, flame, ground, water, medallion } = L;

const T = (inner, x, y, s, flip) => g(inner, `translate(${x},${y}) scale(${flip ? -s : s},${s})`);
/* stock figures */
const CHRIST = { hair: 'brown', hairStyle: 'long', beard: 'short', halo: 'cross', tunic: C.red, mantle: C.blue, trim: C.gold, mantleStyle: 'drape' };
const MARY = { female: true, head: 'veil', halo: 'plain', tunic: C.red, mantle: C.blue, mantleStyle: 'drape', veilColor: C.blue };
const fig = (base, o) => figure(Object.assign({}, base, o));

/* props for scenes */
function manger(x, y, s) {
  return T(path('M-60,0 L60,0 L48,40 L-48,40 Z', C.brownL) + line('M-54,14 L54,14 M-50,28 L50,28', C.brownD, 1.6) + path('M-48,40 L-56,70 M48,40 L56,70 M-30,40 L-24,70 M30,40 L24,70', 'none', { w: 5 }) + line('M-48,40 L-56,70 M48,40 L56,70', C.brown, 3) +
    path('M-52,0 C-40,-12 -20,-8 -10,-4 L40,-6 C50,-8 56,-4 54,0 Z', C.ochre, { w: 1.6 }) + line('M-44,-4 l-6,-8 M-30,-6 l-2,-9 M40,-6 l6,-8 M28,-6 l3,-8', C.goldD, 1.4) +
    path('M-40,-8 C-40,-24 30,-26 34,-10 C36,0 -40,4 -40,-8 Z', C.white) + line('M-24,-18 L-20,-2 M-6,-20 L-4,0 M12,-20 L12,0', C.whiteS, 1.6) +
    g(L.circ(48, -30, 26, C.gold, { w: 2 }) + path('M48,-56 L48,-4 M22,-30 L74,-30', 'none', { w: 0 }) + path('M44,-56 L52,-56 L52,-4 L44,-4 Z M22,-34 L74,-34 L74,-26 L22,-26 Z', C.red, { w: 1.4 }) + circ(48, -30, 14, C.skin, { w: 1.8 }) +
      line('M42,-32 q2,-2 4,0 M50,-32 q2,-2 4,0 M45,-24 q3,2 6,0', C.skinD, 1.1) + path('M34,-36 C36,-46 60,-46 62,-36 C56,-42 40,-42 34,-36 Z', L.HAIR.brown, { w: 1 }), 'translate(-10,0)'), x, y, s);
}
function oxDonkey(x, y, s) {
  const ox = path('M-30,-10 C-40,-30 -30,-50 0,-50 C30,-50 40,-30 30,-10 C24,10 14,26 0,28 C-14,26 -24,10 -30,-10 Z', C.brownL) + path('M-30,-36 C-50,-44 -58,-62 -52,-70 C-46,-60 -36,-52 -26,-46 Z M30,-36 C50,-44 58,-62 52,-70 C46,-60 36,-52 26,-46 Z', C.cream, { w: 1.6 }) +
    path('M-16,10 C-16,26 16,26 16,10 C16,4 -16,4 -16,10 Z', C.skinS, { w: 1.6 }) + circ(-7, 14, 2.4, C.lead, { w: 0 }) + circ(7, 14, 2.4, C.lead, { w: 0 }) + circ(-14, -20, 3.4, C.lead, { w: 0 }) + circ(14, -20, 3.4, C.lead, { w: 0 });
  const dk = path('M-22,-10 C-26,-30 -18,-44 0,-44 C18,-44 26,-30 22,-10 C18,8 10,24 0,26 C-10,24 -18,8 -22,-10 Z', C.stoneL) + path('M-16,-36 C-24,-70 -18,-86 -10,-88 C-6,-70 -6,-52 -8,-40 Z M16,-36 C24,-70 18,-86 10,-88 C6,-70 6,-52 8,-40 Z', C.stoneL, { w: 1.8 }) +
    line('M-14,-42 C-18,-62 -14,-76 -11,-80 M14,-42 C18,-62 14,-76 11,-80', C.stone, 2) + path('M-12,8 C-12,24 12,24 12,8 C12,2 -12,2 -12,8 Z', C.whiteS, { w: 1.4 }) + circ(-10, -18, 3, C.lead, { w: 0 }) + circ(10, -18, 3, C.lead, { w: 0 });
  return T(g(ox, 'translate(-40,0)') + g(dk, 'translate(46,-6)'), x, y, s);
}
function stable(x, y, w, h) {   // timber beams above, a straw floor below
  return path(`M${x - 5},${y + h * .82} L${x + w + 5},${y + h * .8} L${x + w + 5},${y + h + 5} L${x - 5},${y + h + 5} Z`, C.ochre) + line(`M${x + 10},${y + h * .86} l14,-6 M${x + 40},${y + h * .9} l12,-8 M${x + w - 50},${y + h * .87} l12,-6 M${x + w - 20},${y + h * .91} l10,-8`, C.goldD, 1.6) +
    path(`M${x - 5},${y + h * .25} L${x + w + 5},${y + h * .25} L${x + w + 5},${y + h * .28} L${x - 5},${y + h * .28} Z`, C.brown, { w: 2 });
}
function fence(x, y, w) { return path(`M${x - 5},${y} L${x + w},${y} L${x + w},${y + 12} L${x - 5},${y + 12} Z M${x - 5},${y + 34} L${x + w},${y + 34} L${x + w},${y + 46} L${x - 5},${y + 46} Z`, C.brownL, { w: 2 }) +
  [0.15, .5, .85].map((t) => path(`M${x + w * t - 6},${y - 10} L${x + w * t + 6},${y - 10} L${x + w * t + 6},${y + 90} L${x + w * t - 6},${y + 90} Z`, C.brown, { w: 2 })).join(''); }
function ship(x, y, s) {   // a small sailing ship with a cross on its sail
  return T(path('M-60,0 L60,0 L44,26 L-44,26 Z', C.brown) + line('M-56,8 L56,8', C.brownD, 1.6) + path('M-2,0 L2,0 L2,-86 L-2,-86 Z', C.brownD, { w: 1.4 }) +
    path('M4,-80 C30,-64 34,-30 26,-10 L4,-10 Z', C.white, { w: 1.8 }) + path('M-4,-80 C-30,-64 -34,-30 -26,-10 L-4,-10 Z', C.whiteS, { w: 1.8 }) + path('M12,-56 L18,-56 L18,-48 L26,-48 L26,-42 L18,-42 L18,-24 L12,-24 L12,-42 L6,-42 L6,-48 L12,-48 Z', C.red, { w: 1 }), x, y, s);
}
function compassRose(x, y, s) {   // the emblem of the Anglican Communion: a compass star with St George's cross, a mitre above
  let pts = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 - Math.PI / 2, r = i % 4 === 0 ? 62 : i % 2 === 0 ? 40 : 22; pts += (i ? 'L' : 'M') + f(Math.cos(a) * r) + ',' + f(Math.sin(a) * r); }
  return T(path(pts + 'Z', C.goldL) + circ(0, 0, 26, C.white, { w: 2 }) + path('M-4,-24 L4,-24 L4,-4 L24,-4 L24,4 L4,4 L4,24 L-4,24 L-4,4 L-24,4 L-24,-4 L-4,-4 Z', C.red, { w: 1.4 }) + circ(0, 0, 36, 'none', { w: 2.4, stroke: C.gold }) +
    g(L.headwear({ head: 'mitre', mitreColor: C.white }), 'translate(0,-38) scale(.42)'), x, y, s);
}
function sheep(x, y, s) { return T(lamb(0, 0, 1), x, y, s); }
function donkeySide(x, y, s) {
  return T(path('M-70,-10 C-74,-34 -40,-44 0,-42 C40,-44 64,-34 66,-14 C66,4 40,12 0,12 C-40,12 -66,6 -70,-10 Z', C.stoneL) +
    path('M54,-30 C64,-56 84,-70 102,-62 C112,-58 116,-46 108,-40 C98,-34 86,-36 76,-28 C70,-22 64,-18 58,-18 Z', C.stoneL) + path('M90,-64 C88,-90 94,-104 100,-104 C104,-90 100,-74 98,-62 Z M80,-60 C74,-86 78,-100 84,-100 C90,-86 88,-72 88,-60 Z', C.stoneL, { w: 1.8 }) +
    circ(98, -52, 2.6, C.lead, { w: 0 }) + line('M110,-44 l-6,2', C.lead, 1.4) + line('M-60,-12 C-30,-20 30,-20 56,-14', C.stone, 1.6) +
    path('M-56,8 L-62,70 L-52,70 L-44,10 M-30,10 L-28,70 L-18,70 L-18,10 M30,10 L28,70 L38,70 L42,10 M50,6 L60,70 L70,70 L62,4', C.stoneL, { w: 2 }) + path('M-70,-10 C-86,-4 -90,14 -86,30', 'none', { w: 3 }) +
    path('M-30,-40 L40,-40 L44,0 L-34,0 Z', C.red, { w: 2 }) + line('M-30,-34 L40,-34 M-32,-6 L42,-6', C.gold, 3), x, y, s);
}
function donkeySideBare() { return donkeySide(0, 0, 1).replace(/<path d="M-30,-40 L40,-40 L44,0 L-34,0 Z"[^>]*\/>/, '').replace(/<path d="M-30,-34 L40,-34 M-32,-6 L42,-6"[^>]*\/>/, ''); }
function cloud(x, y, w, s) { let d = `M${-w / 2},10`; const n = 6; for (let i = 0; i < n; i++) d += ` a${w / n / 2},${w / n / 2.4} 0 0 1 ${w / n},0`; d += ` C${w / 2 + 10},20 ${w / 2},34 ${w / 2 - 20},34 L${-w / 2 + 20},34 C${-w / 2},34 ${-w / 2 - 10},20 ${-w / 2},10 Z`;
  return T(path(d, C.white, { w: 2.2 }) + line(`M${-w / 2 + 20},24 Q0,30 ${w / 2 - 20},24`, C.whiteS, 1.6), x, y, s || 1); }
function tomb(x, y, s) {
  return T(path('M-110,80 L-110,-30 C-110,-90 -60,-120 0,-120 C60,-120 110,-90 110,-30 L110,80 Z', C.stone) + line('M-110,-20 L110,-20 M-110,30 L110,30 M-60,-120 L-60,80 M60,-120 L60,80 M0,-120 L0,-20', C.stoneL, 1.6, .7) +
    path('M-56,80 L-56,-10 C-56,-50 -30,-66 0,-66 C30,-66 56,-50 56,-10 L56,80 Z', '#14100c') + circ(92, 34, 50, C.stoneL, { w: 3 }) + circ(92, 34, 34, 'none', { w: 1.4, stroke: C.stone }) +
    path('M-46,40 L40,40 L40,62 L-46,62 Z', C.white, { w: 1.6 }) + line('M-40,48 L34,48 M-40,55 L30,55', C.whiteS, 1.2), x, y, s);
}
function table(x, y, w, s) {
  return T(path(`M${-w / 2},0 L${w / 2},0 L${w / 2 - 10},60 L${-w / 2 + 10},60 Z`, C.white) + line(`M${-w / 2 + 20},0 L${-w / 2 + 26},60 M0,0 L0,60 M${w / 2 - 20},0 L${w / 2 - 26},60`, C.whiteS, 1.6) + path(`M${-w / 2},0 L${w / 2},0 L${w / 2},8 L${-w / 2},8 Z`, C.gold, { w: 1.6 }) +
    P.chalice(-20, -26, 1) + path('M20,-10 C20,-22 50,-22 50,-10 Z', C.ochre) + line('M26,-14 l4,-4 M34,-14 l4,-4 M42,-14 l4,-4', C.goldD, 1.2) + path(`M${-w / 2 + 30},-6 C${-w / 2 + 40},-16 ${-w / 2 + 70},-16 ${-w / 2 + 76},-6 C${-w / 2 + 70},0 ${-w / 2 + 40},0 ${-w / 2 + 30},-6 Z`, C.blueL) + circ(-w / 2 + 70, -8, 1.6, C.lead, { w: 0 }), x, y, s);
}
function well(x, y, s) {
  return T(path('M-70,0 L70,0 L70,70 L-70,70 Z', C.stone) + line('M-70,24 L70,24 M-70,48 L70,48 M-40,0 L-40,24 M10,0 L10,24 M50,0 L50,24 M-20,24 L-20,48 M30,24 L30,48 M-50,48 L-50,70 M0,48 L0,70 M40,48 L40,70', C.stoneL, 1.6, .8) +
    path('M-76,-8 C-76,-18 76,-18 76,-8 L76,4 C76,12 -76,12 -76,4 Z', C.stoneL) + path('M-60,-8 C-60,-14 60,-14 60,-8 C60,-2 -60,-2 -60,-8 Z', C.water, { w: 1.6 }), x, y, s);
}
function rocks(x, y, w) { return path(`M${x},${y + 40} L${x + w * .1},${y + 10} L${x + w * .22},${y + 24} L${x + w * .34},${y - 6} L${x + w * .5},${y + 20} L${x + w * .64},${y - 2} L${x + w * .8},${y + 18} L${x + w * .9},${y + 4} L${x + w},${y + 30} L${x + w},${y + 200} L${x},${y + 200} Z`, C.ochre) +
  line(`M${x + w * .22},${y + 24} L${x + w * .3},${y + 60} M${x + w * .5},${y + 20} L${x + w * .46},${y + 70} M${x + w * .8},${y + 18} L${x + w * .84},${y + 66}`, shade(C.ochre, -.35), 1.6) + path(`M${x},${y + 90} C${x + w * .3},${y + 70} ${x + w * .6},${y + 96} ${x + w},${y + 80} L${x + w},${y + 200} L${x},${y + 200} Z`, shade(C.ochre, -.25), { w: 2 }); }
function wreath(x, y, s) {
  let leaves = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, cx = Math.cos(a) * 46, cy = Math.sin(a) * 16; leaves += g(path('M0,-6 C-10,-4 -14,4 -16,10 C-6,8 0,4 0,-6 Z', i % 2 ? C.green : C.greenL, { w: 1.2 }), `translate(${cx},${cy}) rotate(${a * 57 + 90})`); }
  const cand = (cx, col, lit) => path(`M${cx - 6},-36 L${cx + 6},-36 L${cx + 6},4 L${cx - 6},4 Z`, col, { w: 1.6 }) + (lit ? flame(cx, -42, .5) : line(`M${cx},-36 l0,-6`, C.lead, 1.4));
  return T(cand(-40, C.purpleL, true) + cand(-14, C.purpleL, true) + cand(40, C.purpleL, true) + cand(14, C.rose, true) + leaves + [-30, 0, 30].map((cx) => circ(cx, 14, 3.2, C.red, { w: 1 })).join(''), x, y, s);
}
function thorns(x, y, s) {
  let d = ''; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r1 = 30, cx = Math.cos(a) * r1, cy = Math.sin(a) * r1 * .55; d += `M${f(cx)},${f(cy)} l${f(Math.cos(a + 1) * 12)},${f(Math.sin(a + 1) * 12)}`; }
  return T(line('M-36,0 a36,20 0 1 0 72,0 a36,20 0 1 0 -72,0 M-30,4 a30,16 0 1 0 60,0 a30,16 0 1 0 -60,0', C.lead, 7) + line('M-36,0 a36,20 0 1 0 72,0 a36,20 0 1 0 -72,0 M-30,4 a30,16 0 1 0 60,0 a30,16 0 1 0 -60,0', C.brownL, 4) + line(d, C.brownL, 2.4), x, y, s);
}
const f = (n) => (+n).toFixed(1);
function crowns3(x, y, s) { const c = (cx, cy) => g(L.headwear({ head: 'crown' }), `translate(${cx},${cy}) scale(.9)`); return T(c(-46, 20) + c(0, 0) + c(46, 20) + star(0, -70, 20, 8, C.goldL), x, y, s); }
function chiRho(x, y, s) { return T(line('M0,-40 L0,40 M-26,-22 L26,22 M26,-22 L-26,22', C.lead, 9) + line('M0,-40 L0,40 M-26,-22 L26,22 M26,-22 L-26,22', C.goldL, 5) + line('M0,-40 C22,-40 22,-12 0,-12', C.lead, 9) + line('M0,-40 C22,-40 22,-12 0,-12', C.goldL, 5), x, y, s); }

/* shared light helpers: place a figure in a light so that its feet stand just above the label */
const inLight = (inner, x, y, w, h, o = {}) => { const top = (o.top || .3) + .05, k = (o.k || 1) * 1.02; return T(inner, x + w / 2 + (o.dx || 0), y + h * top, o.s || Math.min((h * (1 - top) - 58) / 512, (h * .62 - 20) / 512 * k * 1.04), o.flip); };


/* a kneeling figure placed with its knees on the floor line (the same size as standing figures in that light) */
const kneelAt = (inner, x, y, w, h, o = {}) => { const s = (h * .65 - 58) / 512 * (o.k || 1); return T(inner, x + w / 2 + (o.dx || 0), y + h - 58 - 340 * s, s, o.flip); };
function lectern(x, floorY, s) {   // a reading desk with an open book, standing on the floor
  return T(path('M-30,0 L30,0 L22,-12 L-22,-12 Z', C.brown) + path('M-6,-12 L6,-12 L6,-120 L-6,-120 Z', C.brownL, { w: 1.8 }) + circ(0, -70, 9, C.brownL, { w: 1.6 }) +
    path('M-44,-118 L44,-138 L48,-126 L-40,-106 Z', C.brown) + g(P.book(0, 0, { s: .95 }), 'translate(2,-140) rotate(-13)'), x, floorY, s);
}
function oxSide(x, y, s) {   // an ox standing, side view, facing left
  return T(path('M-70,-14 C-72,-40 -40,-50 0,-50 C40,-52 70,-42 72,-14 C72,6 44,14 0,14 C-44,14 -70,8 -70,-14 Z', C.brownL) +
    path('M-60,-30 C-80,-36 -100,-30 -108,-14 C-114,0 -110,16 -100,22 C-92,26 -82,22 -76,12 C-70,2 -64,-10 -58,-14 Z', C.brownL) + path('M-112,4 C-112,16 -98,24 -92,18 C-96,10 -104,4 -112,4 Z', C.skinS, { w: 1.4 }) +
    path('M-90,-30 C-96,-48 -112,-56 -124,-54 C-114,-48 -106,-40 -102,-28 Z M-74,-34 C-72,-52 -60,-62 -48,-62 C-56,-54 -62,-44 -64,-32 Z', C.cream, { w: 1.6 }) + circ(-94, -10, 2.6, C.lead, { w: 0 }) +
    line('M-40,-44 C-20,-36 20,-36 50,-42', shade(C.brownL, -.3), 1.6) + path('M-56,10 L-60,70 L-48,70 L-42,12 M-30,12 L-28,70 L-16,70 L-16,12 M30,12 L28,70 L40,70 L44,10 M54,8 L60,70 L72,70 L66,4', C.brownL, { w: 2 }) +
    line('M72,-20 C86,-10 88,14 84,36', C.lead, 4) + line('M72,-20 C86,-10 88,14 84,36', C.brownL, 2), x, y, s);
}
function infant(x, y, s) {   // the Christ Child in swaddling bands, with a cross halo
  return T(circ(0, -30, 22, C.gold, { w: 2 }) + path('M-3,-52 L3,-52 L3,-8 L-3,-8 Z M-24,-33 L24,-33 L24,-27 L-24,-27 Z', C.red, { w: 1 }) +
    path('M-16,-14 C-22,10 -16,50 0,60 C16,50 22,10 16,-14 Z', C.white) + line('M-17,4 L17,10 M-16,24 L16,30 M-11,42 L11,47', C.whiteS, 2) +
    circ(0, -26, 14, C.skin, { w: 1.8 }) + path('M-13,-30 C-12,-42 12,-42 13,-30 C8,-36 -8,-36 -13,-30 Z', L.HAIR.brown, { w: 1 }) +
    line('M-7,-26 q2.5,-2 5,0 M2,-26 q2.5,-2 5,0', C.lead, 1.3) + line('M-3,-19 q3,2 6,0', C.skinD, 1.2) + `<circle cx="-8" cy="-21" r="3" fill="#e09a85" opacity=".3"/><circle cx="8" cy="-21" r="3" fill="#e09a85" opacity=".3"/>`, x, y, s);
}
const crook = (x, y1, y2) => P.staff(x, y1, y2, { c: C.brownL }) + line(`M${x},${y1 + 4} C${x - 2},${y1 - 30} ${x + 36},${y1 - 34} ${x + 34},${y1 - 6}`, C.lead, 8) + line(`M${x},${y1 + 4} C${x - 2},${y1 - 30} ${x + 36},${y1 - 34} ${x + 34},${y1 - 6}`, C.brownL, 4.6);

const SEASONS = {
  ordinary: {
    name: 'Olağan dönem', ground: 'quarryV', medal: { draw: (x, y, r) => compassRose(x, y, r / 80), ground: C.blue },
    verse: ['“Gerçek sizi', 'özgür kılacak.”'], ref: 'YUHANNA 8:32',
    sceneL: { label: 'AUGUSTINUS KENT’TE · 597',
      left: (x, y, w, h) => water(x, y + h * .66, w, h * .12) + ground(x, y + h * .74, w, h * .3, C.greenL, C.green) + inLight(fig({ hair: 'grey', hairStyle: 'tonsure', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', head: 'mitre', dress: 'chasuble', pallium: true, tunic: C.white, mantle: C.red, pose: 'staff', staffBehind: P.crossStaff(54, -150, 500), leftItem: P.closedBook(-22, 206, { cover: C.blue }), gaze: .7 }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => water(x, y + h * .66, w, h * .12) + ground(x, y + h * .74, w, h * .3, C.greenL, C.green) + kneelAt(fig({ hair: 'auburn', hairStyle: 'short', beard: 'full', head: 'crown', tunic: C.blue, mantle: C.red, trim: C.gold, kneel: true, pose: 'pray', gaze: -.7, gazeY: -.6 }), x, y, w, h),
      rose: (x, y, r) => water(x - r, y + r * .1, 2 * r, r) + ship(x, y + r * .1, r / 90) },
    sceneR: { label: 'ORTAK DUA KİTABI · 1549',
      left: (x, y, w, h) => inLight(fig({ hair: 'white', hairStyle: 'short', beard: 'long', beardColor: 'white', age: 2, head: 'skullcap', tunic: C.white, mantle: '#2a2724', trim: C.red, collarColor: C.white, pose: 'offer', item: P.closedBook(0, 206, { cover: C.red }), gaze: .6 }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => inLight(fig({ female: true, head: 'veil', veilColor: C.cream, veilTrim: false, tunic: C.blue, mantle: C.green, pose: 'book', bookCover: C.red, gaze: -.5 }), x, y, w, h, { top: .32, dx: -6 }),
      rose: (x, y, r) => P.closedBook(x, y, { s: r / 34, cover: C.red }) },
    saintsL: [{ label: 'AZİZ ALBAN', o: { hair: 'brown', hairStyle: 'short', halo: 'plain', tunic: C.stoneL, mantle: C.red, trim: C.gold, pose: 'staff', staffBehind: P.crossStaff(54, -120, 500), leftItem: P.palm(-22, 250, -10, .9) } },
      { label: 'WHITBY’Lİ HİLDA', o: { female: true, head: 'veil', veilColor: '#2a2724', age: 1, halo: 'plain', tunic: C.cream, mantle: '#2a2724', trim: C.goldD, pose: 'staff', staffBehind: P.crosier(54, -80, 500), leftItem: P.closedBook(-22, 206, { cover: C.red }) } }],
    saintsR: [{ label: 'GEORGE HERBERT', o: { hair: 'dark', hairStyle: 'shoulder', beard: 'none', halo: 'plain', tunic: '#2a2724', mantle: '#2a2724', trim: C.goldD, collarColor: C.white, pose: 'hold', item: P.lute(4, 196, 24) } },
      { label: 'SAMUEL CROWTHER', labelSize: 11, o: { skinTone: 'dark', hair: 'grey', hairStyle: 'short', beard: 'short', beardColor: 'grey', age: 2, halo: 'plain', tunic: C.white, mantle: '#2a2724', trim: C.red, collarColor: C.white, pose: 'book', bookCover: C.red } }],
    phone: { label: 'KENT · 597', draw: () => '' }
  },
  advent: {
    name: 'Advent', ground: 'quarryP', medal: { draw: (x, y, r) => wreath(x, y + 12, r / 70), ground: C.purpleD },
    verse: ['“Rab’bin yolunu hazırlayın.”'], ref: 'YEŞAYA 40:3',
    sceneL: { label: 'MÜJDE · MESİH’İN HABERİ',
      left: (x, y, w, h) => inLight(fig({ hair: 'blond', hairStyle: 'curly', halo: 'plain', wings: true, tunic: C.white, mantle: C.teal, pose: 'point', leftItem: P.lily(-30, 110, 300), gaze: .7 }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => lectern(x + w * .86, y + h - 58, .62) + inLight(fig(MARY, { pose: 'pray', gaze: -.6 }), x, y, w, h, { top: .32, dx: -12 }),
      rose: (x, y, r) => rays(x, y, 22, r, 18, C.goldL, 3) + dove(x, y, r / 110, { halo: true }) },
    sceneR: { label: 'ÇÖLDE YANKILANAN SES',
      left: (x, y, w, h) => inLight(fig({ hair: 'grey', hairStyle: 'bald', beard: 'long', beardColor: 'grey', age: 2, halo: 'plain', tunic: C.green, mantle: C.red, pose: 'hold', item: P.scroll(-17, 150, { h: 130 }) }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => inLight(fig({ hair: 'dark', hairStyle: 'long', beard: 'full', halo: 'plain', dress: 'camel', tunic: C.brownL, mantle: C.red, mantleStyle: 'drape', pose: 'point', leftItem: P.crossStaff(-34, -150, 500), stern: true, gaze: -.6 }), x, y, w, h, { top: .3 }) +
        lamb(x + w * .74, y + h * .8, .55),
      rose: (x, y, r) => wreath(x, y + 10, r / 80) },
    saintsL: [{ label: 'AZİZ NİKOLAOS', o: { hair: 'white', hairStyle: 'bald', beard: 'full', beardColor: 'white', age: 2, halo: 'plain', head: 'mitre', dress: 'chasuble', mantle: C.red, tunic: C.white, pallium: true, pose: 'bless', leftItem: P.closedBook(-26, 196, { cover: C.blue }) + P.gift(-26, 160, 'box', .5) } },
      { label: 'NICHOLAS FERRAR', o: { hair: 'brown', hairStyle: 'short', beard: 'pointed', halo: 'plain', tunic: C.white, mantle: '#2a2724', collarColor: C.white, pose: 'book', bookCover: C.red, trim: C.goldD } }],
    saintsR: [{ label: 'ELİZABET', o: { female: true, head: 'veil', veilColor: C.cream, veilTrim: false, age: 2, halo: 'plain', tunic: C.green, mantle: C.ochre, pose: 'chest' } },
      { label: 'AZİZ YUSUF', o: { hair: 'grey', hairStyle: 'short', beard: 'full', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.brownL, pose: 'staff', staffBehind: P.lily(54, -60, 500) } }],
    phone: { label: 'MÜJDE', draw: (x, y, w, h) => inLight(fig(MARY, { pose: 'pray', gaze: -.4 }), x, y, w, h, { top: .36 }) + dove(x + w * .22, y + h * .2, .5, { halo: true }) + rays(x + w * .22, y + h * .2, 10, 90, 9, C.goldL, 2, .3, 1.6) }
  },
  christmas: {
    name: 'Noel', ground: 'quarryG', medal: { draw: (x, y, r) => star(x, y, r * .7, 8, C.goldL) + star(x, y, r * .36, 8, C.white), ground: C.blue },
    verse: ['“Söz insan oldu', 've aramızda yaşadı.”'], ref: 'YUHANNA 1:14',
    sceneL: { label: 'MESİH’İN DOĞUŞU',
      left: (x, y, w, h) => stable(x, y, w, h) + kneelAt(fig(MARY, { kneel: true, pose: 'pray', gaze: .7 }), x, y, w, h, { dx: -34 }) + manger(x + w * .7, y + h * .83, .74),
      right: (x, y, w, h) => stable(x, y, w, h) + T(donkeySideBare(), x + w * .44, y + h * .64, .45, true) + oxSide(x + w * .5, y + h * .73, .52) + fence(x, y + h * .75, w * .6) + inLight(fig({ hair: 'grey', hairStyle: 'short', beard: 'full', beardColor: 'grey', age: 2, halo: 'plain', tunic: C.green, mantle: C.ochre, pose: 'staff', staffBehind: P.staff(54, -40, 500), gaze: -.6 }), x, y, w, h, { top: .3, dx: 66, k: .92 }),
      rose: (x, y, r) => rays(x, y, 16, r, 24, C.goldL, 3) + star(x, y, r * .45, 8, C.goldL) + star(x, y, r * .2, 8, C.white) },
    sceneR: { label: 'ÇOBANLARA MÜJDE',
      left: (x, y, w, h) => rays(x + w / 2, y + 40, 20, h, 14, C.goldL, 2.4, .6, 2.5) + inLight(fig({ hair: 'blond', hairStyle: 'curly', halo: 'plain', wings: true, tunic: C.white, mantle: C.red, pose: 'open', gaze: .5 }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => ground(x, y + h * .74, w, h * .3, C.greenL, C.green) + inLight(fig({ hair: 'brown', hairStyle: 'curly', beard: 'short', tunic: C.brownL, mantle: C.green, mantleStyle: 'drape', pose: 'staff', staffBehind: crook(54, -80, 500), gazeY: -1.6, gaze: -.5 }), x, y, w, h, { top: .3, dx: 10 }) + sheep(x + w * .28, y + h * .84, .6),
      rose: (x, y, r) => [0, 1, 2, 3, 4, 5, 6].map((i) => star(x + Math.cos(i * .9) * r * .6, y + Math.sin(i * .9) * r * .6, 9, 5, C.goldL)).join('') + star(x, y, r * .3, 8, C.white) },
    saintsL: [{ label: 'AZİZ İSTEFANOS', o: { hair: 'dark', hairStyle: 'tonsure', halo: 'plain', dress: 'dalmatic', tunic: C.white, mantle: C.red, mantleStyle: 'none', pose: 'hold', item: P.closedBook(0, 214, { cover: C.green }) + P.stones(0, 186) + P.palm(46, 230, 14, .9) } },
      { label: 'ELÇİ YUHANNA', o: { hair: 'auburn', hairStyle: 'shoulder', halo: 'plain', tunic: C.green, mantle: C.red, pose: 'hold', item: P.chalice(0, 186, 1.2) } }],
    saintsR: [{ label: 'SİMEON', o: { hair: 'white', hairStyle: 'bald', beard: 'long', beardColor: 'white', age: 2, halo: 'plain', tunic: C.blue, mantle: C.ochre, pose: 'offer', item: infant(0, 178, 1.15) } },
      { label: 'ANNA PEYGAMBER', o: { female: true, head: 'veil', veilColor: C.purple, age: 2, halo: 'plain', tunic: C.ochre, mantle: C.purple, pose: 'hold', item: P.scroll(-17, 160, { h: 110 }) } }],
    phone: { label: 'MESİH’İN DOĞUŞU', draw: (x, y, w, h) => rays(x + w / 2, y + 40, 10, h * .6, 14, C.goldL, 2) + star(x + w / 2, y + 60, 24, 8, C.goldL) + inLight(fig(MARY, { kneel: true, pose: 'pray', gaze: .7 }), x, y, w, h, { top: .44, dx: -40, k: .8 }) + manger(x + w * .68, y + h * .82, .66) }
  },
  epiphany: {
    name: 'Epifani', ground: 'quarry', medal: { draw: (x, y, r) => crowns3(x, y + 14, r / 70), ground: C.blue },
    verse: ['“Uluslar senin ışığına', 'gelecek.”'], ref: 'YEŞAYA 60:3',
    sceneL: { label: 'MÜNECCİMLER',
      left: (x, y, w, h) => inLight(fig({ hair: 'auburn', hairStyle: 'short', beard: 'forked', head: 'turban', turbanColor: C.white, age: 1, tunic: C.purple, mantle: C.gold, pose: 'offer', item: P.gift(0, 208, 'urn', 1.1), gaze: .7 }), x, y, w, h, { top: .3, dx: -26, k: .9 }) +
        kneelAt(fig({ hair: 'grey', hairStyle: 'bald', beard: 'long', beardColor: 'grey', age: 2, head: 'crown', tunic: C.teal, mantle: C.red, kneel: true, pose: 'offer', item: P.gift(0, 208, 'box', 1.1), gaze: .7 }), x, y, w, h, { dx: 24 }),
      right: (x, y, w, h) => inLight(fig(MARY, { pose: 'hold', item: infant(0, 178, 1.15), gaze: -.5 }), x, y, w, h, { top: .3 }),
      rose: (x, y, r) => rays(x, y, 16, r, 20, C.goldL, 3) + star(x, y, r * .5, 8, C.goldL) + star(x, y, r * .22, 8, C.white) },
    sceneR: { label: 'RAB’BİN VAFTİZİ',
      left: (x, y, w, h) => ground(x, y + h * .72, w, h * .3, C.ochre, C.brownL) + inLight(fig({ hair: 'dark', hairStyle: 'long', beard: 'full', halo: 'plain', dress: 'camel', tunic: C.brownL, mantle: C.red, mantleStyle: 'drape', pose: 'point', leftItem: P.crossStaff(-34, -150, 500), gaze: .7 }), x, y, w, h, { top: .3, dx: -8 }),
      right: (x, y, w, h) => inLight(fig(CHRIST, { mantleStyle: 'none', tunic: C.white, pose: 'pray', gaze: 0 }), x, y, w, h, { top: .3 }) + water(x, y + h * .7, w, h * .3) + line(`M${x + 10},${y + h * .7} L${x + w - 10},${y + h * .7}`, C.waterL, 3),
      rose: (x, y, r) => rays(x, y, 16, r, 14, C.goldL, 3, 1.2, 1.95 * Math.PI) + dove(x, y, r / 110, { halo: true }) },
    saintsL: [{ label: 'AZİZ POLİKARPOS', o: { hair: 'white', hairStyle: 'bald', beard: 'long', beardColor: 'white', age: 2, halo: 'plain', head: 'mitre', dress: 'chasuble', mantle: C.green, tunic: C.white, pose: 'hold', item: P.closedBook(-20, 214, { cover: C.red }) + P.palm(24, 240, 10, .9) } },
      { label: 'ELÇİ PAVLUS', o: { hair: 'dark', hairStyle: 'bald', beard: 'pointed', age: 1, halo: 'plain', tunic: C.green, mantle: C.red, pose: 'staff', staffBehind: P.sword(54, -40, 260), leftItem: P.closedBook(-22, 206, { cover: C.blue }) } }],
    saintsR: [{ label: 'AZİZ TİMOTEOS', o: { hair: 'brown', hairStyle: 'short', beard: 'stubble', halo: 'plain', head: 'mitre', dress: 'chasuble', mantle: C.blue, tunic: C.white, pose: 'book', bookCover: C.red } },
      { label: 'AZİZ TİTUS', o: { hair: 'black', hairStyle: 'curly', beard: 'short', halo: 'plain', tunic: C.white, mantle: C.teal, pose: 'bless', leftItem: P.scroll(-40, 170, { h: 80, w: 28 }) } }],
    phone: { label: 'MÜNECCİMLER', draw: (x, y, w, h) => star(x + w / 2, y + 60, 26, 8, C.goldL) + rays(x + w / 2, y + 60, 30, h * .5, 10, C.goldL, 2, 1, 2.1) + inLight(fig({ hair: 'black', hairStyle: 'short', beard: 'pointed', head: 'crown', tunic: C.teal, mantle: C.red, pose: 'offer', item: P.gift(0, 208, 'box', 1.1) }), x, y, w, h, { top: .36 }) }
  },
  lent: {
    name: 'Büyük Perhiz', ground: 'quarryP', medal: { draw: (x, y, r) => thorns(x, y, r / 46), ground: C.purpleD },
    verse: ['“Tövbe edin ve', 'Müjde’ye inanın.”'], ref: 'MARKOS 1:15',
    sceneL: { label: 'ÇÖLDE KIRK GÜN',
      left: (x, y, w, h) => rocks(x, y + h * .66, w) + inLight(fig(CHRIST, { pose: 'bless', leftItem: '', gaze: .7, stern: true }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => rocks(x, y + h * .7, w) + inLight(fig({ skinTone: 'demon', hair: 'black', hairStyle: 'short', beard: 'none', horns: true, pointy: true, grin: true, stern: true, eyeColor: '#c41e1e', wings: 'bat', tunic: '#3a2440', mantle: '#1f1a22', trim: '#7a1c28', collarColor: '#3a2440', pose: 'offer', item: g(path('M-16,-4 C-16,-14 -4,-16 0,-11 C4,-16 14,-14 14,-4 C14,6 2,8 -2,8 C-9,8 -16,6 -16,-4 Z', '#b3a88f') + path('M2,-16 C2,-24 15,-24 15,-14 C15,-9 8,-7 5,-9 C2,-10 2,-13 2,-16 Z', '#9a907a', { w: 1.6 }) + path('M-13,-14 C-13,-21 -3,-21 -3,-15 C-3,-11 -10,-10 -13,-14 Z', '#c4baa2', { w: 1.6 }), 'translate(0,200) scale(1.6)'), gaze: -.8 }), x, y, w, h, { top: .3 }),
      rose: (x, y, r) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => star(x + Math.cos(i * .7) * r * .55, y - 10 + Math.sin(i * .7) * r * .45, 7, 5, C.goldL)).join('') + path(`M${x - r},${y + r * .5} L${x - r * .4},${y + r * .1} L${x},${y + r * .4} L${x + r * .5},${y} L${x + r},${y + r * .4} L${x + r},${y + r} L${x - r},${y + r} Z`, C.ochre) },
    sceneR: { label: 'YAŞAM SUYU',
      left: (x, y, w, h) => inLight(fig(CHRIST, { pose: 'bless', leftItem: '', gaze: .7 }), x, y, w, h, { top: .3 }) + well(x + w * .96, y + h * .82, .7),
      right: (x, y, w, h) => well(x + w * .04, y + h * .82, .7) + inLight(fig({ female: true, head: 'veil', veilColor: C.teal, veilTrim: false, tunic: C.ochre, mantle: C.teal, pose: 'hold', item: P.jar(0, 196, 1.3), gaze: -.7 }), x, y, w, h, { top: .3, dx: 10 }),
      rose: (x, y, r) => water(x - r, y - r * .1, 2 * r, r * 1.2) + rays(x, y - r * .3, 10, r, 12, C.goldL, 2.4, Math.PI, 2 * Math.PI) + circ(x, y - r * .3, r * .22, C.goldL, { w: 2 }) },
    saintsL: [{ label: 'AZİZ EFREM', o: { hair: 'dark', hairStyle: 'tonsure', beard: 'long', age: 1, halo: 'plain', dress: 'dalmatic', tunic: C.white, mantle: C.purple, mantleStyle: 'none', pose: 'hold', item: P.harp(0, 196, 1.1) } },
      { label: 'AZİZ BASİLEİOS', o: { hair: 'dark', hairStyle: 'bald', beard: 'long', age: 1, halo: 'plain', dress: 'chasuble', pallium: true, tunic: C.white, mantle: C.ochre, pose: 'bless', leftItem: P.closedBook(-26, 196, { cover: C.red }) } }],
    saintsR: [{ label: 'MISIRLI MERYEM', o: { female: true, hair: 'grey', hairStyle: 'long', age: 2, halo: 'plain', tunic: C.brownL, mantle: C.brown, pose: 'pray', gaze: 0 } },
      { label: 'AZİZ DAVİD', o: { hair: 'grey', hairStyle: 'short', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', head: 'mitre', dress: 'chasuble', tunic: C.white, mantle: C.green, pose: 'staff', staffBehind: P.crosier(54, -60, 500), leftItem: dove(-22, 180, .5) } }],
    phone: { label: 'ÇÖLDE KIRK GÜN', draw: (x, y, w, h) => rocks(x, y + h * .68, w) + inLight(fig(CHRIST, { pose: 'pray', gazeY: -1 }), x, y, w, h, { top: .34 }) }
  },
  holyweek: {
    name: 'Kutsal Hafta', ground: 'quarryR', medal: { draw: (x, y, r) => P.palm(x - 18, y + 52, -24, r / 80) + P.palm(x + 18, y + 52, 24, r / 80) + thorns(x, y + 30, r / 90), ground: C.redD },
    verse: ['“Rab’bin adıyla gelene', 'övgüler olsun!”'], ref: 'MATTA 21:9',
    sceneL: { label: 'KUDÜS’E GİRİŞ',
      left: (x, y, w, h) => path(`M${x - 5},${y + h * .9} L${x + w + 5},${y + h * .88} L${x + w + 5},${y + h + 5} L${x - 5},${y + h + 5} Z`, C.ochre) + donkeySide(x + w * .46, y + h * .8, 1.05) + T(fig(CHRIST, { kneel: true, pose: 'bless', leftItem: '', gaze: .7, hem: false, front: path('M-40,330 C-44,348 -30,356 -20,352 L-18,334 Z', C.brownD, { w: 1.6 }) }), x + w * .44, y + h * .8 + 28 - 333 * .52, .52),
      right: (x, y, w, h) => inLight(fig({ hair: 'brown', hairStyle: 'short', beard: 'short', tunic: C.green, mantle: C.red, pose: 'staff', staffBehind: P.palm(56, 226, 8, 1.65), gaze: -.6, gazeY: -.8 }), x, y, w, h, { top: .32 }) +
        path(`M${x},${y + h * .9} L${x + w},${y + h * .86} L${x + w},${y + h} L${x},${y + h} Z`, C.blue),
      rose: (x, y, r) => P.palm(x - r * .3, y + r * .7, -30, r / 120) + P.palm(x + r * .3, y + r * .7, 30, r / 120) },
    sceneR: { label: 'SON AKŞAM YEMEĞİ',
      left: (x, y, w, h) => inLight(fig(CHRIST, { pose: 'bless', leftItem: '', gaze: .4 }), x, y, w, h, { top: .26 }) + table(x + w, y + h * .66, w * 2.1, 1),
      right: (x, y, w, h) => inLight(fig({ hair: 'auburn', hairStyle: 'shoulder', halo: 'plain', tunic: C.green, mantle: C.red, pose: 'pray', gaze: -.7, sleepy: true }), x, y, w, h, { top: .28 }) + table(x, y + h * .66, w * 2.1, 1),
      rose: (x, y, r) => P.chalice(x, y + 8, r / 30) + P.host(x, y - r * .5, r / 34) + rays(x, y - r * .5, r * .34, r * .9, 12, C.goldL, 2.4) },
    saintsL: [{ label: 'MECDELLİ MERYEM', o: { female: true, hair: 'auburn', hairStyle: 'long', halo: 'plain', tunic: C.white, mantle: C.red, pose: 'hold', item: P.jar(0, 196, 1.2) } },
      { label: 'ELÇİ PETRUS', o: { hair: 'grey', hairStyle: 'curly', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.ochre, pose: 'hold', item: P.keys(0, 196, -10) } }],
    saintsR: [{ label: 'KİRENELİ SİMUN', o: { hair: 'black', hairStyle: 'curly', beard: 'full', tunic: C.brownL, mantle: C.green, mantleStyle: 'drape', pose: 'staff', staffBehind: g(path('M-9,-330 L9,-330 L9,330 L-9,330 Z M-80,-210 L80,-210 L80,-192 L-80,-192 Z', C.brownL, { w: 2.4 }) + line('M0,-326 L0,326', C.brownD, 1.2, .6), 'translate(40,150) rotate(28)') } },
      { label: 'ARİMATYALI YUSUF', o: { hair: 'grey', hairStyle: 'short', beard: 'pointed', beardColor: 'grey', age: 2, halo: 'plain', tunic: C.purple, mantle: C.gold, pose: 'hold', item: P.jar(0, 196, 1.1) } }],
    phone: { label: 'KUDÜS’E GİRİŞ', draw: (x, y, w, h) => P.palm(x + w * .15, y + h * .5, -16, 1) + P.palm(x + w * .85, y + h * .5, 16, 1) + donkeySide(x + w * .46, y + h * .8, .8) + T(fig(CHRIST, { kneel: true, pose: 'bless', leftItem: '' }), x + w * .42, y + h * .8 - 34 - 146, .44) }
  },
  easter: {
    name: 'Paskalya', ground: 'quarryG', medal: { draw: (x, y, r) => lamb(x - 4, y + 10, r / 64, { halo: true, banner: true }), ground: C.blue },
    verse: ['“Rab gerçekten dirildi!”'], ref: 'LUKA 24:34',
    sceneL: { label: 'BOŞ MEZAR',
      left: (x, y, w, h) => tomb(x + w * .96, y + h * .78, .9) + inLight(fig({ hair: 'blond', hairStyle: 'curly', halo: 'plain', wings: true, tunic: C.white, mantle: C.white, trim: C.gold, pose: 'point', leftItem: '', gaze: .7 }), x, y, w, h, { top: .3, dx: -30 }),
      right: (x, y, w, h) => tomb(x + w * .04, y + h * .78, .9) + inLight(fig({ female: true, hair: 'auburn', hairStyle: 'long', halo: 'plain', tunic: C.white, mantle: C.red, pose: 'hold', item: P.jar(0, 196, 1.2), gaze: -.7 }), x, y, w, h, { top: .3, dx: 30 }),
      rose: (x, y, r) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#b98a3c"/>` + rays(x, y + r * .4, r * .3, r * 1.2, 16, '#ffe6a8', 3, Math.PI, 2 * Math.PI) + circ(x, y + r * .4, r * .3, '#f6d27a', { w: 2 }) + path(`M${x - r},${y + r * .4} L${x + r},${y + r * .4} L${x + r},${y + r} L${x - r},${y + r} Z`, C.greenD) },
    sceneR: { label: 'DİRİLEN MESİH',
      left: (x, y, w, h) => rays(x + w / 2, y + h * .3, 30, h, 16, C.goldL, 2.4) + inLight(fig(CHRIST, { tunic: C.white, mantle: C.red, pose: 'staff', staffBehind: P.banner(54, -110, 500), gaze: .5 }), x, y, w, h, { top: .3 }),
      right: (x, y, w, h) => inLight(fig({ hair: 'dark', hairStyle: 'short', beard: 'short', halo: 'plain', tunic: C.green, mantle: C.ochre, pose: 'point', leftItem: '', gaze: -.7 }), x, y, w, h, { top: .3, flip: true }),
      rose: (x, y, r) => lamb(x - 6, y + 10, r / 64, { halo: true, banner: true }) },
    saintsL: [{ label: 'ELÇİ MARKOS', o: { hair: 'black', hairStyle: 'curly', beard: 'short', halo: 'plain', tunic: C.red, mantle: C.green, pose: 'hold', item: P.closedBook(0, 200, { cover: C.gold }) + P.quill(30, 190, 20) } },
      { label: 'AZİZ GEORGİOS', o: { hair: 'brown', hairStyle: 'curly', halo: 'plain', tunic: C.stoneL, mantle: C.red, trim: C.gold, pose: 'staff', staffBehind: P.staff(54, -180, 500, { c: C.goldD }) + path('M48,-182 L54,-212 L60,-182 Z', C.whiteS, { w: 1.6 }), leftItem: path('M-60,130 L4,130 L4,190 C4,230 -28,250 -28,250 C-28,250 -60,230 -60,190 Z', C.white, { w: 2.4 }) + path('M-34,130 L-22,130 L-22,248 L-34,248 Z M-60,170 L4,170 L4,182 L-60,182 Z', C.red, { w: 1.4 }) } }],
    saintsR: [{ label: 'ELÇİ FİLİPUS', o: { hair: 'grey', hairStyle: 'short', beard: 'full', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.red, pose: 'staff', staffBehind: P.crossStaff(54, -120, 500), leftItem: P.closedBook(-22, 206, { cover: C.green }) } },
      { label: 'AZİZ ATANASİOS', o: { hair: 'white', hairStyle: 'bald', beard: 'short', beardColor: 'white', age: 2, halo: 'plain', dress: 'chasuble', pallium: true, tunic: C.white, mantle: C.gold, pose: 'bless', leftItem: P.closedBook(-26, 196, { cover: C.red }) } }],
    phone: { label: 'DİRİLEN MESİH', draw: (x, y, w, h) => rays(x + w / 2, y + h * .3, 30, h, 14, C.goldL, 2) + inLight(fig(CHRIST, { tunic: C.white, mantle: C.red, pose: 'staff', staffBehind: P.banner(54, -110, 500) }), x, y, w, h, { top: .34 }) }
  },
  pentecost: {
    name: 'Pentekost', ground: 'quarryR', medal: { draw: (x, y, r) => dove(x, y - 10, r / 70, { halo: true }) + [-2, -1, 0, 1, 2].map((i) => flame(x + i * r * .28, y + r * .55 - Math.abs(i) * 6, r / 90)).join(''), ground: C.redD },
    verse: ['“Hepsi Kutsal Ruh’la', 'doldu.”'], ref: 'ELÇİLERİN İŞLERİ 2:4',
    sceneL: { label: 'GÖĞE YÜKSELİŞ',
      left: (x, y, w, h) => rays(x + w / 2, y + h * .3, 30, h, 14, C.goldL, 2.4) + inLight(fig(CHRIST, { tunic: C.white, mantle: C.red, pose: 'open', gazeY: -.6 }), x, y, w, h, { top: .26, k: .92 }) + cloud(x + w / 2, y + h * .8, w * 1.05, 1),
      right: (x, y, w, h) => inLight(fig({ hair: 'grey', hairStyle: 'curly', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.ochre, pose: 'open', gazeY: -2, gaze: -.6 }), x, y, w, h, { top: .34 }),
      rose: (x, y, r) => rays(x, y, 20, r, 18, C.goldL, 3) + cloud(x, y + r * .2, r * 1.4, .8) },
    sceneR: { label: 'PENTEKOST',
      left: (x, y, w, h) => rays(x + w * .9, y + h * .2, 10, h * .4, 6, C.goldL, 2, 1.7, 2.6) + inLight(fig(MARY, { pose: 'pray', gaze: .3, gazeY: -1 }), x, y, w, h, { top: .32 }) + flame(x + w / 2, y + h * .37 - 62, 1.2),
      right: (x, y, w, h) => rays(x + w * .1, y + h * .2, 10, h * .4, 6, C.goldL, 2, .5, 1.4) + inLight(fig({ hair: 'grey', hairStyle: 'curly', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.ochre, pose: 'bless', leftItem: P.keys(-26, 196, -10), gaze: -.5 }), x, y, w, h, { top: .32 }) + flame(x + w / 2, y + h * .37 - 62, 1.2),
      rose: (x, y, r) => rays(x, y, 20, r, 18, C.goldL, 3) + dove(x, y - 8, r / 100, { halo: true }) + [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI * (.15 + i * .7 / 6); return flame(x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72, r / 140); }).join('') },
    saintsL: [{ label: 'ELÇİ PETRUS', o: { hair: 'grey', hairStyle: 'curly', beard: 'short', beardColor: 'grey', age: 1, halo: 'plain', tunic: C.blue, mantle: C.ochre, pose: 'hold', item: P.keys(0, 196, -10) } },
      { label: 'ELÇİ PAVLUS', o: { hair: 'dark', hairStyle: 'bald', beard: 'pointed', age: 1, halo: 'plain', tunic: C.green, mantle: C.red, pose: 'staff', staffBehind: P.sword(54, -40, 260), leftItem: P.closedBook(-22, 206, { cover: C.blue }) } }],
    saintsR: [{ label: 'AZİZ BARNABAS', o: { hair: 'brown', hairStyle: 'short', beard: 'full', halo: 'plain', tunic: C.teal, mantle: C.red, pose: 'hold', item: P.scroll(-17, 160, { h: 110 }) } },
      { label: 'YUHANNA HRİSOSTOMOS', labelSize: 11, o: { hair: 'brown', hairStyle: 'bald', beard: 'pointed', age: 1, halo: 'plain', dress: 'chasuble', pallium: true, tunic: C.white, mantle: C.red, pose: 'book', bookCover: C.gold } }],
    phone: { label: 'PENTEKOST', draw: (x, y, w, h) => rays(x + w / 2, y + 30, 10, h * .5, 12, C.goldL, 2) + dove(x + w / 2, y + 56, .6, { halo: true }) + inLight(fig(MARY, { pose: 'pray', gazeY: -1 }), x, y, w, h, { top: .4 }) + flame(x + w / 2, y + h * .24, .8) }
  }
};
module.exports = { SEASONS, inLight, T };
