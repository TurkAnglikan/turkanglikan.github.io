/* Thomas Cranmer, the guide: a small pixel figure in the corner who explains the app the first time you use each part.
 * GD_CRANMER.init({enabled}), .tip(key) once per key, .say(text), .setEnabled(on), .resetTips()
 * Turned off completely in Settings → "Rehber: Thomas Cranmer". */
var GD_CRANMER = (function () {
  "use strict";
  // 28 × 33 pixels. k outline, c/C cap, s/S skin, h brows/hair, e eyes, m mouth, w/W beard, b/B chimere, r/R rochet, d/D book, g/G gold
  var ROWS = ["......kkkkkkkkkkkkkkkk......", ".....kcccccccCcccccccck.....", "....kcccCCcccccccccccccck...", "....kkkkcccccccccccccckkk...",
    "......kcccccccccccccck......", "......khcssssssssssshk......", "......khshhsssssshhshk......", "......ksssessssssesssk......",
    "......kssssssSSsssssskk.....", ".......kssssSSSSssssk.......", ".......kwwssssssssswwk......", "......kwwwwwmmmmmwwwwwk.....",
    "......kwwwwwwwwwwwwwwwk.....", ".....kbkwwwwwwwwwwwwwkbk....", "...kkbbkwwwwwwwwwwwwwkbbkk..", "..kbbbbbkwwwwwwwwwwwkbbbbbk.",
    "..kbbbbbbkwwwwwwwwWkbbbbbbk.", ".kbbbBbbbkwwwwwwwWWkbbbBbbbk", ".kbbBbbbbbkwwwwWWWkbbbbbBbbk", ".kbbbbbbbbbkwwWWWkbbbbbbbbbk",
    ".krrbbbbbbbbkWWWkbbbbbbbbrrk", "krrrrbbbbbbbbkkkbbbbbbbrrrrk", "krRrrrkddddddddddddddkrrrRrk", "krrRrrkddddddgdddddddkrrRrrk",
    ".krrrrkdddddgggddddddkrrrrk.", ".kkrsskddddddgdddddddksskkk.", "...kssskdddddgddddddDksssk..", "....kkbkGGGGGGGGGGGGGkbkk...",
    "....kbbbkkkkkkkkkkkkkbbbk...", "....kbbbbbbBbbbbbbbbbbbbk...", "....kbbbbbBbbbbbbbbbbbbbk...", "....kbbbbbbbbbbbbbbbbbbbk...",
    "....kkkkkkkkkkkkkkkkkkkkk..."];
  var PAL = { k: "#1b1714", c: "#24201e", C: "#4e4440", s: "#eabe96", S: "#c68c68", h: "#d6d2c8", e: "#1b1714", m: "#822e2e",
    w: "#f6f2e8", W: "#c8c0b0", b: "#262632", B: "#484a5c", r: "#faf7ee", R: "#d0c8b8", d: "#a8233b", D: "#6c1424", g: "#d4a64e", G: "#96702a" };

  function rects(rows, skip) {
    var out = "";
    rows.forEach(function (row, y) {
      var x = 0;
      while (x < row.length) {
        var ch = row[x], n = 1;
        if (ch === "." || (skip && skip.indexOf(ch) >= 0)) { x++; continue; }
        while (row[x + n] === ch) n++;
        out += '<rect x="' + x + '" y="' + y + '" width="' + n + '" height="1" fill="' + PAL[ch] + '"/>';
        x += n;
      }
    });
    return out;
  }
  function sprite() {
    // Separate layers so the eyes can blink and the mouth can move.
    var eyeRows = ROWS.map(function (r) { return r.replace(/[^e]/g, "."); });
    var eyesOpen = '<g class="cr-eyes">' + rects(eyeRows, null) + "</g>";
    var mouthOpen = '<g class="cr-mouth"><rect x="12" y="11" width="5" height="2" fill="' + PAL.m + '"/><rect x="13" y="12" width="3" height="1" fill="#4a1414"/></g>';
    return '<svg class="cr-sprite" viewBox="0 0 28 33" shape-rendering="crispEdges" aria-hidden="true">' +
      rects(ROWS.map(function (r) { return r.replace(/e/g, "s"); }), null) + eyesOpen + mouthOpen + "</svg>";
  }

  var TIPS = {
    welcome: "Selam! Ben Thomas Cranmer. 1549'da ilk Ortak Dua Kitabı'nı ben derledim. Bu uygulamada sana yol göstereyim. Bir şeye dokunduğunda ne olduğunu anlatırım; beni istemezsen Ayarlar'dan kapatabilirsin.",
    home: "Burası ana sayfa. Üstteki kutu bugünün adını ve liturjik rengini gösterir; dokunursan takvim açılır, içindeki madalyona dokunursan rengin anlamını anlatırım. Aşağıdan bir dua seç, sonra kırmızı “Dua et” düğmesine bas. Kaç gündür üst üste dua ettiğini de tutuyorum; kâtiplerim kadar titizim.",
    city: "Nereden dua ettiğini yazarsan seni dua haritasına eklerim. Yalnızca şehrin görünür; adın ya da tam konumun paylaşılmaz.",
    map: "Haritadaki kırmızı noktalar şu anda uygulaması açık olan kardeşlerin, altın nokta sensin. Benim zamanımda bunu öğrenmek için haftalarca mektup beklerdik!",
    office: "Duanın içinde neye dokunursan anlatırım: başlıklar, kırmızı yönergeler, ℣ (okuyan) ve ℟ (topluluk) ile başlayan satırlar… Okurken susarım, merak etme.",
    verses: "Altı noktalı ayet adlarına dokunursan metin açılır: telefonda YouVersion Kutsal Kitap uygulaması varsa onda, yoksa tarayıcıda.",
    importBible: "Okumaların metni ekranda görünsün istersen: Ayarlar → “Çeviri yükle…”. Elindeki Kutsal Kitap dosyasını seç (Word, PDF, metin dosyası, MyBible, e-Sword, USFM, JSON…); uygulama okur, ne bulduğunu gösterir ve bu cihazda saklar. Sonra hangi okumalarda kullanılacağını seçersin. Çeviriyi ben veremem, telif hakları var; ama yüklemene yardım ederim!",
    share: "Günün duası, bu sayfanın süslemeleriyle bir kart oldu. Metinde bir değişiklik olursa kart da onunla birlikte değişir; her seferinde yeniden hazırlanır. “Paylaş” deyince telefonun paylaşma menüsü açılır: WhatsApp, e-posta, ne istersen. Benim zamanımda bunun için matbaa gerekirdi.",
    upload: "Dosyanı buraya sürükle ya da dokunup seç; birkaç dosyayı birlikte de seçebilirsin. Kutsal Kitap nasıl basılıysa öyle olabilir: kitap adı, bölüm başlıkları, ayet numaraları yeter. Word, PDF, metin dosyası, MyBible ya da e-Sword çevirisi… çoğunu okurum; neyi bulduğumu da altta tek tek gösteririm. Sonra “Kullanım” bölümünden çağdaş ya da geleneksel okumaları seç ve Kaydet. Hangi dosyaların okunduğunu “Hangi dosyalar okunur?” başlığı anlatıyor.",
    chant: "Ezgili okuma açık: söylenen bölümlerin üstünde notaları görürsün, ötekiler her zamanki gibi kalır. “Çal”a bas, ses sana perdeyi ve ritmi versin; sözleri sen söyle. Ezgiler Merbecke’nin 1550 kitabından, Litani’ninki de benim 1544 Litani’mden gelen eski İngiliz ezgisi. Her heceye bir nota — Kral Henry’ye böyle yazmıştım.",
    calendar: "Takvimde renkler bayramları gösterir. Bir güne dokunursan altta o günün adını ve rengini görürsün; yeniden dokunursan dualarına gidersin. 1549'da benim takvimim kâğıttı ve hep kaybolurdu; seninki kaybolmaz.",
    settings: "Ayarlar'da yazı boyutunu, renkleri ve Kutsal Kitap çevirini seçebilirsin. Beni de buradan kapatabilirsin… ama umarım kapatmazsın.",
    streak: "Bugünkü duan kaydedildi. Ne güzel! Yarın da gel, seriyi sürdürelim."
  };
  /* What each part of a prayer is (keys of the section headings) */
  var PARTS = {
    opening: "Açılış: dua, Kutsal Yazılar'dan kısa bir ayetle ya da kısa bir yakarışla başlar; günün ve dönemin havasını verir.",
    sentences: "Mukaddes Yazılar'dan ayetler: duayı açan kısa ayetler. Dönemine uygun olanı seçip okursun; hepsini okumak zorunda değilsin.",
    exhortation: "Davet: okuyan topluluğu itirafa çağırır. Uzun mu buldun? Haklısın; yazarken benim de nefesim kesilmişti.",
    confession: "Günahların itirafı: topluluk hep birlikte, diz çökerek ya da alçakgönüllülükle günahlarını itiraf eder.",
    absolution: "Af: rahip günahların bağışlandığını duyurur. Rahip yoksa bu bölüm genellikle atlanır ya da dua olarak okunur.",
    invitatory: "Çağrı: dua edenleri Tanrı'yı övmeye çağıran giriş bölümü. Ardından davet mezmuru gelir.",
    venite: "Davet mezmuru: çoğunlukla Mezmur 95. Tanrı'yı övmeye davet eder; sabah duasının kapısıdır.",
    psalter: "Mezmurlar: günün mezmurları çizelgeye göre okunur. Her mezmurun sonunda “Baba'ya, Oğul'a…” diye övgü söylenir.",
    psalms: "Günün mezmurları: 1662 düzeninde 150 mezmurun hepsi bir ayda okunur; sabah ve akşam payı ayın gününe göre değişir. Bu düzeni ilk ben kurdum, takvimi parmaklarımla sayarak!",
    psalm: "Mezmur: dua kitabının kalbi. Yavaş okumak en güzelidir; acele eden mezmurdan bir şey anlamaz.",
    hymn: "İlahi: burada uygun bir ilahi söylenebilir. Sesim pek iyi değildi, o yüzden ben genelde dinlerdim.",
    lessons: "Okumalar: biri genellikle Eski Antlaşma'dan, öteki Yeni Antlaşma'dan. Metin görünmüyorsa Ayarlar'dan bir çeviri yükleyebilirsin.",
    firstLesson: "Birinci okuma: genellikle Eski Antlaşma'dan. 1662 çizelgesiyle Kutsal Kitap'ın büyük kısmı bir yılda okunur.",
    secondLesson: "İkinci okuma: Yeni Antlaşma'dan. Okumalardan sonra bir övgü ezgisi söylenir.",
    reading: "Kısa okuma: Kutsal Kitap'tan kısa bir bölüm. Okuduktan sonra bir an sessiz kalmak güzeldir.",
    canticle: "Ezgi: Kutsal Kitap'tan ya da eski Kilise'den gelen bir övgü ilahisi; Te Deum, Benedictus, Magnificat gibi. Geleneksel olarak ayakta söylenir.",
    creed: "İman bildirgesi (Amentü): Elçilerin İman Bildirgesi, Kilise'nin ortak inancının kısa özeti. Hep birlikte okunur.",
    prayers: "Dualar: Rab'bin Duası, karşılıklı yakarışlar ve kısa dualardan oluşan bölüm.",
    suffrages: "Niyazlar: okuyan bir satır söyler, topluluk karşılık verir. Kısa ama derindir.",
    preces: "Başlangıç yakarışları: “Ya Rab, dudaklarımı aç” gibi kısa, karşılıklı cümleler.",
    responsory: "Karşılıklı yakarış: okuyan ve topluluk sırayla söyler; ritmini yakalayınca çok güzel akar.",
    lordsPrayer: "Rab'bin Duası: İsa'nın öğrencilerine öğrettiği dua. Ortak Dua Kitabı'nda her duada en az bir kez yer alır.",
    collectOfDay: "Günün duası: o haftanın ya da bayramın kısa duası. Bunların çoğunu Latince'den ben çevirdim, bazılarını da kendim yazdım.",
    collects: "Kısa dualar: esenlik, lütuf ve koruma için her gün okunan sabit dualar.",
    mission: "Müjdenin yayılması için dua: Kilise'nin dünyaya açılması için edilen yakarış.",
    thanksgiving: "Genel şükran duası: 1662'de eklendi; benim değil, Piskopos Edward Reynolds'ın eseri. Kıskandım mı? Biraz.",
    chrysostom: "Altınağızlı Yuhanna'nın duası: iki üç kişi bir araya geldiğinde verilen sözü hatırlatır. 1544'te Litani için ben çevirmiştim.",
    closing: "Kapanış: dua bir övgü ve kutsamayla, çoğunlukla 2 Korintliler 13:14'teki lütuf sözleriyle biter.",
    meditation: "Sessiz düşünme: birkaç dakika sessiz kal. Ben de susarım… söz veriyorum."
  };
  /* Things you tap or do */
  var LINES = {
    rubric: "Bu bir yönergedir (rubrik): ne yapılacağını söyler, yüksek sesle okunmaz. Eski kitaplarda kırmızı basıldığı için adı “kırmızı” demektir. Ayarlar'dan kırmızı yapabilirsin.",
    leader: "“Okuyan” satırı: duayı yöneten kişi okur. Yalnız dua ediyorsan ikisini de sen okursun; hem okuyan hem topluluk!",
    people: "“Topluluk” satırı: herkesin hep birlikte verdiği karşılık. Kalabalık değilsen de olur; Tanrı sayıları saymaz.",
    dropcap: "Süslü baş harf, el yazması dua kitaplarındaki gibi. Keşişler bunları aylarca boyardı; sen tek dokunuşla görüyorsun. Ben buna mucize derim!",
    antiphon: "Nakarat: mezmurdan ya da ezgiden önce ve sonra söylenen kısa cümle; günün havasını hatırlatır.",
    verses: "Bu ayetler yüklediğin çeviriden geliyor. İstersen Ayarlar'dan başka bir çeviri de seçebilirsin.",
    prayer: "Bu bir dua metni. Yüksek sesle ya da içinden okuyabilirsin; seçip kopyalayabilirsin de.",
    title: "Bu, okunacak ezginin ya da duanın adı.",
    feast: "Günün adı ve rengi: kilise yılındaki dönemi gösterir. Mor Advent ve Büyük Perhiz, beyaz bayramlar, kırmızı şehitler ve Pentekost, yeşil sıradan zaman.",
    tabs: "Dört dua vakti: sabah, öğle, akşam ve gece. Hangisine dokunursan ona geçersin.",
    dayline: "Oklarla önceki ya da sonraki güne gidersin; tarihe dokunursan takvim açılır.",
    pickMorning: "Sabah duası: güne Tanrı'yla başlamanın en güzel yolu. Kahven hazırsa kırmızı düğmeye bas.",
    pickMidday: "Öğle duası: kısa ve öz. Öğle yemeğine yetişirsin, söz.",
    pickEvening: "Akşam duası: günün yorgunluğunu bırakma vakti. Magnificat'ı sever misin? Ben bayılırım.",
    pickCompline: "Gece duası: uyumadan önce kısa ve huzurlu bir dua. Sonra doğruca yatağa, anlaştık mı?",
    themeDark: "Karanlık tema: gece duası için çok yerinde. Benim zamanımda buna “mum tasarrufu” derdik.",
    themeSepia: "Sepya mı? Eski el yazmaları gibi; kendimi Lambeth'teki çalışma odamda hissettim.",
    themeLight: "Aydınlık tema: sabah güneşi gibi. Gözlerin için de en rahatı.",
    sizeUp: "Yazıyı büyüttün, iyi ettin. Ben de gözlüğümü hep bir yerde unuturdum.",
    regTraditional: "Geleneksel biçim: 1662 Ortak Dua Kitabı. Cümlelerimin çoğu hâlâ içinde; yüz yıl sonra kimse fazla değiştirmeye cesaret edemedi!",
    regModern: "Çağdaş biçim: 1979 kitabı. Daha yeni, ama hâlâ benim izlerimi taşıyor. Bu beni gururlandırıyor.",
    search: "Bir şey mi arıyorsun? Yaz, bulayım. Ben de kayıp el yazmalarımı böyle arayabilmek isterdim.",
    others: "Bak, şu anda başka kardeşler de dua ediyor! Yalnız değilsin.",
    streak3: "Üst üste üç gün! Güzel bir başlangıç.",
    streak7: "Üst üste yedi gün! Benim kâtiplerim bile bu kadar düzenli değildi.",
    streak30: "Otuz gün! Bütün mezmurları bir ayda okumuş gibisin. Seninle gurur duyuyorum."
  };
  var IDLE = [
    "Hâlâ buradayım… Sessizlik de duanın bir parçasıdır, ama uyumadığını umarım.",
    "Ben beklerim; zaten beş yüz yıldır sabırla bekliyorum.",
    "Biliyor muydun? “Ortak Dua” demek, herkesin aynı duayı kendi dilinde etmesi demek. Türkçe dua etmen beni çok sevindiriyor.",
    "Canın sıkıldıysa takvime bir göz at; bu hafta hangi azizi anıyoruz, birlikte bakalım."
  ];
  /* When he is tapped: an offer of help that fits the screen the person is on (never "this is the main page" elsewhere). */
  var HELP = {
    home: ["Nasıl yardımcı olabilirim? Ana sayfada neye dokunursan ne işe yaradığını anlatırım.",
      "Dua etmek istersen bir dua saati seç, sonra kırmızı “Dua et” düğmesine bas.",
      "Özel dualar ve ibadetler için “Dua et” düğmesinin altındaki başlığa dokun; liste aşağı doğru açılır.",
      "Bugünün kutusu günün rengini taşır. Soldaki madalyona ya da renk etiketine dokunursan neden o renkte olduğunu anlatırım; kutunun geri kalanı takvimi açar.",
      "Bir dua bir dakika açık kalınca ya da sonuna kadar okununca o gün sayılır; kesintisiz günlerini “Dua et” düğmesinin altındaki satırda tutuyorum.",
      "Bir dua seçmek istersen aşağıdaki düğmelerden birine dokun. Ben de sakalımı tarayayım bu arada."],
    office: ["Nasıl yardımcı olabilirim? Bir bölüm başlığına, kırmızı bir yönergeye ya da adı olan bir duaya dokun, anlatayım.",
      "Altı noktalı ayet adlarına dokunursan okuma bölümü açılır.",
      "Başlığın altındaki bayram adına dokun; o günün bayramını ya da azizini anlatırım.",
      "Başka bir dua saatine geçmek için üstteki sekmeleri, başka bir güne geçmek için oklarını kullan."],
    devotion: ["Nasıl yardımcı olabilirim? Başlığa dokunursan bu ibadetin ne olduğunu anlatırım.",
      "Bu ibadetin seçenekleri başlığın hemen altında; ana sayfayı kalabalık etmesin diye oraya koydum.",
      "Adı olan bir duaya ya da kırmızı bir yönergeye dokunursan anlatırım."],
    rosary: ["Nasıl yardımcı olabilirim? Bir dua takımı seç, sonra “İleri” ile boncuk boncuk ilerle; söylenecek dua resmin altında görünür.",
      "Gizemler kutucuğunu işaretlersen her büyük boncukta Kutsal Kitap'tan bir sahne düşünürüz.",
      "Başlığa dokunursan Anglikan tesbihinin ne olduğunu anlatırım."],
    chant: ["Ezgili okuma açık. Notaları kapatmak için başlıktaki nota simgesine yeniden bas."],
    calendar: ["Nasıl yardımcı olabilirim? Bir güne bir kez dokun, altta ne günü olduğunu göstereyim; yeniden dokunursan dualarını açarım.", "Renkler bayramları gösterir: düz gün, küçük bayram ya da anma, büyük bayram. Alttaki çizgi günün liturjik rengidir."],
    settings: ["Nasıl yardımcı olabilirim? Bir bölümün başlığına bakman yeter; her ayarın altında ne işe yaradığı yazıyor.",
      "Yazı boyutu, renkler ve Kutsal Kitap çevirileri burada. Beni de buradan kapatabilirsin… ama umarım kapatmazsın."]
  };
  /* Tips that belong to one screen; they are dropped if the person has moved elsewhere before they are shown. */
  var TIP_WHERE = { home: "home", city: "home", map: "home", others: "home", office: "office", verses: "office" };
  function where() { try { return (GD_CRANMER.where && GD_CRANMER.where()) || ""; } catch (e) { return ""; } }
  function fits(key) { var w = TIP_WHERE[key]; return !w || !where() || where() === w || (w === "office" && (where() === "devotion" || where() === "rosary")); }
  var helpN = {};
  var el = null, bubble = null, enabled = true, seen = {}, talkTimer = null, blinkTimer = null, typeTimer = null, queue = [], cycle = 0, hideTimer = null;

  function load() { try { seen = JSON.parse(localStorage.getItem("gd3.cranmerSeen")) || {}; } catch (e) { seen = {}; } }
  function store() { try { localStorage.setItem("gd3.cranmerSeen", JSON.stringify(seen)); } catch (e) { } }

  function build() {
    el = document.createElement("div");
    el.className = "cranmer"; el.id = "cranmer";
    el.innerHTML = '<div class="cr-bubble" role="status" aria-live="polite" hidden><p class="cr-text"></p>' +
      '<div class="cr-btns"><button type="button" class="cr-ok">Anladım</button><button type="button" class="cr-off">Rehberi kapat</button></div></div>' +
      '<button type="button" class="cr-body" aria-label="Thomas Cranmer — ipucu">' + sprite() + "</button>";
    document.body.appendChild(el);
    bubble = el.querySelector(".cr-bubble");
    el.querySelector(".cr-body").addEventListener("click", function () {
      if (!bubble.hidden) { close(); return; }
      var w = where() || "home", list = HELP[w] || HELP.home, n = helpN[w] || 0;
      helpN[w] = n + 1; say(list[n % list.length]);
    });
    el.querySelector(".cr-ok").addEventListener("click", close);
    el.querySelector(".cr-off").addEventListener("click", burn);
    blink();
  }
  function blink() {
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(function () {
      if (el) { el.classList.add("is-blink"); setTimeout(function () { if (el) el.classList.remove("is-blink"); }, 160); }
      blink();
    }, 2500 + Math.random() * 3000);
  }
  function say(text) {
    if (!enabled) return;
    if (!el) build();
    el.hidden = false; el.classList.remove("is-tucked");
    var p = el.querySelector(".cr-text"), i = 0;
    bubble.hidden = false; p.textContent = "";
    clearInterval(typeTimer); clearInterval(talkTimer); clearTimeout(hideTimer);
    el.classList.add("is-talking");
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { p.textContent = text; el.classList.remove("is-talking"); return; }
    talkTimer = setInterval(function () { el.classList.toggle("mouth-open"); }, 130);
    typeTimer = setInterval(function () {
      i += 2; p.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(typeTimer); clearInterval(talkTimer); el.classList.remove("is-talking", "mouth-open"); }
    }, 28);
  }
  function close() {
    if (!bubble) return;
    bubble.hidden = true; clearInterval(typeTimer); clearInterval(talkTimer);
    el.classList.remove("is-talking", "mouth-open");
    queue = queue.filter(fits);
    if (queue.length) setTimeout(function () { var k = queue.shift(); if (!k || !fits(k)) return; seen[k] = 1; store(); say(TIPS[k]); }, 350);
  }
  function tip(key) {
    if (!enabled || seen[key] || !TIPS[key] || !fits(key)) return;
    if (bubble && !bubble.hidden) { if (queue.indexOf(key) < 0) queue.push(key); return; }
    seen[key] = 1; store(); say(TIPS[key]);
  }
  var said = (function () { try { return JSON.parse(sessionStorage.getItem("gd3.crSaid")) || {}; } catch (e) { return {}; } })();
  function once(key) { if (said[key]) return false; said[key] = 1; try { sessionStorage.setItem("gd3.crSaid", JSON.stringify(said)); } catch (e) { } return true; }
  /* Something the person tapped or did: answer straight away, once per visit for each thing. */
  function react(key, text) {
    if (!enabled) return false;
    var t = text || LINES[key] || PARTS[key]; if (!t || !once(key)) return false;
    queue = []; say(t); return true;
  }
  /* A gentle word when nothing has happened for a while (never while reading further down a prayer). */
  var idleT = null, idleCount = 0;
  function poke() {
    clearTimeout(idleT);
    if (!enabled || idleCount >= 3) return;
    idleT = setTimeout(function () {
      if (!enabled || document.hidden || (bubble && !bubble.hidden) || !(GD_CRANMER.canIdle && GD_CRANMER.canIdle())) { poke(); return; }
      idleCount++; say(IDLE[Math.floor(Math.random() * IDLE.length)]); poke();
    }, 75000 + Math.random() * 30000);
  }
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (ev) { window.addEventListener(ev, poke, { passive: true }); });
  /* Turned off from his own bubble: he goes up in (cartoon) smoke and leaves a little pile of ash with his cap on top. */
  var FIRE = '<svg class="cr-fire" viewBox="0 0 28 33" shape-rendering="crispEdges" aria-hidden="true">' +
    '<g class="cr-f cr-f1"><rect x="4" y="22" width="3" height="11" fill="#e2742c"/><rect x="5" y="18" width="2" height="5" fill="#f4c64e"/><rect x="11" y="20" width="3" height="13" fill="#d84a1f"/><rect x="12" y="15" width="2" height="6" fill="#f4c64e"/>' +
    '<rect x="18" y="21" width="3" height="12" fill="#e2742c"/><rect x="19" y="16" width="2" height="6" fill="#f9e27a"/><rect x="23" y="24" width="2" height="9" fill="#d84a1f"/></g>' +
    '<g class="cr-f cr-f2"><rect x="2" y="25" width="3" height="8" fill="#d84a1f"/><rect x="8" y="17" width="3" height="16" fill="#e2742c"/><rect x="9" y="12" width="2" height="6" fill="#f9e27a"/>' +
    '<rect x="15" y="19" width="3" height="14" fill="#d84a1f"/><rect x="16" y="13" width="2" height="7" fill="#f4c64e"/><rect x="21" y="20" width="3" height="13" fill="#e2742c"/><rect x="22" y="16" width="2" height="5" fill="#f9e27a"/></g>' +
    '<g class="cr-smoke"><rect x="9" y="6" width="3" height="3" fill="#8a8580"/><rect x="16" y="3" width="2" height="2" fill="#a5a09a"/><rect x="13" y="0" width="2" height="2" fill="#bdb8b2"/></g>' +
    '<g class="cr-ash"><rect x="6" y="31" width="16" height="2" fill="#5c5852"/><rect x="8" y="29" width="12" height="2" fill="#77726b"/><rect x="10" y="28" width="8" height="1" fill="#8f8a83"/>' +
    '<rect x="11" y="25" width="6" height="3" fill="#24201e"/><rect x="10" y="27" width="8" height="1" fill="#24201e"/><rect x="13" y="25" width="2" height="1" fill="#4e4440"/></g></svg>';
  function burn() {
    if (!el) return;
    queue = []; clearInterval(typeTimer); clearInterval(talkTimer); clearTimeout(idleT);
    el.classList.remove("is-talking", "mouth-open", "is-tucked");
    el.querySelector(".cr-text").textContent = "Anlaşıldı, çekiliyorum… Ah, yine mi ateş!";
    el.querySelector(".cr-btns").hidden = true;
    var done = function () { var b = el; setEnabled(false); if (b && b.parentNode) b.remove(); if (GD_CRANMER.onDisable) GD_CRANMER.onDisable(); };
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { setTimeout(done, 1400); return; }
    var me = el;
    me.querySelector(".cr-body").insertAdjacentHTML("beforeend", FIRE);
    me.classList.add("is-burning");
    setTimeout(function () { me.classList.add("is-charred"); }, 700);
    setTimeout(function () { var bb = me.querySelector(".cr-bubble"); if (bb) bb.hidden = true; me.classList.add("is-collapsed"); }, 1700);
    setTimeout(function () { me.classList.add("is-gone"); }, 3200);
    setTimeout(done, 4200);
  }
  function setEnabled(on) {
    enabled = !!on;
    try { localStorage.setItem("gd3.cranmer", JSON.stringify(enabled)); } catch (e) { }
    if (!enabled) { queue = []; if (el) { el.remove(); el = null; bubble = null; } clearTimeout(blinkTimer); }
    else { if (!el) build(); idleCount = 0; poke(); }
  }
  /* On phones he steps aside while you scroll down through a prayer, and comes back when you scroll up. */
  var lastY = 0;
  window.addEventListener("scroll", function () {
    if (!el) return;
    var y = window.scrollY, down = y > lastY + 4, up = y < lastY - 4;
    if (down && y > 120 && (!bubble || bubble.hidden)) el.classList.add("is-tucked");
    if (up || y < 60) el.classList.remove("is-tucked");
    if (down || up) lastY = y;
  }, { passive: true });

  return {
    init: function (opts) {
      load();
      var on = true; try { var v = localStorage.getItem("gd3.cranmer"); if (v !== null) on = JSON.parse(v); } catch (e) { }
      enabled = on && !(opts && opts.enabled === false);
      if (enabled) { build(); poke(); }
      return enabled;
    },
    tip: tip, say: say, close: close, setEnabled: setEnabled, react: react, poke: poke, PARTS: PARTS, LINES: LINES, canIdle: null, clearQueue: function () { queue = []; if (bubble && !bubble.hidden) close(); },
    isEnabled: function () { return enabled; },
    resetTips: function () { seen = {}; store(); said = {}; try { sessionStorage.removeItem("gd3.crSaid"); } catch (e) { } },
    onDisable: null, TIPS: TIPS
  };
})();
