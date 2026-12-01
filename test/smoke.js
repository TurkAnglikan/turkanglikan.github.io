global.GD_NAMES = require('../content/names.js');
const M = require('../js/office-modern.js'), T = require('../js/office-traditional.js');
const C79 = require('../js/cal1979.js');
let err = 0, ranks = { modern: {}, traditional: {} }, types = {};
for (const [reg, O] of [['modern', M], ['traditional', T]]) {
  for (let y = 2025; y <= 2031; y++) {
    const a = C79.dn(y, 1, 1), b = C79.dn(y, 12, 31);
    for (let n = a; n <= b; n++) for (const off of ['morning', 'midday', 'evening', 'compline']) {
      try {
        const r = O.build(off, n, { twoEvening: true }), m = O.meta(n);
        if (!r.blocks.length || !m.title) throw new Error('empty');
        r.blocks.forEach(bl => { types[bl.type] = 1; if (bl.type === 'prayer' && !bl.text) throw new Error('empty prayer ' + bl.title); if (bl.type === 'scripture' && !bl.ref) throw new Error('no ref'); });
        if (off === 'morning') ranks[reg][m.rank] = (ranks[reg][m.rank] || 0) + 1;
      } catch (e) { if (err++ < 8) console.log(reg, off, C79.ymd(n), e.message.slice(0, 200)); }
    }
  }
}
console.log('errors', err, JSON.stringify(ranks), Object.keys(types).join(','));
