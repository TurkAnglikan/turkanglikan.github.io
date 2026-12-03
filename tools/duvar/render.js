// render.js: render an SVG string to PNG with Chrome (fonts from the app)
const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const FONTS = '/home/claude/turkanglikan.github.io/fonts/';
async function render(svg, w, h, out, scale) {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale || 1 });
  const css = `@font-face{font-family:"Libre Caslon Text";font-weight:400;src:url(file://${FONTS}libre-caslon-text-latin-ext-400-normal.woff2)}@font-face{font-family:"Libre Caslon Text";font-weight:400;font-style:italic;src:url(file://${FONTS}libre-caslon-text-latin-ext-400-italic.woff2)}@font-face{font-family:"Libre Caslon Text";font-weight:700;src:url(file://${FONTS}libre-caslon-text-latin-ext-700-normal.woff2)}@font-face{font-family:"Grenze Gotisch";font-weight:600;src:url(file://${FONTS}grenze-gotisch-latin-ext-600-normal.woff2)}html,body{margin:0;background:#000}`;
  require('fs').writeFileSync('/tmp/wall_page.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${svg}</body></html>`);
  await p.goto('file:///tmp/wall_page.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } }); await b.close();
}
module.exports = { render };
