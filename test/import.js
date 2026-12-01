const I = require('../js/bible-import.js');
const cases = {
  usfm: [{ name: 'a.usfm', text: '\\id PSA\n\\c 95\n\\p\n\\v 1 Gelin, \\w RAB|strong="H1"\\w*be\\f + \\fr 95:1 \\ft not\\f* sevinçle\n\\v 2 İkinci ayet.\n' }, { name: 'b.usfm', text: '\\id MAT\n\\c 6\n\\v 9 Göklerdeki Babamız\n\\v 10 Hükümranlığın gelsin.' }],
  usx: [{ name: 'p.usx', text: '<usx version="3.0"><book code="LUK" style="id"/><chapter number="1" style="c" sid="LUK 1"/><para style="p"><verse number="46" style="v" sid="LUK 1:46"/>Meryem şöyle dedi:<note caller="+">x</note> <verse eid="LUK 1:46"/><verse number="47" sid="LUK 1:47"/>Canım sevinir.<verse eid="LUK 1:47"/></para><chapter eid="LUK 1"/></usx>' }],
  osis: [{ name: 'o.xml', text: '<osis><osisText><title>Test OSIS</title><div type="book" osisID="Gen"><chapter osisID="Gen.1"><verse osisID="Gen.1.1">Başlangıçta</verse><verse sID="Gen.1.2" osisID="Gen.1.2"/>Yer boştu<verse eID="Gen.1.2"/></chapter></div></osisText></osis>' }],
  zef: [{ name: 'z.xml', text: '<XMLBIBLE biblename="Z"><INFORMATION><title>Zefania Test</title></INFORMATION><BIBLEBOOK bnumber="43" bname="John"><CHAPTER cnumber="3"><VERS vnumber="16">Çünkü Tanrı</VERS></CHAPTER></BIBLEBOOK><BIBLEBOOK bname="Sirach"><CHAPTER cnumber="1"><VERS vnumber="1">Bütün bilgelik</VERS></CHAPTER></BIBLEBOOK></XMLBIBLE>' }],
  csv: [{ name: 'c.csv', text: 'kitap,bölüm,ayet,metin\nYaratılış,1,1,"Başlangıçta Tanrı, göğü"\n1. Korintoslular,13,4,Sevgi sabırlıdır\nTekvin,1,2,Yer boştu' }],
  tsv: [{ name: 't.tsv', text: 'Gen\t1\t1\tIn the beginning\nI. Korintoslulara\t13\t4\tMuhabbet sabırlıdır' }],
  passages: [{ name: 'q.txt', text: 'Matta 6:9–13 Ey göklerde olan Babamız, İsmin mukaddes olsun; Amin.\nMezmur 95 GELİN, RABBE terennüm edelim; Kurtuluşumuz kayasına sevinçle nida edelim.\nLuka 1:68-79 İsrailin Allahı Rab mubarek olsun;\nII. Korintoslulara 13:14 Rab İsa Mesihin inayeti' }],
  plain: [{ name: 'p.txt', text: 'Yaratılış 1:1 Başlangıçta Tanrı\nII. Korintoslulara 13:14 Rab İsa Mesih\'in inayeti\nMezmurlar 23:1 RAB çobanımdır\nTobit 1:1 Tobit\'in hikâyesi' }],
  json1: [{ name: 'j.json', text: JSON.stringify({ meta: { name: 'Benim' }, books: { PSA: { '1': { '1': 'Ne mutlu' } } } }) }],
  json2: [{ name: 'k.json', text: JSON.stringify([{ book_name: 'Romans', chapter: 1, verse: 1, text: 'Paul' }]) }],
  json3: [{ name: 'g.json', text: JSON.stringify({ books: [{ nr: 1, name: 'Genesis', chapters: [{ chapter: 1, verses: [{ verse: 1, text: 'X' }] }] }] }) }],
  json4: [{ name: 'n.json', text: JSON.stringify({ 'Matta': { '5': ['a', 'b', 'c'] } }) }]
};
for (const [k, files] of Object.entries(cases)) { const r = I.read(files); console.log(k.padEnd(6), r.format.padEnd(12), JSON.stringify(r.stats), JSON.stringify(r.books).slice(0, 150), r.meta.name || ''); }
