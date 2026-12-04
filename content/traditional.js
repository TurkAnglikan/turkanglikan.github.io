/* GELENEKSEL TÜRKÇE — the 1662 Book of Common Prayer (Morning and Evening Prayer, collects) and, for midday
 * and night prayer, the public-domain 1979 BCP forms, in the idiom of the Kitabı Mukaddes (1941): Allah,
 * RAB/Rab, Ruhulkudüs, inayet, selâmet, izzet, melekût, ebedî hayat, mukaddes, resul, dirilmek, hamd, takdis; capital "O/O'nun" for God; apostrophes before suffixes on proper names (user corrections)
 * imperative "-eyle", "ta ki", "zira", circumflex vowels, no apostrophe before suffixes on proper names,
 * lower-case pronouns for God.
 * Scripture itself is not reproduced: it is referenced and read from the user's licensed Bible text or a link.
 */
var GD_TEXTS = typeof GD_TEXTS !== "undefined" ? GD_TEXTS : {};
GD_TEXTS.traditional = {
  id: "traditional",
  label: "Geleneksel",
  bibleLabel: "Kitabı Mukaddes (1941)",
  office: { morning: "Sabah Duası", midday: "Öğle Duası", evening: "Akşam Duası", compline: "Gece Duası" },
  officeShort: { morning: "Sabah", midday: "Öğle", evening: "Akşam", compline: "Gece" },
  who: { leader: "Okuyan", people: "Cemaat", all: "Hep birlikte" },
  sec: {
    sentences: "Mukaddes Yazılar'dan Ayetler", exhortation: "Davet", confession: "Umumî İtiraf", absolution: "Af",
    lordsPrayer: "Rab'bin Duası", preces: "Başlangıç Niyazları", venite: "Davet Mezmuru", psalms: "Günün Mezmurları",
    firstLesson: "Birinci Okuma", secondLesson: "İkinci Okuma", creed: "Resullerin Amentüsü",
    prayers: "Dualar", suffrages: "Niyazlar", collectOfDay: "Günün Duası", collects: "Kısa Dualar",
    closing: "Kapanış", reading: "Kısa Okuma", psalm: "Mezmur", opening: "Başlangıç", responsory: "Karşılıklı Niyaz"
  },
  rub: {
    sentences: "Okuyan, sabah ve akşam duasının başında Mukaddes Yazılar'dan bu ayetlerden birini veya birkaçını yüksek sesle okur.",
    exhortation: "Sonra şöyle der:",
    confession: "Hep birlikte diz çökerek okuyanın ardından bu umumî itirafı söylerler.",
    absolution: "Peder hazır ise ayakta durarak afvı yalnız kendisi ilân eder. Peder yoksa yerine şu dua okunur:",
    absolutionLay: "Peder yoksa:",
    lordsPrayer: "Sonra okuyan diz çöker ve Rab'bin Duasını yüksek sesle söyler; cemaat de diz çökerek onunla beraber söyler.",
    stand: "Sonra hep birlikte ayağa kalkarlar.",
    venite: "Sonra şu mezmur terennüm edilir veya okunur:",
    psalms: "Sonra günün mezmurları okunur. Her mezmurun sonunda şu söylenir:",
    lesson: "Sonra okunacak bölüm açıkça bildirilerek okunur.",
    teDeum: "Birinci okumadan sonra şu terennüm söylenir veya okunur:",
    canticleAfter2: "İkinci okumadan sonra şu terennüm söylenir veya okunur:",
    canticleEv1: "Birinci okumadan sonra:",
    canticleEv2: "İkinci okumadan sonra:",
    creed: "Sonra okuyan ve cemaat ayakta durarak amentüyü söylerler.",
    kneel: "Sonra hep birlikte hürmetle diz çökerler.",
    collects: "Sonra üç dua okunur: birincisi günün duası, ikincisi selâmet için, üçüncüsü inayet için.",
    collectsEv: "Sonra üç dua okunur: birincisi günün duası, ikincisi selâmet için, üçüncüsü bütün tehlikelere karşı yardım için.",
    seasonal: "Bu devrede günün duasından sonra her gün şu dua da okunur:",
    anthem: "Burada bir ilâhi terennüm edilebilir.",
    intercessions: "Burada serbest dualar arzedilebilir.",
    rulers: "1662 kitabındaki kral için duadan uyarlanmıştır.",
    silence: "Sükût",
    optional: "İhtiyarî",
    hymn: "Burada bir ilâhi terennüm edilebilir.",
    deuteroMissing: "Bu kitap {bible} içinde bulunmaz; bağlantı KKDEU çevirisini açar.",
    noSpecial: "Bu gün için ayrıca tayin edilmiş okuma yoktur."
  },
  r: {
    amen: "Âmin.",
    gloria: "Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin.",
    openLips: ["Ya Rab, dudaklarımızı aç.", "Ve ağzımız Senin hamdini bildirecektir."],
    makeSpeed: ["Ey Allah, bizi kurtarmaya yetiş.", "Ya Rab, imdadımıza koş."],
    praise: ["Rab'be hamdedin.", "Rab'bin ismine hamdolsun."],
    alleluia: "Hallelûya!",
    lordBe: ["Rab sizinle olsun.", "Ve sizin ruhunuzla."],
    letUsPray: "Dua edelim.",
    kyrie: ["Ya Rab, bize merhamet eyle.", "Ey Mesih, bize merhamet eyle.", "Ya Rab, bize merhamet eyle."],
    hear: ["Ya Rab, duamızı işit;", "Ve feryadımız Sana erişsin."],
    blessLord: ["Rab'bi takdis edelim.", "Allah'a şükürler olsun."],
    thanks: "Allah'a şükürler olsun.",
    readingIntro: "Okuma:"
  },

  sentences: ["Ezek 18:27", "Ps 51:3", "Ps 51:9", "Ps 51:17", "Joel 2:13", "Dan 9:9-10", "Jer 10:24", "Matt 3:2", "Luke 15:18-19", "Ps 143:2", "1 John 1:8-9"],

  exhortation: "Pek sevgili kardeşler, Mukaddes Yazılar bizi birçok yerlerde türlü türlü günahlarımızı ve fenalıklarımızı ikrar ve itiraf etmeğe davet eder; ve bunları göklerdeki Babamız olan her şeye kadir Allah'ın huzurunda gizlememeği ve örtmemeği, ancak alçak gönüllü, mütevazı, tövbekâr ve itaatli bir yürekle itiraf etmeği bize emreder; ta ki, O'nun nihayetsiz iyiliği ve rahmeti ile onların affına nail olalım. Her ne kadar günahlarımızı her vakit Allah'ın huzurunda alçak gönüllülükle ikrar etmemiz gerekse de, bunu bilhassa O'nun elinden aldığımız büyük nimetler için şükretmek, O'na lâyık olan hamdi arzetmek, O'nun en mukaddes kelâmını dinlemek ve hem beden hem can için lâzım ve gerekli olan şeyleri dilemek üzere bir araya toplandığımız zaman yapmalıyız. Binaenaleyh burada hazır olan sizlerin hepinize yalvarır ve rica ederim ki, pak bir yürek ve alçak gönüllü bir sesle benimle beraber semavî inayetin tahtına yaklaşasınız ve benden sonra şöyle diyesiniz:",

  confession: [
    "Ey her şeye kadir ve pek merhametli Baba,",
    "kaybolmuş koyunlar gibi Senin yollarından sapıp dolaştık.",
    "Kendi yüreklerimizin tasavvurlarına ve heveslerine pek fazla uyduk.",
    "Senin mukaddes şeriatine karşı suç işledik.",
    "Yapmamız lâzım gelen şeyleri yapmadık,",
    "ve yapmamamız lâzım gelen şeyleri yaptık;",
    "ve bizde hiçbir sağlamlık yoktur.",
    "Fakat Sen, ya Rab, biz biçare suçlulara merhamet eyle.",
    "Ey Allah, kusurlarını itiraf edenleri esirge.",
    "Tövbe edenleri, Rabbimiz Mesih İsa'da insanlara bildirdiğin vaitlerine göre eski hallerine iade eyle.",
    "Ve ey pek merhametli Baba, O'nun hatırı için ihsan eyle ki,",
    "bundan sonra takva ile, doğruluk ile ve ağır başlılık ile yaşıyalım;",
    "Senin mukaddes isminin izzeti için. Âmin."
  ],

  absolution: "Rabbimiz İsa Mesih'in Babası olan her şeye kadir Allah günahkârın ölümünü istemez, ancak fenalığından dönüp yaşamasını ister; ve tövbe eden kavmine günahlarının afvını ve mağfiretini ilân ve beyan etmek için hizmetçilerine yetki ve emir vermiştir. Hakikaten tövbe eden ve O'nun mukaddes İncil'ine riyasızca iman edenlerin hepsini O afveder ve bağışlar. Bundan dolayı O'na yalvaralım ki, bize hakikî tövbeyi ve Ruhulkudüs'ünü ihsan etsin; ta ki, şimdi yaptığımız şeyler O'nu hoşnut etsin ve bundan sonraki hayatımız pak ve mukaddes olsun; öyle ki, nihayet O'nun ebedî sevincine erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
  absolutionLay: "Ey merhametli Rab, Sana yalvarırız, sadık kavmine af ve selâmet ihsan eyle; ta ki, bütün günahlarından temizlensinler ve Sana rahat bir gönülle hizmet etsinler; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",

  suffrages: [
    ["Ya Rab, bize rahmetini göster.", "Ve kurtuluşunu bize ihsan eyle."],
    ["Ya Rab, bizi idare edenleri koru.", "Ve Sana yalvardığımız zaman bizi merhametle işit."],
    ["Hizmetçilerini doğruluk ile giydir.", "Ve seçtiğin kavmi sevindir."],
    ["Ya Rab, kavmini kurtar.", "Ve mirasını takdis eyle."],
    ["Ya Rab, günlerimizde selâmet ihsan eyle.", "Zira bizim için cenk eden Senden başkası yoktur, Ey Allah."],
    ["Ey Allah, içimizdeki yüreği temizle.", "Ve Ruhulkudüs'ünü bizden alma."]
  ],

  creed: [
    "Göklerin ve yerin Yaradanı, her şeye kadir Baba Allah'a iman ederim;",
    "ve O'nun biricik Oğlu, Rabbimiz İsa Mesih'e iman ederim; ki Ruhulkudüs'ten rahme düştü, Bakire Meryem'den doğdu, Pontius Pilatus'un zamanında azap çekti, haça gerildi, öldü ve defnedildi; ölüler diyarına indi; üçüncü gün ölüler arasından dirildi; göğe çıktı ve her şeye kadir Baba Allah'ın sağında oturdu; oradan dirileri ve ölüleri yargılamak için tekrar gelecektir.",
    "Ruhulkudüs'e, mukaddes Evrensel kiliseye, azizlerin iştirakına, günahların afvına, bedenin dirilişine ve ebedî hayata iman ederim. Âmin."
  ],

  teDeum: {
    title: "Te Deum laudamus",
    lines: [
      "Ey Allah'ımız, Sana hamdederiz;", "Senin Rab olduğunu ikrar ederiz.",
      "Ey ezeli Baba, bütün dünya Sana secde eder.",
      "Bütün melekler, gökler ve oradaki bütün kudretler Sana yüksek sesle nida ederler;",
      "Kerubiler ve Seraflar durmadan Sana nida ederler:",
      "Mukaddes, mukaddes, mukaddes, orduların Rab Allah'ı;", "Gök ve yer Senin izzetinin azametiyle doludur.",
      "Resullerin izzetli cemaati Sana hamdeder.", "Peygamberlerin muhterem cemaati Sana hamdeder.",
      "Şehitlerin asil ordusu Sana hamdeder.",
      "Nihayetsiz azamet sahibi Baba,",
      "Muhterem, hakiki ve biricik Oğul,", "Ve Tesellici olan Ruhulkudüs olarak,", "Bütün dünyada mukaddes kilise Seni ikrar eder.",
      "Ey Mesih, Sen izzet Kralısın.", "Sen Baba'nın ebedî Oğlusun.",
      "İnsanı kurtarmak için insan tabiatını üzerine aldığında", "Bakire'nin rahmini hakir görmedin.",
      "Ölümün iğnesini yendiğinde", "Göklerin melekûtunu bütün iman edenlere açtın.",
      "Sen Baba'nın izzeti içinde Allah'ın sağında oturursun.", "Hâkimimiz olarak geleceğine iman ederiz.",
      "Bundan dolayı Sana yalvarırız: değerli kanınla satın aldığın kullarına yardım eyle.",
      "Onları ebedî izzette mukaddeslerinle beraber sayılmış eyle.",
      "Ya Rab, kavmini kurtar ve mirasını takdis eyle.", "Onları idare eyle ve ebediyen yükselt.",
      "Her gün Seni tazim ederiz;", "Ve Senin ismine ebedlerden ebedlere secde ederiz.",
      "Ya Rab, bugün bizi günahsız muhafaza etmeği lûtfeyle.",
      "Ya Rab, bize merhamet eyle, bize merhamet eyle.",
      "Ya Rab, rahmetin üzerimize olsun, nasıl ki Sana güveniyoruz.",
      "Ya Rab, Sana güvendim; ebediyen utandırılmıyayım."
    ]
  },

  canticles: {
    venite: { title: "Venite (Mezmur 95)", ref: "Ps 95" },
    easterAnthems: { title: "Paskalya Terennümleri", ref: "1 Cor 5:7-8; Rom 6:9-11; 1 Cor 15:20-22" },
    benedictus: { title: "Zekerya'nın Terennümü (Benedictus)", ref: "Luke 1:68-79" },
    jubilate: { title: "Jubilate Deo (Mezmur 100)", ref: "Ps 100" },
    magnificat: { title: "Meryem'in Terennümü (Magnificat)", ref: "Luke 1:46-55" },
    cantate: { title: "Cantate Domino (Mezmur 98)", ref: "Ps 98" },
    nunc: { title: "Simeon'un Terennümü (Nunc dimittis)", ref: "Luke 2:29-32" },
    deus: { title: "Deus misereatur (Mezmur 67)", ref: "Ps 67" },
    lordsPrayer: { title: "Rab'bin Duası", ref: "Matt 6:9-13" },
    grace: { title: "Takdis", ref: "2 Cor 13:14" }
  },

  fixed: {
    peace: { title: "Selâmet İçin", text: "Ey Allah, ki selâmetin kaynağı ve ahengi seven Sensin; Seni bilmekte ebedî hayatımız vardır ve Sana kulluk etmek tam hürriyettir: Biz alçak gönüllü kullarını düşmanlarımızın bütün hücumlarına karşı müdafaa eyle; ta ki, Senin himayene tamamen güvenerek hiçbir hasmın kudretinden korkmıyalım; Rabbimiz İsa Mesih'in kudreti vasıtasiyle. Âmin." },
    grace: { title: "İnayet İçin", text: "Ya Rab, göklerdeki Babamız, her şeye kadir ve ebedî Allah, ki bizi selâmetle bu günün başlangıcına eriştirdin: Kudretli gücünle bizi bugün de muhafaza eyle; ve ihsan eyle ki, bugün hiçbir günaha düşmiyelim ve hiçbir tehlikeye uğramıyalım; ancak bütün işlerimiz Senin idarenle düzenlenerek daima Senin nazarında doğru olanı yapalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin." },
    peaceEv: { title: "Selâmet İçin", text: "Ey Allah, ki bütün mukaddes arzular, bütün iyi öğütler ve bütün adil işler Senden çıkar: Kullarına dünyanın veremiyeceği o selâmeti ver; ta ki, hem yüreklerimiz Senin emirlerine itaat etmeğe yönelsin, hem de biz Senin sayende düşmanlarımızın korkusundan korunarak vaktimizi rahat ve sükûn içinde geçirelim; Kurtarıcımız İsa Mesih'in liyakati vasıtasiyle. Âmin." },
    aid: { title: "Bütün Tehlikelere Karşı Yardım İçin", text: "Ya Rab, Sana yalvarırız, karanlığımızı aydınlat; ve büyük rahmetinle bizi bu gecenin bütün tehlikelerinden ve belâlarından muhafaza eyle; biricik Oğlun Kurtarıcımız İsa Mesih'in sevgisi hatırı için. Âmin." },
    rulers: { title: "Bizi İdare Edenler İçin", text: "Ya Rab, göklerdeki Babamız, yüce ve kudretli, kralların Kralı, rablerin Rab'bi, hükümdarların yegâne Hâkimi, ki tahtından yeryüzünde oturanların hepsini görürsün: Bu memleketi idare edenlere lûtfunla nazar etmeni yürekten dileriz; onları Ruhulkudüs'ünün inayetiyle öyle doldur ki, daima Senin iradene meyletsinler ve Senin yolunda yürüsünler; onlara hikmet, adalet ve selâmet ihsan eyle; ve bu hayattan sonra ebedî sevince ve saadete erişsinler; Rabbimiz İsa Mesih vasıtasiyle. Âmin." },
    clergy: { title: "Kilise Hizmetçileri ve Cemaat İçin", text: "Ey her şeye kadir ve ebedî Allah, ki büyük harikaları yalnız Sen yaparsın: Episkoposlarımızın, Çobanlarımızın ve onlara emanet edilen bütün cemaatlerin üzerine inayetinin sağlık veren Ruhunu indir; ve Seni hakikaten hoşnut etsinler diye üzerlerine bereketinin daimî çiyini dök. Ya Rab, bunu Şefaatçimiz ve Aracımız İsa Mesih'in şerefi için ihsan eyle. Âmin." },
    chrysostom: { title: "Altınağızlı Yuhanna'nın Duası", text: "Ey her şeye kadir Allah, ki bu vakitte bize bir ağızdan ortak niyazlarımızı Sana arzetmek inayetini verdin; ve iki veya üç kişi Senin isminde toplandıkları zaman dileklerini yerine getireceğini vadettin: Ya Rab, şimdi kullarının dileklerini ve niyazlarını onlar için en hayırlı olduğu üzere yerine getir; bu dünyada bize hakikatinin bilgisini, gelecek âlemde de ebedî hayatı ihsan eyle. Âmin." }
  },

  collects: {
    advent1: "Ey her şeye kadir Allah, bize inayet ihsan eyle ki, karanlığın işlerini üzerimizden atalım ve nurun silâhlarını kuşanalım; şimdi, Oğlun İsa Mesih'in büyük alçak gönüllülükle bizi ziyarete geldiği bu fani hayatta kuşanalım; ta ki, dirilere ve ölülere hükmetmek için izzetli azametiyle tekrar geleceği son günde ebedî hayata dirilelim; Seninle ve Ruhulkudüs'le beraber şimdi ve daima yaşıyan ve saltanat süren O'nun vasıtasiyle. Âmin.",
    advent2: "Ey mübarek Rab, ki bütün Mukaddes Yazılar'ın bizim talimimiz için yazılmasını sağladın: İhsan eyle ki, onları öyle dinliyelim, okuyalım, dikkat edelim, öğrenelim ve içimize sindirelim ki, mukaddes kelâmının sabrı ve tesellisi ile, Kurtarıcımız İsa Mesih'te bize verdiğin ebedî hayatın mübarek ümidine sarılalım ve ona daima sımsıkı tutunalım. Âmin.",
    advent3: "Ya Rab İsa Mesih, ki ilk gelişinde yolunu önünden hazırlasın diye resulünü gönderdin: İhsan eyle ki, sırlarının hizmetçileri ve kâhyaları da âsilerin yüreklerini salihlerin hikmetine döndürerek Senin yolunu öyle hazırlasınlar ki, dünyaya hükmetmek için ikinci gelişinde Senin nazarında makbul bir kavim olarak bulunalım; Sen ki Baba ve Ruhulkudüs ile beraber daima bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürersin. Âmin.",
    advent4: "Ya Rab, Sana yalvarırız, kudretini göster ve aramıza gel, ve büyük kuvvetle bize imdat eyle; ta ki, günahlarımız ve fenalığımız yüzünden önümüze konan yarışta koşarken pek engellendiğimiz için, Senin bol inayetin ve rahmetin bize çabuk yardım etsin ve bizi kurtarsın; Oğlun Rabbimizin kefareti vasıtasiyle; Seninle ve Ruhulkudüs'le beraber O'na ebedlerden ebedlere hürmet ve izzet olsun. Âmin.",
    christmas: "Ey her şeye kadir Allah, ki biricik Oğlunu bizim tabiatımızı üzerine almak ve bu vakitte pak bir Bakire'den doğmak üzere bize verdin: İhsan eyle ki, yeniden doğmuş ve evlâtlık ve inayet ile Senin çocukların olmuş bizler, Ruhulkudüs'ünle her gün yenilenelim; Seninle ve aynı Ruh ile beraber daima bir Allah olarak ebedlerden ebedlere yaşıyan ve saltanat süren Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    stephen: "Ya Rab, ihsan eyle ki, hakikatine şahadet ettiğimiz için yeryüzünde çektiğimiz bütün elemlerde gözlerimizi sebatla göğe kaldıralım ve izhar olunacak izzeti iman ile görelim; ve Ruhulkudüs ile dolarak, ilk şehidin İstefanos'un misaliyle bize zulmedenleri sevmeği ve takdis etmeği öğrenelim; o ki kendisini öldürenler için Sana, ey mübarek İsa, dua etti; Sen ki Senin uğrunda azap çekenlerin hepsine imdat etmek için Allah'ın sağında durursun, yegâne Aracımız ve Şefaatçimizsin. Âmin.",
    john: "Ey merhametli Rab, Sana yalvarırız, kilisenin üzerine nurunun parlak şuâlarını saç; ta ki, mübarek resulün ve İncil yazarın Yuhanna'nın talimi ile aydınlanarak Senin hakikatinin nurunda öyle yürüsün ki, nihayet ebedî hayatın nuruna erişsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    innocents: "Ey her şeye kadir Allah, ki çocukların ve emzikte olanların ağzından kuvvet tesis ettin ve küçük çocukların ölümleriyle Seni tazim etmelerini sağladın: İçimizdeki bütün kötülükleri öldür ve yok et; ve bizi inayetinle öyle kuvvetlendir ki, hayatımızın masumluğu ve ölüme kadar imanımızın sebatı ile Senin mukaddes ismini tazim edelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    circumcision: "Ey her şeye kadir Allah, ki mübarek Oğlunun insan için sünnet olunmasını ve şeriate itaat etmesini sağladın: Bize Ruhun hakikî sünnetini ihsan eyle; ta ki, yüreklerimiz ve bütün azalarımız dünyevî ve cismanî bütün heveslere karşı öldürülerek her şeyde Senin mübarek iradene itaat edelim; Oğlun Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany: "Ey Allah, ki bir yıldızın rehberliği ile biricik Oğlunu milletlere izhar ettin: Rahmetinle ihsan eyle ki, Seni şimdi iman ile bilen bizler, bu hayattan sonra Senin izzetli Ulûhiyetinin lezzetine erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany1: "Ya Rab, Sana yalvarırız, Seni çağıran kavminin dualarını rahmetle kabul eyle; ve ihsan eyle ki, yapmaları lâzım gelen şeyleri hem anlasınlar hem bilsinler, ve onları sadakatle yerine getirmek için inayet ve kuvvet bulsunlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany2: "Ey her şeye kadir ve ebedî Allah, ki gökte ve yerde her şeyi idare edersin: Kavminin niyazlarını rahmetle işit ve hayatımızın bütün günlerinde bize selâmetini ihsan eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany3: "Ey her şeye kadir ve ebedî Allah, zayıflıklarımıza rahmetle nazar eyle; ve bütün tehlikelerimizde ve ihtiyaçlarımızda bize yardım etmek ve bizi müdafaa etmek için sağ elini uzat; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany4: "Ey Allah, ki bizim bu kadar çok ve büyük tehlikeler ortasında bulunduğumuzu, tabiatımızın zayıflığı sebebiyle daima dik duramadığımızı bilirsin: Bize öyle kuvvet ve himaye ihsan eyle ki, bizi bütün tehlikelerde desteklesin ve bütün iğvalardan geçirsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany5: "Ya Rab, Sana yalvarırız, kiliseni ve ev halkını daima hakikî dininde muhafaza eyle; ta ki, yalnız semavî inayetinin ümidine dayananlar Senin kudretli gücünle daima müdafaa olunsunlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    epiphany6: "Ey Allah, ki mübarek Oğlun İblis'in işlerini bozmak ve bizi Allah'ın oğulları ve ebedî hayatın varisleri yapmak için izhar olundu: Sana yalvarırız, ihsan eyle ki, bu ümide sahip olan bizler, O nasıl pak ise kendimizi öyle temizliyelim; ta ki, kudret ve büyük izzetle tekrar zuhur ettiği zaman O'nun ebedî ve izzetli melekûtunda O'na benzer olalım; orada O Seninle, ey Baba, ve Seninle, ey Ruhulkudüs, daima bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    septuagesima: "Ya Rab, Sana yalvarırız, kavminin dualarını lûtufla işit; ta ki, suçlarımız için haklı olarak cezalandırılan bizler, Senin iyiliğinle rahmetle kurtarılalım, Senin isminin izzeti için; Seninle ve Ruhulkudüs'le beraber daima bir Allah olarak ebedlerden ebedlere yaşıyan ve saltanat süren Kurtarıcımız İsa Mesih vasıtasiyle. Âmin.",
    sexagesima: "Ya Rab Allah, ki yaptığımız hiçbir şeye güvenmediğimizi görürsün: Rahmetinle ihsan eyle ki, Senin kudretinle her türlü musibete karşı müdafaa olunalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    quinquagesima: "Ya Rab, ki muhabbet olmadan bütün yaptıklarımızın hiçbir kıymeti olmadığını bize öğrettin: Ruhulkudüs'ünü gönder ve yüreklerimize o pek üstün atiyeyi, muhabbeti dök; o ki selâmetin ve bütün faziletlerin hakikî bağıdır, ve onsuz yaşıyan herkes Senin huzurunda ölü sayılır. Bunu biricik Oğlun İsa Mesih'in hatırı için ihsan eyle. Âmin.",
    ashwed: "Ey her şeye kadir ve ebedî Allah, ki yarattığın hiçbir şeyden nefret etmezsin ve tövbe edenlerin hepsinin günahlarını bağışlarsın: Bizde yeni ve kırık yürekler yarat ve yap; ta ki, günahlarımız için lâyıkıyle yas tutarak ve sefaletimizi ikrar ederek, bütün rahmetin Allah'ı olan Senden kâmil af ve mağfirete erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    lent1: "Ya Rab, ki bizim için kırk gün ve kırk gece oruç tuttun: Bize öyle bir perhiz tutmak için inayet ihsan eyle ki, bedenimiz Ruha tabi kılınarak, Senin şerefin ve izzetin için salâh ve hakikî mukaddeslik içinde Senin mukaddes ilhamlarına daima itaat edelim; Sen ki Baba ve Ruhulkudüs ile beraber bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürersin. Âmin.",
    lent2: "Ey her şeye kadir Allah, ki kendimize yardım etmeğe kendimizde kuvvet olmadığını görürsün: Bizi hem dışarıdan bedenlerimizde hem içeriden canlarımızda muhafaza eyle; ta ki, bedenin başına gelebilecek bütün musibetlerden ve canı saldırıp yaralıyabilecek bütün fena düşüncelerden müdafaa olunalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    lent3: "Ey her şeye kadir Allah, Sana yalvarırız, alçak gönüllü kullarının yürekten arzularına nazar eyle; ve bütün düşmanlarımıza karşı müdafaamız olmak için azametinin sağ elini uzat; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    lent4: "Ey her şeye kadir Allah, Sana yalvarırız, ihsan eyle ki, fena işlerimiz için cezalandırılmağı haklı olarak hak eden bizler, inayetinin tesellisi ile rahmetle ferahlıyalım; Rabbimiz ve Kurtarıcımız İsa Mesih vasıtasiyle. Âmin.",
    lent5: "Ey her şeye kadir Allah, Sana yalvarırız, kavmine rahmetle nazar eyle; ta ki, Senin büyük iyiliğinle hem bedende hem canda daima idare ve muhafaza olunsunlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    palm: "Ey her şeye kadir ve ebedî Allah, ki insanlara karşı olan şefkatli sevgin sebebiyle Oğlun Kurtarıcımız İsa Mesih'i bizim bedenimizi üzerine almak ve haç üzerinde ölüme katlanmak için gönderdin; ta ki, bütün insanlar O'nun büyük alçak gönüllülüğünün misaline uysunlar: Rahmetinle ihsan eyle ki, hem O'nun sabrının misaline uyalım hem de O'nun dirilişine ortak olalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    goodfriday1: "Ey her şeye kadir Allah, Sana yalvarırız, Rabbimiz İsa Mesih'in uğrunda ele verilmeğe, fena adamların eline teslim olunmağa ve haç üzerinde ölüme katlanmağa razı olduğu bu ailene lûtufla nazar eyle; O ki şimdi Seninle ve Ruhulkudüs'le beraber daima bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    goodfriday2: "Ey her şeye kadir ve ebedî Allah, ki kilisenin bütün bedeni Senin Ruhunla idare olunur ve takdis edilir: Mukaddes kilisendeki her halde olan insanlar için huzuruna arzettiğimiz niyaz ve dualarımızı kabul eyle; ta ki, onun her azası kendi davetinde ve hizmetinde Sana hakikatle ve takva ile hizmet etsin; Rabbimiz ve Kurtarıcımız İsa Mesih vasıtasiyle. Âmin.",
    goodfriday3: "Ey merhametli Allah, ki bütün insanları yarattın, ve yarattığın hiçbir şeyden nefret etmezsin, ve günahkârın ölümünü değil, ancak dönüp yaşamasını istersin: Oğlunun İncil'inde izhar olunduğun gibi Seni bilmiyenlerin hepsine merhamet eyle. Onlardan bütün cehaleti, yürek katılığını ve kelâmını hor görmeyi kaldır; ve ey mübarek Rab, onları sürüne öyle geri getir ki, kurtulsunlar ve bir çobanın, Rabbimiz İsa Mesih'in idaresinde bir sürü olsunlar; O ki Seninle ve Ruhulkudüs'le beraber bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    easterEven: "Ya Rab, ihsan eyle ki, mübarek Oğlun Kurtarıcımız İsa Mesih'in ölümüne vaftiz olunduğumuz gibi, bozuk heveslerimizi daima öldürerek O'nunla beraber defnolunalım; ve mezar ve ölüm kapısı vasıtasiyle sevinçli dirilişimize geçelim; bizim için ölen, defnolunan ve tekrar dirilen Oğlun Rabbimiz İsa Mesih'in liyakati hatırı için. Âmin.",
    easter: "Ey her şeye kadir Allah, ki biricik Oğlun İsa Mesih vasıtasiyle ölümü yendin ve bize ebedî hayatın kapısını açtın: Alçak gönüllülükle Sana yalvarırız; bizden önce davranan hususî inayetinle zihinlerimize iyi arzular koyduğun gibi, daimî yardımınla onları iyi neticeye eriştirmemizi sağla; Seninle ve Ruhulkudüs'le beraber daima bir Allah olarak ebedlerden ebedlere yaşıyan ve saltanat süren Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    easter1: "Ey her şeye kadir Baba, ki biricik Oğlunu günahlarımız için ölmeğe ve bizim tebriyemiz için tekrar dirilmeğe verdin: Bize ihsan eyle ki, kötülüğün ve fenalığın mayasını öyle atalım ki, daima Sana hayatın paklığı ve hakikat içinde hizmet edelim; Oğlun Rabbimiz İsa Mesih'in liyakati vasıtasiyle. Âmin.",
    easter2: "Ey her şeye kadir Allah, ki biricik Oğlunu bize hem günah için kurban hem de takvalı hayatın misali olarak verdin: Bize inayet ihsan eyle ki, O'nun paha biçilmez nimetini daima büyük şükranla kabul edelim ve her gün O'nun en mukaddes hayatının mübarek izlerine uymağa gayret edelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    easter3: "Ey her şeye kadir Allah, ki dalâlette olanlara salâh yoluna dönsünler diye hakikatinin nurunu gösterirsin: Mesih'in dininin şirketine kabul olunanların hepsine ihsan eyle ki, ikrarlarına aykırı olan şeylerden sakınsınlar ve ona uygun olan her şeye uysunlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    easter4: "Ey her şeye kadir Allah, ki günahkâr insanların dizginsiz iradelerini ve heveslerini yalnız Sen düzene koyabilirsin: Kavmine ihsan eyle ki, emrettiğin şeyi sevsinler ve vadettiğin şeyi arzu etsinler; ta ki, dünyanın türlü türlü değişiklikleri arasında yüreklerimiz hakikî sevinçlerin bulunduğu yere sımsıkı bağlansın; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    easter5: "Ya Rab, ki bütün iyi şeyler Senden gelir: Biz alçak gönüllü kullarına ihsan eyle ki, Senin mukaddes ilhamınla iyi olanı düşünelim ve merhametli rehberliğinle onu yerine getirelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    ascension: "Ey her şeye kadir Allah, Sana yalvarırız, ihsan eyle ki, biricik Oğlun Rabbimiz İsa Mesih'in göklere çıktığına iman ettiğimiz gibi, biz de yürek ve fikir ile oraya çıkalım ve daima O'nunla beraber oturalım; O ki Seninle ve Ruhulkudüs'le beraber bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    ascension1: "Ey izzet Kralı Allah, ki biricik Oğlun İsa Mesih'i büyük zaferle göklerdeki melekûtuna yükselttin: Sana yalvarırız, bizi tesellisiz bırakma; ancak bizi teselli etmek için Ruhulkudüs'ünü bize gönder ve Kurtarıcımız Mesih'in önümüzden gittiği yere bizi de yükselt; O ki Seninle ve Ruhulkudüs'le beraber bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    whitsunday: "Ey Allah, ki bu vakitte sadık kavminin yüreklerine Ruhulkudüs'ünün nurunu göndererek onlara talim ettin: Bize ihsan eyle ki, aynı Ruh vasıtasiyle her şeyde doğru hükme sahip olalım ve daima O'nun mukaddes tesellisi ile sevinelim; aynı Ruhun birliği içinde Seninle beraber bir Allah olarak ebedlerden ebedlere yaşıyan ve saltanat süren Kurtarıcımız Mesih İsa'nın liyakati vasıtasiyle. Âmin.",
    trinity: "Ey her şeye kadir ve ebedî Allah, ki biz kullarına hakikî imanın ikrarı ile ebedî Teslis'in izzetini tanımak ve İlâhî azametin kudretiyle Birliğe secde etmek için inayet verdin: Sana yalvarırız, bizi bu imanda sebatlı tut ve daima bütün musibetlerden müdafaa eyle; Sen ki bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürersin. Âmin.",
    trinity1: "Ey Allah, ki Sana güvenenlerin hepsinin kuvvetisin, dualarımızı rahmetle kabul eyle; ve fani tabiatımızın zayıflığı sebebiyle Sensiz hiçbir iyi şey yapamadığımız için, bize inayetinin yardımını ihsan eyle; ta ki, emirlerini tutmakta Seni hem iradede hem işte hoşnut edelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity2: "Ya Rab, ki sabit korkunda ve sevginde yetiştirdiklerine yardım etmekten ve onları idare etmekten asla geri durmazsın: Sana yalvarırız, bizi iyi tedbirinin himayesi altında tut ve bize mukaddes ismine karşı daimî bir korku ve sevgi ihsan eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity3: "Ya Rab, Sana yalvarırız, bizi rahmetle işit; ve ihsan eyle ki, dua etmek için yürekten bir arzu verdiğin bizler, Senin kudretli yardımınla bütün tehlikelerde ve musibetlerde müdafaa olunalım ve teselli bulalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity4: "Ey Allah, ki Sana güvenenlerin hepsinin himayecisisin, ve Sensiz hiçbir şey kuvvetli, hiçbir şey mukaddes değildir: Rahmetini üzerimizde artır ve çoğalt; ta ki, Sen hâkimimiz ve rehberimiz olarak muvakkat şeylerin arasından öyle geçelim ki, nihayet ebedî olanları kaybetmiyelim. Ey göklerdeki Baba, bunu Rabbimiz İsa Mesih'in hatırı için ihsan eyle. Âmin.",
    trinity5: "Ya Rab, Sana yalvarırız, ihsan eyle ki, bu dünyanın gidişi Senin idarenle öyle selâmetle düzenlensin ki, kilisen bütün takvalı sükûn içinde Sana sevinçle hizmet etsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity6: "Ey Allah, ki Seni sevenler için insanın anlayışını aşan iyi şeyler hazırladın: Yüreklerimize Sana karşı öyle bir sevgi dök ki, Seni her şeyden ziyade severek, arzu edebileceğimiz her şeyi aşan vaitlerine erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity7: "Ey bütün kuvvet ve kudretin Rab'bi, ki bütün iyi şeylerin kaynağı ve vericisisin: Yüreklerimize isminin sevgisini aşıla, bizde hakikî dini artır, bizi her iyilikle besle ve büyük rahmetinle bizi onda muhafaza eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity8: "Ey Allah, ki Senin şaşmaz tedbirin gökte ve yerde her şeyi düzenler: Alçak gönüllülükle Sana yalvarırız, zararlı olan her şeyi bizden uzaklaştır ve bize faydalı olan şeyleri ihsan eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity9: "Ya Rab, Sana yalvarırız, bize daima doğru olan şeyleri düşünmek ve yapmak ruhunu ihsan eyle; ta ki, Sensiz iyi hiçbir şey yapamıyan bizler, Senin sayende iradene göre yaşıyabilelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity10: "Ya Rab, merhametli kulakların alçak gönüllü kullarının dualarına açık olsun; ve dileklerine erişsinler diye, Seni hoşnut edecek şeyleri dilemelerini sağla; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity11: "Ey Allah, ki her şeye kadir kudretini en ziyade merhamet ve şefkat göstermekle izhar edersin: Rahmetinle bize inayetinden öyle bir pay ihsan eyle ki, emirlerinin yolunda koşarak lûtufkâr vaitlerine erişelim ve semavî hazinene ortak olalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity12: "Ey her şeye kadir ve ebedî Allah, ki bizim dua etmeğe hazır olduğumuzdan daha ziyade işitmeğe hazırsın, ve dilediğimizden veya hak ettiğimizden fazlasını vermeğe alışmışsın: Rahmetinin bolluğunu üzerimize dök; vicdanımızın korktuğu şeyleri bize bağışla, ve dilemeğe lâyık olmadığımız iyi şeyleri ancak Oğlun Rabbimiz İsa Mesih'in liyakati ve aracılığı ile bize ver. Âmin.",
    trinity13: "Ey her şeye kadir ve merhametli Allah, ki sadık kavminin Sana hakikî ve hamde lâyık hizmet etmesi yalnız Senin atiyendir: Sana yalvarırız, ihsan eyle ki, bu hayatta Sana öyle sadakatle hizmet edelim ki, nihayet semavî vaitlerine erişmekten geri kalmıyalım; Rabbimiz İsa Mesih'in liyakati vasıtasiyle. Âmin.",
    trinity14: "Ey her şeye kadir ve ebedî Allah, bize iman, ümit ve muhabbette artış ihsan eyle; ve vadettiğin şeye erişelim diye, emrettiğin şeyi sevmemizi sağla; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity15: "Ya Rab, Sana yalvarırız, kiliseni daimî rahmetinle muhafaza eyle; ve insanın zayıflığı Sensiz düşmekten başka bir şey yapamadığı için, yardımınla bizi daima zararlı olan her şeyden uzak tut ve kurtuluşumuz için faydalı olan her şeye götür; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity16: "Ya Rab, Sana yalvarırız, daimî şefkatin kiliseni temizlesin ve müdafaa etsin; ve Senin imdadın olmadan emniyette kalamıyacağı için, yardımın ve iyiliğinle onu daima muhafaza eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity17: "Ya Rab, Sana yalvarırız, inayetin daima önümüzden gitsin ve ardımızdan gelsin, ve bizi daima bütün iyi işlere vakfolunmuş kılsın; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity18: "Ya Rab, Sana yalvarırız, kavmine dünyanın, bedenin ve İblis'in iğvalarına karşı durmak ve pak yüreklerle ve fikirlerle yegâne Allah olan Senin ardınca gitmek için inayet ihsan eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity19: "Ey Allah, Sensiz Seni hoşnut edemiyeceğimiz için, rahmetinle ihsan eyle ki, Ruhulkudüs'ün her şeyde yüreklerimizi yöneltsin ve idare etsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity20: "Ey her şeye kadir ve pek merhametli Allah, Sana yalvarırız, bol iyiliğinle bizi bize zarar verebilecek her şeyden muhafaza eyle; ta ki, hem beden hem can ile hazır olarak, yapılmasını istediğin şeyleri neşe ile yerine getirelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity21: "Ey merhametli Rab, Sana yalvarırız, sadık kavmine af ve selâmet ihsan eyle; ta ki, bütün günahlarından temizlensinler ve Sana rahat bir gönülle hizmet etsinler; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity22: "Ya Rab, Sana yalvarırız, ev halkın olan kiliseni daimî takva içinde muhafaza eyle; ta ki, Senin himayenle bütün musibetlerden azade olsun ve isminin izzeti için iyi işlerle Sana hizmet etmeğe gönülden vakfolunsun; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity23: "Ey Allah, sığınağımız ve kuvvetimiz, ki bütün takvanın kaynağısın: Sana yalvarırız, kilisenin hulûslu dualarını işitmeğe hazır ol; ve ihsan eyle ki, iman ile dilediğimiz şeylere hakikaten erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    trinity24: "Ya Rab, Sana yalvarırız, kavmini suçlarından azat eyle; ta ki, bol iyiliğin sayesinde zayıflığımızla işlediğimiz günahların bağlarından hepimiz kurtulalım. Ey göklerdeki Baba, bunu mübarek Rabbimiz ve Kurtarıcımız İsa Mesih'in hatırı için ihsan eyle. Âmin.",
    trinity25: "Ya Rab, Sana yalvarırız, sadık kavminin iradelerini uyandır; ta ki, iyi işlerin meyvesini bol bol vererek Senden bol bol mükâfat alsınlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",

    andrew: "Ey her şeye kadir Allah, ki mukaddes resulün Andreas'a öyle bir inayet verdin ki, Oğlun İsa Mesih'in davetine hemen itaat etti ve hiç gecikmeden O'nun ardınca gitti: Hepimize ihsan eyle ki, Senin mukaddes kelâmınla davet olunan bizler, mukaddes emirlerini yerine getirmek için kendimizi derhal itaatle teslim edelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    thomas: "Ey her şeye kadir ve daima yaşıyan Allah, ki imanın daha ziyade tahkimi için mukaddes resulün Tomas'ın Oğlunun dirilişinden şüphe etmesine müsaade ettin: Bize ihsan eyle ki, Oğlun İsa Mesih'e öyle kâmil olarak ve hiç şüphesiz iman edelim ki, imanımız Senin nazarında asla kınanmasın. Ya Rab, bizi İsa Mesih vasıtasiyle işit; Seninle ve Ruhulkudüs'le beraber O'na şimdi ve ebediyen bütün hürmet ve izzet olsun. Âmin.",
    paul: "Ey Allah, ki mübarek resul Pavlus'un vâzı ile İncil'in nurunun bütün dünyada parlamasını sağladın: Sana yalvarırız, ihsan eyle ki, onun şaşılacak dönüşünü hatırlıyan bizler, onun öğrettiği mukaddes talime uyarak bunun için Sana şükranımızı izhar edelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    presentation: "Ey her şeye kadir ve daima yaşıyan Allah, azametine alçak gönüllülükle yalvarırız: Biricik Oğlun bugün bizim bedenimizin cevherinde mabette takdim olunduğu gibi, biz de pak ve temiz yüreklerle Sana takdim olunalım; Oğlun Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    matthias: "Ey her şeye kadir Allah, ki hain Yahuda'nın yerine sadık kulun Mattias'ı on iki resulden biri olmak üzere seçtin: İhsan eyle ki, kilisen sahte resullerden daima muhafaza olunarak sadık ve hakikî çobanlar tarafından düzenlensin ve idare olunsun; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    annunciation: "Ya Rab, Sana yalvarırız, yüreklerimize inayetini dök; ta ki, Oğlun İsa Mesih'in beden alışını bir meleğin haberi ile bildiğimiz gibi, O'nun haçı ve elemleri ile dirilişinin izzetine eriştirilelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    mark: "Ey her şeye kadir Allah, ki mukaddes kiliseni İncil yazarın Markos'un semavî talimi ile eğittin: Bize inayet ihsan eyle ki, her boş talimin rüzgârıyla sürüklenen çocuklar gibi olmıyalım, ancak Senin mukaddes İncil'inin hakikatinde sabit kalalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    philipJames: "Ey her şeye kadir Allah, ki Seni hakikaten bilmek ebedî hayattır: Bize ihsan eyle ki, Oğlun İsa Mesih'in yol, hakikat ve hayat olduğunu kâmil olarak bilelim; ta ki, mukaddes resullerin Filipus'un ve Yakub'un izlerine uyarak ebedî hayata götüren yolda sebatla yürüyelim; Oğlun Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    barnabas: "Ya Rab, her şeye kadir Allah, ki mukaddes resulün Barnaba'yı Ruhulkudüs'ün eşsiz atiyeleri ile donattın: Sana yalvarırız, bizi türlü türlü atiyelerinden mahrum bırakma, ne de onları daima Senin şerefin ve izzetin için kullanmak inayetinden; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    johnBaptist: "Ey her şeye kadir Allah, ki Senin tedbirinle kulun Vaftizci Yahya şaşılacak surette doğdu ve tövbeyi vâzederek Oğlun Kurtarıcımızın yolunu hazırlamak için gönderildi: Onun talimine ve mukaddes hayatına öyle uymamızı sağla ki, onun vâzına göre hakikaten tövbe edelim; ve onun misaliyle daima hakikati söyliyelim, kötülüğü cesaretle azarlıyalım ve hakikat uğrunda sabırla elem çekelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    peter: "Ey her şeye kadir Allah, ki Oğlun İsa Mesih vasıtasiyle resulün Petrus'a birçok üstün atiyeler verdin ve ona sürünü gayretle gütmesini emrettin: Sana yalvarırız, bütün Episkoposların ve Çobanların Senin mukaddes kelâmını gayretle vâzetmelerini ve kavmin de ona itaatle uymasını sağla; ta ki, ebedî izzetin tacını alsınlar; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    james: "Ey merhametli Allah, ihsan eyle ki, mukaddes resulün Yakub babasını ve sahip olduğu her şeyi bırakarak Oğlun İsa Mesih'in davetine hemen itaat edip O'nun ardınca gittiği gibi, biz de bütün dünyevî ve cismanî heveslerden vazgeçerek mukaddes emirlerine uymağa daima hazır olalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    bartholomew: "Ey her şeye kadir ve ebedî Allah, ki resulün Bartalmay'a kelâmına hakikaten iman etmek ve onu vâzetmek inayetini verdin: Sana yalvarırız, kilisene ihsan eyle ki, onun iman ettiği kelâmı sevsin, ve onu hem vâzetsin hem kabul etsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    matthew: "Ey her şeye kadir Allah, ki mübarek Oğlun vasıtasiyle Matta'yı vergi masasından resul ve İncil yazarı olmak üzere davet ettin: Bize inayet ihsan eyle ki, bütün tamahkâr arzulardan ve zenginliğe karşı olan ölçüsüz sevgiden vazgeçelim ve Oğlun İsa Mesih'in ardınca gidelim; O ki Seninle ve Ruhulkudüs'le beraber bir Allah olarak ebedlerden ebedlere yaşar ve saltanat sürer. Âmin.",
    michael: "Ey ebedî Allah, ki meleklerin ve insanların hizmetlerini şaşılacak bir nizam içinde tayin ve tesis ettin: Rahmetinle ihsan eyle ki, mukaddes meleklerin gökte Sana daima hizmet ettikleri gibi, Senin tayininle yeryüzünde de bize imdat etsinler ve bizi müdafaa etsinler; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    luke: "Ey her şeye kadir Allah, ki övgüsü İncil'de olan tabip Luka'yı İncil yazarı ve canların tabibi olmak üzere davet ettin: Onun vasıtasiyle verilen talimin şifalı ilâçları ile canlarımızın bütün hastalıkları iyileşsin; Oğlun Rabbimiz İsa Mesih'in liyakati vasıtasiyle. Âmin.",
    simonJude: "Ey her şeye kadir Allah, ki kiliseni resullerin ve peygamberlerin temeli üzerine bina ettin, ve köşe başı taşı İsa Mesih'in kendisidir: Bize ihsan eyle ki, onların talimi ile ruh birliği içinde öyle birleşelim ki, Senin makbul tutacağın mukaddes bir mabet olalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    allSaints: "Ey her şeye kadir Allah, ki seçtiklerini Oğlun Rabbimiz Mesih'in sırrî bedeninde bir şirket ve birlik içinde birbirine bağladın: Bize inayet ihsan eyle ki, mübarek mukaddeslerine bütün faziletli ve takvalı yaşayışta öyle uyalım ki, Seni riyasızca sevenler için hazırladığın tarifsiz sevinçlere erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin."
  },

  noonday: {
    collects: [
      "Ey göklerdeki Baba, Ruhulkudüs'ünü yüreklerimize gönder; ta ki, bizi iradene göre yürütsün ve idare etsin, bütün sıkıntılarımızda bizi teselli etsin, her türlü dalâletten muhafaza etsin ve bizi bütün hakikate götürsün; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      "Ey mübarek Kurtarıcı, ki bu saatte sevgi dolu kollarını açarak haç üzerinde asılı durdun: İhsan eyle ki, yeryüzünün bütün kavimleri Sana baksınlar ve kurtulsunlar; şefkatli rahmetlerinin hatırı için. Âmin.",
      "Ey her şeye kadir Kurtarıcı, ki öğle vaktinde kulun Pavlus'u milletlere resul olmak için davet ettin: Sana yalvarırız, dünyayı izzetinin parlaklığı ile aydınlat; ta ki, bütün milletler gelip Sana secde etsinler; zira Sen ebedlerden ebedlere yaşar ve saltanat sürersin. Âmin.",
      "Ya Rab İsa Mesih, ki resullerine: “Size selâmet bırakıyorum, kendi selâmetimi size veriyorum,” dedin: Bizim günahlarımıza değil, kilisenin imanına bak; ve bize o semavî Şehrin selâmetini ve birliğini ihsan eyle; orada Baba ve Ruhulkudüs ile beraber şimdi ve ebediyen yaşar ve saltanat sürersin. Âmin."
    ]
  },

  compline: {
    opening: "Her şeye kadir Rab bize rahat bir gece ve selametli bir son ihsan eylesin. Âmin.",
    help: ["Yardımımız Rab'bin ismindedir;", "Göğü ve yeri yaratanın."],
    confessionInvite: "Günahlarımızı Allah'a itiraf edelim.",
    confession: "Ey her şeye kadir Allah, göklerdeki Babamız: Kendi kusurumuzla fikirde, dilde; yaptığımız ve yapmadığımız şeylerde Sana karşı günah ettik. Oğlun Rabbimiz İsa Mesih'in hatırı için bütün suçlarımızı bağışla; ve ihsan eyle ki, isminin izzeti için Sana hayatın yeniliği içinde hizmet edelim. Âmin.",
    absolution: "Her şeye kadir Allah bize bütün günahlarımızın affını, Ruhulkudüs'ün inayetini ve tesellisini ihsan eylesin. Âmin.",
    responsory: [
      ["Ya Rab, ruhumu Senin ellerine emanet ederim;", "Çünkü beni kurtardın, ya Rab, ey hakikat Allah'ı."],
      ["Ya Rab, bizi göz bebeğin gibi koru;", "Kanatlarının gölgesinde bizi sakla."]
    ],
    collects: [
      "Ya Rab, Sana yalvarırız, karanlığımızı aydınlat; ve büyük rahmetinle bizi bu gecenin bütün tehlikelerinden ve belâlarından muhafaza eyle; biricik Oğlun Kurtarıcımız İsa Mesih'in sevgisi hatırı için. Âmin.",
      "Ey merhametli Allah, yanımızda bulun ve bu gecenin saatleri boyunca bizi muhafaza eyle; ta ki, bu hayatın değişmeleri ve tesadüfleri ile yorulan bizler Senin ebedî değişmezliğinde rahat bulalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      "Ya Rab, semavî tahtından aşağı bak ve bu geceyi semavî parlaklığınla aydınlat; ta ki, kavmin gündüz olduğu gibi gece de Senin mukaddes ismini tazim etsin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      "Ya Rab, bu yeri ziyaret eyle ve düşmanın bütün tuzaklarını ondan uzaklaştır; mukaddes meleklerin bizi selâmet içinde muhafaza etmek için aramızda otursunlar, ve Senin bereketin daima üzerimizde olsun; Rabbimiz İsa Mesih vasıtasiyle. Âmin."
    ],
    saturday: "Ey Allah, Oğlun İsa Mesih'i dirilişinin nuru ile bize izhar ettiğin için Sana şükrederiz: İhsan eyle ki, bu günün sonunda Senin izzetini terennüm ederken, sabahleyin fısıh sırrını kutladığımızda sevincimiz taşsın; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
    prayers: [
      "Ey aziz Rab, bu gece çalışanlarla, nöbet bekliyenlerle ve ağlıyanlarla beraber uyanık bulun; ve uyuyanları korumak için meleklerine emret. Ya Rab Mesih, hastalara bak; yorgunlara rahat ver, ölmekte olanları takdis eyle, ıztırap çekenleri teskin eyle, dertlilere merhamet eyle, sevinçlileri himaye eyle; ve bütün bunları sevgin hatırı için yap. Âmin.",
      "Ey Allah, şaşmaz inayetin içinde yaşadığımız dünyayı ve sürdüğümüz hayatı ayakta tutarsın: Başkaları uyurken çalışanları gece ve gündüz gözet; ve ihsan eyle ki, müşterek hayatımızın birbirimizin emeğine bağlı olduğunu asla unutmıyalım; Rabbimiz İsa Mesih vasıtasiyle. Âmin."
    ],
    antiphon: "Ya Rab, uyanık iken bize yol göster, uyurken bizi muhafaza eyle; ta ki, uyanık iken Mesih ile beraber uyanık duralım ve uyurken selâmetle istirahat edelim.",
    blessing: "Her şeye kadir ve merhametli Rab, Baba, Oğul ve Ruhulkudüs, bizi takdis etsin ve muhafaza eylesin. Âmin."
  }
  ,
  /* ÖZEL DUALAR VE İBADETLER — traditional forms. Sources: 1662 BCP (The Litany; The Order for the Burial of the Dead;
   * the Psalter's 30-day course) and, where 1662 has no such service, the public-domain 1979 BCP in its traditional-language
   * forms (Burial, Rite I; Daily Devotions for Individuals and Families), medieval devotions (Angelus, Regina Caeli,
   * "Adoramus te"), ancient prayers (Trisagion, Jesus Prayer) and our own short prayers for the scriptural Stations.
   * In the Litany the petitions for the Sovereign and royal family are rendered, as in the daily suffrages, for "those who rule us".
   * Scripture itself is linked, never reproduced. {N} = the name typed for "Vefat edenler için dua". */
  devotions: {
    title: "Özel Dualar ve İbadetler",
    sub: "Litani, Mezmurlar, Haç Yolu, Angelus, Tesbih ve daha fazlası",
    names: { litany: "Litani", psalter: "Mezmurlar Takvimi", departed: "Vefat Edenler İçin Dua", stations: "Haç Yolu",
      angelus: "Angelus (Rab'bin Meleği)", reginaCaeli: "Regina Caeli (Semanın Melikesi)", rosary: "Anglikan Tesbihi", family: "Aile ve Ferdî Dualar" },
    hints: { litany: "1662 Umumî Dua Kitabı", psalter: "Ayın gününe göre sabah ve akşam", departed: "Vefat edenleri anmak için", stations: "Mukaddes Yazılar'a göre 14 durak",
      angelus: "Sabah, öğle ve akşam", reginaCaeli: "Paskalya mevsiminde", rosary: "Dua boncuklarıyla", family: "Dört kısa dua" },
    when: { litany: "1662 Dua Kitabı'na göre pazar, çarşamba ve cuma günleri sabah duasından sonra okunur.", stations: "Bilhassa Büyük Oruç'un cuma günleri okunur.",
      angelus: "An'aneye göre sabah 6'da, öğlen 12'de ve akşam 6'da okunur." },
    marian: "Meryem'e niyaz bölümlerini göster",
    nameLabel: "Kimin için dua ediyorsunuz?", namePlaceholder: "İsim (isteğe bağlı)",
    form1979: "1979 biçimini kullan (vefat edenler için dualarla)",

    litany: {
      rubric: "Pazar, çarşamba ve cuma günleri ve kilisenin emrettiği diğer vakitlerde, sabah duasından sonra okunur veya terennüm edilir.",
      invocations: [
        ["Ey semavî Baba Allah,", "Biz biçare günahkârlara merhamet eyle."],
        ["Ey dünyanın Kurtarıcısı Oğul Allah,", "Biz biçare günahkârlara merhamet eyle."],
        ["Ey Baba'dan ve Oğul'dan sudur eden Ruhulkudüs Allah,", "Biz biçare günahkârlara merhamet eyle."],
        ["Ey mukaddes, mübarek ve izzetli Teslis, üç Şahıs ve bir Allah,", "Biz biçare günahkârlara merhamet eyle."]
      ],
      spare: ["Ya Rab, suçlarımızı ve atalarımızın suçlarını hatırlama; günahlarımızın intikamını alma. Bizi esirge, ey iyi Rab; en kıymetli kanınla kurtardığın kavmini esirge ve bize ebediyen gazap etme.", "Ey salih Rab, bizi esirge."],
      deliver: "Ey salih Rab, bizi kurtar.",
      deprecations: [
        "Her kötülükten ve fenalıktan; günahtan; iblisin hilelerinden ve hücumlarından; Senin gazabından ve ebedî helâkten,",
        "Yüreğin her körlüğünden; kibirden, boş izzet arzusundan ve riyakârlıktan; hasetten, nefretten, kinden ve her türlü muhabbetsizlikten,",
        "Zinadan ve diğer bütün ölümcül günahlardan; dünyanın, cesedin ve iblisin bütün aldatmalarından,",
        "Şimşekten ve fırtınadan; vebadan, salgından ve kıtlıktan; muharebeden, katilden ve ansızın gelen ölümden,",
        "Her türlü fesattan, gizli fitneden ve isyandan; her türlü yalan doktrinden, sapkınlıktan ve ayrılıktan; yüreğin katılığından, Senin kelâmını ve emrini hor görmekten,"
      ],
      obsecrations: [
        "Mukaddes beden alışının sırrı hürmetine; mukaddes doğuşun ve sünnetin hürmetine; vaftizin, orucun ve imtihan edilişin hürmetine,",
        "Çektiğin ıztırap ve kanlı terin hürmetine; haçın ve elemlerin hürmetine; kıymetli ölümün ve defnedilişin hürmetine; izzetli dirilişin ve semaya yükselişin hürmetine; ve Ruhulkudüs'ün gelişi hürmetine,",
        "Bütün sıkıntı vakitlerimizde; bütün bolluk vakitlerimizde; ölüm saatinde ve hüküm gününde,"
      ],
      hear: "Sana yalvarırız, bizi işit, ey salih Rab.",
      intercessions: [
        "Biz günahkârlar Sana yalvarırız, ey Rab Allah, bizi işit: Mukaddes umumî Kiliseni doğru yolda idare ve sevk eylemen için;",
        "Bizi idare edenleri Seni hakikatle ibadet etmekte, doğrulukta ve hayat temizliğinde muhafaza edip kuvvetlendirmen; yüreklerini Senin imanında, korkunda ve muhabbetinde idare eylemen için;",
        "Bütün episkoposları, rahipleri ve diyakonları kelâmının hakikî bilgisi ve anlayışı ile aydınlatman; ta ki, hem vaazlarıyla hem de yaşayışlarıyla onu ilân edip gereği gibi göstersinler, bunun için;",
        "Devlet adamlarına ve bütün yöneticilere inayet, hikmet ve anlayış ihsan eylemen için;",
        "Hâkimleri takdis edip muhafaza eylemen; onlara adaleti yerine getirmek ve hakikati korumak için inayet vermen için;",
        "Bütün kavmini takdis edip muhafaza eylemen için;",
        "Bütün milletlere birlik, selâmet ve ahenk ihsan eylemen için;",
        "Bize Seni sevecek ve Senden korkacak, emirlerine göre gayretle yaşıyacak bir yürek vermen için;",
        "Bütün kavmine, kelâmını hilimle işitmek, onu temiz bir muhabbetle kabul etmek ve Ruh'un meyvelerini yetiştirmek için artan bir inayet ihsan eylemen için;",
        "Yoldan sapanları ve aldatılmış olanların hepsini hakikat yoluna getirmen için;",
        "Ayakta duranları kuvvetlendirmen; yüreği zayıf olanları teselli edip onlara yardım etmen; düşenleri kaldırman; ve nihayet Şeytan'ı ayaklarımızın altında ezmen için;",
        "Tehlikede, ihtiyaçta ve sıkıntıda olanların hepsine imdat edip yardım etmen ve onları teselli eylemen için;",
        "Karada, denizde ve havada yolculuk edenlerin hepsini, doğum yapan bütün kadınları, bütün hastaları ve küçük çocukları muhafaza eylemen; bütün mahpuslara ve esirlere merhamet göstermen için;",
        "Babasız çocukları, dulları ve bütün kimsesizleri ve mazlumları müdafaa edip onlara bakman için;",
        "Bütün insanlara merhamet eylemen için;",
        "Düşmanlarımızı, bize zulmedenleri ve bize iftira edenleri affedip yüreklerini döndürmen için;",
        "Yerin güzel mahsullerini bize verip korumanı, ta ki, vaktinde onlardan faydalanalım, bunun için;",
        "Bize hakikî tövbe vermen; bütün günahlarımızı, ihmallerimizi ve cehaletlerimizi bağışlaman; ve mukaddes kelâmına göre hayatımızı ıslah etmek için bizi Ruhulkudüs'ünün inayeti ile donatman için;"
      ],
      sonOfGod: ["Ey Allah'ın Oğlu, Sana yalvarırız, bizi işit.", "Ey Allah'ın Oğlu, Sana yalvarırız, bizi işit."],
      lamb: [["Ey dünyanın günahlarını kaldıran Allah Kuzusu,", "Bize selâmetini ihsan eyle."], ["Ey dünyanın günahlarını kaldıran Allah Kuzusu,", "Bize merhamet eyle."]],
      christHear: ["Ey Mesih, bizi işit.", "Ey Mesih, bizi işit."],
      deal: ["Ya Rab, bize günahlarımıza göre muamele etme,", "Ve fesatlarımıza göre karşılık verme."],
      supplication: "Ey merhametli Baba Allah, ki pişman bir yüreğin iniltisini ve kederli olanların arzusunu hor görmezsin: Bütün sıkıntılarımızda ve felâketlerimizde, bizi ne zaman ezseler, huzurunda ettiğimiz dualara merhametle yardım eyle; ve bizi inayetle işit; ta ki, iblisin veya insanın hilesi ve kurnazlığı ile bize karşı tertiplenen kötülükler boşa çıksın ve Senin iyiliğinin inayeti ile dağıtılsın; öyle ki, biz kulların hiçbir zulümden zarar görmeden mukaddes Kilisende daima Sana şükredelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      arise1: ["Ya Rab, kalk, bize yardım et,", "Ve ismin uğruna bizi kurtar."],
      heard: "Ey Allah, kulaklarımızla işittik; atalarımız bize onların günlerinde ve onlardan önceki eski zamanlarda yaptığın büyük işleri anlattılar.",
      arise2: ["Ya Rab, kalk, bize yardım et,", "Ve izzetin uğruna bizi kurtar."],
      versicles: [
        ["Ey Mesih, düşmanlarımızdan bizi müdafaa eyle.", "Sıkıntılarımıza inayetle bak."],
        ["Yüreklerimizin kederlerine şefkatle nazar eyle.", "Kavminin günahlarını merhametle affeyle."],
        ["Dualarımızı lütufla ve merhametle işit.", "Ey Davud'un Oğlu, bize merhamet eyle."],
        ["Şimdi de, daima da bizi işitmeyi lütfeyle, Ey Mesih.", "Ey Mesih, bizi lütufla işit; ya Rab Mesih, bizi lütufla işit."]
      ],
      mercy: ["Ya Rab, rahmetin üzerimizde görünsün,", "Zira Sana güveniyoruz."],
      infirmities: "Ey Baba, Sana alçak gönüllülükle yalvarırız, zaafımıza merhametle bak; isminin izzeti için, hakkıyla müstahak olduğumuz bütün kötülükleri bizden uzaklaştır; ve ihsan eyle ki, bütün sıkıntılarımızda bütün güvenimizi ve itimadımızı Senin rahmetine bağlıyalım ve Senin şeref ve izzetin için daima mukaddeslikte ve hayat temizliğinde Sana kulluk edelim; tek Aracımız ve Şefaatçimiz Rabbimiz İsa Mesih vasıtasiyle. Âmin."
    },

    departed: {
      rubric: "Bu dua, vefat eden bir kardeşimizin ardından veya vefat yıldönümünde, evde veya kilisede okunabilir. İsim yazılmazsa “kardeşimiz” denir.",
      sentencesTitle: "Mukaddes Yazılar'dan Ayetler",
      sentences: [
        "Diriliş ve hayat Ben'im, diyor Rab; Bana iman eden ölse de yaşıyacaktır; ve yaşıyan ve Bana iman eden herkes ebediyen ölmiyecektir.",
        "Biliyorum ki, Halâskârım hayattadır ve son günde yeryüzünde duracaktır; derim böyle yok edildikten sonra, cesedimden Allah'ı göreceğim; O'nu kendim göreceğim ve gözlerim, yabancı olarak değil, O'nu görecektir.",
        "Dünyaya hiçbir şey getirmedik ve ondan hiçbir şey götüremiyeceğimiz muhakkaktır. Rab verdi ve Rab aldı; Rab'bin ismi mübarek olsun."
      ],
      anthem: "Kadından doğan insanın ömrü kısadır ve sıkıntı ile doludur. Çiçek gibi açar ve biçilir; gölge gibi kaçar ve bir hal üzere durmaz. Hayatın ortasında ölüm içindeyiz: Ya Rab, Senden başka kimden imdat isteyelim? Halbuki günahlarımız yüzünden haklı olarak bize gücendin. Fakat, ey çok mukaddes Rab Allah, ey çok kudretli Rab, ey mukaddes ve çok merhametli Kurtarıcı, bizi ebedî ölümün acı elemlerine teslim etme. Ya Rab, yüreklerimizin sırlarını Sen bilirsin; merhametli kulaklarını duamıza kapama; ve bizi esirge, ey çok mukaddes Rab, ey çok kudretli Allah, ey mukaddes ve merhametli Kurtarıcı, ey ebedî ve en lâyık Hâkim; son saatimizde hiçbir ölüm acısı yüzünden Senden düşmemize müsaade etme.",
      voice: "Gökten bir ses işittim, bana şöyle diyordu: Yaz: Bundan sonra Rab'de ölen ölülere ne mutlu! Evet, diyor Ruh, zira emeklerinden rahat bulacaklar.",
      psalms: ["39", "90"],
      reading: "1 Cor 15:20-58",
      thanks: "Ey her şeye kadir Allah, ki Rab'de buradan göçenlerin ruhları Seninle yaşar ve imanlıların canları cesedin yükünden kurtulduktan sonra sevinç ve saadet içinde Seninledir: Kardeşimiz {N} bu günahkâr dünyanın sefaletinden Senin lütfunla kurtarıldığı için Sana yürekten şükrederiz; ve Senden niyaz ederiz ki, lütufkâr iyiliğinle, seçtiklerinin sayısını tezelden tamamlayıp melekûtunu çabuklaştırasın; ta ki, mukaddes isminin hakikî imanı içinde vefat edenlerin hepsiyle beraber biz de ebedî ve daimî izzetinde hem bedence hem ruhça tam kemale ve saadete erişelim; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      collect: "Ey merhametli Allah, diriliş ve hayat olan Rabbimiz İsa Mesih'in Babası; ki O'na iman eden ölse de yaşıyacak ve yaşıyıp O'na iman eden ebediyen ölmiyecektir; ve O, mukaddes Resulü Pavlus vasıtasiyle O'nda uyuyanlar için ümitsiz insanlar gibi kederlenmememizi bize öğretti: Ey Baba, Senden hilimle niyaz ederiz, bizi günahın ölümünden doğruluğun hayatına kaldır; ta ki, bu hayattan göçtüğümüz zaman, bu kardeşimizin de dinlendiğini ümit ettiğimiz gibi, O'nda dinlenelim; ve son gündeki umumî dirilişte Senin nazarında makbul bulunalım ve sevgili Oğlunun o zaman Seni seven ve Senden korkan herkese: Gelin, ey Babamın mübarekleri, dünyanın kuruluşundan beri sizin için hazırlanmış olan melekûtu miras alın, diyerek bildireceği bereketi alalım. Ey merhametli Baba, bunu Aracımız ve Kurtarıcımız İsa Mesih vasıtasiyle ihsan eyle. Âmin.",
      rite1: {
        anthems: [
          "Diriliş ve hayat Ben'im, diyor Rab; Bana iman eden ölse de yaşıyacaktır; ve yaşıyan ve Bana iman eden herkes ebediyen ölmiyecektir.",
          "Biliyorum ki, Halâskârım hayattadır ve son günde yeryüzünde duracaktır; ve bu beden yok edilse bile Allah'ı göreceğim; O'nu kendim göreceğim ve gözlerim, yabancı olarak değil, O'nu görecektir.",
          "Zira hiçbirimiz kendisi için yaşamaz ve hiçbir kimse kendisi için ölmez. Eğer yaşarsak Rab için yaşarız; ve eğer ölürsek Rab için ölürüz. Şu halde, yaşasak da ölsek de Rab'beniz.",
          "Rab'de ölen ölülere ne mutlu; evet, diyor Ruh, zira emeklerinden rahat bulacaklar."
        ],
        collect: "Ey merhametleri sayılamıyan Allah: Kulun {N} için ettiğimiz duaları kabul eyle ve ona mukaddeslerinin cemaatinde nur ve sevinç diyarına giriş ihsan eyle; Seninle ve Ruhulkudüs ile beraber şimdi ve daima bir Allah olarak yaşıyan ve saltanat süren Oğlun Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
        psalms: ["23", "90", "130"],
        readings: ["1 Cor 15:20-26, 35-38, 42-44, 53-58", "John 11:21-27"],
        creedIntro: "Vaftizde verilen ebedî hayat güvencesi içinde imanımızı ikrar edelim:",
        prayers: [
          "Ya Rab, kavmine gösterdiğin lütfa göre kulun {N} için ettiğimiz niyazı işit ve onu hatırla; ve ihsan eyle ki, Senin bilginde ve muhabbetinde artarak, semavî melekûtunda kâmil hizmet hayatında kuvvetten kuvvete ilerlesin; Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
          "Ya Rab, sadık kavmine bütün günahlarının affını ve Senin selâmetini ihsan eyle; ta ki, bütün kusurlarından temizlenip sükûnet içinde Sana kulluk etsinler; Rabbimiz İsa Mesih vasıtasiyle. Âmin."
        ],
        rest: "Ey Mesih, kulunu mukaddeslerinle beraber, elemin ve kederin, iç çekişin olmadığı, ancak ebedî hayatın olduğu yerde rahat ettir.",
        eternal: ["Ya Rab, ona ebedî rahat ihsan eyle;", "Ve daimî nur onun üzerine parlasın."],
        final: "Onun ruhu ve vefat edenlerin hepsinin ruhları Allah'ın rahmeti ile selâmet içinde rahat bulsun. Âmin."
      }
    },

    stations: {
      rubric: "Haç Yolu, Rabbimiz İsa Mesih'in Getsemani'den kabre kadar yolunu Mukaddes Yazılar ile takip eder. Her durakta okuma yapılır, kısa bir sükûttan sonra dua edilir. Kilisede durak tasvirlerinin önünde dolaşılarak, evde ise oturarak okunabilir.",
      openingTitle: "Başlangıç Duası",
      adore: ["Ey Mesih, Sana secde eder ve Seni takdis ederiz,", "Zira mukaddes haçınla dünyayı kurtardın."],
      mercy: ["Ya Rab İsa, bize merhamet eyle.", "Bize merhamet eyle."],
      stationWord: "Durak",
      list: [
        { title: "İsa Getsemani Bahçesi'nde", ref: "Matt 26:36-41", prayer: "Ya Rab İsa, ki kendini Babanın iradesine teslim ettin: İmtihan saatinde uyanık durmamızı ve “Benim değil, Senin iraden olsun” diyebilmemizi ihsan eyle. Âmin." },
        { title: "İsa ele verilir ve tutulur", ref: "Mark 14:43-46", prayer: "Ya Rab İsa, ki bir dostun öpüşü ile ele verildin: Seni hiçbir zaman sözle veya işle ele vermiyelim; ihanete uğrayanları teselli eyle. Âmin." },
        { title: "İsa Meclis'te muhakeme edilir", ref: "Luke 22:66-71", prayer: "Ya Rab İsa, ki hakikati söylediğin için mahkûm edildin: Bize hakikati cesaretle ve muhabbetle söylemek kuvvetini ver; haksız yere muhakeme edilenlerin yanında ol. Âmin." },
        { title: "Petrus İsa'yı inkâr eder", ref: "Matt 26:69-75", prayer: "Ya Rab İsa, ki inkâr eden Petrus'a muhabbetle baktın: Korktuğumuz ve Seni inkâr ettiğimiz vakitlerde de bize nazar eyle ve bizi tövbeye çağır. Âmin." },
        { title: "İsa Pilatus tarafından muhakeme edilir", ref: "Mark 15:1-5, 15", prayer: "Ya Rab İsa, ki sükût ile hâkimlerinin önünde durdun: Hükmedenlere adaleti, bize de doğruluk uğruna eziyet çekenleri unutmamayı öğret. Âmin." },
        { title: "İsa kamçılanır ve dikenlerle taçlandırılır", ref: "John 19:1-3", prayer: "Ya Rab İsa, ki alay edildin ve dövüldün: İşkence görenlerin, tahkir edilenlerin ve hor görülenlerin yanında ol; bizi de onlara merhametle yaklaştır. Âmin." },
        { title: "İsa haçını yüklenir", ref: "John 19:6, 15-17", prayer: "Ya Rab İsa, ki haçını omzuna aldın: Her gün kendi haçımızı yüklenip Senin ardınca gelmemiz için bize kuvvet ihsan eyle. Âmin." },
        { title: "Kireneli Simun İsa'ya yardım eder", ref: "Mark 15:21", prayer: "Ya Rab İsa, ki yükünü bir yabancı paylaştı: Başkalarının yükünü taşımağa istekli olalım ve yolda karşılaştığımız her insanda Seni görelim. Âmin." },
        { title: "İsa Yeruşalim kadınları ile karşılaşır", ref: "Luke 23:27-31", prayer: "Ya Rab İsa, ki kendi elemin ortasında başkaları için kaygılandın: Yas tutanları teselli eyle ve gözyaşlarımızı hakikî tövbeye çevir. Âmin." },
        { title: "İsa haça gerilir", ref: "Luke 23:33-34", prayer: "Ya Rab İsa, ki haç üzerinde Seni gerenler için dua ettin: Bize de affetmeyi öğret; ta ki, bize kötülük edenler için dua edebilelim. Âmin." },
        { title: "İsa tövbe eden haydutlara melekûtunu vadeder", ref: "Luke 23:39-43", prayer: "Ya Rab İsa, ki son anında Sana dönen haydutlara cenneti vadettin: Melekûtuna geldiğin zaman bizi de hatırla. Âmin." },
        { title: "İsa Anasına ve sevdiği şakirde seslenir", ref: "John 19:25-27", prayer: "Ya Rab İsa, ki haçın dibinde Anana şakirdini, şakirdine Ananı emanet ettin: Kiliseni bir aile kıl; ta ki, yalnızlara, yaşlılara ve muhtaç olanlara sahip çıkalım. Âmin." },
        { title: "İsa haç üzerinde ölür", ref: "Luke 23:44-46", prayer: "Ya Rab İsa, ki ruhunu Babanın ellerine teslim ettin: Ölüm saatimizde biz de kendimizi itimatla Senin ellerine bırakalım. Âmin." },
        { title: "İsa kabre konur", ref: "Matt 27:57-60", prayer: "Ya Rab İsa, ki cesedin kabirde yattı ve Sebt gününde rahat etti: Bizi de hayatta ve ölümde Seninle beraber gömülüp Seninle beraber dirilmeğe hazırla. Âmin." }
      ],
      closingTitle: "Bitiş Duası",
      closing: "Ey her şeye kadir Allah, ki çok sevgili Oğlun sevince kavuşmadan önce elem çekti ve haça gerilmeden önce izzetine girmedi: Merhametle ihsan eyle ki, haç yolunda yürüyen bizler bu yolu hayat ve selâmet yolundan başka bir yol olarak bulmıyalım; Oğlun Rabbimiz İsa Mesih vasıtasiyle. Âmin.",
      trisagion: ["Mukaddes,", "Mukaddes ve Kudretli,", "Mukaddes ve Ölümsüz Allah,", "bize merhamet eyle."]
    },

    angelus: {
      rubric: "Angelus, Rab'bin beden alışını anan eski bir duadır. An'aneye göre kilise çanı çalınırken sabah, öğle ve akşam okunur. Paskalya mevsiminde yerine Regina Caeli okunur.",
      v1: ["Rab'bin meleği Meryem'e müjde getirdi,", "Ve Meryem Ruhulkudüs'ten gebe kaldı."],
      v2: ["İşte, Rab'bin hizmetkârı,", "Bana senin sözüne göre olsun."],
      v3: ["Ve Kelâm beden oldu,", "Ve aramızda sakin oldu."],
      v4: ["Ey Allah'ın mukaddes Validesi, bizim için şefaat eyle,", "Ta ki, Mesih'in vaitlerine lâyık olalım."],
      hail: "Selâm sana, ey lütufla dolu Meryem, Rab seninledir; kadınlar arasında mübareksin ve rahminin meyvesi İsa da mübarektir.",
      hailMarian: "Mukaddes Meryem, Validetullah, biz günahkârlar için şimdi ve ölüm vaktimizde şefaat eyle. Âmin.",
      v4alt: ["Ya Rab, duamızı işit;", "Ve feryadımız Sana erişsin."]
    },
    reginaCaeli: {
      rubric: "Paskalya'dan Pentekost'a kadar Angelus yerine okunur.",
      lines: ["Ey semanın melikesi, sevin, hallelûya!", "Zira taşımağa lâyık görüldüğün O, hallelûya,", "dediği gibi dirildi, hallelûya!", "Bizim için Allah'a dua eyle, hallelûya!"],
      v: ["Sevin ve şad ol, ey Bakire Meryem, hallelûya!", "Zira Rab hakikaten dirildi, hallelûya!"]
    },

    rosary: {
      intro: "Anglikan tesbihi, 1980'lerde Amerika'daki Episkopal Kilise'de ortaya çıkan, 33 boncuktan ibaret bir dua vasıtasıdır. Boncuklar dua ederken dikkati toplar ve duaya bir ahenk verir. Bir takım seçin, sonra “İleri” düğmesiyle veya tesbihe dokunarak boncuktan boncuğa geçin. Tesbih çoğunlukla üç defa çevrilir.",
      partsTitle: "Tesbihin Kısımları",
      parts: {
        cross: "Haç: Başlangıç ve bitiş duası.",
        invitatory: "Davet boncuğu: Haçın üstündeki boncuk; duaya davet.",
        cruciform: "Haç boncukları: Halkayı dörde bölen dört büyük boncuk; dünyanın dört yanını ve haçı hatırlatır.",
        week: "Hafta boncukları: Her biri yedi boncuktan ibaret dört takım; yaratılışın yedi gününü ve mukaddes haftayı hatırlatır."
      },
      how: ["Haçı tutun ve haç duasını okuyun.", "Davet boncuğuna geçin.", "İlk haç boncuğunda o boncuğun duasını okuyun.", "Yedi hafta boncuğunda, her boncukta bir defa hafta duasını okuyun.", "Dört takım bitince davet boncuğuna dönün; üç turdan sonra haç ile bitirin."],
      sets: {
        jesus: { name: "İsa Duası", cross: "Baba, Oğul ve Ruhulkudüs'ün ismiyle. Âmin.", invitatory: "Ey Allah, bizi kurtarmağa yetiş; ya Rab, imdadımıza koş. Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin.",
          cruciform: "Mukaddes, Mukaddes ve Kudretli, Mukaddes ve Ölümsüz Allah, bize merhamet eyle.", week: "Allah'ın Oğlu Rab İsa Mesih, ben günahkâra merhamet eyle." },
        trisagion: { name: "Trisagion", cross: "Baba, Oğul ve Ruhulkudüs'ün ismiyle. Âmin.", invitatory: "Ya Rab, dudaklarımızı aç; ve ağzımız Senin hamdini bildirecektir.",
          cruciform: "Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin.", week: "Mukaddes, Mukaddes ve Kudretli, Mukaddes ve Ölümsüz Allah, bize merhamet eyle." },
        psalms: { name: "Mezmur Niyazları", cross: "Baba, Oğul ve Ruhulkudüs'ün ismiyle. Âmin.", invitatory: "Ya Rab, dudaklarımızı aç; ve ağzımız Senin hamdini bildirecektir.",
          cruciform: "Ey Allah, içimizdeki yüreği temizle; ve Ruhulkudüs'ünü bizden alma.",
          weekList: ["Ya Rab, bize rahmetini göster; ve kurtuluşunu bize ihsan eyle.", "Ya Rab, bizi idare edenleri koru; ve Sana yalvardığımız zaman bizi merhametle işit.", "Hizmetçilerini doğruluk ile giydir; ve seçtiğin kavmi sevindir.",
            "Ya Rab, kavmini kurtar; ve mirasını takdis eyle.", "Ya Rab, günlerimizde selâmet ihsan eyle; zira bizim için cenk eden Senden başkası yoktur, ey Allah.", "Ey Allah, içimizdeki yüreği temizle; ve Ruhulkudüs'ünü bizden alma.",
            "Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin."] },
        seasonal: { name: "Mevsimin Duası", cross: "Baba, Oğul ve Ruhulkudüs'ün ismiyle. Âmin.", invitatory: "Ey Allah, bizi kurtarmağa yetiş; ya Rab, imdadımıza koş.",
          cruciform: "Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin.",
          weeks: { advent: "Gel, ya Rab İsa; gel ve bizi kurtar.", christmas: "Kelâm beden oldu ve aramızda sakin oldu; ve O'nun izzetini gördük.", epiphany: "Milletlerin nuru Mesih, karanlığımızı aydınlat.",
            pre: "Ya Rab, yüreklerimizi tövbeye hazırla.", lent: "Ya Rab, bize merhamet eyle; bizi affet ve yenile.", holyweek: "Ey Mesih, Sana secde ederiz; zira mukaddes haçınla dünyayı kurtardın.",
            easter: "Mesih dirildi! O hakikaten dirildi. Hallelûya!", pentecost: "Gel, ey Ruhulkudüs; imanlıların yüreklerini doldur ve muhabbetinin ateşini onlarda yak.",
            ordinary: "Ya Rab, Senin ismin mukaddes kılınsın; Senin iraden olsun." } },
        hail: { name: "Selâm Sana Meryem", marian: true, cross: "Baba, Oğul ve Ruhulkudüs'ün ismiyle. Âmin.", invitatory: "Rab'bin meleği Meryem'e beşaret getirdi; ve Meryem Ruhulkudüs'ten gebe kaldı.",
          cruciform: "Baba'ya, Oğul'a ve Ruhulkudüs'e izzet olsun; ibtidada olduğu gibi, şimdi de ve daima, ebedlerden ebedlere. Âmin.",
          week: "Selâm sana, ey lütufla dolu Meryem, Rab seninledir; kadınlar arasında mübareksin ve rahminin meyvesi İsa da mübarektir. Mukaddes Meryem, Validetullah, biz günahkârlar için şimdi ve ölüm vaktimizde şefaat eyle. Âmin." }
      },
      endTitle: "Bitiş",
      end: "Rab'bi takdis edelim. Allah'a şükürler olsun.",
      mysteries: {
        label: "Sırlarla dua et",
        hint: "Her büyük boncukta Kitabı Mukaddes'ten bir vaka tefekkür edilir; o boncuğun duasından evvel okunur.",
        ordinals: ["Birinci sır", "İkinci sır", "Üçüncü sır", "Dördüncü sır", "Beşinci sır"],
        pick: "Sırlar",
        today: "bugünün sırları",
        collectTitle: "Haftanın duası",
        read: "Okuma",
        marian: {
          joyful: {
            name: "Sevinçli Sırlar",
            list: [
              { ref: "Luke 1:26-38", title: "Beşaret", line: "Ya Rab, Senin davetine Meryem gibi açık yürekle icabet etmemize yardım eyle." },
              { ref: "Luke 1:39-56", title: "Meryem'in Elisabet'i Ziyareti", line: "Ya Rab, sevinci ve iyiliği başkalarıyla paylaşmayı bize öğret." },
              { ref: "Luke 2:1-20", title: "İsa'nın Doğuşu", line: "Ya Rab, fakirlik ve tevazu içinde doğan Oğluna yüreklerimizde yer açmamızı nasip eyle." },
              { ref: "Luke 2:22-40", title: "İsa'nın Mabette Takdimi", line: "Ya Rab, Simeon ve Hanna gibi Senin kurtuluşunu sabırla bekleyip tanımamızı nasip eyle." },
              { ref: "Luke 2:41-52", title: "İsa'nın Mabette Bulunması", line: "Ya Rab, Seni kaybettiğimizi sandığımızda bile Seni aramaktan vazgeçmememizi nasip eyle." }
            ]
          },
          light: {
            name: "Nur Sırları",
            list: [
              { ref: "Matt 3:13-17", title: "İsa'nın Vaftizi", line: "Ya Rab, vaftizimizde aldığımız yeni hayata sadık kalmamızı nasip eyle." },
              { ref: "John 2:1-11", title: "Kana'daki Düğün", line: "Ya Rab, gündelik hayatımızı da sevincinle değiştir." },
              { ref: "Mark 1:14-15", title: "Allah'ın Melekûtunun İlânı", line: "Ya Rab, tövbe edip müjdeye iman etmemiz için yüreklerimizi aç." },
              { ref: "Mark 9:2-8", title: "İsa'nın Suretinin Değişmesi", line: "Ya Rab, sevgili Oğlunu dinlememizi ve O'nun izzetini görmemizi nasip eyle." },
              { ref: "Luke 22:14-20", title: "Rab'bin Akşam Yemeğinin Tesisi", line: "Ya Rab, Oğlunun bedeni ve kanıyla beslenerek O'nun hayatına iştirak etmemizi nasip eyle." }
            ]
          },
          sorrowful: {
            name: "Kederli Sırlar",
            list: [
              { ref: "Luke 22:39-46", title: "İsa'nın Getsemani'de Duası", line: "Ya Rab, sıkıntı anında kendi irademizi Senin iradene teslim edebilmemizi nasip eyle." },
              { ref: "Mark 15:1-15", title: "İsa'nın Kamçılanması", line: "Ya Rab, ıstırap çekenlerin yanında durmayı ve onlar için dua etmeyi bize öğret." },
              { ref: "Matt 27:27-31", title: "Dikenden Taç", line: "Ya Rab, alay edilen ve hor görülenlerde Oğlunu tanımamızı nasip eyle." },
              { ref: "Luke 23:26-32", title: "Haçın Taşınması", line: "Ya Rab, Kireneli Simun gibi başkalarının yükünü paylaşmamızı nasip eyle." },
              { ref: "John 19:17-30", title: "İsa'nın Haça Gerilmesi", line: "Ya Rab, Oğlunun haç üzerinde gösterdiği muhabbete güvenerek yaşamamızı ve ölmemizi nasip eyle." }
            ]
          },
          glorious: {
            name: "Şanlı Sırlar",
            list: [
              { ref: "Luke 24:1-12", title: "İsa'nın Dirilmesi", line: "Ya Rab, ölümün son söz olmadığına iman ederek ümitle yaşamamızı nasip eyle." },
              { ref: "Acts 1:6-11", title: "İsa'nın Semaya Yükselişi", line: "Ya Rab, yüreklerimizi Babanın sağında oturan Oğluna yönelt." },
              { ref: "Acts 1:12-14", title: "Meryem'in Elçilerle Beraber Duası", line: "Ya Rab, Kiliseni Ruhulkudüs'ü bekleyerek birlik içinde dua eden bir cemaat kıl." },
              { ref: "Acts 2:1-13", title: "Ruhulkudüs'ün Nüzulü", line: "Ya Rab, Ruhunla bizi doldur ve müjdeyi cesaretle ilân etmemizi nasip eyle." },
              { ref: "Rev 21:1-5", title: "Yeni Sema ve Yeni Arz", line: "Ya Rab, bütün mukaddeslerinle beraber Senin izzetine kavuşacağımız günü ümitle beklememizi nasip eyle." }
            ]
          }
        },
        seasons: {
          advent: [
            { ref: "Luke 21:25-33", title: "Mesih'in İzzetle Gelişi", line: "Ya Rab, Oğlun izzetle geldiğinde bizi uyanık ve hazır bulsun." },
            { ref: "Isa 11:1-10", title: "Peygamberin Vaadi", line: "Ya Rab, İşaya'nın haber verdiği selâmet saltanatını hasretle beklememizi nasip eyle." },
            { ref: "Matt 3:1-12", title: "Vaftizci Yahya'nın Daveti", line: "Ya Rab, Rab'bin yolunu yüreklerimizde hazırlamamızı nasip eyle." },
            { ref: "Luke 1:26-38", title: "Meryem'e Beşaret", line: "Ya Rab, Senin kelâmını Meryem gibi tevazu ile kabul etmemizi nasip eyle." }
          ],
          christmas: [
            { ref: "Luke 2:1-7", title: "İsa'nın Doğuşu", line: "Ya Rab, aramızda sakin olmak için insan olan Oğlunu sevinçle karşılamamızı nasip eyle." },
            { ref: "Luke 2:8-20", title: "Çobanlara Beşaret", line: "Ya Rab, çobanlar gibi gördüklerimizi başkalarına anlatmamızı nasip eyle." },
            { ref: "John 1:1-14", title: "Kelâm Beden Oldu", line: "Ya Rab, beden alan Kelâmının nurunda yürümemizi nasip eyle." },
            { ref: "Luke 2:22-40", title: "Mabette Takdim", line: "Ya Rab, Simeon gibi Senin kurtuluşunu tanıyıp selâmetle yaşamamızı nasip eyle." }
          ],
          epiphany: [
            { ref: "Matt 2:1-12", title: "Şarktan Gelen Müneccimler", line: "Ya Rab, müneccimler gibi Seni arayıp bulmamızı ve hediyelerimizi takdim etmemizi nasip eyle." },
            { ref: "Mark 1:9-11", title: "İsa'nın Vaftizi", line: "Ya Rab, Senin sevgili evlâtların olarak yaşamamızı nasip eyle." },
            { ref: "John 2:1-11", title: "Kana'daki Düğün", line: "Ya Rab, Oğlunun izzetini gündelik hayatımızda da görmemizi nasip eyle." },
            { ref: "Mark 9:2-9", title: "İsa'nın Suretinin Değişmesi", line: "Ya Rab, sevgili Oğlunu dinlememizi ve O'nun yolunda yürümemizi nasip eyle." }
          ],
          pre: [
            { ref: "Matt 20:1-16", title: "Bağdaki Amele", line: "Ya Rab, lütfunun bizim liyakatimize değil Senin cömertliğine dayandığını bilmemizi nasip eyle." },
            { ref: "2 Cor 12:7-10", title: "Lütuf Kâfidir", line: "Ya Rab, lütfunun bize yettiğini ve kuvvetinin zayıflıkta kemale erdiğini bilmemizi nasip eyle." },
            { ref: "Luke 18:31-43", title: "Eriha Yanındaki Âmâ", line: "Ya Rab, gözlerimizi aç ve Seni takip etmemizi nasip eyle." },
            { ref: "1 Cor 13", title: "Muhabbetin Yolu", line: "Ya Rab, her şeyden üstün olan muhabbeti yüreklerimize dök." }
          ],
          lent: [
            { ref: "Matt 4:1-11", title: "Çölde Denenme", line: "Ya Rab, denendiğimiz zaman Senin kelâmına sarılmamızı nasip eyle." },
            { ref: "Luke 15:11-32", title: "Mirasyedi Oğul", line: "Ya Rab, Sana dönen herkesi koşarak karşılayan Babanın muhabbetine güvenmemizi nasip eyle." },
            { ref: "John 9:1-11", title: "Anadan Doğma Âmâ", line: "Ya Rab, gözlerimizi aç ki Oğlunu dünyanın nuru olarak tanıyalım." },
            { ref: "John 11:17-44", title: "Lazarus'un Diriltilmesi", line: "Ya Rab, kıyamet ve hayat olan Oğluna iman etmemizi nasip eyle." }
          ],
          holyweek: [
            { ref: "Matt 21:1-11", title: "Kudüs'e Giriş", line: "Ya Rab, halim Kralı yüreklerimize sevinçle kabul etmemizi nasip eyle." },
            { ref: "John 13:1-15", title: "Ayakların Yıkanması", line: "Ya Rab, Oğlun gibi birbirimize tevazu ile hizmet etmemizi nasip eyle." },
            { ref: "Mark 14:32-42", title: "Getsemani", line: "Ya Rab, sıkıntı anında Oğlunla beraber uyanık kalmamızı nasip eyle." },
            { ref: "John 19:16-30", title: "Haç", line: "Ya Rab, haçın önünde durup muhabbetine şükretmemizi nasip eyle." }
          ],
          easter: [
            { ref: "John 20:1-10", title: "Boş Kabir", line: "Ya Rab, dirilişin sevinciyle her günü yeniden başlatmamızı nasip eyle." },
            { ref: "Luke 24:13-35", title: "Emmaus Yolu", line: "Ya Rab, ekmeğin bölünmesinde Oğlunu tanımamızı nasip eyle." },
            { ref: "John 20:24-29", title: "Tomas'ın İmanı", line: "Ya Rab, görmeden de Oğluna iman etmemizi nasip eyle." },
            { ref: "Acts 1:6-11", title: "Semaya Yükseliş", line: "Ya Rab, yüreklerimizi Babanın sağında oturan Oğluna yönelt." }
          ],
          pentecost: [
            { ref: "Acts 2:1-13", title: "Ruhulkudüs'ün Nüzulü", line: "Ya Rab, Ruhunun ateşiyle yüreklerimizi yak." },
            { ref: "Acts 2:37-47", title: "İlk Cemaat", line: "Ya Rab, Elçilerin talimine, birliğe, ekmeğin bölünmesine ve duaya devam etmemizi nasip eyle." },
            { ref: "Gal 5:22-25", title: "Ruhun Semeresi", line: "Ya Rab, hayatımızda muhabbet, sevinç ve selâmet semeresi yetiştir." },
            { ref: "Matt 28:16-20", title: "Büyük Vazife", line: "Ya Rab, müjdeni bütün milletlere götürmemiz için bize kuvvet ver." }
          ],
          ordinary: [
            { ref: "Matt 5:1-12", title: "Dağdaki Vaaz", line: "Ya Rab, yüreği pak olanlardan ve sulhu sağlayanlardan olmamızı nasip eyle." },
            { ref: "Mark 4:1-20", title: "Tohum Eken Adam", line: "Ya Rab, kelâmını iyi toprak gibi kabul edip semere vermemizi nasip eyle." },
            { ref: "Luke 10:25-37", title: "Merhametli Samiriyeli", line: "Ya Rab, yolda yaralı bulduğumuz herkese komşu olmamızı nasip eyle." },
            { ref: "Matt 25:31-40", title: "En Küçüklerde Mesih", line: "Ya Rab, aç, garip ve hasta olanlarda Oğluna hizmet etmemizi nasip eyle." }
          ]
        }
      },
      beadNames: { cross: "Haç", invitatory: "Davet boncuğu", cruciform: "Haç boncuğu", week: "Hafta boncuğu" },
      next: "İleri", back: "Geri", reset: "Baştan", round: "Tur", of: "/", done: "Tesbih tamamlandı. Rab'bi takdis edelim. Allah'a şükürler olsun."
    },

    family: {
      phos: { title: "Ey Lütufkâr Nur (Phos hilaron)", lines: ["Ey lütufkâr Nur,", "semavî ebedî Baba'nın saf parlaklığı,", "ey mukaddes ve mübarek İsa Mesih!", "Şimdi güneşin batışına gelirken", "ve gözlerimiz akşam ışığını görürken,", "Sana hamdederiz, ey Allah: Baba, Oğul ve Ruhulkudüs.", "Sen her vakit mesut seslerle hamdolunmağa lâyıksın,", "ey Allah'ın Oğlu, ey hayat veren,", "ve bütün âlemlerde yüceltilmeğe lâyıksın."] },
      rubric: "Bu kısa dualar, sabah ve akşam duasını okuyamıyanlar için, ferdî olarak veya aile içinde kullanılmak üzere hazırlanmıştır (1979 Dua Kitabı, an'anevî lisanla). Mukaddes Yazılar'dan okumalar bağlantı olarak verilmiştir.",
      parts: { morning: "Sabahleyin", noon: "Öğleyin", evening: "Akşamüstü", night: "Gün Sonunda" },
      morning: { psalm: "51:10-12", reading: "1 Pet 1:3", silence: "Bir müddet sükût edilebilir. Bir ilâhi veya terennüm okunabilir; Resullerin Amentüsü okunabilir. Kendimiz ve başkaları için dua edilebilir.",
        collect: "Ya Rab Allah, her şeye kadir ve ebedî Baba, ki bizi selâmetle bu yeni güne eriştirdin: Kudretli gücünle bizi muhafaza eyle; ta ki, günaha düşmiyelim ve sıkıntılara mağlûp olmıyalım; ve bütün işlerimizde bizi Senin maksadının yerine gelmesine sevk eyle; Rabbimiz İsa Mesih vasıtasiyle. Âmin." },
      noon: { psalm: "113:1-4", reading: "Isa 26:3; 30:15", silence: "Bir müddet sükût edilebilir. Kendimiz ve başkaları için dua edilebilir.",
        collect: "Mübarek Kurtarıcı, ki bu saatte haç üzerinde asılı idin ve muhabbet dolu kollarını açtın: İhsan eyle ki, yeryüzünün bütün kavimleri Sana bakıp kurtulsunlar; şefkatli merhametin uğruna. Âmin." },
      evening: { reading: "2 Cor 4:6", silence: "Bir müddet sükût edilebilir. Kendimiz ve başkaları için dua edilebilir.",
        collect: "Rab İsa, bizimle kal, zira akşam oldu ve gün geçti; yolda yoldaşımız ol, yüreklerimizi tutuştur ve ümidi uyandır; ta ki, Mukaddes Yazılar'da ve ekmeğin bölünmesinde Kendini nasıl izhar ettiysen Seni öyle tanıyalım. Bunu muhabbetin uğruna ihsan eyle. Âmin." },
      night: { psalm: "134", reading: "Jer 14:9, 22", silence: "Gün içinde yaptıklarımızı düşünüp günahlarımızı itiraf edebiliriz. Kendimiz ve başkaları için dua edilebilir.",
        collect: "Ya Rab, bu meskeni ziyaret eyle ve düşmanın bütün tuzaklarını ondan uzaklaştır; mukaddes meleklerin bizimle beraber otursun ve bizi selâmetle muhafaza etsin; ve bereketin daima üzerimizde olsun; Rabbimiz İsa Mesih vasıtasiyle. Âmin." }
    },

    psalter: {
      intro: "1662 Umumî Dua Kitabı'na göre Mezmurlar ayda bir defa baştan sona okunur: her gün sabah ve akşam için bir hisse. Otuz bir çeken aylarda son gün, bir önceki günün mezmurları tekrar okunur; şubatta ise ayın son gününde kalınır. Mezmurların metni yüklediğiniz Kitabı Mukaddes tercümesinden gösterilir; yüklenmemişse bağlantıya dokunarak okuyabilirsiniz.",
      day: "gün", morning: "Sabah", evening: "Akşam", pick: "Ayın günü", one: "Tek bir mezmur", go: "Göster", all: "Bütün mezmurlar (1–150)"
    }
  }
};
if (typeof module !== "undefined") module.exports = GD_TEXTS;
