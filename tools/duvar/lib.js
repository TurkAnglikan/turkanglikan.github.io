/* Stained-glass drawing library for the seasonal wallpapers (Günlük Dua).
   Everything is flat glass with dark leading, in the palette of the current wallpaper. */
const C = {
  lead: '#1b1714', gold: '#cfa24c', goldL: '#e6c57c', goldD: '#9c7432', red: '#9e2a37', redD: '#741c28', redL: '#bb3a4b',
  blue: '#24496a', blueM: '#2e5874', blueL: '#5682a3', sky: '#3c6f93', teal: '#1f5a60', tealL: '#2f7a7c', tealD: '#173f45',
  green: '#3b6638', greenL: '#5c8748', greenD: '#28472a', purple: '#55307a', purpleL: '#7b52a3', purpleD: '#3b2156',
  cream: '#ece0c0', white: '#f2ead6', whiteS: '#d9ccb0', skin: '#ecd4b3', skinS: '#d7b590', skinD: '#8f6648',
  brown: '#6b4a2e', brownL: '#8f6a45', brownD: '#4a3220', stone: '#3d3830', stoneL: '#5a544a', rock: '#6e685c', ochre: '#b98a3c',
  rose: '#b05a78', water: '#3f78a0', waterL: '#6c9fc2'
};
const HAIR = { dark: '#33251a', brown: '#6a4a2c', auburn: '#7d3f24', blond: '#b98d4c', grey: '#a9a398', white: '#e4ded2', black: '#1e1814' };
const LW = 2.6;
let uid = 0; const id = (p) => (p || 'g') + (++uid);
const f = (n) => (+n).toFixed(1);
const S = (o) => Object.entries(o).map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}="${v}"`).join(' ');
const path = (d, fill, o = {}) => `<path d="${d}" fill="${fill || 'none'}" stroke="${o.stroke || C.lead}" stroke-width="${o.w == null ? LW : o.w}" stroke-linejoin="round" stroke-linecap="round"${o.op != null ? ` opacity="${o.op}"` : ''}${o.extra || ''}/>`;
const line = (d, col, w, op) => `<path d="${d}" fill="none" stroke="${col || C.lead}" stroke-width="${w || 1.6}" stroke-linecap="round" stroke-linejoin="round"${op != null ? ` opacity="${op}"` : ''}/>`;
const circ = (x, y, r, fill, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${o.stroke || C.lead}" stroke-width="${o.w == null ? LW : o.w}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
const g = (inner, tr) => `<g${tr ? ` transform="${tr}"` : ''}>${inner}</g>`;
function shade(hex, k) {   // k<0 darker, k>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  const t = k < 0 ? 0 : 255, a = Math.abs(k);
  r = Math.round(r + (t - r) * a); gg = Math.round(gg + (t - gg) * a); b = Math.round(b + (t - b) * a);
  return '#' + ((1 << 24) + (r << 16) + (gg << 8) + b).toString(16).slice(1);
}

/* ---------------- heads ---------------- */
function halo(o) {
  if (!o.halo) return '';
  const r = o.haloR || 54, cy = -8;
  let s = circ(0, cy, r, C.gold, { w: 3 }) + circ(0, cy, r - 7, C.goldL, { w: 1.4, stroke: C.goldD });
  if (o.halo === 'cross') {
    const arm = (a) => { const rad = a * Math.PI / 180, c = Math.cos(rad), si = Math.sin(rad); const p = (u, v) => f(u * c - v * si) + ',' + f(cy + u * si + v * c);
      return path(`M${p(30, -9)}L${p(r - 3, -13)}L${p(r - 3, 13)}L${p(30, 9)}Z`, C.red, { w: 2 }); };
    s += arm(-90) + arm(180) + arm(0);
  } else if (o.halo === 'rays') {
    let d = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; d += `M${f(Math.cos(a) * 36)},${f(cy + Math.sin(a) * 36)}L${f(Math.cos(a) * (r - 9))},${f(cy + Math.sin(a) * (r - 9))}`; }
    s += line(d, C.goldD, 1.3, .8);
  } else {
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; s += `<circle cx="${f(Math.cos(a) * (r - 3.5))}" cy="${f(cy + Math.sin(a) * (r - 3.5))}" r="1.5" fill="${C.goldD}"/>`; }
  }
  return s;
}
const FACE = 'M-28,-6 C-28,-30 -15,-38 0,-38 C15,-38 28,-30 28,-6 C28,14 18,33 0,36 C-18,33 -28,14 -28,-6 Z';
function eye(x, y, o) {
  const iris = o.eyeColor || '#3d2b1f', gx = (o.gaze || 0) * 2.2, gy = o.gazeY || 0, out = x < 0 ? -1 : 1;
  let s = line(`M${x - 7},${y - 5.5} Q${x},${y - 9} ${x + 7},${y - 5.5}`, C.skinS, 1.1, .9);   // lid crease
  s += path(`M${x - 8.5},${y} C${x - 5},${y - 4} ${x + 5},${y - 4} ${x + 8.5},${y} C${x + 5},${y + 2.8} ${x - 5},${y + 2.8} ${x - 8.5},${y} Z`, '#f6efe0', { w: .9 });
  s += `<circle cx="${f(x + gx)}" cy="${f(y - .3 + gy)}" r="2.7" fill="${iris}"/><circle cx="${f(x + gx)}" cy="${f(y - .3 + gy)}" r="1.15" fill="#120d09"/><circle cx="${f(x + gx + .9)}" cy="${f(y - 1.2 + gy)}" r=".7" fill="#fff"/>`;
  const lid = o.sleepy ? 2 : 0;
  s += line(`M${x - 9},${y + .3} C${x - 5},${y - 4.8 + lid} ${x + 5},${y - 4.8 + lid} ${x + 9},${y + .3} M${x + out * 9},${y + .3} L${x + out * 10.5},${y - .6}`, '#2a1d14', 1.9);
  if (o.sleepy) s += path(`M${x - 8.5},${y} C${x - 5},${y - 4} ${x + 5},${y - 4} ${x + 8.5},${y} C${x + 5},${y - 1.6} ${x - 5},${y - 1.6} ${x - 8.5},${y} Z`, C.skin, { w: 0 });
  s += line(`M${x - 6},${y + 3.3} Q${x},${y + 5} ${x + 6},${y + 3.3}`, C.skinS, 1, .8);
  if (o.female) s += line(`M${x + out * 10},${y - .8} l${out * 2.4},-2 M${x + out * 8},${y - 2.6} l${out * 1.8},-2.2`, '#2a1d14', .9);
  if (o.age >= 2) s += line(`M${x - 6},${y + 6.2} Q${x},${y + 8.4} ${x + 6},${y + 6.2}`, C.skinD, .8, .6) + line(`M${x + out * 10},${y + 1.4} l${out * 3.5},1.6 M${x + out * 10},${y - 1.4} l${out * 3.5},-1.2`, C.skinD, .8, .6);
  return s;
}
function hairBack(o) {
  const hc = HAIR[o.hair] || o.hair || HAIR.dark;
  if (o.hairStyle === 'long') return path('M-30,-14 C-38,-44 38,-44 30,-14 C35,10 40,36 38,62 C24,70 -24,70 -38,62 C-40,36 -35,10 -30,-14 Z', hc) +
    line('M-30,10 C-32,30 -30,48 -33,60 M30,10 C32,30 30,48 33,60 M-22,36 C-24,48 -22,56 -24,64 M22,36 C24,48 22,56 24,64', shade(hc, -.35), 1.2);
  if (o.hairStyle === 'shoulder') return path('M-30,-14 C-38,-44 38,-44 30,-14 C34,4 36,22 34,40 C24,44 -24,44 -34,40 C-36,22 -34,4 -30,-14 Z', hc) +
    line('M-30,6 C-32,20 -31,30 -32,38 M30,6 C32,20 31,30 32,38', shade(hc, -.35), 1.2);
  return '';
}
function hairTop(o) {
  const hc = HAIR[o.hair] || o.hair || HAIR.dark, dk = shade(hc, -.35);
  switch (o.hairStyle) {
    case 'none': return '';
    case 'bald': return path('M-28,-8 C-30,-20 -27,-24 -24,-26 C-22,-18 -24,-12 -28,-8 Z M28,-8 C30,-20 27,-24 24,-26 C22,-18 24,-12 28,-8 Z', hc, { w: 1.6 }) +
      line('M-18,-30 Q0,-35 18,-30', C.skinS, 1, .8);
    case 'tonsure': return path('M-29,-6 C-31,-24 -26,-36 -14,-41 C-20,-34 -22,-26 -22,-20 C-12,-24 12,-24 22,-20 C22,-26 20,-34 14,-41 C26,-36 31,-24 29,-6 C26,-14 24,-18 22,-18 C12,-22 -12,-22 -22,-18 C-24,-18 -26,-14 -29,-6 Z', hc) +
      line('M-16,-22 l-2,-6 M-6,-23 l-1,-6 M6,-23 l1,-6 M16,-22 l2,-6', dk, 1.1);
    case 'curly': { let s = ''; const pts = [[-26, -16], [-22, -28], [-12, -36], [0, -39], [12, -36], [22, -28], [26, -16]];
      s += path('M-29,-6 C-31,-32 -16,-44 0,-44 C16,-44 31,-32 29,-6 C25,-20 18,-27 0,-27 C-18,-27 -25,-20 -29,-6 Z', hc);
      pts.forEach(([x, y]) => { s += circ(x, y, 7, hc, { w: 1.4 }) + line(`M${x - 3},${y} q3,-3 6,0`, dk, 1); }); return s; }
    case 'long': case 'shoulder':
      return path('M-30,-4 C-33,-34 -16,-44 0,-44 C16,-44 33,-34 30,-4 C27,-20 20,-30 3,-30 L0,-26 L-3,-30 C-20,-30 -27,-20 -30,-4 Z', hc) +
        line('M0,-42 L0,-28 M-8,-40 C-14,-34 -20,-24 -24,-12 M8,-40 C14,-34 20,-24 24,-12', dk, 1.2);
    default:   // short with a fringe
      return path('M-29,-4 C-31,-32 -16,-45 0,-45 C16,-45 31,-32 29,-4 C27,-18 22,-25 12,-27 C6,-23 -4,-24 -12,-27 C-21,-24 -27,-17 -29,-4 Z', hc) +
        line('M-10,-40 C-12,-34 -14,-30 -14,-27 M2,-42 C2,-36 0,-30 0,-25 M14,-38 C14,-33 13,-30 12,-27', dk, 1.2);
  }
}
function beard(o) {
  const bc = HAIR[o.beardColor || o.hair] || HAIR.dark, dk = shade(bc, -.35), lt = shade(bc, .25);
  let d, strands;
  switch (o.beard) {
    case 'stubble': return path('M-25,8 C-22,26 -12,34 0,36 C12,34 22,26 25,8 C20,16 14,24 0,25 C-14,24 -20,16 -25,8 Z', bc, { w: 0, op: .35 });
    case 'short': d = 'M-27,2 C-27,22 -16,41 0,43 C16,41 27,22 27,2 C23,13 17,23 8,25 Q0,23 -8,25 C-17,23 -23,13 -27,2 Z'; strands = 'M-18,22 q2,8 1,14 M-8,28 q1,7 0,12 M8,28 q-1,7 0,12 M18,22 q-2,8 -1,14'; break;
    case 'pointed': d = 'M-27,2 C-28,24 -14,46 0,64 C14,46 28,24 27,2 C23,13 17,23 8,25 Q0,23 -8,25 C-17,23 -23,13 -27,2 Z'; strands = 'M-16,26 q4,12 10,26 M-6,30 q3,12 5,26 M6,30 q-3,12 -5,26 M16,26 q-4,12 -10,26'; break;
    case 'forked': d = 'M-27,2 C-28,28 -18,54 -6,70 L0,58 L6,70 C18,54 28,28 27,2 C23,13 17,23 8,25 Q0,23 -8,25 C-17,23 -23,13 -27,2 Z'; strands = 'M-16,28 q2,14 6,30 M-6,32 q1,10 2,20 M6,32 q-1,10 -2,20 M16,28 q-2,14 -6,30'; break;
    case 'long': d = 'M-28,0 C-30,34 -20,72 0,86 C20,72 30,34 28,0 C24,13 17,23 8,25 Q0,23 -8,25 C-17,23 -24,13 -28,0 Z'; strands = 'M-20,26 q-1,20 6,42 M-10,30 q0,22 4,44 M0,32 l0,46 M10,30 q0,22 -4,44 M20,26 q1,20 -6,42'; break;
    case 'full': d = 'M-28,0 C-30,28 -20,56 0,64 C20,56 30,28 28,0 C24,13 17,23 8,25 Q0,23 -8,25 C-17,23 -24,13 -28,0 Z'; strands = 'M-18,26 q0,14 4,26 M-8,30 q0,12 2,24 M8,30 q0,12 -2,24 M18,26 q0,14 -4,26'; break;
    default: return '';
  }
  return path(d, bc) + line(strands, dk, 1.1) + line('M-20,12 q2,4 1,8 M20,12 q-2,4 -1,8', lt, 1, .7) +
    path('M-12,19 C-8,14.5 -3,14.2 0,15.6 C3,14.2 8,14.5 12,19 C8,17.4 3,17.2 0,17.8 C-3,17.2 -8,17.4 -12,19 Z', bc, { w: 1.1 });
}
function headwear(o) {
  switch (o.head) {
    case 'mitre': {
      const body = o.mitreColor || C.white;
      return path('M-30,-4 C-34,10 -36,26 -34,40 L-28,40 C-28,24 -26,10 -24,-2 Z M30,-4 C34,10 36,26 34,40 L28,40 C28,24 26,10 24,-2 Z', C.gold, { w: 1.6 }) +
        path('M-26,-26 C-28,-52 -18,-78 0,-98 C18,-78 28,-52 26,-26 Z', body) + path('M-26,-36 L26,-36 L26,-26 L-26,-26 Z', C.gold, { w: 1.8 }) +
        path('M-5,-36 L-5,-92 L0,-98 L5,-92 L5,-36 Z', C.gold, { w: 1.6 }) + circ(0, -60, 3.2, C.red, { w: 1 }) + circ(0, -78, 2.4, C.blueL, { w: 1 }) +
        circ(-14, -31, 2, C.red, { w: .8 }) + circ(14, -31, 2, C.red, { w: .8 }) + line('M-16,-46 L-8,-80 M16,-46 L8,-80', C.whiteS, 1.2) + circ(0, -101, 3, C.gold, { w: 1.2 });
    }
    case 'crown': {
      const jew = (x, y, c) => circ(x, y, 2.6, c, { w: 1 });
      return path('M-29,-24 L-31,-50 L-19,-38 L-10,-58 L0,-42 L10,-58 L19,-38 L31,-50 L29,-24 Z', C.gold) + path('M-30,-30 L30,-30 L29,-22 L-29,-22 Z', C.goldD, { w: 1.6 }) +
        jew(-20, -26, C.red) + jew(0, -26, C.blueL) + jew(20, -26, C.red) + circ(-31, -52, 3, C.goldL, { w: 1.2 }) + circ(31, -52, 3, C.goldL, { w: 1.2 }) + circ(-10, -60, 3, C.goldL, { w: 1.2 }) + circ(10, -60, 3, C.goldL, { w: 1.2 });
    }
    case 'turban': {
      const c1 = o.turbanColor || C.white, c2 = shade(c1, -.15);
      return path('M-32,-14 C-38,-44 -18,-58 0,-58 C18,-58 38,-44 32,-14 C24,-24 12,-28 0,-28 C-12,-28 -24,-24 -32,-14 Z', c1) +
        line('M-30,-22 C-16,-40 14,-46 30,-30 M-26,-34 C-12,-48 14,-52 26,-40 M-30,-26 C-10,-34 12,-34 30,-22', c2, 2) + circ(0, -38, 5, C.red, { w: 1.2 }) +
        path('M-2,-44 C-4,-58 4,-66 10,-70 C6,-62 6,-54 4,-44 Z', C.goldL, { w: 1.2 }) + headwear({ head: 'crownband' });
    }
    case 'crownband': return path('M-30,-16 L30,-16 L28,-10 L-28,-10 Z', C.gold, { w: 1.4 });
    case 'skullcap': return path('M-22,-34 C-16,-46 16,-46 22,-34 C12,-38 -12,-38 -22,-34 Z', C.lead, { w: 1.4 });
    default: return '';
  }
}
function veilBack(o) {
  if (o.head !== 'veil' && o.head !== 'hood') return '';
  const c = o.veilColor || (o.head === 'hood' ? C.brown : C.blue);
  return path('M-42,-6 C-46,-46 -24,-62 0,-62 C24,-62 46,-46 42,-6 C46,22 52,48 58,70 L-58,70 C-52,48 -46,22 -42,-6 Z', c) +
    line('M-40,10 C-44,30 -46,50 -50,66 M40,10 C44,30 46,50 50,66', shade(c, -.35), 1.4);
}
function veilFront(o) {
  if (o.head !== 'veil' && o.head !== 'hood') return '';
  const c = o.veilColor || (o.head === 'hood' ? C.brown : C.blue);
  let s = '';
  if (o.head === 'veil') s += path('M-31,-6 C-32,-34 -17,-44 0,-44 C17,-44 32,-34 31,-6 C29,-26 16,-35 0,-35 C-16,-35 -29,-26 -31,-6 Z', C.white, { w: 1.8 }) +
    path('M-31,-6 C-30,12 -26,26 -22,34 L-28,40 C-34,26 -37,10 -36,-8 Z M31,-6 C30,12 26,26 22,34 L28,40 C34,26 37,10 36,-8 Z', C.white, { w: 1.6 });
  s += path('M-42,-6 C-46,-46 -24,-62 0,-62 C24,-62 46,-46 42,-6 C40,-34 22,-48 0,-48 C-22,-48 -40,-34 -42,-6 Z', c, { w: 2.2 });
  if (o.veilTrim !== false) s += line('M-41,-8 C-44,-44 -22,-56 0,-56 C22,-56 44,-44 41,-8', C.gold, 2.2) + `<circle cx="-6" cy="-55" r="2" fill="${C.goldL}"/><circle cx="6" cy="-55" r="2" fill="${C.goldL}"/>`;
  return s;
}
/** head(o): a front-facing head with its centre at 0,0 (face 56×74 units). */
function head(o) {
  const tx = (o.turn || 0) * 6, female = !!o.female, age = o.age || 0;
  let s = halo(o) + veilBack(o) + hairBack(o);
  if (o.pointy) s += path('M-27,-6 C-40,-14 -48,-30 -50,-40 C-40,-30 -32,-24 -27,-20 Z M27,-6 C40,-14 48,-30 50,-40 C40,-30 32,-24 27,-20 Z', C.skin, { w: 1.8 });
  else if (!['veil', 'hood'].includes(o.head) && o.hairStyle !== 'long') s += path('M-27,-8 C-33,-10 -34,8 -27,10 Z M27,-8 C33,-10 34,8 27,10 Z', C.skin, { w: 1.8 });
  s += path(FACE, C.skin === '#ecd4b3' ? `url(#skin)` : C.skin === '#5d6b4f' ? `url(#skinDemon)` : `url(#skinDark)`) + line('M-25,-14 C-26,4 -20,22 -8,31 M25,-14 C26,4 20,22 8,31', C.skinS, 3, .35);
  if (o.blush !== false) s += `<circle cx="${-14 + tx}" cy="10" r="6" fill="#e09a85" opacity=".14"/><circle cx="${14 + tx}" cy="10" r="6" fill="#e09a85" opacity=".14"/>`;
  s += path('M18,-30 C26,-20 28,0 22,18 C16,28 8,33 2,35', 'none', { w: 0 });
  s += line(`M${16 + tx},-22 C26,-8 24,12 14,28`, C.skinS, 2.4, .35);   // soft shadow on one side
  s += eye(-11 + tx, -5, o) + eye(11 + tx, -5, o);
  const bc = shade(HAIR[o.browColor || o.beardColor || o.hair] || HAIR.dark, -.15), bw = age >= 2 ? 2.4 : 1.8, stern = o.stern ? 2.2 : 0;
  s += line(`M${-20 + tx},-10 Q${-13 + tx},${-16.5 - (female ? 1 : 0)} ${-3.5 + tx},${-12 + stern}`, bc, bw) + line(`M${20 + tx},-10 Q${13 + tx},${-16.5 - (female ? 1 : 0)} ${3.5 + tx},${-12 + stern}`, bc, bw);
  s += line(`M${-17 + tx},-8 Q${-11 + tx},-11 ${-4 + tx},-9 M${17 + tx},-8 Q${11 + tx},-11 ${4 + tx},-9`, C.skinS, 2.2, .45);   // soft socket shading
  s += line(`M${-1.5 + tx},-5 C${-1.5 + tx},0 ${-3.5 + tx},4 ${-3 + tx},9`, C.skinD, 1.4) + line(`M${-6 + tx},9.5 Q${-4.5 + tx},12.5 ${-1.5 + tx},11.6 Q${tx},12.6 ${1.5 + tx},11.6 Q${4.5 + tx},12.5 ${6 + tx},9.5`, C.skinD, 1.3) +
    line(`M${3 + tx},-6 C${4 + tx},1 ${4.5 + tx},5 ${5.5 + tx},8.5`, C.skinS, 1.6, .5);
  if (age >= 1) s += line(`M${-9 + tx},11 Q${-12 + tx},17 ${-9 + tx},23 M${9 + tx},11 Q${12 + tx},17 ${9 + tx},23`, C.skinS, 1.1, .8);
  if (age >= 2) s += line('M-14,-25 Q0,-28 14,-25 M-11,-21 Q0,-23.5 11,-21', C.skinS, 1, .8);
  s += beard(o);
  const lipU = female ? '#b25a4c' : '#a6604e', lipL = female ? '#c46d5c' : '#b8735f';
  if (o.grin) { /* drawn after the head */ }
  else if (!['long', 'full', 'pointed', 'forked', 'short'].includes(o.beard)) {
    s += path(`M${-6 + tx},20 Q${-2.5 + tx},17.8 ${tx},18.9 Q${2.5 + tx},17.8 ${6 + tx},20 Q${tx},21 ${-6 + tx},20 Z`, lipU, { w: .9 }) + path(`M${-5 + tx},20.3 Q${tx},25 ${5 + tx},20.3 Q${tx},21.6 ${-5 + tx},20.3 Z`, lipL, { w: .9 }) + line(`M${-6.5 + tx},20 L${6.5 + tx},20`, '#5a2c20', 1.1) + line(`M${-3 + tx},27 Q${tx},28.4 ${3 + tx},27`, C.skinS, 1.4, .6);
    if (o.smile) s += line(`M${-8 + tx},19 q1,1.5 2.4,1.6 M${8 + tx},19 q-1,1.5 -2.4,1.6`, C.skinD, 1);
    s += line(`M${-3 + tx},30.5 Q${tx},32 ${3 + tx},30.5`, C.skinS, 1, .7);
  } else s += path(`M${-5 + tx},20.6 Q${tx},25 ${5 + tx},20.6 Q${tx},22 ${-5 + tx},20.6 Z`, lipL, { w: .9 });
  s += hairTop(o) + veilFront(o) + headwear(o);
  if (o.horns) s += path('M-18,-34 C-24,-48 -34,-58 -44,-60 C-36,-52 -32,-44 -30,-32 Z M18,-34 C24,-48 34,-58 44,-60 C36,-52 32,-44 30,-32 Z', '#d9cba8', { w: 2 }) +
    line('M-24,-40 l-6,3 M-29,-48 l-6,2 M24,-40 l6,3 M29,-48 l6,2', '#8c7d5c', 1.2);
  if (o.grin) s += path('M-11,20 Q0,27 11,20 Q0,23.5 -11,20 Z', '#3a0d0d', { w: 1.2 }) + path('M-6,21.6 L-4.6,25 L-3.2,22.3 Z M6,21.6 L4.6,25 L3.2,22.3 Z', '#f2ead6', { w: .6 }) + line('M-12.5,18.5 l2,2 M12.5,18.5 l-2,2', C.skinD, 1.2);
  return s;
}

/* ---------------- bodies ---------------- */
function hand(x, y, o = {}) {
  const r = o.r || 0, sc = o.s || 1;
  let s;
  if (o.kind === 'bless') s = path('M-7,8 C-9,0 -8,-6 -6,-8 L-5,-22 C-5,-25 -1,-25 -1,-22 L-1,-11 L1,-23 C1,-26 5,-26 5,-23 L4,-9 C7,-8 9,-4 8,2 C7,9 2,12 -2,12 C-5,12 -7,10 -7,8 Z', C.skin, { w: 1.6 }) + line('M-6,-4 C-3,-2 0,-2 3,-4', C.skinD, .9);
  else if (o.kind === 'open') s = path('M-8,8 C-10,0 -9,-8 -7,-14 C-6,-17 -3,-17 -3,-14 L-2,-18 C-2,-21 2,-21 2,-18 L3,-14 C3,-17 7,-17 7,-14 L7,-6 C9,-8 11,-6 10,-3 C9,2 8,8 4,12 C0,14 -6,12 -8,8 Z', C.skin, { w: 1.6 }) + line('M-2,-12 L-1,-2 M3,-12 L3,-2', C.skinD, .9);
  else if (o.kind === 'pray') s = path('M-6,14 C-8,4 -7,-8 -3,-20 C-1,-24 1,-24 3,-20 C7,-8 8,4 6,14 Z', C.skin, { w: 1.6 }) + line('M0,-20 L0,12 M-3,-8 L-1,-8 M3,-8 L1,-8', C.skinD, 1);
  else s = path('M-8,-4 C-9,-10 -4,-12 0,-11 C5,-12 9,-9 8,-3 C8,4 5,9 0,9 C-5,9 -8,4 -8,-4 Z', C.skin, { w: 1.6 }) + line('M-5,-6 C-2,-4 2,-4 5,-6 M-6,-1 C-2,1 2,1 6,-1', C.skinD, .9);
  return g(s, `translate(${f(x)},${f(y)}) rotate(${r}) scale(${sc})`);
}
function sleeve(x1, y1, x2, y2, w, fill, cuff) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, w2 = w * .62;
  const mx = (x1 + x2) / 2 + nx * 6, my = (y1 + y2) / 2 + ny * 6;
  let s = path(`M${f(x1 + nx * w)},${f(y1 + ny * w)} Q${f(mx + nx * w * .9)},${f(my + ny * w * .9)} ${f(x2 + nx * w2)},${f(y2 + ny * w2)} L${f(x2 - nx * w2)},${f(y2 - ny * w2)} Q${f(mx - nx * w * .9)},${f(my - ny * w * .9)} ${f(x1 - nx * w)},${f(y1 - ny * w)} Z`, fill);
  s += line(`M${f(x1 + nx * w * .2)},${f(y1 + ny * w * .2)} Q${f(mx)},${f(my)} ${f(x2 + nx * w2 * .1)},${f(y2 + ny * w2 * .1)}`, shade(fill, -.35), 1.2, .8);
  if (cuff) s += line(`M${f(x2 + nx * w2)},${f(y2 + ny * w2)} L${f(x2 - nx * w2)},${f(y2 - ny * w2)}`, cuff, 4);
  return s;
}
/* props */
const P = {
  book: (x, y, o = {}) => g(path('M-26,-14 L0,-10 L26,-14 L26,16 L0,20 L-26,16 Z', o.cover || C.red) + path('M-23,-12 L0,-8 L0,17 L-23,13 Z', C.white, { w: 1.4 }) + path('M23,-12 L0,-8 L0,17 L23,13 Z', C.white, { w: 1.4 }) +
    line('M-19,-6 L-4,-3.5 M-19,-1 L-4,1.5 M-19,4 L-4,6.5 M-19,9 L-4,11.5 M4,-3.5 L19,-6 M4,1.5 L19,-1 M4,6.5 L19,4 M4,11.5 L19,9', C.stone, 1, .8), `translate(${x},${y}) rotate(${o.r || 0}) scale(${o.s || 1})`),
  closedBook: (x, y, o = {}) => g(path('M-16,-22 L16,-22 L16,22 L-16,22 Z', o.cover || C.red) + path('M-11,-16 L11,-16 L11,16 L-11,16 Z', 'none', { w: 1.2, stroke: C.gold }) + path('M-2,-10 L2,-10 L2,-3 L8,-3 L8,1 L2,1 L2,11 L-2,11 L-2,1 L-8,1 L-8,-3 L-2,-3 Z', C.gold, { w: 1 }) +
    `<circle cx="-11" cy="-16" r="1.8" fill="${C.goldL}"/><circle cx="11" cy="-16" r="1.8" fill="${C.goldL}"/><circle cx="-11" cy="16" r="1.8" fill="${C.goldL}"/><circle cx="11" cy="16" r="1.8" fill="${C.goldL}"/>`, `translate(${x},${y}) rotate(${o.r || 0}) scale(${o.s || 1})`),
  scroll: (x, y, o = {}) => { const h = o.h || 110, w = o.w || 34;
    return g(path(`M${-w / 2},0 L${w / 2},0 L${w / 2},${h} C${w / 4},${h - 6} ${-w / 4},${h + 6} ${-w / 2},${h} Z`, C.cream) + path(`M${-w / 2 - 4},-6 L${w / 2 + 4},-6 L${w / 2 + 4},4 L${-w / 2 - 4},4 Z`, C.cream, { w: 1.6 }) +
      circ(-w / 2 - 4, -1, 4, C.goldD, { w: 1.2 }) + circ(w / 2 + 4, -1, 4, C.goldD, { w: 1.2 }) +
      line(Array.from({ length: Math.floor(h / 12) }, (_, i) => `M${-w / 2 + 6},${14 + i * 11} L${w / 2 - 6},${14 + i * 11}`).join(''), C.redD, 1.6, .7), `translate(${x},${y}) rotate(${o.r || 0})`); },
  staff: (x, y1, y2, o = {}) => path(`M${x - 3},${y1} L${x + 3},${y1} L${x + 3},${y2} L${x - 3},${y2} Z`, o.c || C.brownL, { w: 1.8 }),
  crosier: (x, y1, y2) => P.staff(x, y1, y2, { c: C.gold }) + path(`M${x - 3},${y1 + 4} C${x - 6},${y1 - 26} ${x + 34},${y1 - 34} ${x + 32},${y1 - 6} C${x + 30},${y1 + 12} ${x + 10},${y1 + 10} ${x + 12},${y1 - 4} C${x + 14},${y1 - 14} ${x + 24},${y1 - 10} ${x + 22},${y1 - 4}`, 'none', { w: 7, stroke: C.lead }) +
    line(`M${x - 3},${y1 + 4} C${x - 6},${y1 - 26} ${x + 34},${y1 - 34} ${x + 32},${y1 - 6} C${x + 30},${y1 + 12} ${x + 10},${y1 + 10} ${x + 12},${y1 - 4} C${x + 14},${y1 - 14} ${x + 24},${y1 - 10} ${x + 22},${y1 - 4}`, C.gold, 4) + circ(x, y1 + 14, 5, C.gold, { w: 1.4 }),
  crossStaff: (x, y1, y2, o = {}) => P.staff(x, y1, y2, { c: o.c || C.gold }) + path(`M${x - 16},${y1 + 14} L${x + 16},${y1 + 14} L${x + 16},${y1 + 20} L${x - 16},${y1 + 20} Z`, o.c || C.gold, { w: 1.6 }),
  keys: (x, y, r) => g(path('M-3,-34 L3,-34 L3,24 L-3,24 Z', C.gold, { w: 1.4 }) + circ(0, -42, 9, 'none', { w: 5 }) + line('M0,-51 a9,9 0 1 0 0.1,0', C.gold, 3) + path('M3,10 L13,10 L13,15 L3,15 Z M3,18 L11,18 L11,23 L3,23 Z', C.gold, { w: 1.2 }) +
    g(path('M-3,-34 L3,-34 L3,24 L-3,24 Z', C.whiteS, { w: 1.4 }) + circ(0, -42, 8, 'none', { w: 5 }) + line('M0,-50 a8,8 0 1 0 0.1,0', C.whiteS, 3) + path('M3,10 L12,10 L12,15 L3,15 Z', C.whiteS, { w: 1.2 }), 'rotate(-28) translate(6,4)'), `translate(${x},${y}) rotate(${r || 0})`),
  sword: (x, y1, y2, o = {}) => path(`M${x - 4},${y1} L${x},${y1 - 10} L${x + 4},${y1} L${x + 4},${y2 - 18} L${x - 4},${y2 - 18} Z`, C.whiteS, { w: 1.6 }) + line(`M${x},${y1 - 4} L${x},${y2 - 22}`, C.stoneL, 1) +
    path(`M${x - 16},${y2 - 20} L${x + 16},${y2 - 20} L${x + 16},${y2 - 14} L${x - 16},${y2 - 14} Z`, C.gold, { w: 1.4 }) + path(`M${x - 3},${y2 - 14} L${x + 3},${y2 - 14} L${x + 3},${y2} L${x - 3},${y2} Z`, C.brown, { w: 1.4 }) + circ(x, y2 + 3, 4, C.gold, { w: 1.2 }),
  chalice: (x, y, s) => g(path('M-16,-20 L16,-20 C16,-4 8,4 0,4 C-8,4 -16,-4 -16,-20 Z', C.gold) + path('M-3,4 L3,4 L3,16 L-3,16 Z', C.goldD, { w: 1.4 }) + circ(0, 9, 4, C.gold, { w: 1.2 }) +
    path('M-13,24 C-12,18 -6,16 0,16 C6,16 12,18 13,24 Z', C.gold) + line('M-12,-14 L12,-14', C.goldD, 1.2) + circ(-6, -9, 1.8, C.red, { w: .8 }) + circ(6, -9, 1.8, C.blueL, { w: .8 }), `translate(${x},${y}) scale(${s || 1})`),
  host: (x, y, s) => g(circ(0, 0, 11, C.white, { w: 1.6 }) + line('M0,-6 L0,6 M-5,-1 L5,-1', C.goldD, 1.4), `translate(${x},${y}) scale(${s || 1})`),
  lily: (x, y1, y2) => { let s = line(`M${x},${y1} C${x + 4},${(y1 + y2) / 2} ${x - 2},${y2 - 30} ${x},${y2}`, C.greenD, 3.2) + line(`M${x},${y1} C${x + 4},${(y1 + y2) / 2} ${x - 2},${y2 - 30} ${x},${y2}`, C.greenL, 1.6);
    [[y1, 0], [y1 + 22, -12], [y1 + 30, 12]].forEach(([yy, dx]) => { s += g(path('M0,8 C-10,2 -12,-10 -6,-16 C-4,-8 -2,-4 0,-2 C2,-4 4,-8 6,-16 C12,-10 10,2 0,8 Z', C.white, { w: 1.4 }) + path('M0,8 C-3,0 -2,-10 0,-18 C2,-10 3,0 0,8 Z', C.cream, { w: 1.2 }) + `<circle cx="0" cy="-4" r="1.4" fill="${C.ochre}"/>`, `translate(${x + dx},${yy})`); });
    s += path(`M${x},${y1 + 60} C${x - 16},${y1 + 52} ${x - 22},${y1 + 64} ${x - 26},${y1 + 74} C${x - 14},${y1 + 72} ${x - 6},${y1 + 68} ${x},${y1 + 60} Z`, C.green, { w: 1.4 }) + path(`M${x},${y1 + 90} C${x + 16},${y1 + 82} ${x + 22},${y1 + 94} ${x + 26},${y1 + 104} C${x + 14},${y1 + 102} ${x + 6},${y1 + 98} ${x},${y1 + 90} Z`, C.green, { w: 1.4 });
    return s; },
  palm: (x, y, r, sc) => { let s = line('M0,0 C2,-40 4,-80 0,-120', C.greenD, 3.6) + line('M0,0 C2,-40 4,-80 0,-120', C.greenL, 1.6);
    for (let i = 0; i < 9; i++) { const yy = -30 - i * 10, l = 26 - i * 2; s += path(`M${f(1 + i * .2)},${yy} C${-l * .6},${yy - 4} ${-l},${yy + 4} ${-l - 2},${yy + 12} C${-l * .6},${yy + 6} ${-6},${yy + 4} ${f(1 + i * .2)},${yy + 2} Z`, C.green, { w: 1 }) + path(`M${f(1 + i * .2)},${yy} C${l * .6},${yy - 4} ${l},${yy + 4} ${l + 2},${yy + 12} C${l * .6},${yy + 6} 6,${yy + 4} ${f(1 + i * .2)},${yy + 2} Z`, C.greenL, { w: 1 }); }
    return g(s, `translate(${x},${y}) rotate(${r || 0}) scale(${sc || 1})`); },
  jar: (x, y, s) => g(path('M-12,-18 L12,-18 L10,-12 C18,-6 18,14 10,22 L-10,22 C-18,14 -18,-6 -10,-12 Z', C.gold) + path('M-9,-26 L9,-26 L9,-18 L-9,-18 Z', C.goldD, { w: 1.4 }) + path('M-6,-34 C-6,-40 6,-40 6,-34 L6,-26 L-6,-26 Z', C.gold, { w: 1.4 }) +
    line('M-14,2 L14,2 M-12,10 L12,10', C.goldD, 1.2) + circ(0, 6, 3, C.red, { w: 1 }), `translate(${x},${y}) scale(${s || 1})`),
  gift: (x, y, kind, s) => {
    let inner;
    if (kind === 'box') inner = path('M-16,-8 L16,-8 L16,16 L-16,16 Z', C.gold) + path('M-18,-16 L18,-16 L18,-8 L-18,-8 Z', C.goldL, { w: 1.6 }) + line('M-16,4 L16,4', C.red, 2.4) + circ(0, -20, 4, C.red, { w: 1.2 }) + circ(-8, 10, 2, C.blueL, { w: .8 }) + circ(8, 10, 2, C.red, { w: .8 });
    else if (kind === 'urn') inner = path('M-12,-6 C-18,4 -16,16 -8,20 L8,20 C16,16 18,4 12,-6 Z', C.goldL) + path('M-10,-12 L10,-12 L12,-6 L-12,-6 Z', C.gold, { w: 1.4 }) + path('M-6,-22 C-6,-28 6,-28 6,-22 L6,-12 L-6,-12 Z', C.gold, { w: 1.4 }) + circ(0, -30, 3, C.red, { w: 1 }) + line('M-14,6 L14,6', C.goldD, 1.2);
    else inner = path('M-14,8 C-14,-6 -6,-14 0,-14 C6,-14 14,-6 14,8 Z', C.gold) + path('M-18,8 L18,8 L14,18 L-14,18 Z', C.goldD, { w: 1.6 }) + path('M-4,-14 C-4,-24 4,-24 4,-14 Z', C.red, { w: 1.2 }) + line('M-10,0 L10,0', C.goldD, 1.2) +
      path('M-3,-24 C-6,-34 0,-40 2,-46 C4,-38 6,-32 3,-24 Z', '#c9c2b4', { w: 1, op: .8 });
    return g(inner, `translate(${x},${y}) scale(${s || 1})`);
  },
  stones: (x, y) => g(path('M-14,-4 C-14,-12 -4,-14 0,-10 C4,-14 12,-12 12,-4 C12,4 2,6 -2,6 C-8,6 -14,4 -14,-4 Z', C.stoneL) + path('M4,-14 C4,-20 14,-20 14,-12 C14,-8 8,-6 6,-8 C4,-9 4,-12 4,-14 Z', C.stone, { w: 1.6 }) + path('M-10,-12 C-10,-18 -2,-18 -2,-13 C-2,-10 -8,-9 -10,-12 Z', '#8c8678', { w: 1.6 }), `translate(${x},${y})`),
  quill: (x, y, r) => g(path('M0,0 C-6,-20 -4,-50 10,-70 C8,-48 6,-24 0,0 Z', C.white, { w: 1.4 }) + line('M0,0 C2,-24 6,-48 10,-70', C.whiteS, 1), `translate(${x},${y}) rotate(${r || 0})`),
  banner: (x, y1, y2, o = {}) => P.staff(x, y1, y2, { c: C.gold }) + path(`M${x + 3},${y1 + 6} L${x + 56},${y1 + 6} L${x + 46},${y1 + 26} L${x + 56},${y1 + 46} L${x + 3},${y1 + 46} Z`, C.white) +
    path(`M${x + 20},${y1 + 12} L${x + 26},${y1 + 12} L${x + 26},${y1 + 22} L${x + 36},${y1 + 22} L${x + 36},${y1 + 28} L${x + 26},${y1 + 28} L${x + 26},${y1 + 42} L${x + 20},${y1 + 42} L${x + 20},${y1 + 28} L${x + 10},${y1 + 28} L${x + 10},${y1 + 22} L${x + 20},${y1 + 22} Z`, C.red, { w: 1.2 }) + path(`M${x - 4},${y1} L${x},${y1 - 12} L${x + 4},${y1} Z`, C.gold, { w: 1.2 }),
  lute: (x, y, r) => g(path('M0,-6 C-24,-6 -30,22 -26,40 C-22,58 22,58 26,40 C30,22 24,-6 0,-6 Z', C.ochre) + line('M-20,10 C-10,6 10,6 20,10 M-24,30 C-10,26 10,26 24,30', C.goldD, 1, .7) + circ(0, 22, 8, C.brownD, { w: 1.4 }) + path('M-4,-6 L4,-6 L3,-70 L-3,-70 Z', C.brownL, { w: 1.6 }) + path('M-6,-70 L6,-70 L10,-88 L-2,-90 Z', C.brownD, { w: 1.6 }) + line('M-2,44 L-1.5,-68 M2,44 L1.5,-68', C.cream, .7), `translate(${x},${y}) rotate(${r || 0})`),
  harp: (x, y, s) => g(path('M-14,30 L-14,-26 C-10,-36 6,-36 16,-20 C20,-8 14,10 16,30 Z', 'none', { w: 6 }) + line('M-14,30 L-14,-26 C-10,-36 6,-36 16,-20 C20,-8 14,10 16,30 Z', C.gold, 3.4) + line('M-14,30 L16,30', C.gold, 3.4) + line('M-8,-28 L-8,30 M-2,-30 L-2,30 M4,-28 L4,30 M10,-24 L10,30', C.cream, 1), `translate(${x},${y}) scale(${s || 1})`)
};
/* creatures */
function dove(x, y, s, o = {}) {
  return g(path('M-46,-6 C-30,-24 -14,-22 -6,-10 C-4,-24 6,-36 22,-40 C14,-28 12,-16 8,-6 C16,-10 30,-12 44,-6 C30,0 18,4 8,4 C6,10 2,16 -4,22 L-10,12 C-18,10 -30,4 -46,-6 Z', C.white, { w: 2 }) +
    line('M-30,-10 C-24,-8 -16,-6 -10,-6 M14,-26 C12,-18 10,-12 8,-8 M20,-8 C28,-8 34,-7 40,-6', C.whiteS, 1.2) + circ(-4, -12, 6.5, C.white, { w: 1.6 }) + `<circle cx="-5" cy="-13" r="1.4" fill="${C.lead}"/>` +
    path('M-10,-12 L-17,-10 L-10,-8 Z', C.ochre, { w: 1 }) + (o.halo ? circ(-4, -12, 16, 'none', { w: 2.4, stroke: C.goldL }) : ''), `translate(${x},${y}) scale(${s || 1})`);
}
function lamb(x, y, s, o = {}) {
  let wool = ''; [[-22, -6], [-12, -12], [0, -14], [12, -12], [22, -6], [-20, 6], [-6, 4], [8, 4], [20, 6]].forEach(([a, b]) => { wool += circ(a, b, 9, C.white, { w: 1.6 }); });
  return g(path('M-20,10 L-20,30 M-8,12 L-8,32 M10,12 L10,32 M22,10 L22,30', 'none', { w: 5 }) + line('M-20,10 L-20,30 M-8,12 L-8,32 M10,12 L10,32 M22,10 L22,30', C.white, 3) + wool +
    (o.halo ? circ(34, -24, 17, C.gold, { w: 2 }) : '') + path('M24,-14 C26,-30 44,-32 46,-18 C47,-10 40,-4 32,-6 C28,-6 24,-10 24,-14 Z', C.white, { w: 1.8 }) + `<circle cx="38" cy="-20" r="1.6" fill="${C.lead}"/>` +
    path('M26,-24 C22,-28 20,-24 24,-20 Z', C.whiteS, { w: 1.2 }) + (o.banner ? P.banner(-30, -70, 10) : ''), `translate(${x},${y}) scale(${s || 1})`);
}
function wings(o) {
  const c1 = o.wing1 || C.goldL, c2 = o.wing2 || C.red, c3 = o.wing3 || C.tealL;
  const one = (m) => {
    let s = path(`M${m * 30},70 C${m * 40},-10 ${m * 60},-110 ${m * 92},-170 C${m * 140},-80 ${m * 150},40 ${m * 128},170 C${m * 116},250 ${m * 96},330 ${m * 82},400 C${m * 60},300 ${m * 40},180 ${m * 30},70 Z`, c3);
    for (let i = 0; i < 8; i++) { const t = i / 7, yy = 120 + t * 260, xx = 128 - t * 46; s += line(`M${m * (xx - 30)},${yy - 40} L${m * (xx + 2)},${yy + 4}`, shade(c3, -.35), 1.3, .9); }
    s += path(`M${m * 36},70 C${m * 46},0 ${m * 62},-90 ${m * 90},-146 C${m * 126},-70 ${m * 132},30 ${m * 114},130 C${m * 104},190 ${m * 90},240 ${m * 76},290 C${m * 60},210 ${m * 44},140 ${m * 36},70 Z`, c2, { w: 1.8 });
    for (let i = 0; i < 6; i++) { const t = i / 5, yy = 40 + t * 220, xx = 118 - t * 40; s += line(`M${m * (xx - 30)},${yy - 30} L${m * (xx)},${yy + 6}`, shade(c2, -.4), 1.2, .9); }
    s += path(`M${m * 42},70 C${m * 52},10 ${m * 66},-70 ${m * 88},-120 C${m * 112},-56 ${m * 114},20 ${m * 100},90 C${m * 88},130 ${m * 70},150 ${m * 56},170 C${m * 50},130 ${m * 44},100 ${m * 42},70 Z`, c1, { w: 1.8 });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const cx = m * (58 + i * 12 - r * 2), cy = -70 + r * 50 + i * 8; s += line(`M${cx - 6},${cy} q6,8 12,0`, shade(c1, -.32), 1.1, .9); }
    return s; };
  return one(-1) + one(1);
}
function batWings() {
  const one = (m) => { const c = '#3a2440', bone = '#1b1714';
    let s = path(`M${m * 30},60 C${m * 60},-40 ${m * 120},-120 ${m * 170},-150 L${m * 160},-60 C${m * 150},-40 ${m * 140},-20 ${m * 150},10 C${m * 128},-4 ${m * 112},10 ${m * 116},40 C${m * 96},26 ${m * 80},40 ${m * 84},70 C${m * 70},60 ${m * 50},70 ${m * 46},100 Z`, c);
    s += line(`M${m * 30},60 L${m * 170},-150 M${m * 60},20 L${m * 160},-60 M${m * 70},40 L${m * 150},10 M${m * 60},70 L${m * 116},40 M${m * 46},90 L${m * 84},70`, bone, 2.2) + path(`M${m * 166},-150 L${m * 182},-170 L${m * 174},-146 Z`, '#d9cba8', { w: 1.2 });
    return s; };
  // a pointed tail curling out from behind the robe
  return one(-1) + one(1) + line('M30,440 C90,470 120,420 104,380 C96,356 70,360 78,384', '#1b1714', 7) + line('M30,440 C90,470 120,420 104,380 C96,356 70,360 78,384', '#5d6b4f', 4) + path('M78,384 L66,368 L86,372 Z', '#5d6b4f', { w: 1.6 });
}
/** figure(o): a standing (or kneeling) saint, head centre at 0,0, feet at y≈510. */
function figure(o) {
  if (o.skinTone === 'dark' || o.skinTone === 'demon') { const keep = [C.skin, C.skinS, C.skinD]; [C.skin, C.skinS, C.skinD] = o.skinTone === 'dark' ? ['#6e4329', '#57331f', '#3a2214'] : ['#5d6b4f', '#475339', '#2c3424']; try { return figure(Object.assign({}, o, { skinTone: null })); } finally { [C.skin, C.skinS, C.skinD] = keep; } }
  const tun = o.tunic || C.white, man = o.mantle || C.red, trim = o.trim || C.gold, k = o.kneel ? .62 : 1;
  const Y = (y) => y <= 60 ? y : 60 + (y - 60) * k;
  let s = '';
  if (o.wings === 'bat') s += batWings(); else if (o.wings) s += g(wings(o), 'translate(0,0)');
  // tunic
  const hemW = o.kneel ? 84 : 66;
  s += path(`M-44,${Y(56)} L44,${Y(56)} C52,${Y(200)} ${hemW - 6},${Y(380)} ${hemW},${Y(500)} L${-hemW},${Y(500)} C${-hemW + 6},${Y(380)} -52,${Y(200)} -44,${Y(56)} Z`, tun);
  s += line(`M-16,${Y(120)} C-18,${Y(250)} -22,${Y(380)} -24,${Y(496)} M10,${Y(130)} C12,${Y(260)} 16,${Y(390)} 20,${Y(496)} M-38,${Y(260)} C-44,${Y(360)} -48,${Y(440)} -50,${Y(496)} M36,${Y(270)} C42,${Y(370)} 46,${Y(440)} 48,${Y(496)}`, shade(tun, -.28), 1.4, .9);
  if (o.dress === 'dalmatic') {
    s += path(`M-58,${Y(64)} L58,${Y(64)} C64,${Y(160)} 70,${Y(300)} 72,${Y(380)} L-72,${Y(380)} C-70,${Y(300)} -64,${Y(160)} -58,${Y(64)} Z`, man);
    s += path(`M-30,${Y(70)} L-22,${Y(70)} L-22,${Y(378)} L-30,${Y(378)} Z M22,${Y(70)} L30,${Y(70)} L30,${Y(378)} L22,${Y(378)} Z`, trim, { w: 1.4 }) + path(`M-72,${Y(352)} L72,${Y(352)} L72,${Y(366)} L-72,${Y(366)} Z`, trim, { w: 1.4 });
  } else if (o.dress === 'chasuble') {
    s += path(`M-62,${Y(66)} C-80,${Y(160)} -84,${Y(270)} -70,${Y(350)} C-30,${Y(372)} 30,${Y(372)} 70,${Y(350)} C84,${Y(270)} 80,${Y(160)} 62,${Y(66)} Z`, man);
    s += path(`M-7,${Y(70)} L7,${Y(70)} L7,${Y(366)} L-7,${Y(366)} Z`, trim, { w: 1.4 }) + path(`M-50,${Y(84)} L-6,${Y(150)} L6,${Y(150)} L50,${Y(84)} L42,${Y(78)} L0,${Y(136)} L-42,${Y(78)} Z`, trim, { w: 1.4 });
    if (o.pallium) s += path(`M-46,${Y(76)} C-20,${Y(110)} 20,${Y(110)} 46,${Y(76)} L42,${Y(90)} C18,${Y(120)} -18,${Y(120)} -42,${Y(90)} Z M-6,${Y(112)} L6,${Y(112)} L6,${Y(300)} L-6,${Y(300)} Z`, C.white, { w: 1.6 }) +
      line(`M-26,${Y(96)} l0,8 M-30,${Y(100)} l8,0 M26,${Y(96)} l0,8 M22,${Y(100)} l8,0 M0,${Y(170)} l0,10 M-5,${Y(175)} l10,0 M0,${Y(240)} l0,10 M-5,${Y(245)} l10,0`, C.lead, 2);
  } else if (o.dress === 'camel') {
    s += path(`M-52,${Y(58)} L52,${Y(58)} C58,${Y(180)} 62,${Y(300)} 60,${Y(400)} L-60,${Y(400)} C-62,${Y(300)} -58,${Y(180)} -52,${Y(58)} Z`, C.brownL);
    let hatch = ''; for (let yy = 80; yy < 395; yy += 14) for (let xx = -48; xx < 50; xx += 16) hatch += `M${xx + ((yy / 14) % 2) * 8},${Y(yy)} l5,8 m3,-8 l-4,8`;
    s += line(hatch, C.brownD, 1, .55) + line(`M-60,${Y(400)} L-50,${Y(388)} L-40,${Y(402)} L-28,${Y(388)} L-16,${Y(402)} L-4,${Y(388)} L8,${Y(402)} L20,${Y(388)} L32,${Y(402)} L44,${Y(388)} L60,${Y(400)}`, C.lead, 1.6) +
      path(`M-56,${Y(230)} L56,${Y(230)} L56,${Y(242)} L-56,${Y(242)} Z`, C.brownD, { w: 1.4 });
  }
  // mantle / cloak
  if (o.mantleStyle === 'cloak' || !o.mantleStyle) {
    s += path(`M-56,${Y(60)} C-78,${Y(200)} -84,${Y(380)} -80,${Y(486)} L-24,${Y(492)} C-20,${Y(380)} -18,${Y(220)} -12,${Y(70)} Z`, man) + path(`M56,${Y(60)} C78,${Y(200)} 84,${Y(380)} 80,${Y(486)} L24,${Y(492)} C20,${Y(380)} 18,${Y(220)} 12,${Y(70)} Z`, man) +
      path(`M-50,${Y(150)} C-60,${Y(260)} -64,${Y(380)} -62,${Y(484)} L-46,${Y(486)} C-46,${Y(380)} -44,${Y(270)} -40,${Y(180)} Z`, shade(man, -.22), { w: 1.6 }) + path(`M50,${Y(150)} C60,${Y(260)} 64,${Y(380)} 62,${Y(484)} L46,${Y(486)} C46,${Y(380)} 44,${Y(270)} 40,${Y(180)} Z`, shade(man, -.22), { w: 1.6 }) +
      path(`M-34,${Y(240)} C-38,${Y(330)} -38,${Y(420)} -36,${Y(488)} L-30,${Y(488)} C-30,${Y(420)} -30,${Y(340)} -28,${Y(260)} Z`, shade(man, .14), { w: 1.2 }) + path(`M34,${Y(240)} C38,${Y(330)} 38,${Y(420)} 36,${Y(488)} L30,${Y(488)} C30,${Y(420)} 30,${Y(340)} 28,${Y(260)} Z`, shade(man, .14), { w: 1.2 });
    s += line(`M-14,${Y(72)} C-20,${Y(220)} -22,${Y(380)} -26,${Y(490)} M14,${Y(72)} C20,${Y(220)} 22,${Y(380)} 26,${Y(490)}`, trim, 5) + line(`M-14,${Y(72)} C-20,${Y(220)} -22,${Y(380)} -26,${Y(490)} M14,${Y(72)} C20,${Y(220)} 22,${Y(380)} 26,${Y(490)}`, C.lead, 1, .6);
    s += line(`M-52,${Y(140)} C-62,${Y(260)} -66,${Y(380)} -66,${Y(480)} M-36,${Y(180)} C-42,${Y(300)} -44,${Y(400)} -44,${Y(484)} M52,${Y(140)} C62,${Y(260)} 66,${Y(380)} 66,${Y(480)} M36,${Y(180)} C42,${Y(300)} 44,${Y(400)} 44,${Y(484)}`, shade(man, -.32), 1.4, .9);
  } else if (o.mantleStyle === 'drape') {   // a mantle wrapped across the body from left shoulder to right hip
    s += path(`M-62,${Y(62)} C-82,${Y(200)} -86,${Y(360)} -78,${Y(470)} L70,${Y(470)} C76,${Y(400)} 74,${Y(330)} 64,${Y(270)} C30,${Y(250)} -8,${Y(200)} -24,${Y(120)} L-10,${Y(66)} Z`, man);
    s += line(`M-10,${Y(66)} C-8,${Y(120)} 10,${Y(200)} 64,${Y(270)}`, trim, 5) + line(`M-10,${Y(66)} C-8,${Y(120)} 10,${Y(200)} 64,${Y(270)}`, C.lead, 1, .6) +
      line(`M-60,${Y(170)} C-30,${Y(250)} 10,${Y(300)} 60,${Y(330)} M-66,${Y(260)} C-30,${Y(330)} 10,${Y(370)} 64,${Y(400)} M-70,${Y(350)} C-40,${Y(400)} 0,${Y(430)} 66,${Y(450)}`, shade(man, -.32), 1.4, .9) + line(`M-78,${Y(470)} L70,${Y(470)}`, trim, 4);
    s += path(`M50,${Y(62)} C64,${Y(120)} 68,${Y(180)} 64,${Y(250)} L50,${Y(246)} C52,${Y(180)} 48,${Y(120)} 40,${Y(70)} Z`, man, { w: 2 });
  }
  if (o.hem !== false) s += line(`M${-hemW + 2},${Y(498)} L${hemW - 2},${Y(498)}`, trim, 3.4, .9);
  if (o.staffBehind) s += o.staffBehind;
  // feet
  if (!o.kneel) s += path('M-34,500 C-36,510 -22,514 -10,512 L-10,500 Z M34,500 C36,510 22,514 10,512 L10,500 Z', o.feet || C.brownD, { w: 1.6 });
  // neck and collar
  s += path('M-9,26 L9,26 L10,52 L-10,52 Z', C.skin, { w: 1.8 });
  if (o.collar !== false) s += path('M-30,52 C-16,66 16,66 30,52 L26,62 C14,74 -14,74 -26,62 Z', o.collarColor || C.white, { w: 1.8 });
  if (o.morse) s += circ(0, 76, 9, C.gold, { w: 1.6 }) + circ(0, 76, 4, C.red, { w: 1 });
  // arms by pose
  const sl = o.sleeve || man, cuff = o.cuff || trim;
  const HAND = (x, y, ho) => hand(x, Y(y), ho), SL = (x1, y1, x2, y2, w) => sleeve(x1, Y(y1), x2, Y(y2), w || 15, sl, cuff);
  const pose = o.pose || 'book';
  if (pose === 'book') s += SL(-52, 74, -24, 206) + SL(52, 74, 24, 206) + P.book(0, Y(198), { cover: o.bookCover }) + HAND(-26, 208) + HAND(26, 208);
  else if (pose === 'closedBook') s += SL(-52, 74, -18, 196) + SL(52, 74, 18, 214) + P.closedBook(0, Y(200), { cover: o.bookCover }) + HAND(-18, 196) + HAND(18, 214);
  else if (pose === 'pray') s += SL(-52, 74, -6, 176, 14) + SL(52, 74, 6, 176, 14) + HAND(0, 160, { kind: 'pray' });
  else if (pose === 'bless') s += SL(52, 74, 38, 150, 14) + HAND(40, 128, { kind: 'bless', r: 8 }) + SL(-52, 74, -26, 214) + (o.leftItem ? o.leftItem : '') + HAND(-26, 214);
  else if (pose === 'staff') s += SL(52, 74, 54, 214) + SL(-52, 74, -22, 206) + (o.leftItem || '') + HAND(54, 214) + HAND(-22, 206);
  else if (pose === 'offer') s += SL(-52, 74, -16, 218) + SL(52, 74, 16, 218) + (o.item || '') + HAND(-18, 222, { r: -20 }) + HAND(18, 222, { r: 20 });
  else if (pose === 'open') s += SL(-52, 74, -78, 210) + SL(52, 74, 78, 210) + HAND(-82, 196, { kind: 'open', r: -14 }) + HAND(82, 196, { kind: 'open', r: 14 });
  else if (pose === 'point') s += SL(52, 74, 70, 110, 14) + HAND(76, 92, { kind: 'bless', r: 40 }) + SL(-52, 74, -24, 206) + (o.leftItem || '') + HAND(-24, 206);
  else if (pose === 'chest') s += SL(-52, 74, -10, 150, 14) + SL(52, 74, 20, 160, 14) + HAND(-6, 146, { kind: 'open', r: 60 }) + HAND(22, 160, { r: -30 });
  else if (pose === 'hold') s += SL(-52, 74, -20, 214) + SL(52, 74, 20, 214) + (o.item || '') + HAND(-20, 214) + HAND(20, 214);
  if (o.front) s += o.front;
  // head on top (kneeling figures keep the head height; the body is shorter)
  s += g(head(o), `translate(0,0)`);
  return s;
}

/* ---------------- windows ---------------- */
function archPath(x, y, w, h, rise) {   // pointed (lancet) arch, top at y, base at y+h
  const r = rise == null ? w * .9 : rise, cx = x + w / 2;
  return `M${f(x)},${f(y + h)} L${f(x)},${f(y + r)} C${f(x)},${f(y + r * .45)} ${f(cx - w * .18)},${f(y + r * .12)} ${f(cx)},${f(y)} C${f(cx + w * .18)},${f(y + r * .12)} ${f(x + w)},${f(y + r * .45)} ${f(x + w)},${f(y + r)} L${f(x + w)},${f(y + h)} Z`;
}
function beadedBorder(x, y, w, h, rise, bw) {   // red frame with gold squares, like the current lancets
  const outer = archPath(x, y, w, h, rise), inner = archPath(x + bw, y + bw * 1.15, w - 2 * bw, h - bw * 2.15, rise == null ? null : rise - bw * .9);
  let s = `<path d="${outer} ${inner}" fill="${C.red}" fill-rule="evenodd" stroke="${C.lead}" stroke-width="3"/>`;
  // squares along the sides and arch
  const pts = [], step = bw * 1.25, r = rise == null ? w * .9 : rise;
  for (let yy = y + h - bw; yy > y + r; yy -= step) { pts.push([x + bw / 2, yy, 0]); pts.push([x + w - bw / 2, yy, 0]); }
  const cx = x + w / 2;
  const bez = (t, side) => { const p0 = side < 0 ? [x + bw / 2, y + r] : [x + w - bw / 2, y + r], p1 = side < 0 ? [x + bw / 2, y + r * .45] : [x + w - bw / 2, y + r * .45], p2 = [cx + side * w * .16, y + r * .14 + bw * .5], p3 = [cx, y + bw * .6];
    const u = 1 - t; return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; };
  for (const side of [-1, 1]) { let prev = bez(0, side), acc = 0; for (let t = .01; t <= .97; t += .01) { const p = bez(t, side); acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; if (acc >= step) { acc = 0; pts.push([p[0], p[1], 0]); } } }
  pts.forEach(([px, py]) => { s += `<rect x="${f(px - bw * .22)}" y="${f(py - bw * .3)}" width="${f(bw * .44)}" height="${f(bw * .6)}" fill="${C.goldL}" stroke="${C.lead}" stroke-width="1" opacity=".9"/>`; });
  return { svg: s, inner };
}
function defs() {
  return `<defs>
  <radialGradient id="skin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#f3e0c4"/><stop offset=".7" stop-color="#ecd4b3"/><stop offset="1" stop-color="#ddbf9b"/></radialGradient>
  <radialGradient id="skinDemon" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#76845f"/><stop offset=".7" stop-color="#5d6b4f"/><stop offset="1" stop-color="#46523a"/></radialGradient>
  <radialGradient id="skinDark" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#8a5a3c"/><stop offset=".7" stop-color="#6e4329"/><stop offset="1" stop-color="#5a3420"/></radialGradient>
  <pattern id="quarryV" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="#2f5532"/><path d="M0 0H34M0 0V34" stroke="#15291a" stroke-width="2.2" opacity=".75"/><circle cx="17" cy="17" r="3.4" fill="${C.goldL}" opacity=".85"/><circle cx="0" cy="0" r="2" fill="${C.red}" opacity=".8"/></pattern>
  <pattern id="quarry" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="${C.blueM}"/><path d="M0 0H34M0 0V34" stroke="#1a2f40" stroke-width="2.2" opacity=".75"/><circle cx="17" cy="17" r="3.4" fill="${C.red}"/><circle cx="0" cy="0" r="2" fill="${C.goldL}" opacity=".7"/></pattern>
  <pattern id="quarryP" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="#3a2d58"/><path d="M0 0H34M0 0V34" stroke="#1e1530" stroke-width="2.2" opacity=".75"/><circle cx="17" cy="17" r="3.4" fill="${C.goldL}" opacity=".85"/><circle cx="0" cy="0" r="2" fill="${C.red}" opacity=".8"/></pattern>
  <pattern id="quarryR" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="#6e1f2b"/><path d="M0 0H34M0 0V34" stroke="#3a0f16" stroke-width="2.2" opacity=".75"/><circle cx="17" cy="17" r="3.4" fill="${C.goldL}"/><circle cx="0" cy="0" r="2" fill="${C.white}" opacity=".6"/></pattern>
  <pattern id="quarryG" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="34" height="34" fill="#7d6a33"/><path d="M0 0H34M0 0V34" stroke="#3c3014" stroke-width="2.2" opacity=".7"/><circle cx="17" cy="17" r="3.4" fill="${C.white}"/><circle cx="0" cy="0" r="2" fill="${C.red}" opacity=".7"/></pattern>
  <filter id="glass" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.55 .36" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in" result="mm"/><feBlend in="SourceGraphic" in2="mm" mode="multiply"/></filter>
  <radialGradient id="backlight" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6dc" stop-opacity=".16"/><stop offset=".6" stop-color="#fff6dc" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
  <radialGradient id="lampglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset=".4" stop-color="#e8a040" stop-opacity=".18"/><stop offset="1" stop-color="#e8a040" stop-opacity="0"/></radialGradient>
  </defs>`;
}
/** lancet window with a figure (or anything) inside. content(x,y,w,h) draws into the glass area (clipped). */
function lancet(x, y, w, h, o) {
  const bw = o.bw || 16, cid = id('clip');
  const b = beadedBorder(x, y, w, h, o.rise, bw);
  const gx = x + bw, gy = y + bw * 1.15, gw = w - 2 * bw, gh = h - bw * 2.15;
  let inner = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#${o.ground || 'quarry'})"/>`;
  if (o.innerArch !== false) inner += path(archPath(gx + gw * .1, gy + gh * .12, gw * .8, gh * .95, gw * .7), 'none', { w: 7, stroke: C.lead }) + line(archPath(gx + gw * .1, gy + gh * .12, gw * .8, gh * .95, gw * .7), C.gold, 4.4);
  if (o.roundel !== false) inner += circ(gx + gw / 2, gy + gh * .075, gw * .13, C.red, { w: 2.4 }) + path(`M${gx + gw / 2 - 3},${gy + gh * .075 - 10} h6 v7 h7 v6 h-7 v7 h-6 v-7 h-7 v-6 h7 Z`, C.goldL, { w: 1.4 });
  if (o.content) inner += o.content(gx, gy, gw, gh);
  // saddle bars
  let bars = ''; for (let i = 1; i <= 3; i++) bars += `M${gx},${f(gy + gh * i / 4)} H${gx + gw}`;
  inner += line(bars, C.lead, 2.6, .85);
  if (o.label) {
    const ly = gy + gh - 44;
    inner += `<rect x="${gx}" y="${ly - 6}" width="${gw}" height="50" fill="${C.tealD}"/>` + path(`M${gx + 10},${ly + 4} L${gx + gw - 10},${ly + 4} L${gx + gw - 18},${ly + 18} L${gx + gw - 10},${ly + 32} L${gx + 10},${ly + 32} L${gx + 18},${ly + 18} Z`, C.white, { w: 2 }) +
      `<text x="${gx + gw / 2}" y="${ly + 23.5}" text-anchor="middle" font-family="Libre Caslon Text" font-weight="700" font-size="${o.labelSize || 13}" letter-spacing="1.4" fill="${C.lead}">${o.label}</text>`;
  }
  inner += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#backlight)"/>`;
  return `<clipPath id="${cid}"><path d="${b.inner}"/></clipPath><g clip-path="url(#${cid})" filter="url(#glass)">${inner}</g>` + b.svg;
}
/** two-light window under one arch, with a round tracery light above. */
function twoLight(x, y, w, h, o) {
  const bw = o.bw || 18, b = beadedBorder(x, y, w, h, o.rise, bw), cid = id('clip');
  const gx = x + bw, gy = y + bw * 1.15, gw = w - 2 * bw, gh = h - bw * 2.15;
  const mull = 22, lw = (gw - mull) / 2, lightTop = gy + gh * .3;
  let glass = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#${o.ground || 'quarry'})"/>`;
  const L1 = archPath(gx, lightTop, lw, gy + gh - lightTop, lw * .95), L2 = archPath(gx + lw + mull, lightTop, lw, gy + gh - lightTop, lw * .95);
  const c1 = id('clip'), c2 = id('clip'), c3 = id('clip');
  const rx = gx + gw / 2, ry = gy + gh * .17, rr = gw * .2;
  let s = `<clipPath id="${cid}"><path d="${b.inner}"/></clipPath><clipPath id="${c1}"><path d="${L1}"/></clipPath><clipPath id="${c2}"><path d="${L2}"/></clipPath><clipPath id="${c3}"><circle cx="${rx}" cy="${ry}" r="${rr}"/></clipPath>`;
  let inner = glass;
  // stone tracery: everything that is not a light is stone
  inner += `<path d="M${gx},${gy} H${gx + gw} V${gy + gh} H${gx} Z ${L1} ${L2} M${rx + rr},${ry} a${rr},${rr} 0 1 0 ${-2 * rr},0 a${rr},${rr} 0 1 0 ${2 * rr},0 Z" fill="${C.stone}" fill-rule="evenodd" stroke="${C.lead}" stroke-width="3"/>`;
  inner += line(`${L1} ${L2}`, C.stoneL, 2, .7);
  // small trefoils in the stone spandrels
  [[gx + gw * .13, gy + gh * .21], [gx + gw * .87, gy + gh * .21]].forEach(([tx, ty]) => { inner += circ(tx, ty, 12, C.red, { w: 2 }) + circ(tx, ty, 5, C.goldL, { w: 1.2 }); });
  const cH = (gy + gh - lightTop) * .2, CAN = (lx) => o.canopy === false ? '' : canopy(lx, lightTop + (gy + gh - lightTop) * .04, lw, cH);
  inner += `<g clip-path="url(#${c1})"><rect x="${gx}" y="${lightTop}" width="${lw}" height="${gh}" fill="url(#${o.ground || 'quarry'})"/>${CAN(gx)}${o.left ? o.left(gx, lightTop, lw, gy + gh - lightTop) : ''}</g>`;
  inner += `<g clip-path="url(#${c2})"><rect x="${gx + lw + mull}" y="${lightTop}" width="${lw}" height="${gh}" fill="url(#${o.ground || 'quarry'})"/>${CAN(gx + lw + mull)}${o.right ? o.right(gx + lw + mull, lightTop, lw, gy + gh - lightTop) : ''}</g>`;
  inner += `<g clip-path="url(#${c3})"><rect x="${rx - rr}" y="${ry - rr}" width="${2 * rr}" height="${2 * rr}" fill="${o.roseGround || C.blue}"/>${o.rose ? o.rose(rx, ry, rr) : ''}</g>` + circ(rx, ry, rr, 'none', { w: 4 }) + circ(rx, ry, rr + 6, 'none', { w: 2.4, stroke: C.gold });
  // one shared scene across both lights (drawn twice, clipped) if given
  if (o.scene) { inner += `<g clip-path="url(#${c1})">${o.scene}</g><g clip-path="url(#${c2})">${o.scene}</g>`; }
  let bars = ''; for (let i = 1; i <= 3; i++) bars += `M${gx},${f(lightTop + (gy + gh - lightTop) * i / 4)} H${gx + lw} M${gx + lw + mull},${f(lightTop + (gy + gh - lightTop) * i / 4)} H${gx + gw}`;
  inner += line(bars, C.lead, 2.6, .85) + line(`${L1} ${L2}`, C.lead, 3);
  if (o.label) {
    const ly = gy + gh - 44;
    inner += `<rect x="${gx}" y="${ly - 6}" width="${gw}" height="50" fill="${C.tealD}" stroke="${C.lead}" stroke-width="2"/>` + path(`M${gx + 16},${ly + 4} L${gx + gw - 16},${ly + 4} L${gx + gw - 26},${ly + 18} L${gx + gw - 16},${ly + 32} L${gx + 16},${ly + 32} L${gx + 26},${ly + 18} Z`, C.white, { w: 2 }) +
      `<text x="${gx + gw / 2}" y="${ly + 23.5}" text-anchor="middle" font-family="Libre Caslon Text" font-weight="700" font-size="${o.labelSize || 14}" letter-spacing="1.6" fill="${C.lead}">${o.label}</text>`;
  }
  inner += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#backlight)"/>`;
  s += `<g clip-path="url(#${cid})" filter="url(#glass)">${inner}</g>` + b.svg;
  return s;
}
/** gothic canopy at the top of a light: a trefoil arch with crockets between two pinnacles, in gold and white glass */
function canopy(x, y, w, h) {
  const cx = x + w / 2, base = y + h, aw = w * .62, ax = cx - aw / 2;
  let s = path(`M${x},${base} L${x},${y + h * .35} L${x + w},${y + h * .35} L${x + w},${base} Z`, C.white, { w: 2.4 });
  for (let i = 0; i < 4; i++) { const wx = x + w * (.1 + i * .23); s += path(`M${wx},${y + h * .62} L${wx},${y + h * .48} C${wx},${y + h * .42} ${wx + w * .12},${y + h * .42} ${wx + w * .12},${y + h * .48} L${wx + w * .12},${y + h * .62} Z`, C.blueM, { w: 1.6 }); }
  s += path(`M${ax},${base} L${ax},${base - h * .2} C${ax},${base - h * .34} ${ax + aw * .2},${base - h * .38} ${ax + aw * .3},${base - h * .3} C${ax + aw * .36},${base - h * .44} ${ax + aw * .64},${base - h * .44} ${ax + aw * .7},${base - h * .3} C${ax + aw * .8},${base - h * .38} ${ax + aw},${base - h * .34} ${ax + aw},${base - h * .2} L${ax + aw},${base} Z`, C.red, { w: 2.2 });
  s += path(`M${ax - 8},${base} L${ax - 8},${base - h * .22} C${ax - 8},${base - h * .48} ${cx - 10},${y + h * .2} ${cx},${y + h * .08} C${cx + 10},${y + h * .2} ${ax + aw + 8},${base - h * .48} ${ax + aw + 8},${base - h * .22} L${ax + aw + 8},${base} L${ax + aw},${base} L${ax + aw},${base - h * .2} C${ax + aw},${base - h * .34} ${ax + aw * .8},${base - h * .38} ${ax + aw * .7},${base - h * .3} C${ax + aw * .64},${base - h * .44} ${ax + aw * .36},${base - h * .44} ${ax + aw * .3},${base - h * .3} C${ax + aw * .2},${base - h * .38} ${ax},${base - h * .34} ${ax},${base - h * .2} L${ax},${base} Z`, C.gold, { w: 2.2 });
  for (let i = 1; i < 6; i++) { const t = i / 6, px = ax - 8 + (cx - ax + 8) * t, py = base - h * .22 - (base - h * .22 - y - h * .08) * Math.sin(t * Math.PI / 2); s += circ(px - 5, py, 4, C.goldL, { w: 1.2 }); const qx = ax + aw + 8 - (ax + aw + 8 - cx) * t; s += circ(qx + 5, py, 4, C.goldL, { w: 1.2 }); }
  s += circ(cx, y + h * .05, 6, C.goldL, { w: 1.4 });
  for (const px of [x + w * .08, x + w * .92]) s += path(`M${px - 9},${base} L${px - 9},${y + h * .3} L${px},${y + h * .02} L${px + 9},${y + h * .3} L${px + 9},${base} Z`, C.gold, { w: 2 }) + line(`M${px},${y + h * .34} L${px},${base}`, C.goldD, 1.2);
  return s;
}
/** a carved stone tablet with a verse (gold letters). */
function tablet(x, y, w, lines, ref) {
  const h = 40 + lines.length * 40 + (ref ? 30 : 0);
  let s = path(`M${x},${y + 10} L${x + 10},${y} L${x + w - 10},${y} L${x + w},${y + 10} L${x + w},${y + h - 10} L${x + w - 10},${y + h} L${x + 10},${y + h} L${x},${y + h - 10} Z`, '#2a2a24', { w: 3 }) +
    path(`M${x + 7},${y + 14} L${x + 14},${y + 7} L${x + w - 14},${y + 7} L${x + w - 7},${y + 14} L${x + w - 7},${y + h - 14} L${x + w - 14},${y + h - 7} L${x + 14},${y + h - 7} L${x + 7},${y + h - 14} Z`, 'none', { w: 1.6, stroke: C.goldD });
  lines.forEach((t, i) => { s += `<text x="${x + w / 2}" y="${y + 50 + i * 40}" text-anchor="middle" font-family="Libre Caslon Text" font-style="italic" font-size="31" fill="${C.goldL}">${t}</text>`; });
  if (ref) s += `<text x="${x + w / 2}" y="${y + h - 20}" text-anchor="middle" font-family="Libre Caslon Text" font-size="18" letter-spacing="3" fill="${C.gold}">${ref}</text>`;
  return s;
}
/** a hanging oil lamp (Byzantine polycandelon style) with a warm glow. */
function lamp(x, y, chain) {
  let s = `<circle cx="${x}" cy="${y + 40}" r="120" fill="url(#lampglow)"/>` + line(`M${x},${y - chain} L${x},${y - 18}`, C.goldD, 2.4) + line(`M${x},${y - 18} L${x - 34},${y + 10} M${x},${y - 18} L${x + 34},${y + 10} M${x},${y - 18} L${x},${y + 10}`, C.goldD, 1.6);
  s += path(`M${x - 40},${y + 10} L${x + 40},${y + 10} C${x + 36},${y + 30} ${x + 20},${y + 40} ${x},${y + 42} C${x - 20},${y + 40} ${x - 36},${y + 30} ${x - 40},${y + 10} Z`, C.gold, { w: 2.4 });
  s += line(`M${x - 34},${y + 20} L${x + 34},${y + 20}`, C.goldD, 1.4);
  [-24, 0, 24].forEach((dx) => { s += path(`M${x + dx - 7},${y + 12} C${x + dx - 8},${y + 2} ${x + dx + 8},${y + 2} ${x + dx + 7},${y + 12} Z`, C.redL, { w: 1.4 }) + path(`M${x + dx},${y - 8} C${x + dx - 5},${y - 1} ${x + dx - 3},${y + 5} ${x + dx},${y + 6} C${x + dx + 3},${y + 5} ${x + dx + 5},${y - 1} ${x + dx},${y - 8} Z`, '#ffd27a', { w: .8, stroke: '#c07020' }); });
  s += circ(x, y + 50, 6, C.gold, { w: 1.6 }) + path(`M${x - 4},${y + 56} L${x + 4},${y + 56} L${x},${y + 70} Z`, C.goldD, { w: 1.2 });
  return s;
}
/** quatrefoil medallion set in the wall, with a symbol. */
function medallion(x, y, r, inner, ground) {
  const lobe = r * .52, off = r * .5, cid = id('clip');
  const shape = `M${x},${y - off - lobe} a${lobe},${lobe} 0 0 1 ${lobe + off * .02},${lobe} a${lobe},${lobe} 0 0 1 0,${2 * lobe} a${lobe},${lobe} 0 0 1 ${-lobe},${lobe} a${lobe},${lobe} 0 0 1 ${-2 * lobe},0 a${lobe},${lobe} 0 0 1 ${-lobe},${-lobe} a${lobe},${lobe} 0 0 1 0,${-2 * lobe} a${lobe},${lobe} 0 0 1 ${lobe},${-lobe} a${lobe},${lobe} 0 0 1 ${lobe},0 Z`;
  const q = (cx, cy) => `M${cx + lobe},${cy} a${lobe},${lobe} 0 1 0 ${-2 * lobe},0 a${lobe},${lobe} 0 1 0 ${2 * lobe},0 Z`;
  const quat = q(x, y - off) + q(x, y + off) + q(x - off, y) + q(x + off, y) + `M${x - off},${y - off}V${y + off}H${x + off}V${y - off}Z`;
  const sc = (k) => `transform="translate(${x},${y}) scale(${k}) translate(${-x},${-y})"`;
  return `<clipPath id="${cid}"><path d="${quat}"/></clipPath>` + `<path d="${quat}" fill="${C.red}" stroke="${C.lead}" stroke-width="10" ${sc(1.14)}/>` + `<path d="${quat}" fill="none" stroke="${C.lead}" stroke-width="7" ${sc(1.0)}/>` +
    `<path d="${quat}" fill="none" stroke="${C.gold}" stroke-width="3" ${sc(1.07)}/>` +
    `<g clip-path="url(#${cid})" filter="url(#glass)"><rect x="${x - r * 1.2}" y="${y - r * 1.2}" width="${r * 2.4}" height="${r * 2.4}" fill="${ground || C.blue}"/>${inner}<rect x="${x - r * 1.2}" y="${y - r * 1.2}" width="${r * 2.4}" height="${r * 2.4}" fill="url(#backlight)"/></g>`;
}
function star(cx, cy, r, n, fill, rot) { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 + (rot || -Math.PI / 2), rr = i % 2 ? r * .42 : r; d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * rr) + ',' + f(cy + Math.sin(a) * rr); } return path(d + 'Z', fill || C.goldL, { w: 2 }); }
function rays(cx, cy, r1, r2, n, col, w, a0, a1) { let d = ''; for (let i = 0; i < n; i++) { const a = (a0 == null ? 0 : a0) + ((a1 == null ? Math.PI * 2 : a1) - (a0 || 0)) * (i + .5) / n; d += `M${f(cx + Math.cos(a) * r1)},${f(cy + Math.sin(a) * r1)}L${f(cx + Math.cos(a) * r2)},${f(cy + Math.sin(a) * r2)}`; } return line(d, col || C.goldL, w || 3, .85); }
function flame(x, y, s) { return g(path('M0,-26 C-10,-12 -12,0 -8,8 C-4,14 4,14 8,8 C12,0 8,-10 2,-16 C2,-8 0,-4 -2,-2 C-2,-10 0,-18 0,-26 Z', '#e8762c', { w: 1.6 }) + path('M0,-12 C-5,-4 -5,4 -2,8 C0,10 3,9 4,6 C6,0 3,-6 0,-12 Z', '#f6c64c', { w: 1 }), `translate(${x},${y}) scale(${s || 1})`); }
function ground(x, y, w, h, col, col2) {   // rolling hills band
  return path(`M${x - 5},${y + 20} C${x + w * .2},${y - 10} ${x + w * .4},${y + 14} ${x + w * .6},${y} C${x + w * .8},${y - 12} ${x + w},${y + 10} ${x + w + 5},${y} L${x + w + 5},${y + h} L${x - 5},${y + h} Z`, col || C.green) +
    path(`M${x - 5},${y + h * .45} C${x + w * .3},${y + h * .3} ${x + w * .5},${y + h * .5} ${x + w + 5},${y + h * .38} L${x + w + 5},${y + h} L${x - 5},${y + h} Z`, col2 || C.greenD, { w: 2 });
}
function water(x, y, w, h) { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.water}"/>`; for (let i = 0; i < h / 16; i++) { let d = `M${x},${y + 8 + i * 16}`; for (let xx = 0; xx < w; xx += 24) d += ` q6,-6 12,0 t12,0`; s += line(d, i % 2 ? C.waterL : '#2c5a7c', 2, .9); } return s; }

module.exports = { C, HAIR, LW, path, line, circ, g, shade, head, headwear, canopy, figure, hand, sleeve, P, dove, lamb, wings, lancet, twoLight, beadedBorder, archPath, defs, tablet, lamp, medallion, star, rays, flame, ground, water, id, f };
