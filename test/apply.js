// Checks that edit-mode changes are written into the content files correctly.
const A = require('../js/apply-overrides.js'), fs = require('fs'), assert = require('assert');
global.GD_NAMES = require('../content/names.js');
const src = fs.readFileSync(__dirname + '/../content/modern.js', 'utf8');
const T = require('../content/modern.js');
const M = (global.GD_TEXTS || T).modern || T;
const k1 = M.r.lordBe[1], k2 = M.proper.andrew, k3 = M.proper.advent1, k4 = 'Bu metin dosyada yok.';
const ov = { [k1]: 'Seninle de "olsun".', [k2]: k2.replace('lütuf verdin', 'LÜTUF verdin'), [k3]: 'Tümüyle yeni bir dua; Amin.', [k4]: 'x' };
const r = A.apply(src, ov);
assert.deepStrictEqual(r.skipped, [k4]);
fs.writeFileSync('/tmp/modern-test.js', r.src);
delete global.GD_TEXTS; delete require.cache[require.resolve('/tmp/modern-test.js')];
const T2 = require('/tmp/modern-test.js'), M2 = (global.GD_TEXTS || T2).modern || T2;
assert.strictEqual(M2.r.lordBe[1], 'Seninle de "olsun".');
assert.ok(M2.proper.andrew.includes('LÜTUF verdin') && M2.proper.andrew.endsWith('Amin.'));
assert.strictEqual(M2.proper.advent1, 'Tümüyle yeni bir dua; Amin.');
assert.strictEqual(M2.proper.christmas, M.proper.christmas);                 // other prayers untouched
assert.ok(/var VERSION = "gunluk-dua-\d{8}-\d{4}";/.test(A.bumpServiceWorker('var VERSION = "gunluk-dua-3.2.0";')));
console.log('apply: ok', r.applied.length, 'applied,', r.skipped.length, 'skipped');
