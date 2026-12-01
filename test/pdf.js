// node test/pdf.js path/to/AliUfki.pdf — checks the Ali Ufkî PDF reader (needs: npm i pdfjs-dist@3.11.174)
global.GD_NAMES = require('../content/names.js'); global.GD_IMPORT = require('../js/bible-import.js');
const P = require('../js/import-pdf.js'), pdfjs = require('pdfjs-dist/legacy/build/pdf.js');
P.read(require('fs').readFileSync(process.argv[2]), null, pdfjs).then(list => list.forEach(t => console.log(t.name, JSON.stringify(t.stats), (t.books.BAR && t.books.BAR['4'] && t.books.BAR['4']['1'] || '').slice(0, 80))));
