/* ÇAĞDAŞ TÜRKÇE — the 1979 Book of Common Prayer (public domain): Morning Prayer and Evening Prayer (Rite II),
 * An Order of Service for Noonday, Compline, and the Collects of the Church Year (Rite II).
 * Wording follows "Kutsal Kitap ve Deuterokanonik Kitaplar" (KKDEU, 2003): Tanrı, RAB/Rab, Kutsal Ruh, lütuf (grace),
 * esenlik (peace), yücelik (glory), hükümranlık (kingdom), elçi (apostle), müjde (gospel),
 * kutsallar (saints), paydaşlık (fellowship), Her Şeye Gücü Yeten / Her Şeye Egemen RAB, Bakire (Virgin), Halleluya, Amin;
 * third-person "O/O'nun" capitalised, apostrophes before suffixes on proper names.
 * Scripture is not reproduced here: it is read from a Bible file you load in the app, or opened by link.
 * EDITING: change any text between quotation marks and save; the app reads this file at start-up.
 */
var GD_TEXTS = typeof GD_TEXTS !== "undefined" ? GD_TEXTS : {};
(function () {
  // Standard collect endings (1979 BCP). Change them here to change every collect that uses them.
  var E = "; Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşayan ve egemenlik süren Rabbimiz İsa Mesih aracılığıyla. Amin.";
  var E2 = "; Rabbimiz İsa Mesih aracılığıyla. Amin.";
  var E3 = "; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin."; // used when Christ was just named

  GD_TEXTS.modern = {
    id: "modern",
    label: "Çağdaş",
    bibleLabel: "Kutsal Kitap ve Deuterokanonik Kitaplar (KKDEU)",
    office: { morning: "Sabah Duası", midday: "Öğle Duası", evening: "Akşam Duası", compline: "Gece Duası" },
    officeShort: { morning: "Sabah", midday: "Öğle", evening: "Akşam", compline: "Gece" },
    who: { leader: "Okuyan", people: "Topluluk" },
    sec: {
      opening: "Açılış", confession: "Günahların İtirafı", invitatory: "Çağrı", psalter: "Mezmurlar",
      lessons: "Kutsal Yazılar'dan Okumalar", reading: "Okuma", creed: "Elçilerin İman Bildirgesi", prayers: "Dualar",
      lordsPrayer: "Rab'bin Duası", collects: "Toplu Dualar", collectOfDay: "Günün Duası", mission: "Müjdenin Yayılması İçin Dua",
      closing: "Kapanış", thanksgiving: "Genel Şükran Duası", chrysostom: "Altınağızlı Yuhanna'nın Duası", hymn: "İlahi",
      psalm: "Mezmur", canticle: "Ezgi", meditation: "Sessiz düşünme", responsory: "Karşılıklı Yakarış", preces: "Açılış Yakarışları"
    },
    rub: {
      sentence: "Dua, Kutsal Yazılar'dan bir ayetle başlar.",
      confessionOptional: "Günah itirafı isteğe bağlıdır. Kısa bir sessizlik olur.",
      absolution: "Bir rahip varsa bağışlanmayı o duyurur. Yoksa herkes birlikte şöyle dua eder:",
      stand: "Ayakta durulur.",
      gloriaAfter: "Her mezmurun sonunda:",
      antiphon: "Nakarat",
      silence: "Sessizlik",
      afterReading: "Okumanın sonunda okuyan şöyle der:",
      all: "Herkes birlikte:",
      kneel: "Diz çökülebilir.",
      intercessions: "Burada serbest dualar, yakarışlar ve şükranlar sunulabilir.",
      optional: "İsteğe bağlı",
      hymn: "Burada bir ilahi söylenebilir.",
      deuteroMissing: "Bu kitap {bible} içinde bulunmaz.",
      altReading: "Yerine okunabilir:",
      choose: "Günün duasından sonra aşağıdaki dualardan biri ya da birkaçı okunur."
    },
    r: {
      amen: "Amin.",
      thanks: "Tanrı'ya şükürler olsun.",
      wordOfLord: "Rab'bin sözü.",
      readingIntro: "Kutsal Yazılar'dan okuma:",
      lordBe: ["Rab sizinle olsun.", "Ve Seninle de olsun."],
      letUsPray: "Dua edelim.",
      blessLord: ["Rab'be övgüler sunalım.", "Tanrı'ya şükürler olsun."],
      hear: ["Ya Rab, duamızı işit;", "Yakarışımız Sana ulaşsın."],
      kyrie: ["Ya Rab, bize merhamet et.", "Ey Mesih, bize merhamet et.", "Ya Rab, bize merhamet et."],
      gloria: "Baba'ya, Oğul'a ve Kutsal Ruh'a yücelik olsun; başlangıçta olduğu gibi, şimdi ve sonsuza dek. Amin.",
      alleluia: "Halleluya!",
      makeSpeed: ["Bizi kurtarmaya koş, Ey Tanrı.", "Ya Rab, yardımımıza yetiş."],
      openLips: ["Ya Rab, dudaklarımızı aç.", "Ve ağzımız övgünü duyursun."],
      doxology: null // KKDEU's Matthew 6:13 already contains the doxology
    },

    canticles: {
      venite: { title: "Venite (Mezmur 95)", ref: "Ps 95:1-7" },
      jubilate: { title: "Jubilate (Mezmur 100)", ref: "Ps 100" },
      pascha: { title: "Fısıh Kuzumuz Mesih (Pascha nostrum)", ref: "1 Cor 5:7-8; Rom 6:9-11; 1 Cor 15:20-22" },
      isa12: { title: "Yeşaya'nın Birinci Ezgisi (Ecce, Deus)", ref: "Isa 12:2-6" },
      isa55: { title: "Yeşaya'nın İkinci Ezgisi (Quaerite Dominum)", ref: "Isa 55:6-11" },
      isa60: { title: "Yeşaya'nın Üçüncü Ezgisi (Surge, illuminare)", ref: "Isa 60:1-3, 11, 14, 18-19" },
      exod15: { title: "Musa'nın Ezgisi (Cantemus Domino)", ref: "Exod 15:1-6, 11-13, 17-18" },
      rev4: { title: "Kuzu'ya Ezgi (Dignus es)", ref: "Rev 4:11; 5:9-10, 13" },
      rev15: { title: "Kurtulanların Ezgisi (Magna et mirabilia)", ref: "Rev 15:3-4" },
      benedictus: { title: "Zekeriya'nın Ezgisi (Benedictus)", ref: "Luke 1:68-79" },
      magnificat: { title: "Meryem'in Ezgisi (Magnificat)", ref: "Luke 1:46-55" },
      nunc: { title: "Simeon'un Ezgisi (Nunc dimittis)", ref: "Luke 2:29-32" },
      lordsPrayer: { title: "Rab'bin Duası", ref: "Matt 6:9-13" }
    },

    teDeum: {
      title: "Seni Övüyoruz, Ey Tanrı (Te Deum laudamus)",
      lines: [
        "Sen Tanrı'sın: Seni övüyoruz;", "Sen Rab'sin: Seni yüceltiyoruz;", "Sen ezeli Baba'sın:", "Bütün yaratılış Sana tapınır.",
        "Bütün melekler, bütün göksel güçler,", "Keruvlar ve Seraflar durmadan övgü ezgileri söyler:",
        "Kutsal, kutsal, kutsalsın, ey Her Şeye Egemen Rab Tanrı;", "Gök ve yer Senin yüceliğinle dolu.",
        "Elçilerin görkemli topluluğu Seni över.", "Peygamberlerin soylu topluluğu Seni över.", "Beyaz kaftanlı şehitler ordusu Seni över.",
        "Görkemi sınırsız Baba,", "Tapınılmaya layık, gerçek ve biricik Oğul,", "Yardımcı ve yol gösterici Kutsal Ruh diyerek,",
        "Kutsal Kilise dünyanın dört bir yanında Seni yüceltir.", "Sen, ey Mesih, yücelik Kralı'sın,", "Baba'nın ezeli Oğlu'sun.",
        "İnsanı özgür kılmak için insan olduğunda,", "Bakire'nin rahmini hor görmedin.", "Ölümün dikenini yendin",
        "Ve Göklerin Hükümranlığı'nı bütün iman edenlere açtın.", "Yücelik içinde Tanrı'nın sağında oturuyorsun.", "Gelip yargıcımız olacağına iman ediyoruz.",
        "Gel öyleyse, ya Rab, kendi kanınla satın aldığın halkına yardım et", "Ve bizi kutsallarınla birlikte sonsuz yüceliğe kavuştur."
      ]
    },

    phos: {
      title: "Ey Sevinç Veren Işık (Phos hilaron)",
      lines: [
        "Ey sevinç veren Işık,", "göklerdeki sonsuz Baba'nın saf parıltısı,", "ey kutsal ve kutsanmış İsa Mesih!",
        "Şimdi güneşin batışına gelirken", "ve gözlerimiz akşam ışığını görürken,", "ey Tanrı, Sana övgüler söylüyoruz:",
        "Baba, Oğul ve Kutsal Ruh.", "Ey Tanrı'nın Oğlu, ey Yaşam Veren,", "her zaman sevinçli seslerle övülmeye", "ve bütün dünyalarda yüceltilmeye layıksın."
      ]
    },

    creed: [
      "Göğün ve yerin Yaratıcısı, Tek Tanrı, Her Şeye Gücü Yeten Baba'ya iman ediyorum.",
      "Ve O'nun biricik Oğlu, Rabbimiz İsa Mesih'e iman ediyorum. O, Kutsal Ruh'un gücüyle ana rahmine düştü ve Bakire Meryem'den doğdu. Pontius Pilatus'un altında acı çekti, çarmıha gerildi, öldü ve gömüldü. Ölüler diyarına indi. Üçüncü gün ölüler arasından dirildi. Göğe yükseldi. Ve Her Şeye Gücü Yeten Baba Tanrı'nın sağına oturdu. Oradan dirileri ve ölüleri yargılamak için tekrar gelecektir.",
      "Kutsal Ruh'a, kutsal Evrensel kiliseye, Kutsalların paydaşlığına, günahların affına, bedensel dirilişe ve sonsuz yaşama iman ediyorum. Amin."
    ],

    sentencesNote: "Açılış ayeti",

    confession: {
      invite: "Tanrı'ya ve komşumuza karşı işlediğimiz günahları itiraf edelim.",
      text: [
        "En merhametli Tanrı,", "düşüncede, sözde ve eylemde,", "yaptıklarımızla ve yapmadıklarımızla", "Sana karşı günah işlediğimizi itiraf ediyoruz.",
        "Seni bütün yüreğimizle sevmedik;", "komşularımızı kendimiz gibi sevmedik.", "Derinden üzgünüz ve alçakgönüllülükle tövbe ediyoruz.",
        "Oğlun İsa Mesih uğruna", "bize merhamet et ve bizi bağışla;", "öyle ki, Senin isteğinden sevinç duyalım", "ve Senin yollarında yürüyelim.", "Adının yüceliği için. Amin."
      ],
      absolution: "Her Şeye Gücü Yeten Tanrı bize merhamet etsin, Rabbimiz İsa Mesih aracılığıyla bütün günahlarımızı bağışlasın, bizi her iyilikte güçlendirsin ve Kutsal Ruh'un gücüyle bizi sonsuz yaşamda korusun. Amin."
    },

    antiphons: {
      advent: "Kralımız ve Kurtarıcımız yaklaşıyor: Gelin, O'na tapınalım.",
      christmas: "Halleluya. Bize bir çocuk doğdu: Gelin, O'na tapınalım. Halleluya.",
      epiphany: "Rab yüceliğini gösterdi: Gelin, O'na tapınalım.",
      lent: "Rab sevecen ve merhametlidir: Gelin, O'na tapınalım.",
      easter: "Halleluya. Rab gerçekten dirildi: Gelin, O'na tapınalım. Halleluya.",
      ascension: "Halleluya. Rab Mesih göğe yükseldi: Gelin, O'na tapınalım. Halleluya.",
      pentecost: "Halleluya. Rab'bin Ruhu yeryüzünü yeniliyor: Gelin, O'na tapınalım. Halleluya.",
      trinity: "Baba, Oğul ve Kutsal Ruh, tek Tanrı: Gelin, O'na tapınalım.",
      saints: "Rab kutsallarında yücedir: Gelin, O'na tapınalım.",
      ordinary: [
        "Yeryüzü Rab'bindir, çünkü onu O yarattı: Gelin, O'na tapınalım.",
        "Rab'be kutsallığın görkemi içinde tapının: Gelin, O'na tapınalım.",
        "Rab'bin merhameti sonsuzdur: Gelin, O'na tapınalım."
      ]
    },

    suffragesA: [
      ["Ya Rab, merhametini bize göster;", "Kurtarışını bize bağışla."],
      ["Hizmet edenlerini doğrulukla giydir;", "Halkın sevinçle ezgiler söylesin."],
      ["Ya Rab, bütün dünyaya esenlik ver;", "Çünkü ancak Sende güvenlik içinde yaşayabiliriz."],
      ["Ya Rab, bu ülkeyi koruman altında tut;", "Bizi adalet ve gerçek yolunda yönlendir."],
      ["Yolun yeryüzünde bilinsin;", "Kurtarıcı gücün bütün uluslar arasında tanınsın."],
      ["Ya Rab, yoksul unutulmasın;", "Düşkünün umudu yok olmasın."],
      ["Ey Tanrı, içimizde temiz bir yürek yarat;", "Kutsal Ruhun'la bizi ayakta tut."]
    ],

    suffragesB: {
      response: "Sana yalvarıyoruz, ya Rab.",
      petitions: [
        "Bu akşam kutsallık, iyilik ve esenlikle dolu olsun diye,",
        "Kutsal meleklerin bizi esenlik ve iyi niyet yollarında yönlendirsin diye,",
        "Günahlarımız ve suçlarımız bağışlansın diye,",
        "Kilisene ve bütün dünyaya esenlik olsun diye,",
        "Bu yaşamdan Sana iman ederek ve Senden korkarak ayrılalım, Mesih'in yüce yargı kürsüsü önünde mahkûm olmayalım diye,",
        "Kutsal Ruhun aracılığıyla [... ve] bütün kutsallarınla paydaşlık içinde birbirimize bağlanalım, birbirimizi ve bütün yaşamımızı Mesih'e emanet edelim diye,"
      ]
    },

    collects: {
      sunday: { title: "Pazar Duası", text: "Ey Tanrı, Oğlun Rabbimiz'in görkemli dirilişini her hafta anmakla bizi sevindiriyorsun: Bugün Sana sunduğumuz tapınma aracılığıyla bizi öyle kutsa ki, önümüzdeki hafta Senin lütfun içinde geçsin" + E2 },
      friday: { title: "Cuma Duası", text: "Her Şeye Gücü Yeten Tanrı, çok sevgili Oğlun sevince kavuşmadan önce acı çekti, çarmıha gerilmeden önce yüceliğe girmedi: Merhametinle bize bağışla ki, çarmıh yolunda yürürken bu yolun yaşam ve esenlik yolundan başka bir şey olmadığını görelim; Oğlun Rabbimiz İsa Mesih aracılığıyla. Amin." },
      saturday: { title: "Cumartesi Duası", text: "Her Şeye Gücü Yeten Tanrı, dünyayı yarattıktan sonra bütün işlerinden dinlendin ve bütün yaratıkların için bir dinlenme gününü kutsal kıldın: Bize bağışla ki, dünyasal kaygıların hepsini bir yana bırakarak tapınağındaki hizmete gereğince hazırlanalım ve yeryüzündeki dinlenmemiz, göklerde halkına vaat ettiğin sonsuz dinlenmeye hazırlık olsun" + E2 },
      renewal: { title: "Yaşamın Yenilenmesi İçin", text: "Ey sonsuz Kral Tanrı, ışığın gündüzü geceden ayırır, ölümün gölgesini sabaha çevirir: Kötü arzuların hepsini bizden uzaklaştır, yüreklerimizi yasana uymaya yönelt, adımlarımızı esenlik yoluna çevir; öyle ki, gün boyunca Senin isteğini sevinçle yerine getirdikten sonra, gece gelince Sana şükretmenin sevincini tadalım" + E2 },
      peace: { title: "Esenlik İçin", text: "Ey esenliğin kaynağı ve uyumu seven Tanrı, Seni tanımak sonsuz yaşam, Sana hizmet etmek tam özgürlüktür: Biz alçakgönüllü kullarını düşmanlarımızın bütün saldırılarına karşı koru; öyle ki, Senin korumana tümüyle güvenerek hiçbir hasmın gücünden korkmayalım; Rabbimiz İsa Mesih'in kudretiyle. Amin." },
      grace: { title: "Lütuf İçin", text: "Ya Rab Tanrı, Her Şeye Gücü Yeten sonsuz Baba, bizi esenlik içinde bu yeni güne ulaştırdın: Kudretli gücünle bizi koru; günaha düşmeyelim, sıkıntılara yenik düşmeyelim; yaptığımız her işte bizi Senin amacını gerçekleştirmeye yönelt" + E2 },
      guidance: { title: "Yol Gösterilmesi İçin", text: "Göksel Baba, Sende yaşıyor, hareket ediyor ve var oluyoruz: Kutsal Ruhun'la bize öyle yol göstermeni ve bizi öyle yönetmeni alçakgönüllülükle diliyoruz ki, yaşamımızın bütün kaygı ve uğraşları arasında Seni unutmayalım, her zaman Senin gözünün önünde yürüdüğümüzü anımsayalım" + E2 },
      sundayEv: { title: "Pazar Akşamı Duası", text: "Ya Rab Tanrı, Oğlun Kurtarıcımız İsa Mesih ölümün güçlerine karşı zafer kazandı ve yeni Yeruşalim'de bizim için yer hazırladı: Bugün O'nun dirilişi için Sana şükreden bizler, O'nun ışığı olduğu, O'nun sonsuzlara dek yaşayıp egemenlik sürdüğü o Şehir'de de Seni övelim. Amin." },
      fridayEv: { title: "Cuma Akşamı Duası", text: "Rab İsa Mesih, ölümünle ölümün dikenini kırdın: Biz kullarına bağışla ki, Senin önden gittiğin yolda iman içinde öyle izinden gidelim ki, sonunda Sende esenlikle uykuya dalalım ve Senin benzerliğinde uyanalım; sevecen merhametin uğruna. Amin." },
      saturdayEv: { title: "Cumartesi Akşamı Duası", text: "Ey sonsuz ışığın kaynağı Tanrı: Seni bekleyen bizlerin üzerine hiç bitmeyen gününü yay; öyle ki, dudaklarımız Seni övsün, yaşamımız Sana övgüler sunsun, yarınki tapınmamız Seni yüceltsin" + E2 },
      peaceEv: { title: "Esenlik İçin", text: "Ey bütün kutsal arzuların, bütün iyi öğütlerin ve bütün doğru işlerin kaynağı Tanrı: Kullarına dünyanın veremeyeceği esenliği ver; öyle ki, yüreklerimiz Senin buyruklarına uymaya yönelsin ve düşmanlarımızın korkusundan korunarak zamanımızı huzur ve dinginlik içinde geçirelim; Kurtarıcımız İsa Mesih'in değeri uğruna. Amin." },
      aid: { title: "Tehlikelere Karşı Yardım İçin", text: "Ya Rab, karanlıkta ışığımız ol ve büyük merhametinle bizi bu gecenin bütün tehlikelerinden koru; biricik Oğlun Kurtarıcımız İsa Mesih'in sevgisi uğruna. Amin." },
      protection: { title: "Korunmak İçin", text: "Ey bütün yaşayanların yaşamı, iman edenlerin ışığı, emek verenlerin gücü ve ölülerin huzuru olan Tanrı: Geçen günün iyilikleri için Sana şükrediyor, gelecek gece boyunca bizi korumanı alçakgönüllülükle diliyoruz. Bizi esenlik içinde sabah saatlerine ulaştır; bizim için ölüp dirilen Oğlun Kurtarıcımız İsa Mesih aracılığıyla. Amin." },
      presence: { title: "Mesih'in Varlığı İçin", text: "Rab İsa, bizimle kal, çünkü akşam oluyor, gün sona erdi. Yolda bize yoldaş ol, yüreklerimizi tutuştur, umudumuzu uyandır; öyle ki, Seni Kutsal Yazılar'da ve ekmeğin bölünmesinde kendini açıkladığın gibi tanıyalım. Bunu sevgin uğruna bağışla. Amin." }
    },

    mission: {
      morning: [
        "Her Şeye Gücü Yeten sonsuz Tanrı, iman eden halkının bütün bedeni Senin Ruhun'la yönetilir ve kutsal kılınır: Kutsal kilisenin bütün üyeleri için önüne getirdiğimiz yakarışları ve duaları kabul et; öyle ki, her biri kendi çağrısında ve hizmetinde Sana içtenlikle ve bağlılıkla hizmet etsin; Rabbimiz ve Kurtarıcımız İsa Mesih aracılığıyla. Amin.",
        "Ey Tanrı, yeryüzünün bütün halklarını tek kandan yarattın ve kutsanmış Oğlun'u uzaktakilere de yakındakilere de esenliği müjdelemek için gönderdin: Her yerdeki insanlar Seni arasın ve bulsun; ulusları ağılına getir; Ruhun'u bütün insanların üzerine dök ve hükümranlığının gelişini çabuklaştır" + E2,
        "Rab İsa Mesih, herkes kurtarıcı kucağına ulaşabilsin diye sevgi dolu kollarını çarmıhın sert tahtası üzerinde açtın: Bizi Ruhun'la öyle giydir ki, sevgiyle ellerimizi uzatarak Seni tanımayanları Seni tanımaya ve sevmeye getirelim; Adının onuru için. Amin."
      ],
      evening: [
        "Ey bütün göklerin tapındığı, herkesin Tanrısı ve Babası: Bütün yeryüzü de Sana tapınsın, bütün uluslar Sana boyun eğsin, bütün diller Seni açıkça tanıyıp Sana övgüler sunsun, her yerdeki kadınlar ve erkekler Seni sevsin ve esenlik içinde Sana hizmet etsin" + E2,
        "Ya Rab, bu gece çalışanlarla, nöbet tutanlarla ve ağlayanlarla birlikte uyanık kal; uyuyanları meleklerinin korumasına ver. Rab Mesih, hastalarla ilgilen; yorgunlara dinlenme ver, ölmekte olanları kutsa, acı çekenleri avut, sıkıntıda olanlara merhamet et, sevinçli olanları koru; bütün bunları sevgin uğruna yap. Amin.",
        "Ey Tanrı, kullarında varlığının belirtilerini gösteriyorsun: Üzerimize sevgi Ruhu'nu gönder; öyle ki, birbirimizle paydaşlık içinde taşan lütfun aramızda çoğalsın" + E2
      ]
    },

    thanksgiving: "Her Şeye Gücü Yeten Tanrı, bütün merhametlerin Babası, biz değersiz kulların, bize ve yarattığın herkese gösterdiğin bütün iyilik ve sevecenlik için Sana alçakgönüllülükle şükrediyoruz. Yaratılışımız, korunmamız ve bu yaşamın bütün iyilikleri için Sana övgüler sunuyoruz; ama her şeyden çok, Rabbimiz İsa Mesih aracılığıyla dünyayı kurtarmadaki ölçüsüz sevgin için, lütfunun araçları için ve yücelik umudu için Sana övgüler sunuyoruz. Merhametlerinin bilincini bize öyle ver ki, kendimizi Senin hizmetine adayarak, bütün günlerimiz boyunca Senin önünde kutsallık ve doğrulukla yürüyerek, içtenlikle, şükran dolu yüreklerle övgünü yalnız dudaklarımızla değil, yaşamımızla da gösterelim. Rabbimiz İsa Mesih aracılığıyla bunu diliyoruz; Seninle ve Kutsal Ruh'la birlikte O'na bütün çağlar boyunca onur ve yücelik olsun. Amin.",

    chrysostom: "Her Şeye Gücü Yeten Tanrı, bu saatte tek ağızla Sana ortak yakarışımızı sunmamız için bize lütuf verdin; sevgili Oğlun aracılığıyla da, iki veya üç kişi O'nun Adıyla toplandığında aralarında olacağını vaat ettin: Ya Rab, dileklerimizi ve yakarışlarımızı bizim için en iyi olacak biçimde şimdi yerine getir; bu dünyada bize gerçeğini bilmeyi, gelecek çağda da sonsuz yaşamı bağışla. Amin.",

    /* Collects of the Church Year (1979 BCP, Rite II). Keys are used by js/office-modern.js. */
    proper: {
      advent1: "Her Şeye Gücü Yeten Tanrı, bize lütuf ver ki, karanlığın işlerini üzerimizden atalım ve ışığın silahlarını kuşanalım; şimdi, Oğlun İsa Mesih'in büyük alçakgönüllülükle bizi ziyarete geldiği bu ölümlü yaşamda onları kuşanalım; öyle ki, dirileri ve ölüleri yargılamak için görkemli yüceliğiyle yeniden geleceği son günde ölümsüz yaşama dirilelim; Seninle ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşayan ve egemenlik süren Oğul'un aracılığıyla. Amin.",
      advent2: "Merhametli Tanrı, tövbeyi duyursunlar ve kurtuluşumuzun yolunu hazırlasınlar diye ulakların olan peygamberleri gönderdin: Bize lütuf ver ki, onların uyarılarına kulak verelim ve günahlarımızı bırakalım; öyle ki, Kurtarıcımız İsa Mesih'in gelişini sevinçle karşılayalım" + E3,
      advent3: "Ya Rab, gücünü göster ve büyük kudretle aramıza gel; günahlarımız bizi ağır biçimde engellediği için, cömert lütfun ve merhametin bize çabucak yardım etsin ve bizi kurtarsın; Seninle ve Kutsal Ruh'la birlikte onur ve yücelik şimdi ve sonsuza dek kendisinin olan Oğlun Rabbimiz İsa Mesih aracılığıyla. Amin.",
      advent4: "Her Şeye Gücü Yeten Tanrı, her gün yanımıza gelerek vicdanımızı arındır; öyle ki, Oğlun İsa Mesih geldiğinde içimizde kendisi için hazırlanmış bir konut bulsun" + E3,
      christmas: "Ey Tanrı, biricik Oğlun İsa Mesih'in doğuşunu her yıl bayramla anmakla bizi sevindiriyorsun: Bağışla ki, O'nu Kurtarıcımız olarak sevinçle kabul eden bizler, yargıcımız olmak için geldiğinde de O'nu kesin bir güvenle görelim" + E,
      christmas1: "Her Şeye Gücü Yeten Tanrı, beden alan Sözün'ün yeni ışığını üzerimize döktün: Bağışla ki, yüreklerimizde tutuşan bu ışık yaşamlarımızda parlasın" + E,
      holyName: "Sonsuz Baba, beden alan Oğlun'a kurtuluşumuzun belirtisi olsun diye İsa'nın kutsal Adını verdin: Dünyanın Kurtarıcısı olan Rabbimiz İsa Mesih'in sevgisini her yüreğe ek" + E3,
      christmas2: "Ey Tanrı, insan doğasının saygınlığını şaşılası biçimde yarattın, daha da şaşılası biçimde yeniledin: Bağışla ki, insanlığımıza ortak olmak için kendini alçaltan Oğlun İsa Mesih'in Tanrısal yaşamına biz de ortak olalım" + E3,
      epiphany: "Ey Tanrı, bir yıldızın yol göstermesiyle biricik Oğlun'u yeryüzünün halklarına gösterdin: Seni şimdi imanla tanıyan bizleri, yüceliğini yüz yüze göreceğimiz huzuruna götür" + E,
      epiphany1: "Göksel Baba, Şeria Irmağı'nda İsa'nın vaftizinde O'nu sevgili Oğlun ilan ettin ve O'nu Kutsal Ruh'la meshettin: Bağışla ki, O'nun Adıyla vaftiz edilen herkes yaptığı antlaşmayı tutsun ve O'nu cesaretle Rab ve Kurtarıcı olarak açıkça tanısın" + E,
      epiphany2: "Her Şeye Gücü Yeten Tanrı, Oğlun Kurtarıcımız İsa Mesih dünyanın ışığıdır: Bağışla ki, halkın Senin Sözün ve Kutsal Sırların ile aydınlanarak Mesih'in yüceliğinin parıltısıyla parlasın; öyle ki, O dünyanın en uç köşelerine dek bilinsin, tapınılsın ve O'na boyun eğilsin" + E,
      epiphany3: "Ya Rab, bize lütuf ver ki, Kurtarıcımız İsa Mesih'in çağrısına hemen yanıt verelim ve O'nun kurtuluşunun müjdesini bütün insanlara duyuralım; öyle ki, biz ve bütün dünya O'nun harika işlerinin yüceliğini görelim" + E,
      epiphany4: "Her Şeye Gücü Yeten sonsuz Tanrı, gökte ve yerde her şeyi Sen yönetirsin: Halkının yakarışlarını merhametle işit ve çağımızda bize esenliğini ver" + E2,
      epiphany5: "Ey Tanrı, bizi günahlarımızın tutsaklığından özgür kıl ve Oğlun Kurtarıcımız İsa Mesih'te bize bildirdiğin o bol yaşamın özgürlüğünü bize ver" + E3,
      epiphany6: "Ey Sana güvenen herkesin gücü olan Tanrı, dualarımızı merhametle kabul et; zayıflığımız yüzünden Sensiz hiçbir iyilik yapamadığımız için bize lütfunun yardımını ver; öyle ki, buyruklarını tutarak hem istekte hem eylemde Seni hoşnut edelim" + E,
      epiphany7: "Ya Rab, sevgi olmadan yaptığımız hiçbir şeyin değeri olmadığını bize öğrettin: Kutsal Ruhun'u gönder ve yüreklerimize en büyük armağanın olan sevgiyi dök; o sevgi ki esenliğin ve bütün erdemlerin gerçek bağıdır, onsuz yaşayan herkes Senin önünde ölü sayılır. Bunu biricik Oğlun İsa Mesih uğruna bağışla; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      epiphany8: "En sevgi dolu Baba, her şey için şükretmemizi, Senden ayrı düşmekten başka hiçbir şeyden korkmamamızı ve bizi kayıran Sana bütün kaygımızı yüklememizi istiyorsun: Bizi imansız korkulardan ve dünyasal kaygılardan koru; öyle ki, bu ölümlü yaşamın hiçbir bulutu, Oğlun Rabbimiz İsa Mesih'te bize gösterdiğin ölümsüz sevginin ışığını bizden gizlemesin; O Seninle ve Kutsal Ruh'la birlikte sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      lastEpiphany: "Ey Tanrı, biricik Oğlun'un çektiği acılardan önce kutsal dağda O'nun yüceliğini açıkladın: Bize bağışla ki, O'nun yüzünün ışığını imanla gören bizler çarmıhımızı taşımak için güçlenelim ve yücelikten yüceliğe O'nun benzerliğine dönüşelim" + E,
      ashwed: "Her Şeye Gücü Yeten sonsuz Tanrı, yarattığın hiçbir şeyden nefret etmezsin ve tövbe edenlerin hepsinin günahlarını bağışlarsın: İçimizde yeni ve pişman yürekler yarat; öyle ki, günahlarımız için gereğince yas tutarak ve düşkünlüğümüzü kabul ederek, bütün merhametin Tanrısı olan Senden tam bir bağışlanmaya kavuşalım" + E,
      lent1: "Her Şeye Gücü Yeten Tanrı, kutsanmış Oğlun Şeytan tarafından denenmek üzere Ruh tarafından yönlendirildi: Pek çok ayartıyla saldırıya uğrayan bizlere yardım etmeye çabuk gel; her birimizin zayıflığını bildiğin gibi, her birimiz Seni kurtarmaya güçlü bulsun" + E,
      lent2: "Ey Tanrı, her zaman merhamet etmek Senin yüceliğindir: Senin yollarından sapmış olan herkese lütufkâr ol; onları pişman yüreklerle ve sarsılmaz imanla, Sözün'ün değişmez gerçeğine, Oğlun İsa Mesih'e sarılıp sıkıca tutunmaya yeniden getir" + E3,
      lent3: "Her Şeye Gücü Yeten Tanrı, kendi kendimize yardım edecek gücümüz olmadığını biliyorsun: Bizi dışta bedenimizde, içte canımızda koru; öyle ki, bedenin başına gelebilecek bütün sıkıntılardan ve canı saldırıp yaralayabilecek bütün kötü düşüncelerden korunalım" + E,
      lent4: "Lütufkâr Baba, kutsanmış Oğlun İsa Mesih dünyaya yaşam veren gerçek ekmek olmak için gökten indi: Bu ekmeği bize her zaman ver; öyle ki, O bizde, biz de O'nda yaşayalım; O Seninle ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      lent5: "Her Şeye Gücü Yeten Tanrı, günahkârların dizginsiz isteklerini ve tutkularını yalnız Sen düzene sokabilirsin: Halkına lütuf ver ki, buyurduğunu sevsinler, vaat ettiğini arzulasınlar; öyle ki, dünyanın hızlı ve türlü değişiklikleri arasında yüreklerimiz gerçek sevincin bulunduğu yere sıkıca bağlansın" + E,
      palm: "Her Şeye Gücü Yeten ve sonsuza dek yaşayan Tanrı, insan soyuna olan sevecen sevginle Oğlun Kurtarıcımız İsa Mesih'i bizim doğamızı üstlenmek ve çarmıhta ölüme katlanmak üzere gönderdin; böylece O bize büyük alçakgönüllülüğünün örneğini verdi: Merhametinle bağışla ki, O'nun çektiği acıların yolunda yürüyelim ve O'nun dirilişine de ortak olalım" + E,
      holyMon: "Her Şeye Gücü Yeten Tanrı, çok sevgili Oğlun sevince kavuşmadan önce acı çekti, çarmıha gerilmeden önce yüceliğe girmedi: Merhametinle bağışla ki, çarmıh yolunda yürürken bu yolun yaşam ve esenlik yolundan başka bir şey olmadığını görelim" + E,
      holyTue: "Ey Tanrı, kutsanmış Oğlun'un çektiği acılarla utanç verici bir ölüm aracını bizim için yaşamın aracı kıldın: Bize bağışla ki, Mesih'in çarmıhıyla öyle övünelim ki, Oğlun Kurtarıcımız İsa Mesih uğruna utancı ve kaybı sevinçle göze alalım; O Seninle ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      holyWed: "Ya Rab Tanrı, kutsanmış Oğlun Kurtarıcımız bedenini kamçılanmaya, yüzünü tükürülmeye verdi: Bize lütuf ver ki, açığa çıkacak yücelikten emin olarak bu zamanın acılarını sevinçle kabul edelim" + E,
      maundy: "Her Şeye Gücü Yeten Baba, sevgili Oğlun acı çekmeden önceki gece kendi Bedeni'nin ve Kanı'nın Kutsal Sırrı'nı kurdu: Merhametinle bağışla ki, bu kutsal gizemlerde bize sonsuz yaşamın güvencesini veren Rabbimiz İsa Mesih'i anarak onu şükranla alalım; O Seninle ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      goodFriday: "Her Şeye Gücü Yeten Tanrı, bu ailene lütfunla bakmanı diliyoruz; Rabbimiz İsa Mesih bu aile uğruna ele verilmeye, günahkârların eline teslim edilmeye ve çarmıhta ölüme katlanmaya razı oldu; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      holySaturday: "Ey göğün ve yerin Yaratıcısı Tanrı: Bağışla ki, sevgili Oğlun'un çarmıha gerilmiş bedeni mezara konup bu kutsal Şabat Günü'nde dinlendiği gibi, biz de O'nunla birlikte üçüncü günün gelişini bekleyelim ve O'nunla birlikte yaşamın yeniliğine dirilelim; O Seninle ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      easter: "Her Şeye Gücü Yeten Tanrı, biricik Oğlun İsa Mesih aracılığıyla ölümü yendin ve bize sonsuz yaşamın kapısını açtın: Bağışla ki, Rab'bin diriliş gününü sevinçle kutlayan bizler, yaşam veren Ruhun'la günahın ölümünden diriltilelim" + E,
      easterMon: "Her Şeye Gücü Yeten Tanrı, Fısıh Bayramı'nı derin bir saygıyla kutlayan bizlerin sonsuz sevince kavuşmaya layık görülmemizi bağışla" + E,
      easterTue: "Ey Tanrı, Oğlun İsa Mesih'in görkemli dirilişiyle ölümü yok ettin, yaşamı ve ölümsüzlüğü aydınlığa çıkardın: Bağışla ki, O'nunla birlikte diriltilmiş olan bizler O'nun huzurunda kalalım ve sonsuz yüceliğin umuduyla sevinelim" + E,
      easterWed: "Ey Tanrı, kutsanmış Oğlun ekmeğin bölünmesinde kendini öğrencilerine tanıttı: İmanımızın gözlerini aç; öyle ki, O'nu bütün kurtarıcı işlerinde görelim; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      easterThu: "Her Şeye Gücü Yeten sonsuz Tanrı, Paskalya gizeminde barışmanın yeni antlaşmasını kurdun: Bağışla ki, Mesih'in Bedeni'nin paydaşlığına yeniden doğan herkes imanla açıkça söylediklerini yaşamlarıyla göstersin" + E,
      easterFri: "Her Şeye Gücü Yeten Baba, biricik Oğlun'u günahlarımız için ölmeye ve aklanmamız için dirilmeye verdin: Bize lütuf ver ki, kötülüğün ve hainliğin mayasını öyle atalım ki, Sana her zaman temiz bir yaşam ve gerçeklik içinde hizmet edelim" + E,
      easterSat: "Göksel Baba, bizi günahın ve ölümün egemenliğinden kurtarıp Oğlun'un hükümranlığına getirdiğin için Sana şükrediyoruz; O ölümüyle bizi yaşama nasıl geri çağırdıysa, sevgisiyle de bizi sonsuz sevince öyle yükseltsin diye dua ediyoruz; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      easter2: "Her Şeye Gücü Yeten sonsuz Tanrı, Paskalya gizeminde barışmanın yeni antlaşmasını kurdun: Bağışla ki, Mesih'in Bedeni'nin paydaşlığına yeniden doğan herkes imanla açıkça söylediklerini yaşamlarıyla göstersin" + E,
      easter3: "Ey Tanrı, kutsanmış Oğlun ekmeğin bölünmesinde kendini öğrencilerine tanıttı: İmanımızın gözlerini aç; öyle ki, O'nu bütün kurtarıcı işlerinde görelim; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      easter4: "Ey Tanrı, Oğlun İsa halkının iyi çobanıdır: Bağışla ki, O'nun sesini duyduğumuzda her birimizi adıyla çağıranı tanıyalım ve O'nun götürdüğü yere ardından gidelim; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      easter5: "Her Şeye Gücü Yeten Tanrı, Seni gerçekten tanımak sonsuz yaşamdır: Bize bağışla ki, Oğlun İsa Mesih'in yol, gerçek ve yaşam olduğunu öyle tam olarak bilelim ki, sonsuz yaşama götüren yolda O'nun izlerini kararlılıkla izleyelim" + E3,
      easter6: "Ey Tanrı, Seni sevenler için aklımızı aşan iyi şeyler hazırladın: Yüreklerimize Sana karşı öyle bir sevgi dök ki, Seni her şeyde ve her şeyden çok severek, arzulayabileceğimiz her şeyi aşan vaatlerine kavuşalım" + E,
      ascension: "Her Şeye Gücü Yeten Tanrı, kutsanmış Oğlun Kurtarıcımız İsa Mesih her şeyi doldurmak için bütün göklerin çok üstüne yükseldi: Merhametinle bize öyle bir iman ver ki, O'nun vaadi uyarınca çağların sonuna dek yeryüzünde kilisesiyle birlikte kaldığını görelim; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak yücelik içinde sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      easter7: "Ey yücelik Kralı Tanrı, biricik Oğlun İsa Mesih'i büyük bir zaferle göklerdeki hükümranlığına yücelttin: Bizi tesellisiz bırakma; bizi güçlendirmesi için Kutsal Ruhun'u gönder ve Kurtarıcımız Mesih'in önümüzden gittiği yere bizi de yücelt; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      pentecost: "Her Şeye Gücü Yeten Tanrı, bu günde vaat ettiğin Kutsal Ruh armağanıyla sonsuz yaşamın yolunu her soya ve ulusa açtın: Bu armağanı müjdenin duyurulmasıyla bütün dünyaya yay; öyle ki, yeryüzünün uçlarına dek ulaşsın" + E,
      trinity: "Her Şeye Gücü Yeten sonsuz Tanrı, biz kullarına gerçek imanı açıkça söyleyerek sonsuz Üçlü Birlik'in yüceliğini tanımak, Tanrısal yüceliğinin gücüyle de Birliğe tapınmak için lütuf verdin: Bizi bu iman ve tapınmada kararlı tut ve sonunda Seni tek ve sonsuz yüceliğin içinde görmemizi sağla, ey Baba; Sen Oğul ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürersin. Amin.",
      proper1: "Ya Rab, hak ettiğimizi değil, içimizde yaptığın işi anımsa; bizi hizmetine çağırdığın gibi çağrımıza layık kıl" + E,
      proper2: "Her Şeye Gücü Yeten ve merhametli Tanrı, iyiliğinle bizi bize zarar verebilecek her şeyden koru; öyle ki, hem düşünce hem bedence hazır olarak Senin amacına ait olanları özgür yüreklerle yerine getirelim" + E,
      proper3: "Ya Rab, bağışla ki, bu dünyanın gidişi Senin gözetiminle esenlik içinde yönetilsin ve kilisen Sana güven ve dinginlik içinde sevinçle hizmet etsin" + E,
      proper4: "Ey Tanrı, şaşmaz gözetimin gökte ve yerde her şeyi düzene koyar: Zararlı olan her şeyi bizden uzaklaştırmanı ve bize yararlı olanları vermeni yürekten diliyoruz" + E,
      proper5: "Ey bütün iyiliğin kaynağı Tanrı: Bağışla ki, Senin esinlemenle doğru olanı düşünelim ve merhametli yol göstermenle onu yapalım" + E,
      proper6: "Ya Rab, ev halkın olan kiliseni sarsılmaz iman ve sevginde koru; öyle ki, lütfun sayesinde gerçeğini cesaretle duyuralım ve adaletini merhametle uygulayalım; Kurtarıcımız İsa Mesih uğruna. O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      proper7: "Ya Rab, kutsal Adına karşı sürekli bir sevgi ve saygı duymamızı sağla; çünkü sevecenliğinin sağlam temeli üzerine koyduğun kişilere yardım etmekten ve onları yönetmekten hiç geri durmazsın" + E,
      proper8: "Her Şeye Gücü Yeten Tanrı, kiliseni elçiler ve peygamberlerin temeli üzerine kurdun; köşe taşı İsa Mesih'in kendisidir: Bize bağışla ki, onların öğretisiyle ruhun birliği içinde öyle birleşelim ki, Senin kabul edeceğin kutsal bir tapınak olalım" + E3,
      proper9: "Ey Tanrı, Seni ve komşumuzu severek bütün buyruklarını tutmayı bize öğrettin: Bize Kutsal Ruhun'un lütfunu ver; öyle ki, kendimizi bütün yüreğimizle Sana adayalım ve pak bir sevgiyle birbirimize bağlanalım" + E,
      proper10: "Ya Rab, Sana yakaran halkının dualarını merhametle kabul et; bağışla ki, ne yapmaları gerektiğini bilsinler ve anlasınlar, bunları sadakatle yerine getirmek için de lütuf ve güç bulsunlar" + E,
      proper11: "Ey bütün bilgeliğin kaynağı Her Şeye Gücü Yeten Tanrı, biz dilemeden önce gereksinimlerimizi, dilerken de bilgisizliğimizi bilirsin: Zayıflığımıza acı; değersizliğimiz yüzünden dilemeye cesaret edemediğimiz, körlüğümüz yüzünden dileyemediğimiz şeyleri bize merhametle ver; Oğlun Rabbimiz İsa Mesih'in değeri uğruna. O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      proper12: "Ey Sana güvenen herkesin koruyucusu Tanrı, Sensiz hiçbir şey güçlü, hiçbir şey kutsal değildir: Merhametini üzerimizde artır ve çoğalt; öyle ki, yöneticimiz ve yol göstericimiz Sen olduğun için geçici şeylerin arasından öyle geçelim ki, sonsuz olanları yitirmeyelim" + E,
      proper13: "Ya Rab, sürekli merhametin kiliseni arındırsın ve korusun; Senin yardımın olmadan güvenlik içinde kalamayacağı için onu iyiliğinle her zaman koru ve yönet" + E,
      proper14: "Ya Rab, bize her zaman doğru olanı düşünme ve yapma ruhunu vermeni diliyoruz; öyle ki, Sensiz var olamayan bizler Senin sayende isteğine göre yaşayabilelim" + E,
      proper15: "Ya Rab, merhametli kulakların alçakgönüllü kullarının dualarına açık olsun; dileklerine kavuşsunlar diye, Seni hoşnut edecek şeyleri dilemelerini sağla" + E,
      proper16: "Her Şeye Gücü Yeten Tanrı, biricik Oğlun'u bizim için hem günah sunusu hem de Tanrı yolundaki yaşamın örneği olarak verdin: Bize lütuf ver ki, O'nun kurtarıcı işinin meyvelerini şükranla kabul edelim ve her gün O'nun en kutsal yaşamının kutsanmış izlerinden yürüyelim" + E,
      proper17: "Merhametli Tanrı, bağışla ki, Kutsal Ruhun'la birlik içinde toplanmış olan kilisen bütün halklar arasında gücünü göstersin; Adının yüceliği için" + E,
      proper18: "Ey bütün iyi şeylerin kaynağı ve verici olan, bütün güç ve kudretin Rabbi: Yüreklerimize Adının sevgisini aşıla; içimizde gerçek imanı artır; bizi her iyilikle besle ve içimizde iyi işlerin meyvesini yetiştir" + E,
      proper19: "Ya Rab, Sana bütün yüreğimizle güvenmemizi sağla; çünkü kendi güçlerine dayanan kibirlilere her zaman karşı durduğun gibi, Senin merhametinle övünenleri de hiçbir zaman bırakmazsın" + E,
      proper20: "Ey Tanrı, Sensiz Seni hoşnut edemeyeceğimiz için merhametinle bağışla ki, Kutsal Ruhun her konuda yüreklerimizi yönlendirsin ve yönetsin" + E,
      proper21: "Ya Rab, dünyasal şeyler için kaygılanmamamızı, göksel olanları sevmemizi bağışla; şimdi, geçip giden şeylerin arasına konmuşken bile kalıcı olanlara sıkıca tutunalım" + E,
      proper22: "Ey Tanrı, her şeye gücü yeten kudretini en çok merhamet ve acıma göstermekle açıklarsın: Bize lütfunun doluluğunu ver; öyle ki, vaatlerine kavuşmak için koşarak göksel hazinene ortak olalım" + E,
      proper23: "Her Şeye Gücü Yeten sonsuz Tanrı, bizim dua etmeye hazır olduğumuzdan daha çok işitmeye, dilediğimizden ya da hak ettiğimizden fazlasını vermeye hazırsın: Merhametinin bolluğunu üzerimize dök; vicdanımızın korktuğu şeyleri bize bağışla, dilemeye layık olmadığımız iyi şeyleri ise Kurtarıcımız İsa Mesih'in değeri ve aracılığı dışında bir yolla değil, onunla bize ver. O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      proper24: "Ya Rab, lütfun her zaman önümüzden gitsin ve ardımızdan gelsin; bizi sürekli olarak iyi işlere adanmış kılsın" + E,
      proper25: "Her Şeye Gücü Yeten sonsuz Tanrı, Mesih'te yüceliğini uluslar arasında açıkladın: Merhametinin işlerini koru; öyle ki, dünyanın her yanındaki kilisen Adını açıkça tanımakta sarsılmaz imanla direnç göstersin" + E,
      proper26: "Her Şeye Gücü Yeten sonsuz Tanrı, içimizde iman, umut ve sevgi armağanlarını artır; vaat ettiğine kavuşalım diye, buyurduğunu sevmemizi sağla" + E,
      proper27: "Her Şeye Gücü Yeten ve merhametli Tanrı, iman eden halkının Sana gerçek ve övgüye değer hizmet sunması yalnızca Senin armağanındır: Bağışla ki, göksel vaatlerine kavuşmak için hiç tökezlemeden koşalım" + E,
      proper28: "Ey Tanrı, kutsanmış Oğlun iblisin işlerini yok etmek, bizi Tanrı'nın çocukları ve sonsuz yaşamın mirasçıları yapmak için dünyaya geldi: Bağışla ki, bu umudu taşıyan bizler, O nasıl paksa kendimizi öyle arındıralım; öyle ki, güç ve büyük yücelikle yeniden geldiğinde O'nun sonsuz ve görkemli hükümranlığında O'na benzeyelim; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      proper29: "Her Şeye Gücü Yeten sonsuz Tanrı, her şeyi kralların Kralı ve rablerin Rabbi olan çok sevgili Oğlun'da yenilemek istiyorsun: Merhametinle bağışla ki, günahla bölünmüş ve köleleştirilmiş olan yeryüzü halkları O'nun en lütufkâr egemenliği altında özgür kılınsın ve bir araya getirilsin; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",

      andrew: "Her Şeye Gücü Yeten Tanrı, elçin Andreas'a öyle bir lütuf verdin ki, Oğlun İsa Mesih'in çağrısına hemen uydu ve kardeşini de yanında getirdi: Kutsal Sözün'le çağrılan bizlere, O'nun ardından gecikmeden gitmek ve yakınımızdakileri O'nun lütufkâr huzuruna getirmek için lütuf ver" + E,
      thomas: "Sonsuza dek yaşayan Tanrı, elçin Tomas'ı Oğlun'un dirilişine sağlam ve kesin bir imanla güçlendirdin: Bize bağışla ki, Rabbimiz ve Tanrımız İsa Mesih'e öyle tam ve kuşkusuz iman edelim ki, imanımız Senin gözünde hiçbir zaman eksik bulunmasın" + E3,
      stephen: "Ey yücelik Rabbi, göğe bakarak kendisine zulmedenler için Senin sağında duran Oğlun İsa Mesih'e dua eden ilk şehit İstefanos'un örneği için Sana şükrediyoruz. Oğlun Senin sağında durur; orada Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuz yücelik içinde yaşar ve egemenlik sürer. Amin.",
      john: "Ya Rab, kilisenin üzerine ışığının parlaklığını dök; öyle ki, elçin ve müjde yazarın Yuhanna'nın öğretisiyle aydınlanan bizler Senin gerçeğinin ışığında öyle yürüyelim ki, sonunda sonsuz yaşamın doluluğuna kavuşalım" + E,
      innocents: "Ey Tanrı, bugün Beytlehem'in kutsal masum çocuklarının Kral Hirodes tarafından öldürülmesini anıyoruz. Bütün masum kurbanları merhametinin kollarına al; büyük gücünle kötü zorbaların tasarılarını boşa çıkar ve adalet, sevgi ve esenlik dolu egemenliğini kur" + E,
      confessionPeter: "Her Şeye Gücü Yeten Baba, elçilerin ilki Simun Petrus'a İsa'yı Mesih ve yaşayan Tanrı'nın Oğlu olarak açıkça tanıması için esin verdin: Kiliseni bu imanın kayası üzerinde sağlam tut; öyle ki, birlik ve esenlik içinde tek gerçeği duyuralım ve tek Rab'bin, Kurtarıcımız İsa Mesih'in ardından gidelim" + E3,
      paul: "Ey Tanrı, elçin Pavlus'un duyurusuyla müjdenin ışığını bütün dünyada parlattın: Bağışla ki, onun şaşılası dönüşünü anan bizler, onun kutsal öğretisini izleyerek Sana şükranımızı gösterelim" + E,
      presentation: "Her Şeye Gücü Yeten ve sonsuza dek yaşayan Tanrı, alçakgönüllülükle diliyoruz: Biricik Oğlun bugün tapınakta sunulduğu gibi, biz de Rabbimiz İsa Mesih aracılığıyla pak ve temiz yüreklerle Sana sunulalım; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak şimdi ve sonsuza dek yaşar ve egemenlik sürer. Amin.",
      matthias: "Her Şeye Gücü Yeten Tanrı, Yahuda'nın yerine sadık kulun Mattias'ı On İkiler arasına katılmak üzere seçtin: Bağışla ki, kilisen sahte elçilerden kurtulmuş olarak her zaman sadık ve gerçek çobanlarca yönlendirilsin ve yönetilsin" + E,
      joseph: "Ey Tanrı, kulun Davut'un soyundan Yusuf'u beden alan Oğlun'un koruyucusu ve O'nun Bakire annesinin eşi olarak yetiştirdin: Bize lütuf ver ki, onun yaşamındaki doğruluğu ve buyruklarına olan itaatini örnek alalım" + E,
      annunciation: "Ya Rab, yüreklerimize lütfunu dök; öyle ki, Oğlun İsa Mesih'in bir melek tarafından Bakire Meryem'e müjdelenen beden alışını bilen bizler, O'nun çarmıhı ve çektiği acılarla dirilişinin yüceliğine kavuşalım" + E3,
      mark: "Her Şeye Gücü Yeten Tanrı, müjde yazarı Markos'un eliyle kilisene Tanrı'nın Oğlu İsa Mesih'in müjdesini verdin: Bu tanıklık için Sana şükrediyor, onun gerçeğinde sağlam temellere oturalım diye dua ediyoruz" + E3,
      philipJames: "Her Şeye Gücü Yeten Tanrı, elçilerin Filipus ile Yakup'a gerçeğe tanıklık etmek için lütuf ve güç verdin: Bağışla ki, onların imanla kazandıkları zaferi anan bizler, yaşamda ve ölümde Rabbimiz İsa Mesih'in Adını yüceltelim" + E3,
      visitation: "Göksel Baba, lütfunla beden alan Oğlun'un Bakire annesi O'nu taşımakla kutsandı, ama Senin sözünü tutmakla daha da çok kutsandı: Onun alçakgönüllülüğünün yüceltilmesini onurlandıran bizlere, onun Senin isteğine olan bağlılığını örnek almayı bağışla" + E,
      barnabas: "Ey Tanrı, bağışla ki, kendi ününü değil kilisenin iyiliğini arayarak yoksulların yardımı ve müjdenin yayılması için yaşamını ve varlığını cömertçe veren sadık kulun Barnaba'nın örneğini izleyelim" + E,
      johnBaptist: "Her Şeye Gücü Yeten Tanrı, gözetiminle kulun Vaftizci Yahya şaşılası biçimde doğdu ve tövbeyi duyurarak Oğlun Kurtarıcımız'ın yolunu hazırlamak için gönderildi: Onun öğretisini ve kutsal yaşamını öyle izlememizi sağla ki, onun duyurusuna göre gerçekten tövbe edelim; onun örneğiyle her zaman gerçeği söyleyelim, kötülüğü cesaretle kınayalım ve gerçek uğruna sabırla acı çekelim" + E,
      peterPaul: "Her Şeye Gücü Yeten Tanrı, kutsanmış elçilerin Petrus ile Pavlus şehitlikleriyle Seni yücelttiler: Bağışla ki, onların öğretisi ve örneğiyle eğitilen ve Ruhun'la birlik içinde birbirine bağlanan kilisen, Rabbimiz İsa Mesih olan tek temel üzerinde her zaman sağlam dursun" + E3,
      maryMagdalene: "Her Şeye Gücü Yeten Tanrı, kutsanmış Oğlun Mecdelli Meryem'e beden ve zihin sağlığını geri verdi ve onu dirilişinin tanığı olmaya çağırdı: Merhametinle bağışla ki, lütfunla bütün zayıflıklarımızdan iyileşelim ve Seni O'nun hiç bitmeyen yaşamının gücünde tanıyalım" + E,
      james: "Ey lütufkâr Tanrı, bugün huzurunda kulun ve elçin Yakup'u, İsa Mesih'in Adı uğruna şehit olan On İkiler'in ilkini anıyoruz; kilisenin önderlerinin üzerine, halkın arasında ancak onunla gerçek yetkiye sahip olabilecekleri kendini adayan hizmet ruhunu dökmen için dua ediyoruz" + E,
      transfiguration: "Ey Tanrı, kutsal dağda seçilmiş tanıklara çok sevgili Oğlun'u şaşılası biçimde dönüşmüş, bembeyaz ve parıldayan giysiler içinde açıkladın: Merhametinle bağışla ki, bu dünyanın tedirginliğinden kurtulmuş olan bizler Kral'ı imanla güzelliği içinde görelim; O Seninle, ey Baba, ve Seninle, ey Kutsal Ruh, tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      mary: "Ey Tanrı, beden alan Oğlun'un annesi kutsanmış Bakire Meryem'i yanına aldın: Bağışla ki, O'nun kanıyla kurtarılmış olan bizler, onunla birlikte sonsuz hükümranlığının yüceliğine ortak olalım" + E,
      bartholomew: "Her Şeye Gücü Yeten sonsuz Tanrı, elçin Bartalmay'a Sözün'e gerçekten iman etme ve onu duyurma lütfunu verdin: Bağışla ki, kilisen onun iman ettiğini sevsin ve onun öğrettiğini duyursun" + E,
      holyCross: "Her Şeye Gücü Yeten Tanrı, Oğlun Kurtarıcımız İsa Mesih bütün dünyayı kendine çekmek için çarmıhta yüceltildi: Merhametinle bağışla ki, kurtuluşumuzun gizemiyle övünen bizler çarmıhımızı yüklenip O'nun ardından gitmek için lütuf bulalım" + E,
      matthew: "Göksel Baba, elçin ve müjde yazarın Matta'nın Oğlun Kurtarıcımız'ın müjdesine tanıklığı için Sana şükrediyoruz; onun örneğiyle, Rabbimiz'in ardından gitme çağrısına istekli yüreklerle uyalım diye dua ediyoruz" + E,
      michael: "Sonsuz Tanrı, meleklerin ve ölümlülerin hizmetlerini şaşılası bir düzen içinde belirleyip kurdun: Merhametinle bağışla ki, kutsal meleklerin gökte Sana her zaman hizmet edip tapındıkları gibi, Senin buyruğunla burada yeryüzünde de bize yardım etsinler ve bizi korusunlar" + E,
      luke: "Her Şeye Gücü Yeten Tanrı, kulun hekim Luka'ya Oğlun'un sevgisini ve iyileştirici gücünü müjdede anlatması için esin verdin: Bu sevgiyi ve iyileştirme gücünü Adının övgüsü ve yüceliği için kilisende lütufkârca sürdür" + E,
      jamesJerusalem: "Ey Tanrı, bağışla ki, Rabbimiz'in kardeşi, kulun Doğru Yakup'un örneğini izleyerek kilisen kendini sürekli olarak duaya ve aralarında anlaşmazlık ve düşmanlık bulunan herkesin barışmasına adasın" + E,
      simonJude: "Ey Tanrı, elçilerin görkemli topluluğu için, özellikle bugün Simun ve Yahuda için Sana şükrediyoruz; onlar görevlerinde nasıl sadık ve gayretli olduysa, biz de Rabbimiz ve Kurtarıcımız İsa Mesih'in sevgisini ve merhametini ateşli bir bağlılıkla bildirelim diye dua ediyoruz; O Seninle ve Kutsal Ruh'la birlikte tek Tanrı olarak sonsuzlara dek yaşar ve egemenlik sürer. Amin.",
      allSaints: "Her Şeye Gücü Yeten Tanrı, seçtiklerini Oğlun Rabbimiz Mesih'in gizemli bedeninde tek bir paydaşlık ve birlik içinde birbirine bağladın: Bize lütuf ver ki, kutsanmış kutsallarını erdemli ve Tanrı yolundaki her yaşayışta öyle izleyelim ki, Seni gerçekten sevenler için hazırladığın sözle anlatılamaz sevince kavuşalım" + E
    },

    noonday: {
      collects: [
        "Göksel Baba, Kutsal Ruhun'u yüreklerimize gönder; bizi isteğine göre yönlendirsin ve yönetsin, bütün sıkıntılarımızda teselli etsin, her yanılgıdan korusun ve bizi bütün gerçeğe yöneltsin" + E2,
        "Kutsanmış Kurtarıcı, bu saatte sevgi dolu kollarını açarak çarmıhta asılı kaldın: Yeryüzünün bütün halkları Sana baksın ve kurtulsun; sevecen merhametin uğruna. Amin.",
        "Her Şeye Gücü Yeten Kurtarıcı, öğle vakti kulun Pavlus'u uluslara elçi olmaya çağırdın: Dünyayı yüceliğinin parıltısıyla aydınlatmanı diliyoruz; öyle ki, bütün uluslar gelip Sana tapınsın; çünkü Sen sonsuzlara dek yaşar ve egemenlik sürersin. Amin.",
        "Rab İsa Mesih, elçilerine, “Size esenlik bırakıyorum, kendi esenliğimi size veriyorum” dedin: Günahlarımıza değil, kilisenin imanına bak; bize o göksel Kent'in esenliğini ve birliğini ver. Orada Baba ve Kutsal Ruh'la birlikte şimdi ve sonsuza dek yaşar ve egemenlik sürersin. Amin."
      ]
    },

    compline: {
      opening: "Her Şeye Gücü Yeten Rab bize huzurlu bir gece ve esenlikli bir son bağışlasın. Amin.",
      help: ["Yardımımız Rab'bin adındadır;", "O, yeri göğü yaratandır."],
      confessionInvite: "Günahlarımızı Tanrı'ya itiraf edelim.",
      confession: "Her Şeye Gücü Yeten Tanrı, göksel Babamız: hatalarımızla, düşüncemizle, sözlerimizle, yaptıklarımızla ve yapmadıklarımızla Sana karşı günah işledik. Oğlun Rabbimiz İsa Mesih uğruna bütün suçlarımızı bağışla; Sana yaşamın yeniliği içinde Adının yüceliği için hizmet etmemizi sağla. Amin.",
      absolution: "Her Şeye Gücü Yeten Tanrı bize bütün günahlarımızın bağışlanmasını, Kutsal Ruh'un lütfunu ve tesellisini bağışlasın. Amin.",
      responsory: [
        ["Ya Rab, ruhumu Senin ellerine bırakıyorum;", "Çünkü beni kurtardın, ya Rab, ey gerçeğin Tanrısı."],
        ["Ya Rab, bizi gözbebeğin gibi koru;", "Kanatlarının gölgesinde bizi sakla."]
      ],
      collects: [
        "Ya Rab, karanlıkta ışığımız ol ve büyük merhametinle bizi bu gecenin bütün tehlikelerinden koru; biricik Oğlun Kurtarıcımız İsa Mesih'in sevgisi uğruna. Amin.",
        "Ey merhametli Tanrı, yanımızda ol ve bu gecenin saatleri boyunca bizi koru; öyle ki, bu yaşamın değişkenlikleri ve beklenmedik olayları içinde yorulan bizler, Senin sonsuz değişmezliğinde dinlenelim" + E2,
        "Ya Rab, göksel tahtından aşağı bak ve bu geceyi göksel parlaklığınla aydınlat; öyle ki, halkın gündüz olduğu gibi gece de kutsal Adını yüceltsin" + E2,
        "Ya Rab, bu yere gel ve düşmanın bütün tuzaklarını buradan uzaklaştır; kutsal meleklerin bizi esenlik içinde korumak için aramızda kalsın ve Senin kutsaman her zaman üzerimizde olsun" + E2
      ],
      saturday: "Ey Tanrı, Oğlun İsa Mesih'i dirilişinin ışığıyla bize açıkladığın için Sana şükrediyoruz: Bu günün sonunda yüceliğini ezgilerle söylerken, sabah Paskalya gizemini kutladığımızda sevincimiz taşsın" + E2,
      prayers: [
        "Ya Rab, bu gece çalışanlarla, nöbet tutanlarla ve ağlayanlarla birlikte uyanık kal; uyuyanları meleklerinin korumasına ver. Rab Mesih, hastalarla ilgilen; yorgunlara dinlenme ver, ölmekte olanları kutsa, acı çekenleri avut, sıkıntıda olanlara merhamet et, sevinçli olanları koru; bütün bunları sevgin uğruna yap. Amin.",
        "Ey Tanrı, şaşmaz inayetin içinde yaşadığımız dünyayı ve sürdüğümüz yaşamı ayakta tutuyorsun: Başkaları uyurken çalışanları gece gündüz gözet; ortak yaşamımızın birbirimizin emeğine bağlı olduğunu hiçbir zaman unutmamamızı sağla" + E2
      ],
      antiphon: "Ya Rab, uyanıkken bize yol göster, uyurken bizi koru; öyle ki, uyanıkken Mesih'le birlikte nöbet tutalım, uyurken esenlik içinde dinlenelim.",
      blessing: "Her Şeye Gücü Yeten ve merhametli Rab, Baba, Oğul ve Kutsal Ruh, bizi kutsasın ve korusun. Amin."
    }
  };
})();
if (typeof module !== "undefined") module.exports = GD_TEXTS;
