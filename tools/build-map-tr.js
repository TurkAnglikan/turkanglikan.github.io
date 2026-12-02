/* Builds data/worldmap-tr.js: Turkey and its neighbours in detail for the zoomed prayer map.
   Needs: npm i world-atlas@2 topojson-client@3 (in any folder; run with NODE_PATH pointing at its node_modules). */
const topo = require('topojson-client'), fs = require('fs');
const BOX = { w: 12, e: 58, s: 27, n: 50 };
const X = lo => (lo + 180) / 360 * 1000, Y = la => (84 - la) / 142 * 394;
function clip(ring) {  // Sutherland–Hodgman against BOX (lon/lat)
  const edges = [[p => p[0] >= BOX.w, (a, b) => it(a, b, 0, BOX.w)], [p => p[0] <= BOX.e, (a, b) => it(a, b, 0, BOX.e)],
                 [p => p[1] >= BOX.s, (a, b) => it(a, b, 1, BOX.s)], [p => p[1] <= BOX.n, (a, b) => it(a, b, 1, BOX.n)]];
  function it(a, b, k, v) { const t = (v - a[k]) / (b[k] - a[k]); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  let out = ring;
  for (const [inside, inter] of edges) {
    const inp = out; out = []; if (!inp.length) break;
    for (let i = 0; i < inp.length; i++) { const c = inp[i], p = inp[(i + inp.length - 1) % inp.length];
      if (inside(c)) { if (!inside(p)) out.push(inter(p, c)); out.push(c); } else if (inside(p)) out.push(inter(p, c)); }
  }
  return out;
}
function path(geom) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  let d = '';
  for (const poly of polys) for (const ring of poly) {
    const r = clip(ring); if (r.length < 3) continue;
    let last = null, s = '';
    let lp = null; for (const p of r) { const xx = X(p[0]), yy = Y(p[1]); if (lp && Math.hypot(xx - lp[0], yy - lp[1]) < 0.12) continue; lp = [xx, yy]; s += (s ? 'L' : 'M') + xx.toFixed(2) + ' ' + yy.toFixed(2); }
    d += s + 'Z';
  }
  return d;
}
const land = JSON.parse(fs.readFileSync(require.resolve('world-atlas/package.json').replace('package.json','') + 'land-50m.json'));
const ctr = JSON.parse(fs.readFileSync(require.resolve('world-atlas/package.json').replace('package.json','') + 'countries-50m.json'));
const L = topo.feature(land, land.objects.land);
let dLand = L.features.map(f => path(f.geometry)).join('');
const tr = topo.feature(ctr, ctr.objects.countries).features.find(f => f.id === '792');
const dTr = path(tr.geometry);
const borders = topo.mesh(ctr, ctr.objects.countries, (a, b) => a !== b);
let dB = '';
for (const line of borders.coordinates) { let s = '', on = false, lp = null;
  for (const p of line) { const inb = p[0] > BOX.w && p[0] < BOX.e && p[1] > BOX.s && p[1] < BOX.n;
    if (inb) { const xx = X(p[0]), yy = Y(p[1]); if (on && lp && Math.hypot(xx - lp[0], yy - lp[1]) < 0.15) continue; lp = [xx, yy]; s += (on ? 'L' : 'M') + xx.toFixed(2) + ' ' + yy.toFixed(2); on = true; } else on = false; }
  dB += s; }
const box = { x: X(BOX.w), y: Y(BOX.n), w: X(BOX.e) - X(BOX.w), h: Y(BOX.s) - Y(BOX.n) };
const out = '/* Türkiye ve çevresi, ayrıntılı kıyı ve sınırlar — Natural Earth 1:50m (kamu malı), world-atlas paketi üzerinden (ISC). */\n' +
  'var GD_WORLD_TR = ' + JSON.stringify({ box, land: dLand, tr: dTr, borders: dB }) + ';\nif (typeof module !== "undefined") module.exports = GD_WORLD_TR;\n';
fs.writeFileSync(require('path').join(__dirname, '..', 'data', 'worldmap-tr.js'), out);
console.log('bytes', out.length, 'land', dLand.length, 'tr', dTr.length, 'borders', dB.length, box);
