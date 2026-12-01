/* Shared names: Bible books (KKDEU names for the modern form, 1941 names for the traditional form,
 * plus alternative spellings so uploaded Bible files in other formats are recognised), weekdays, months.
 */
var GD_NAMES = (function () {
  // [USFM, app abbreviations, KKDEU name, 1941 name, OSIS, extra aliases (English, Yeni Çeviri, other spellings), single-chapter, deuterocanonical]
  var B = [
    ["GEN", ["Gen"], "Yaratılış", "Tekvin", "Gen", ["Genesis", "Gn", "Ge"]],
    ["EXO", ["Exod"], "Mısır'dan Çıkış", "Çıkış", "Exod", ["Exodus", "Ex", "Exo"]],
    ["LEV", ["Lev"], "Levililer", "Levililer", "Lev", ["Leviticus", "Lv", "Le"]],
    ["NUM", ["Num"], "Çölde Sayım", "Sayılar", "Num", ["Numbers", "Nm", "Nu"]],
    ["DEU", ["Deut"], "Yasa'nın Tekrarı", "Tesniye", "Deut", ["Deuteronomy", "Dt", "De"]],
    ["JOS", ["Josh"], "Yeşu", "Yeşu", "Josh", ["Joshua", "Jos"]],
    ["JDG", ["Judg"], "Hakimler", "Hâkimler", "Judg", ["Judges", "Jdg", "Jg"]],
    ["RUT", ["Ruth"], "Rut", "Rut", "Ruth", ["Ru", "Rt"]],
    ["1SA", ["1 Sam"], "1. Samuel", "I. Samuel", "1Sam", ["1 Samuel", "1Sa", "I Samuel"]],
    ["2SA", ["2 Sam"], "2. Samuel", "II. Samuel", "2Sam", ["2 Samuel", "2Sa", "II Samuel"]],
    ["1KI", ["1 Kgs"], "1. Krallar", "I. Krallar", "1Kgs", ["1 Kings", "1Ki", "I Kings", "1 Kraliyet"]],
    ["2KI", ["2 Kgs"], "2. Krallar", "II. Krallar", "2Kgs", ["2 Kings", "2Ki", "II Kings"]],
    ["1CH", ["1 Chr"], "1. Tarihler", "I. Tarihler", "1Chr", ["1 Chronicles", "1Ch", "I Chronicles"]],
    ["2CH", ["2 Chr"], "2. Tarihler", "II. Tarihler", "2Chr", ["2 Chronicles", "2Ch", "II Chronicles"]],
    ["EZR", ["Ezra"], "Ezra", "Ezra", "Ezra", ["Ezr"]],
    ["NEH", ["Neh"], "Nehemya", "Nehemya", "Neh", ["Nehemiah", "Ne"]],
    ["EST", ["Esth"], "Ester", "Ester", "Esth", ["Esther", "Est"]],
    ["JOB", ["Job"], "Eyüp", "Eyub", "Job", ["Jb", "Eyyub"]],
    ["PSA", ["Ps", "Pss"], "Mezmur", "Mezmur", "Ps", ["Psalms", "Psalm", "Psa", "Mezmurlar", "Zebur"]],
    ["PRO", ["Prov"], "Süleyman'ın Özdeyişleri", "Süleymanın Meselleri", "Prov", ["Proverbs", "Pr", "Pro", "Özdeyişler", "Meseller"]],
    ["ECC", ["Eccles", "Eccl"], "Vaiz", "Vaiz", "Eccl", ["Ecclesiastes", "Ec", "Qoh"]],
    ["SNG", ["Song"], "Ezgiler Ezgisi", "Neşideler Neşidesi", "Song", ["Song of Songs", "Song of Solomon", "Canticles", "SS", "Sos"]],
    ["ISA", ["Isa"], "Yeşaya", "İşaya", "Isa", ["Isaiah", "Is"]],
    ["JER", ["Jer"], "Yeremya", "Yeremya", "Jer", ["Jeremiah", "Je"]],
    ["LAM", ["Lam"], "Ağıtlar", "Yeremyanın Mersiyeleri", "Lam", ["Lamentations", "La", "Mersiyeler"]],
    ["EZK", ["Ezek"], "Hezekiel", "Hezekiel", "Ezek", ["Ezekiel", "Eze", "Ezk"]],
    ["DAN", ["Dan"], "Daniel", "Danyel", "Dan", ["Da", "Dn"]],
    ["HOS", ["Hos"], "Hoşea", "Hoşea", "Hos", ["Hosea", "Ho"]],
    ["JOL", ["Joel"], "Yoel", "Yoel", "Joel", ["Jl", "Joe"]],
    ["AMO", ["Amos"], "Amos", "Amos", "Amos", ["Am"]],
    ["OBA", ["Obad"], "Ovadya", "Obadya", "Obad", ["Obadiah", "Ob"], 1],
    ["JON", ["Jonah"], "Yunus", "Yunus", "Jonah", ["Jon", "Jnh"]],
    ["MIC", ["Mic"], "Mika", "Mika", "Mic", ["Micah", "Mi"]],
    ["NAM", ["Nah"], "Nahum", "Nahum", "Nah", ["Nahum", "Na"]],
    ["HAB", ["Hab"], "Habakkuk", "Habakkuk", "Hab", ["Habakkuk", "Hb"]],
    ["ZEP", ["Zeph"], "Sefanya", "Sefanya", "Zeph", ["Zephaniah", "Zep"]],
    ["HAG", ["Hag"], "Hagay", "Haggay", "Hag", ["Haggai", "Hg"]],
    ["ZEC", ["Zech"], "Zekeriya", "Zekarya", "Zech", ["Zechariah", "Zec"]],
    ["MAL", ["Mal"], "Malaki", "Malaki", "Mal", ["Malachi", "Ml"]],
    ["MAT", ["Matt"], "Matta", "Matta", "Matt", ["Matthew", "Mt", "Mat"]],
    ["MRK", ["Mark"], "Markos", "Markos", "Mark", ["Mk", "Mr", "Mrk"]],
    ["LUK", ["Luke"], "Luka", "Luka", "Luke", ["Lk", "Lu", "Luk"]],
    ["JHN", ["John"], "Yuhanna", "Yuhanna", "John", ["Jn", "Jhn", "Joh"]],
    ["ACT", ["Acts"], "Elçilerin İşleri", "Resullerin İşleri", "Acts", ["Ac", "Act", "Elçilerin İşleri"]],
    ["ROM", ["Rom"], "Romalılar", "Romalılara", "Rom", ["Romans", "Ro", "Rm"]],
    ["1CO", ["1 Cor"], "1. Korintoslular", "I. Korintoslulara", "1Cor", ["1 Corinthians", "1Co", "I Corinthians", "1 Korintliler"]],
    ["2CO", ["2 Cor"], "2. Korintoslular", "II. Korintoslulara", "2Cor", ["2 Corinthians", "2Co", "II Corinthians", "2 Korintliler"]],
    ["GAL", ["Gal"], "Galatyalılar", "Galatyalılara", "Gal", ["Galatians", "Ga"]],
    ["EPH", ["Eph"], "Efesoslular", "Efesoslulara", "Eph", ["Ephesians", "Ep", "Efesliler"]],
    ["PHP", ["Phil"], "Filipililer", "Filipililere", "Phil", ["Philippians", "Php", "Pp"]],
    ["COL", ["Col"], "Koloseliler", "Koloselilere", "Col", ["Colossians", "Co"]],
    ["1TH", ["1 Thess"], "1. Selanikliler", "I. Selâniklilere", "1Thess", ["1 Thessalonians", "1Th", "I Thessalonians"]],
    ["2TH", ["2 Thess"], "2. Selanikliler", "II. Selâniklilere", "2Thess", ["2 Thessalonians", "2Th", "II Thessalonians"]],
    ["1TI", ["1 Tim"], "1. Timoteos", "I. Timoteosa", "1Tim", ["1 Timothy", "1Ti", "I Timothy"]],
    ["2TI", ["2 Tim"], "2. Timoteos", "II. Timoteosa", "2Tim", ["2 Timothy", "2Ti", "II Timothy"]],
    ["TIT", ["Titus"], "Titus", "Titusa", "Titus", ["Tit", "Ti"]],
    ["PHM", ["Phlm"], "Filimon", "Filimona", "Phlm", ["Philemon", "Phm", "Philem"], 1],
    ["HEB", ["Heb"], "İbraniler", "İbranilere", "Heb", ["Hebrews", "He"]],
    ["JAS", ["Jas"], "Yakup", "Yakub", "Jas", ["James", "Jm", "Jam"]],
    ["1PE", ["1 Pet"], "1. Petrus", "I. Petrus", "1Pet", ["1 Peter", "1Pe", "I Peter"]],
    ["2PE", ["2 Pet"], "2. Petrus", "II. Petrus", "2Pet", ["2 Peter", "2Pe", "II Peter"]],
    ["1JN", ["1 John"], "1. Yuhanna", "I. Yuhanna", "1John", ["1 Jn", "1Jo", "I John"]],
    ["2JN", ["2 John"], "2. Yuhanna", "II. Yuhanna", "2John", ["2 Jn", "2Jo", "II John"], 1],
    ["3JN", ["3 John"], "3. Yuhanna", "III. Yuhanna", "3John", ["3 Jn", "3Jo", "III John"], 1],
    ["JUD", ["Jude"], "Yahuda", "Yahuda", "Jude", ["Jud", "Jd"], 1],
    ["REV", ["Rev"], "Vahiy", "Vahiy", "Rev", ["Revelation", "Apocalypse", "Re", "Rv", "Apoc"]],
    // Deuterocanonical books: in KKDEU; for the traditional form, from Ali Ufkî Bey's translation (names to be checked against his text).
    ["TOB", ["Tob"], "Tobit", "Tobit", "Tob", ["Tobit", "Tb", "Tobias"], 0, 1],
    ["JDT", ["Jdt"], "Yudit", "Yudit", "Jdt", ["Judith", "Jth"], 0, 1],
    ["WIS", ["Wis"], "Bilgelik", "Süleyman'ın Hikmeti", "Wis", ["Wisdom", "Wisdom of Solomon", "Ws", "Süleyman'ın Bilgeliği"], 0, 1],
    ["SIR", ["Sir"], "Sirak", "Sirak", "Sir", ["Sirach", "Ecclesiasticus", "Ecclus", "Ben Sira", "Bensira"], 0, 1],
    ["BAR", ["Bar"], "Baruk", "Baruk", "Bar", ["Baruch", "Ba"], 0, 1],
    ["SUS", ["Sus"], "Suzanna", "Suzanna", "Sus", ["Susanna", "Susan"], 1, 1],
    ["BEL", ["Bel"], "Bel ile Ejderha", "Bel ile Ejderha", "Bel", ["Bel and the Dragon"], 1, 1],
    ["1MA", ["1 Macc"], "1. Makabeler", "I. Makabiler", "1Macc", ["1 Maccabees", "1Ma", "I Maccabees"], 0, 1],
    ["2MA", ["2 Macc"], "2. Makabeler", "II. Makabiler", "2Macc", ["2 Maccabees", "2Ma", "II Maccabees"], 0, 1],
    ["MAN", ["Man"], "Manasse'nin Duası", "Manasse'nin Duası", "PrMan", ["Prayer of Manasseh", "PrMan"], 1, 1],
    ["S3Y", ["S3Y"], "Üç Gencin Ezgisi", "Üç Gencin Ezgisi", "PrAzar", ["Song of the Three", "Song of Three Children", "Benedicite"], 1, 1],
    ["LJE", ["LJe"], "Yeremya'nın Mektubu", "Yeremya'nın Mektubu", "EpJer", ["Letter of Jeremiah", "Epistle of Jeremy"], 1, 1],
    ["1ES", ["1 Esd"], "1. Esdras", "I. Esdras", "1Esd", ["1 Esdras"], 0, 1],
    ["2ES", ["2 Esd"], "2. Esdras", "II. Esdras", "2Esd", ["2 Esdras"], 0, 1]
  ];
  var books = {}, order = [], alias = {};
  function norm(s) {
    return String(s).toLocaleLowerCase("tr").replace(/[ıi̇]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ç/g, "c").replace(/ö/g, "o")
      .replace(/ü/g, "u").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u").replace(/^iii\.?\s*/, "3").replace(/^ii\.?\s*/, "2")
      .replace(/^i\.\s*/, "1").replace(/^i\s+(?=[a-z])/, "1").replace(/[^a-z0-9]/g, "");
  }
  B.forEach(function (r, i) {
    var b = { usfm: r[0], m: r[2], t: r[3], osis: r[4], single: r[6] === 1, deutero: r[7] === 1, index: i + 1 };
    r[1].forEach(function (a) { books[a] = b; });
    books[r[0]] = b; order.push(b);
    [r[0], r[2], r[3], r[4]].concat(r[1], r[5] || []).forEach(function (a) { alias[norm(a)] = r[0]; });
    if (i < 66) alias[String(i + 1)] = r[0];
  });
  /* Resolve any book label (USFM, OSIS, English, Turkish, number 1-66) to a USFM code, or null. */
  function resolve(label) { var k = norm(label); return alias[k] || alias[k.replace(/^(\d)(st|nd|rd|th)/, "$1")] || null; }

  return {
    books: books, order: order, resolve: resolve, norm: norm,
    weekdays: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
    weekdaysShort: ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    ordinals: ["", "Birinci", "İkinci", "Üçüncü", "Dördüncü", "Beşinci", "Altıncı", "Yedinci", "Sekizinci", "Dokuzuncu", "Onuncu",
      "On Birinci", "On İkinci", "On Üçüncü", "On Dördüncü", "On Beşinci", "On Altıncı", "On Yedinci", "On Sekizinci", "On Dokuzuncu",
      "Yirminci", "Yirmi Birinci", "Yirmi İkinci", "Yirmi Üçüncü", "Yirmi Dördüncü", "Yirmi Beşinci", "Yirmi Altıncı", "Yirmi Yedinci"]
  };
})();
if (typeof module !== "undefined") module.exports = GD_NAMES;
