const fs = require('fs'), L = require('./lib'), { SEASONS, T } = require('./scenes'), { render } = require('./render');
const { C } = L;
const b64 = (p) => 'data:image/png;base64,' + fs.readFileSync(require('path').join(__dirname, p)).toString('base64');
function saintLancet(x, y, w, h, s, ground) {
  return L.lancet(x, y, w, h, { label: s.label, labelSize: s.labelSize, ground: ground || 'quarry', content: (gx, gy, gw, gh) => T(L.figure(Object.assign({ gaze: 0 }, s.o)), gx + gw / 2, gy + gh * .32, (gh * .58) / 560) });
}
function side(S, x0, order) {
  // one side column: a two-light scene window and two saint lancets, with a verse tablet or a medallion between
  const W = 590, out = [];
  const scene = (y, sc) => L.twoLight(x0, y, W, 930, { label: sc.label, left: sc.left, right: sc.right, rose: sc.rose, ground: S.ground, roseGround: C.blue });
  const saints = (y, list) => saintLancet(x0 + 18, y, 262, 690, list[0]) + saintLancet(x0 + W - 280, y, 262, 690, list[1]);
  if (order === 'sceneFirst') {
    out.push(scene(190, S.sceneL));
    out.push(L.tablet(x0 + 85, 1150, W - 170, S.verse, S.ref));
    out.push(saints(1290 + (S.verse.length - 1) * 20, S.saintsL));
  } else {
    out.push(saints(200, S.saintsR));
    out.push(L.medallion(x0 + W / 2, 985, 92, S.medal.draw(x0 + W / 2, 985, 92), S.medal.ground) + L.lamp(x0 + 80, 930, 70) + L.lamp(x0 + W - 80, 930, 70));
    out.push(scene(1090, S.sceneR));
  }
  return out.join('');
}
function wide(key) {
  const S = SEASONS[key];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2732" height="2048" viewBox="0 0 2732 2048">${L.defs()}
    <image href="${b64('base_wide.png')}" x="0" y="0" width="2732" height="2048"/>
    ${side(S, 64, 'sceneFirst')}${side(S, 2078, 'saintsFirst')}
    <rect width="2732" height="2048" fill="#0c0a08" opacity=".16"/></svg>`;
  return svg;
}
module.exports = { wide, side, saintLancet };
if (require.main === module && !process.argv[3]) {
  const key = process.argv[2] || 'advent';
  const svg = wide(key); fs.writeFileSync(`out/${key}_wide.svg`, svg);
  render(svg, 2732, 2048, `out/${key}_wide.png`).then(() => console.log('rendered', key));
}
function phone(key) {
  const S = SEASONS[key], W = 228, H = 700, ys = [262, 1052, 1842];
  const sceneLancet = (x, y, sc, part) => L.lancet(x, y, W, H, { label: sc.label.split(' · ')[0], labelSize: sc.label.split(' · ')[0].length > 14 ? 9 : 11, ground: S.ground, innerArch: false, roundel: false,
    content: (gx, gy, gw, gh) => { const k = (gh - 40) / 617; return L.canopy(gx, gy + 8, gw, gh * .16) + T(`<g>${sc[part](0, 0, 256, 617)}</g>`, gx + gw / 2 - 128 * k, gy + 6, k); } });
  const col = (x, list, sc, part) => saintLancet(x, ys[0], W, H, list[0], 'quarry') + sceneLancet(x, ys[1], sc, part) + saintLancet(x, ys[2], W, H, list[1], 'quarry');
  const center = L.lancet(526, 1966, 238, 500, { label: S.phone.label, labelSize: 10, ground: S.ground, innerArch: false, roundel: false, content: (gx, gy, gw, gh) => T(S.phone.draw(0, 0, 256, 540), gx, gy, gw / 256) });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1290" height="2796" viewBox="0 0 1290 2796">${L.defs()}
    <image href="${b64('base_phone.png')}" x="0" y="0" width="1290" height="2796"/>
    ${col(48, S.saintsL, S.sceneL, 'left')}${col(1014, S.saintsR, S.sceneR, 'right')}${center}
    <rect width="1290" height="2796" fill="#0c0a08" opacity=".16"/></svg>`;
}
module.exports.phone = phone;
if (require.main === module && process.argv[3] === 'phone') {
  const key = process.argv[2]; const svg = phone(key);
  render(svg, 1290, 2796, `out/${key}_phone.png`).then(() => console.log('phone', key));
}
/* Phone layout v2: everything that matters sits where a phone shows the wallpaper —
   a top band above the page (home page) and a bottom band below it (end of the page). Image 1290×2796; on phones
   viewport y ≈ image y × 0.302. Top band: image y ≈ 330–810. Bottom band: image y ≥ ≈1950. */
function bustLancet(x, y, w, h, s, ground) {
  return L.lancet(x, y, w, h, { label: s.label, labelSize: s.label.length > 15 ? 10 : 12, ground: ground || 'quarry', innerArch: false, roundel: false,
    content: (gx, gy, gw, gh) => T(L.figure(Object.assign({ gaze: 0 }, s.o)), gx + gw / 2, gy + gh * .3, gw * .86 / 180) });
}
function topScene(x, y, w, h, S, sc) {   // one wide pointed window holding both halves of a scene
  return L.lancet(x, y, w, h, { label: sc.label, labelSize: 13, ground: S.ground, innerArch: false, roundel: false, bw: 18, rise: 170,
    content: (gx, gy, gw, gh) => { const hw = (gw - 16) / 2, top = gy - gh * .2, hh = gh * 1.2;
      return `<g transform="translate(0,0)">${sc.left(gx, top, hw, hh)}</g><g>${sc.right(gx + hw + 16, top, hw, hh)}</g>` +
        `<rect x="${gx + hw}" y="${gy}" width="16" height="${gh}" fill="${C.stone}" stroke="${C.lead}" stroke-width="2.4"/>` + L.rays(gx + gw / 2, gy + gh * .04, 6, gh * .1, 9, C.goldL, 2, .3, Math.PI - .3); } });
}
function phone2(key) {
  const S = SEASONS[key];
  const top = bustLancet(46, 318, 232, 500, S.saintsL[0]) + bustLancet(1012, 318, 232, 500, S.saintsR[0]) + topScene(346, 286, 598, 530, S, S.sceneR);
  const bottom = saintLancet(46, 1968, 232, 800, S.saintsL[1], 'quarry') + saintLancet(1012, 1968, 232, 800, S.saintsR[1], 'quarry') +
    L.twoLight(346, 1958, 598, 820, { label: S.sceneL.label.split(' · ')[0], labelSize: 13, left: S.sceneL.left, right: S.sceneL.right, rose: S.sceneL.rose, ground: S.ground, canopy: false });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1290" height="2796" viewBox="0 0 1290 2796">${L.defs()}
    <image href="${b64('base_phone2.png')}" x="0" y="0" width="1290" height="2796"/>${top}${bottom}
    <rect width="1290" height="2796" fill="#0c0a08" opacity=".14"/></svg>`;
}
module.exports.phone2 = phone2;
if (require.main === module && process.argv[3] === 'phone2') {
  const key = process.argv[2]; render(phone2(key), 1290, 2796, `out/${key}_phone2.png`).then(() => console.log('phone2', key));
}
