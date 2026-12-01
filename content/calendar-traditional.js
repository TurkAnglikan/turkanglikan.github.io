/* TAKVİM — GELENEKSEL: the calendar of the 1662 Book of Common Prayer, in traditional Turkish.
 * Edit any name here; the app reads this file at start-up.
 *   holy  = red-letter days (major feasts, with proper lessons and collect)
 *   minor = black-letter days (commemorations printed in the 1662 calendar)
 *   fasts = vigils and fasting days marked in the 1662 calendar
 * The two State Services (29 May, 5 November) were removed from the Prayer Book in 1859 and are left out.
 */
var GD_CALNAMES_T = {
  seasons: { advent: "Advent", christmas: "Milât", epiphany: "Zuhur", pre: "Büyük Oruçtan Önce", lent: "Büyük Oruç", holyweek: "Mukaddes Hafta", easter: "Paskalya", whitsun: "Pentekost", trinity: "Teslis'ten Sonra" },
  days: {
    advent: "Advent'in {n} Pazarı",
    christmas: "Rabbimiz İsa Mesih'in Doğuşu: Milât",
    christmas1: "Milât'tan Sonraki Pazar",
    christmas2: "Milât'tan Sonraki İkinci Pazar",
    circumcision: "Rabbimizin Sünneti",
    epiphany: "Zuhur: Mesih'in Milletlere İzharı",
    epiphanyN: "Zuhur'dan Sonraki {n} Pazar",
    septuagesima: "Septuagesima Pazarı",
    sexagesima: "Seksagesima Pazarı",
    quinquagesima: "Kinkagesima Pazarı",
    ashwed: "Büyük Orucun İlk Günü: Kül Çarşambası",
    lentN: "Büyük Orucun {n} Pazarı",
    palm: "Paskalya'dan Önceki Pazar: Hurma Dalları Pazarı",
    holyweek: "Mukaddes Hafta",
    maundy: "Paskalya'dan Önceki Perşembe",
    goodfriday: "Mukaddes Cuma",
    easterEven: "Paskalya Arifesi",
    easter: "Paskalya Günü",
    easterWeek: "Paskalya Haftası",
    easterN: "Paskalya'dan Sonraki {n} Pazar",
    rogation: "Paskalya'dan Sonraki Beşinci Pazar (Niyaz Pazarı)",
    ascension: "Rabbimizin Göğe Çıkışı",
    ascension1: "Göğe Çıkıştan Sonraki Pazar",
    whitsunday: "Pentekost Günü",
    whitWeek: "Pentekost Haftası",
    trinity: "Teslis Pazarı",
    trinityN: "Teslis'ten Sonraki {n} Pazar",
    nextBeforeAdvent: "Advent'ten Önceki Son Pazar",
    weekSuffix: " haftası"
  },
  holy: {
    "11-30": "Resul Andreas", "12-21": "Resul Tomas", "12-26": "İlk Şehit İstefanos",
    "12-27": "Resul ve İncil Yazarı Yuhanna", "12-28": "Masum Çocuklar", "1-25": "Resul Pavlus'un İmana Gelişi",
    "2-2": "Mesih'in Mabede Takdimi (Meryem'in Tathiri)", "2-24": "Resul Mattias", "3-25": "Mübarek Meryem'e Beşaret",
    "4-25": "İncil Yazarı Markos", "5-1": "Resuller Filipus ve Yakub", "6-11": "Resul Barnaba",
    "6-24": "Vaftizci Yahya'nın Doğuşu", "6-29": "Resul Petrus", "7-25": "Resul Yakub", "8-24": "Resul Bartalmay",
    "9-21": "Resul ve İncil Yazarı Matta", "9-29": "Mikâil ve Bütün Melekler", "10-18": "İncil Yazarı Luka",
    "10-28": "Resuller Simun ve Yahuda", "11-1": "Bütün Mukaddesler Günü",
    "12-25": "Rabbimiz İsa Mesih'in Doğuşu: Milât", "1-1": "Rabbimizin Sünneti", "1-6": "Zuhur: Mesih'in Milletlere İzharı"
  },
  minor: {
    "1-8": "Peder ve Şehit Lukianos", "1-13": "Poitiers Episkoposu ve Muterif Hilarius", "1-18": "Romalı Bakire ve Şehit Priska",
    "1-20": "Roma Episkoposu ve Şehit Fabianus", "1-21": "Romalı Bakire ve Şehit Agnes", "1-22": "İspanyalı Diyakos ve Şehit Vincentius",
    "1-30": "Şehit Kral I. Charles",
    "2-3": "Sivaslı Episkopos ve Şehit Vlasios", "2-5": "Sicilyalı Bakire ve Şehit Agathe", "2-14": "Episkopos ve Şehit Valentinus",
    "3-1": "Menevia Başepiskoposu David", "3-2": "Lichfield Episkoposu Chad", "3-7": "Moritanyalı Şehit Perpetua",
    "3-12": "Roma Episkoposu ve Muterif Büyük Gregorius", "3-18": "Batı Saksonların Kralı Edward", "3-21": "Başrahip Benediktus",
    "4-3": "Chichester Episkoposu Richard", "4-4": "Milano Episkoposu Ambrosius", "4-19": "Canterbury Başepiskoposu Alphege",
    "4-23": "Şehit Aya Yorgi",
    "5-3": "Haçın Bulunuşu", "5-6": "Latin Kapısı Önünde Resul Yuhanna", "5-19": "Canterbury Başepiskoposu Dunstan",
    "5-26": "Canterbury'nin İlk Başepiskoposu Augustinus", "5-27": "Peder Muhterem Beda",
    "6-1": "Romalı Peder ve Şehit Nikomedes", "6-5": "Mainz Episkoposu ve Şehit Bonifatius", "6-17": "Şehit Alban",
    "6-20": "Batı Saksonların Kralı Edward'ın Naaşının Nakli",
    "7-2": "Mübarek Bakire Meryem'in Ziyareti", "7-4": "Episkopos ve Muterif Martinus'un Naaşının Nakli",
    "7-15": "Winchester Episkoposu Swithun'un Naaşının Nakli", "7-20": "Antakyalı Bakire ve Şehit Margarita (Aya Marina)",
    "7-21": "Mecdelli Meryem", "7-26": "Mübarek Bakire Meryem'in Annesi Hanna",
    "8-1": "Lammas Günü (Hasat Ekmeği)", "8-6": "Rabbimizin Suretinin Değişmesi", "8-7": "İsa'nın İsmi",
    "8-10": "Roma Başdiyakosu ve Şehit Laurentius", "8-28": "Hippo Episkoposu, Muterif ve Kilise Âlimi Augustinus",
    "8-29": "Vaftizci Yahya'nın Başının Kesilmesi",
    "9-1": "Başrahip ve Muterif Aegidius", "9-7": "Orléans Episkoposu Evurtius", "9-8": "Mübarek Bakire Meryem'in Doğuşu",
    "9-14": "Mukaddes Haç Günü", "9-17": "Episkopos ve Şehit Lambertus", "9-26": "Kartaca Başepiskoposu ve Şehit Kiprianos",
    "9-30": "Peder, Muterif ve Kilise Âlimi Hieronymus",
    "10-1": "Reims Episkoposu Remigius", "10-6": "Bakire ve Şehit Fides", "10-9": "Areopagoslu Episkopos ve Şehit Dionisios",
    "10-17": "Bakire Etheldreda", "10-25": "Şehit Krispinus",
    "11-6": "Muterif Leonardus", "11-11": "Tours Episkoposu ve Muterif Martinus", "11-13": "Episkopos Briktius",
    "11-15": "Episkopos Machutus", "11-17": "Lincoln Episkoposu Hugh", "11-20": "Kral ve Şehit Edmund",
    "11-22": "Bakire ve Şehit Cecilia", "11-23": "Roma'nın İlk Episkoposlarından Şehit Klemens", "11-25": "Bakire ve Şehit Aya Katerina",
    "12-6": "Likya'da Myra (Demre) Episkoposu Aziz Nikolaos", "12-8": "Mübarek Bakire Meryem'in Ana Rahmine Düşüşü",
    "12-13": "Bakire ve Şehit Lucia", "12-16": "O Sapientia", "12-31": "Roma Episkoposu Silvester"
  },
  fasts: ["2-1", "2-23", "3-24", "6-23", "6-28", "7-24", "8-23", "9-20", "10-27", "10-31", "11-29", "12-20", "12-24"],
  fastName: "Arife orucu"
};
if (typeof module !== "undefined") module.exports = GD_CALNAMES_T;
