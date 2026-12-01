global.GD_NAMES = require('../content/names.js');
const O = { modern: require('../js/office-modern.js'), traditional: require('../js/office-traditional.js') };
const C = require('../js/cal1979.js');
const [reg, off, y, m, d] = process.argv.slice(2); const n = C.dn(+y, +m, +d);
console.log(JSON.stringify(O[reg].meta(n)));
const r = O[reg].build(off, n, { twoEvening: true }); console.log('==', r.title);
r.blocks.forEach(b => console.log(b.type.padEnd(9), (b.text || b.title || b.ref || (b.pairs && b.pairs.map(p => p.join(' / ')).join(' | ')) || (b.lines && b.lines.join(' / ')) || (b.petitions && b.petitions[0]) || '').slice(0, 140)));
