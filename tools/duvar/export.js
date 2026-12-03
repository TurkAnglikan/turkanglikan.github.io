// export.js: transparent pieces of each season's wallpaper for the app to place itself
const fs = require('fs'), L = require('./lib'), C = require('./compose'), { SEASONS } = require('./scenes');
const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const FONTS = '/home/claude/turkanglikan.github.io/fonts/';
const css = `@font-face{font-family:"Libre Caslon Text";font-weight:400;src:url(file://${FONTS}libre-caslon-text-latin-ext-400-normal.woff2)}@font-face{font-family:"Libre Caslon Text";font-weight:400;font-style:italic;src:url(file://${FONTS}libre-caslon-text-latin-ext-400-italic.woff2)}@font-face{font-family:"Libre Caslon Text";font-weight:700;src:url(file://${FONTS}libre-caslon-text-latin-ext-700-normal.woff2)}html,body{margin:0;background:transparent}`;
const strip = (svg) => svg.replace(/<image [^>]*\/>/, '').replace(/<rect width="\d+" height="\d+" fill="#0c0a08" opacity="[.\d]+"\/>/, '');
const crop = (svg, x, y, w, h) => svg.replace(/<svg ([^>]*?)width="\d+" height="\d+" viewBox="[^"]*"/, `<svg $1width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"`);
const PIECES = { l: ['wide', 40, 168, 640, 1874], r: ['wide', 2054, 168, 640, 1874], t: ['phone2', 0, 272, 1290, 564], b: ['phone2', 0, 1940, 1290, 856] };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage();
  for (const key of Object.keys(SEASONS)) {
    const full = { wide: strip(C.wide(key)), phone2: strip(C.phone2(key)) };
    for (const [k, [src, x, y, w, h]] of Object.entries(PIECES)) {
      await p.setViewportSize({ width: w, height: h });
      fs.writeFileSync('/tmp/wall_piece.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${crop(full[src], x, y, w, h)}</body></html>`);
      await p.goto('file:///tmp/wall_piece.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
      await p.screenshot({ path: `pieces/${key}-${k}.png`, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
    }
    console.log('pieces', key);
  }
  await b.close();
})();
