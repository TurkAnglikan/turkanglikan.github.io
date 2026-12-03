# Değişiklikler · Changes

Her sürümde neyin değiştiği. Geliştirici sürümleri (`-gelistirme.N`) önce yalnız geliştirici uygulamasına gelir; kullanıcı
sürümüne, sahibi "kullanıcı sürümünü güncelle" dediğinde birlikte geçer. Yeni sürümün bölümü en üste yazılır; GitHub'daki
sürüm notları bu dosyadan kendiliğinden alınır.

What changed in each version. Developer versions (`-gelistirme.N`) reach the developer app first and move to the user
version together when the owner says so. The newest section goes at the top; the GitHub release notes are taken from this
file automatically.

## 3.5.8

- **PDF çevirileri düzgün okunuyor:** iki sütunlu, ayet numaraları küçük harfle yazılmış PDF Kutsal Kitaplarda
  (ör. Kadıköy Kilise Çevirisi) uygulama "tamamı okundu" dediği hâlde okumaların çoğu boş kalıyordu. Artık PDF'te
  büyük harfle basılmış satırlar kitap başlığı, biraz büyük basılmış tek sayılar bölüm numarası olarak tanınıyor;
  metindeki "Yakup", "Yahuda", "Dan" gibi adlar kitap başlığı, bölüm numaraları da ayet numarası sanılmıyor.
  Kadıköy çevirisi şimdi 66 kitap ve 1.189 bölümün tamamıyla okunuyor. Bu çeviriyi daha önce yüklediyseniz,
  Ayarlar › Kutsal Kitap'tan yeniden yükleyin.
- Düz metin dosyalarında da kişi adları artık kolay kolay kitap başlığı sanılmıyor.

- **PDF translations read properly:** in two-column PDF Bibles with small raised verse numbers (e.g. the Kadıköy
  Church translation), the app said the whole book had been read, yet most readings were empty. Now lines printed in
  large type are recognised as book headings and lone numbers printed a little larger as chapter numbers; names in the
  text such as "Yakup", "Yahuda" or "Dan" no longer start books, and chapter numbers are no longer taken for verses.
  The Kadıköy translation now reads in full: 66 books, all 1,189 chapters. If you loaded it before, load it again in
  Settings › Bible.
- In plain-text files too, people's names are no longer easily taken for book headings.

## 3.5.8-gelistirme.1

- **PDF çevirileri düzgün okunuyor:** iki sütunlu, ayet numaraları küçük harfle yazılmış PDF Kutsal Kitaplarda
  (ör. Kadıköy Kilise Çevirisi) uygulama "tamamı okundu" dediği hâlde okumaların çoğu boş kalıyordu: metindeki
  "Yakup", "Yahuda", "Dan" gibi adlar ya da "de", "mi?" gibi sözcükler yeni kitap başlığı sanılıyor, bir bölüm son
  ayetiyle bittiğinde yeni bölümün numarası da sonraki ayet sanılıyordu. Artık PDF'te büyük harfle basılmış satırlar
  kitap başlığı, biraz büyük basılmış tek sayılar bölüm numarası olarak tanınıyor; yalnız bunlar kitap ve bölüm
  başlatabiliyor. Kadıköy çevirisi şimdi 66 kitap, 1.189 bölümün tamamıyla okunuyor (ör. Markos 13:35-36,
  2. Korintoslular 13:14). Bu çeviriyi daha önce yüklediyseniz, Ayarlar › Kutsal Kitap'tan yeniden yükleyin.
- Düz metin dosyalarında da kişi adları artık kolay kolay kitap başlığı sanılmıyor: bir başlık kitabı ancak hemen
  ardından ilk bölüm geliyorsa değiştirir.

- **PDF translations read properly:** in two-column PDF Bibles with small raised verse numbers (e.g. the Kadıköy
  Church translation), the app said the whole book had been read, yet most readings were empty: names in the text
  such as "Yakup", "Yahuda" or "Dan", and words like "de" or "mi?", were taken for new book headings, and when a
  chapter ended on its last verse the next chapter's number was taken for the next verse. Now lines printed in large
  type in the PDF are recognised as book headings and lone numbers printed a little larger as chapter numbers; only
  these can start a book or a chapter. The Kadıköy translation now reads in full: 66 books, all 1,189 chapters (e.g.
  Mark 13:35-36, 2 Corinthians 13:14). If you loaded this translation before, load it again in Settings › Bible.
- In plain-text files too, people's names are no longer easily taken for book headings: a heading changes the book
  only when the first chapter follows right after it.

## 3.5.7

- **Yeni Ayarlar sayfası:** ayarlar bölümlere ayrıldı (Görünüm, Dualar, Kutsal Kitap, Ana sayfa ve rehber,
  Güncellemeler); her bölümün yanında o anki ayarların kısa özeti. Bilgisayarda liste solda, açık bölüm sağda;
  telefonda önce liste, sonra geri okuyla tam ekran bölüm. Uygulamanın vitray üslubunda: kırmızı-altın çerçeve, cam
  madalyonlar, kırmızı-altın düğmeler. Görünüm bölümünde ayarlar değiştikçe güncellenen örnek metin ve "varsayılana
  döndür" düğmesi.
- **Bölümlere göre Kutsal Kitap çevirileri:** Çağdaş ve Geleneksel için ana çevirinin yanında Mezmurlar, Kantikalar,
  Eski Antlaşma, Deuterokanonik kitaplar, İnciller ve Yeni Antlaşma'nın geri kalanı için ayrı çeviri seçilebilir; her
  seçimin altında çevirinin o bölümün ne kadarını içerdiği yazar. Önceki seçimleriniz kendiliğinden aktarıldı.
- **Seçilen çeviride kitap yoksa:** "Başka çeviriden tamamla" (varsayılan; okumanın altında hangi çeviriden geldiğini
  söyleyen kısa bir not çıkar) ya da "Bağlantı göster".
- **Çeviri kartları:** her yüklü çeviri için Eski/Yeni Antlaşma ve Deuterokanonik kitaplar çubukları, nerede
  kullanıldığı, telif satırı ve "Örnek göster" (Mezmur 23 ve Yuhanna 3:16).
- **Yeni başlık:** üst çubuk dua sayfasının kırmızı-altın vitray şeridiyle bitiyor; "Günlük Dua" uygulamanın başlık
  yazısıyla, seçili dil biçimi kırmızı camda. Sabah/Öğle/Akşam/Gece sekmeleri de aynı üslupta.

Yalnız geliştirici sürümünde:
- **Metin düzenleme yenilendi:** düzenleme çubuğunda bekleyen değişiklik sayısı; "Değişiklikler" listesinde her
  değişiklik eski ve yeni hâliyle, tek tek geri alınabilir; ana sayfadan düzenleme açılınca dualar açılır.
- **Metinler GitHub'a doğrudan gönderilir:** dosya indirip elle yüklemek gerekmez. "Geliştirici sürümü" ya da "Herkese
  yayımla" (önce geliştirici deposuna, sonra herkese açık depoya). Değişiklikler GitHub'daki en güncel dosyalara
  uygulanır, iki dosya tek bir değişiklikte gider; adım adım ilerleme, sonuç bağlantıları ve anlaşılır hata iletileri.
  Gönderilen değişiklikler, yeni metinler gelince cihazdan kendiliğinden silinir. Bunun için okuma ve yazma izni olan
  bir GitHub anahtarı gerekir (Ayarlar → Metinleri düzenle → GitHub anahtarı).

- **New Settings page:** settings are split into sections (Appearance, Prayers, Bible, Home page and guide, Updates),
  each with a short summary of its current settings. On computers the list is on the left and the open section on the
  right; on phones the list comes first, then a full-screen section with a back arrow. In the app's stained-glass style:
  red-and-gold frame, glass roundels, red-and-gold controls. The Appearance section has a live sample text and a
  "reset to default" button.
- **Bible translations per section:** besides the main translation, Çağdaş and Geleneksel can each use a separate
  translation for the Psalms, Canticles, Old Testament, Deuterocanonical books, Gospels and the rest of the New
  Testament; under each choice the app shows how much of that section the translation contains. Earlier choices carry
  over automatically.
- **When the chosen translation lacks a book:** "Fill from another translation" (default; a short note under the
  reading says which translation it came from) or "Show a link".
- **Translation cards:** for each installed translation, bars for the Old and New Testament and the Deuterocanonical
  books, where it is used, its copyright line and "Show a sample" (Psalm 23 and John 3:16).
- **New header:** the top bar ends in the prayer page's red-and-gold stained-glass band; "Günlük Dua" in the app's title
  lettering, the chosen form in red glass. The Sabah/Öğle/Akşam/Gece tabs match.

Developer build only:
- **Text editing renewed:** the edit bar shows how many changes are waiting; the "Changes" list shows each change old
  and new, with undo for each; turning on editing from the home page opens the prayers.
- **Texts are sent straight to GitHub:** no more downloading and uploading files by hand. "Developer build" or "Publish
  to everyone" (developer repository first, then the public one). Changes are applied to the latest files on GitHub and
  both files go in one change; step-by-step progress, result links and clear error messages. Sent changes clear
  themselves from the device once the new texts arrive. Needs a GitHub key with read and write access (Settings →
  Metinleri düzenle → GitHub anahtarı).

## 3.5.6

- **Duvar kâğıdı sahneleri düzeltildi:** Mesih'in Doğuşu'nda öküz ve eşek artık bütün (önceden yalnız başları vardı) ve
  Meryem ahırın zemininde diz çöküyor; Çölde Kırk Gün'de kâse tutan melek yerine Mesih'i ayartmaya çalışan, taşları
  uzatan şeytan var; Müjde'de havada duran kitap kürsüde açık duruyor; Müneccimler'de Meryem Çocuk'la armağanları
  karşılıyor; Simeon kundaklı Çocuk'u tutuyor; Kudüs'e Giriş'te Mesih eşeğe oturuyor; Kireneli Simun haçı omzunda
  taşıyor; Augustinus'u karşılayan kral yerde diz çöküyor; Göğe Yükseliş'teki başıboş bulut kaldırıldı; çobanın elinde
  piskopos asası yerine çoban değneği var.
- **Cranmer altın kutuyu doğru anlatıyor:** beyaz günlerde kutu altın camla gösterilir; Cranmer artık "beyaz" yerine kutunun
  altın renginde olduğunu, günün liturjik renginin beyaz olduğunu ve Kilise'nin büyük bayramlarda altın da giydiğini
  söylüyor. Kutudaki etiket "Beyaz ve altın".

- **Wallpaper scenes corrected:** the ox and donkey in the Nativity now have whole bodies (before: heads only) and Mary
  kneels on the stable floor; in the Forty Days in the Desert the angel with a chalice is replaced by the devil tempting
  Christ with stones; in the Annunciation the floating book lies open on a lectern; Mary with the Child receives the
  Magi; Simeon holds the swaddled Child; Christ sits on the donkey at the Entry into Jerusalem; Simon of Cyrene carries
  the cross on his shoulder; the king receiving Augustine kneels on the ground; a stray cloud in the Ascension is gone;
  the shepherd holds a crook, not a bishop's crozier.
- **Cranmer describes the gold box correctly:** on white days the box is gold glass; Cranmer now says the box is gold,
  that the day's liturgical colour is white and that the Church also wears gold on great feasts. The box tag reads
  "Beyaz ve altın".

## 3.5.5

- **Takvimden gün seçme:** takvimde bir güne dokununca "Bu günün dualarını aç"ın yanında yeni bir düğme var: **"Bu güne
  geç"**. Uygulamanın gününü o güne çevirir: ana sayfadaki gün kutusu (adı, rengi, madalyonu), "Dua et" ile açılan dualar,
  paylaşılan dua, özel dualar, Cranmer'ın renk açıklaması ve duvar kâğıdındaki pencereler o güne göre olur. Kutunun
  üstünde "Seçilen gün" yazar ve kutunun altında "Bugüne dön" bağlantısı çıkar. Takvimdeki **"Bugün"** düğmesi (ve dua
  sayfasındaki "Bugüne dön") uygulamayı gerçek tarihe döndürür.

- **Choosing a day in the calendar:** tapping a day in the calendar now shows a new button next to "Bu günün dualarını
  aç": **"Bu güne geç"**. It makes that day the app's day: the day box on the home page (name, colour, roundel), the prayers
  opened with "Dua et", the shared prayer, the devotions, Cranmer's colour explanation and the wallpaper windows all follow
  it. The box says "Seçilen gün" and a "Bugüne dön" link appears under it. The calendar's **"Bugün"** button (and "Bugüne
  dön" on prayer pages) returns the app to the real date.

## 3.5.4

- **Mevsime göre duvar kâğıtları:** arka plandaki vitray pencereler artık liturjik döneme göre değişir: Advent, Noel,
  Epifani, Büyük Perhiz (perhizden önceki haftalar dahil), Kutsal Hafta, Paskalya, Göğe Yükseliş ve Pentekost, Olağan
  dönem. Her dönemde iki sahne penceresi (ör. Müjde, Mesih'in Doğuşu, Müneccimler, Boş Mezar), Kutsal Kitap'tan ve
  kilise tarihinden dört aziz, bir ayet levhası ve iki kandil arasında dönemin amblemi var. Olağan dönemde Anglikan
  tarihinden sahneler (Augustinus Kent'te, 597; Ortak Dua Kitabı, 1549) ve Reform'dan önceki ve sonraki Anglikan
  azizleri (Alban, Whitby'li Hilda, George Herbert, Samuel Ajayi Crowther). Pencereler gösterilen günün dönemine göre
  seçilir.
- **Pencereler hiçbir ekranda kesilmez:** uygulama boş yeri ölçer; geniş ekranlarda pencereler sayfanın iki yanına tam
  sığacak boyutta yerleşir, telefon ve dik tabletlerde sayfanın üstüne (ana sayfa) ve altına (sayfanın sonunda) gelir.
  Hiçbir pencere sayfanın arkasında kalmaz ya da ekranın kenarından taşmaz. Koyu temada resim yine karartılır.
- **℣ ve ℟ her ekranda:** okuyan ve topluluk satırları bilgisayarda ve tablette de ℣ ve ℟ ile gösterilir; açıklaması
  başlığın altında ("℣ Okuyan · ℟ Topluluk").
- **Ana sayfa yazıları:** kesintisiz gün satırı ("3 Gün · Kesintisiz Dua") ve "Özel Dualar ve İbadetler"in altındaki
  satır ("Litani, Mezmurlar, Haç Yolu, Angelus, Tesbih ve daha fazlası") büyük harfle başlıyor ve uygulamanın kitap
  yazısıyla yazılıyor.

- **Seasonal wallpapers:** the stained-glass windows behind the page now change with the liturgical season: Advent,
  Christmas, Epiphany, Lent (with the pre-Lent weeks), Holy Week, Easter, Ascension and Pentecost, ordinary time. Each
  season has two scene windows (e.g. the Annunciation, the Nativity, the Magi, the empty tomb), four saints from the Bible
  and church history, a verse tablet and the season's emblem between two hanging lamps. Ordinary time shows Anglican
  history (Augustine in Kent, 597; the Book of Common Prayer, 1549) and Anglican saints from before and after the
  Reformation (Alban, Hilda of Whitby, George Herbert, Samuel Ajayi Crowther). The windows follow the day shown.
- **No window is ever cut off:** the app measures the free space; on wide screens the windows sit fully beside the page
  at a size that fits, on phones and portrait tablets above the page (home page) and below it (at the end of the page).
  Nothing hides behind the page or runs off the screen. In dark theme the picture is still dimmed.
- **℣ and ℟ on every screen:** leader and people lines show ℣ and ℟ on computers and tablets too, with the key under the
  title ("℣ Okuyan · ℟ Topluluk").
- **Home page wording:** the streak line ("3 Gün · Kesintisiz Dua") and the line under "Özel Dualar ve İbadetler" ("Litani,
  Mezmurlar, Haç Yolu, Angelus, Tesbih ve daha fazlası") start with capitals and use the app's book type.

## 3.5.3

- **Yeni ana sayfa:** en üstte büyük Günlük Dua amblemi ve adı; altında bugünün adını taşıyan vitray bir kutu — günün
  liturjik renginde cam, mevsime göre değişen bir madalyon (Advent'te mum, Noel'de yıldız, Paskalya'da zambak,
  Pentekost'ta güvercin…), renk ve dönem etiketleri; kutuya dokununca takvim açılır. "Bugünün duasını paylaş" hemen
  altında. Sonra dört dua tek çerçevede ve "Dua et" düğmeli tek bir kart; kesintisiz gün sayısı tek satırda (açıklaması
  dokununca açılır); şehir sorusu küçük bir kart olarak aşağıda; "Hakkında · telif bildirimi" katlı.
- **Cranmer kutunun rengini anlatıyor:** renk ya da nedeni değiştiğinde (ör. Advent'in ilk günü, bir şehit bayramı) bir
  kez kendiliğinden; kutudaki madalyona ya da renk etiketine dokununca her zaman. Açıklamalar takvimin kendi renk
  kurallarına dayanır; küçük anmaların dönemin rengini değiştirmediğini de söyler, azizler hakkındaki anlatımıyla çelişmez.
- **Haftanın günü bir kez:** ana sayfada, dua sayfasının başlığında ve takvimde gün adı haftanın gününü tekrar etmez.
- **Yeni amblem ve simgeler:** Canterbury haçının ortasındaki Türk bayrağı büyüdü ve belirginleşti (yıldız hilalin
  ağzında, doğru oranlarla), çevresinde altın bir rüzgâr gülü ve üstünde küçük bir haç. Uygulama simgesi, üst çubuktaki
  logo ve site simgesi de yenilendi.
- **Dua haritası:** "Yakınlaştır" artık bütün Türkiye'yi ayrıntılı kıyı ve sınırlarla gösterir (Türkiye'den ya da yakınından
  dua ediyorsanız).
- **Ezgideki cızırtı giderildi:** ses artık çalarken canlı üretilmiyor; parça önceden bir kayıt gibi hazırlanıp çalınıyor.
- **Telefonda daha ferah dua sayfaları:** dua başlığın hemen altında başlar; okuyan/cemaat yerine ℣ ve ℟; bölüm
  başlıkları tek satır; telefonda varsayılan yazı boyutu 19 (kendi seçtiğiniz boyut değişmez); sayfalar yaklaşık beşte
  bir daha kısa.

- **New home page:** a large Günlük Dua emblem and name at the top; under it a stained-glass box with today's name — glass
  in the day's liturgical colour, a roundel that changes with the season (candle in Advent, star at Christmas, lily at
  Easter, dove at Pentecost…), colour and season tags; tapping it opens the calendar. "Share today's collect" right below.
  Then the four prayers in one frame and a single card with a "Dua et" button; the streak on one line (explanation on
  tap); the city question as a small card lower down; "About · copyright notice" folded.
- **Cranmer explains the box's colour:** once by himself whenever the colour or its reason changes (e.g. the first day of
  Advent, a martyr's feast), and whenever the roundel or a colour tag is tapped. The explanations follow the calendar's own
  colour rules and note that lesser commemorations keep the season's colour, so they never contradict his words on saints.
- **The weekday only once:** on the home page, the prayer-page header and the calendar the day's name no longer repeats
  the weekday.
- **New emblem and icons:** the Turkish flag at the centre of the Canterbury cross is larger and clearly visible (star in
  the crescent's mouth, correct proportions), set in a gold compass rose with a small cross. App icon, header logo and
  site icon renewed.
- **Prayer map:** "Yakınlaştır" now shows the whole of Turkey with detailed coasts and borders (when you pray in or near
  Turkey).
- **Chant crackling fixed:** sound is no longer synthesised while playing; each piece is prepared like a recording first.
- **Roomier prayer pages on phones:** prayers start right under the header; ℣ and ℟ instead of speaker words; section
  headings on one line; default text size 19 on phones (a size you chose is kept); pages about a fifth shorter.

## 3.5.3-gelistirme.2

- **Yeni ana sayfa (dailyoffice.online düzeninde):** en üstte büyük Günlük Dua amblemi ve adı; altında yana kaydırılan
  gün şeridi (Takvim kartı, dün, bugün ve sonraki 12 gün; her günün adı ve litürjik renk noktası; dua ettiğiniz günlerde
  kırmızı rozet). Bir güne dokununca o günün duaları seçilir. Altında dört dua tek çerçevede (seçili olan kırmızı) ve
  tek bir kart: dua, günün adı ve "Dua et" düğmesi. Kesintisiz gün sayısı tek satıra indi (açıklaması dokununca açılır);
  şehir sorusu küçük bir kart olarak aşağıya indi; "Hakkında · telif bildirimi" katlandı. Telefonda ana sayfa yaklaşık
  üçte bir daha kısa.
- **Amblemde Türk bayrağı daha görünür:** Canterbury haçının ortasındaki rüzgâr gülünün içindeki küçük bayrak, doğru
  oranlarla çizilmiş, altın çerçeveli daha büyük bir madalyonla değiştirildi (rüzgâr gülünün uçları görünmeye devam
  eder). Şimdilik yalnız ana sayfadaki büyük amblemde; uygulama simgesi değişmedi.

- **New home page (laid out like dailyoffice.online):** a large Günlük Dua emblem and name at the top; below it a sideways
  day strip (a Calendar card, yesterday, today and the next 12 days, each with its name, a liturgical-colour dot and a red
  rosette on days you prayed). Tapping a day selects that day's prayers. Then the four prayers in one frame (the chosen
  one in red) and a single card with the prayer, the day's name and a "Dua et" button. The streak is one line (its
  explanation opens on tap); the city question is a small card further down; "About · copyright notice" is folded. The
  home page is about a third shorter on phones.
- **The Turkish flag in the emblem is more visible:** the tiny flag inside the compass rose at the centre of the
  Canterbury cross is replaced by a larger, correctly proportioned flag medallion with a gold rim (the compass points stay
  visible). For now only in the large emblem on the home page; the app icon is unchanged.

## 3.5.3-gelistirme.1

- **Ezgideki cızırtı giderildi:** ses artık çalarken canlı üretilmiyor; "Çal"a basınca bütün parça bir anda (yaklaşık
  onda bir saniyede) hazırlanıp bir kayıt gibi çalınıyor. Eskiden uzun bölümlerde (ör. Gece Duası'ndaki Karşılıklı
  Yakarış) yüzlerce ses düğümü aynı anda çalıştığı için telefonlar yetişemiyor ve cızırtı oluyordu; durdurulan
  bölümlerin sesleri de arka planda birikiyordu.
- **Telefonda daha ferah düzen:** dua sayfası başlığın hemen altında başlar (vitray resmi yalnız ana sayfada üstte
  görünür); çerçeve ve kenar boşlukları inceldi, satırlar uzadı; telefonda varsayılan yazı boyutu 19 (önceden 21;
  kendi boyutunu seçmiş olanlarınki değişmez); okuyan/cemaat yerine ℣ ve ℟ işaretleri (başlığın altında açıklaması
  var); bölüm başlıklarında süsleme başlığın üstünde tek, başlık tek satır; bölümler arasında daha çok boşluk.
  Dua sayfaları telefonda yaklaşık beşte bir daha kısa.

- **Chant crackling fixed:** sound is no longer synthesised live; pressing play computes the whole piece at once (about a
  tenth of a second) and plays it back like a recording. Long blocks (e.g. Compline's responsory) used to run hundreds of
  sound nodes at once, which phones could not keep up with, and stopped blocks kept sounding in the background.
- **Roomier phone layout:** prayer pages start right under the header (the window picture shows above the page only on
  the home page); slimmer frame and margins, longer lines; default text size 19 on phones (was 21; a size you chose is
  kept); ℣ and ℟ instead of the speaker words, with a key under the title; one emblem above each section heading so it
  keeps to one line; more space between sections. Prayer pages are about a fifth shorter on phones.

## 3.5.2

Kullanıcı sürümü: 3.5.1'den bu yana geliştirici sürümünde yapılan bütün değişiklikler.
User release: every change made in the developer build since 3.5.1.

- **Ezgili okuma:** başlıktaki nota simgesi, söylenen bölümleri (başlangıç niyazları, Gloria Patri, "Rab'be hamdedin" /
  Halleluya, Kyrie, niyazlar, okuyan–cemaat bölümleri, Büyük Litani) notalarıyla ve "Çal" düğmeleriyle gösterir; öteki
  metinler aynı kalır. Ezgiler: Merbecke (1550) ve geleneksel İngiliz Litani ezgisi. Notalar metinden hesaplanır.
  Ses rengi (insan sesi ↔ org), perde ve hız ayarlanabilir.
- **Günün duasını paylaş:** ana sayfada ve "Günün Duası" başlığının yanında, vitray renklerinde bir simge. Kart o anki
  metinden dua sayfasının görünümüyle çizilir ve telefonun paylaşma menüsüyle gönderilir.
- **Dua açıkken ekran kapanmaz.**
- **Çeviri yükleme çok daha kolay:** basılı Kutsal Kitap düzeninde metin, Word, web sayfası, eski Türkçe kodlama;
  MyBible, e-Sword ve MySword çevirileri; taranmış PDF açıklaması; ne bulunduğunu gösteren ayrıntılı rapor; çeviride
  olmayan kitaplar kitaplıktaki başka bir çeviriden.
- **Takvim:** bir güne dokununca bilgisi görünür, ikinci dokunuşta o günün duaları açılır.
- **Metin:** "Ya Allah / Ya Mesih" her yerde "Ey Allah / Ey Mesih" oldu; Litani'de okuyanın satırları artık kalın değil;
  küçük düzeltmeler. Cranmer yeni özellikleri anlatıyor.

- **Chant view:** the music note shows the sung parts (opening versicles, Gloria Patri, Praise ye the Lord / Alleluia,
  Kyrie, suffrages, versicles and responses, the Great Litany) with notes and play buttons; other texts stay as they are.
  Tones: Merbecke (1550) and the traditional English Litany chant; notes worked out from the text. Tone colour, pitch, speed.
- **Share the day's collect** from the home page and beside the collect heading, as a card in the office-page style.
- **The screen stays on** while praying.
- **Much easier Bible upload:** laid-out text, Word, web pages, old Turkish encoding; MyBible, e-Sword and MySword
  translations; scanned-PDF explanation; detailed report; missing books from another library translation.
- **Calendar:** tap a day for its details, tap again to open it.
- **Text:** "Ey Allah / Ey Mesih" everywhere; Litany reader lines no longer bold; small fixes. Cranmer explains the new features.

## 3.5.2-gelistirme.5

- **Ezgili okuma:** başlıktaki nota simgesi artık ezgi görünümünü açıp kapatır. Söylenen bölümler — başlangıç niyazları,
  Gloria Patri, "Rab'be hamdedin" / Halleluya, Kyrie, niyazlar ve öteki okuyan–cemaat bölümleri, Büyük Litani — notalarıyla
  ve her birinin kendi "Çal" düğmesiyle gösterilir; öteki metinler her zamanki gibi kalır. Dua saatlerinde ve sesli bölümü
  olan özel dualarda (Litani, aile duaları, vefat edenler için, Angelus) vardır.
- **Notalar metinden hesaplanır:** hece ve vurgu kurallarıyla; metin değişirse (düzenleme, metin güncellemesi, çağdaş ya
  da geleneksel biçim) ezgi de onunla değişir. Ezgiler: John Merbecke, *The Booke of Common Praier Noted* (1550);
  Büyük Litani için Hymnal 1982'deki geleneksel İngiliz Litani ezgisi (S 67, kamu malı). Okunan uzun satırlarda okuma
  notası bir kez yazılır, sözler altında akar.
- **Ayarlar:** ses rengi (insan sesi ↔ org), perde (yarım ses adımlarla), hız; açıklamasıyla birlikte. Düzenleme modunda
  ezgi görünümü kapanır.

- **Chant view:** the music note now turns the chant view on and off. Sung parts — opening versicles, Gloria Patri,
  "Praise ye the Lord" / Alleluia, Kyrie, suffrages and other versicles and responses, the Great Litany — appear with
  their notes and a play button each; all other texts stay as they are. In the offices and in devotions with sung parts.
- **Notes are worked out from the text** by syllable and stress rules, so the music follows any change (edits, text
  updates, either form). Tones: Merbecke (1550); for the Litany the traditional English Litany chant as in The Hymnal 1982
  (S 67, public domain). Long recited lines show the reciting note once with the words running on beneath it.
- **Controls:** tone colour (voice ↔ organ), pitch (semitone steps), speed, with an explanation. Off in edit mode.

## 3.5.2-gelistirme.4

- **Paylaşma simgesi yenilendi:** artık vitray süslemeleriyle aynı renklerde — koyu kurşun çizgili krem bir dua kartı,
  üzerinde kırmızı haç ve yaldızlı bir ok. Ana sayfada ve "Günün Duası" başlığının yanında daha görünür.
- **Sürüm notları:** her geliştirici sürümünün GitHub sayfasında artık bu dosyadan alınan değişiklik listesi yer alıyor.

- **Share icon redrawn** in the stained-glass colours of the app's emblems: a cream prayer card with dark leading, a
  crimson cross and a gilded arrow; easier to see on the home page and beside the collect heading.
- **Release notes:** every developer release on GitHub now lists its changes, taken from this file.

## 3.5.2-gelistirme.3

- **Günün duasını paylaş:** ana sayfada bayram satırının altında ve sabah/akşam duasında "Günün Duası" başlığının yanında.
  Kart her seferinde o anki metinden (seçilen biçim, metin güncellemeleri, düzenlemeler) dua sayfasının görünümüyle
  çizilir; önce önizleme açılır, "Paylaş" telefonun paylaşma menüsünü açar (Windows'ta resim kaydedilip panoya kopyalanır).
- **Dua açıkken ekran kapanmaz** (dua saatleri ve özel dualar); ana sayfada normale döner.
- **MyBible, e-Sword ve MySword çevirileri** öteki Kutsal Kitap dosyaları gibi yüklenebilir (zip içindekiler de);
  kilitli modüller ve açıklama/sözlük dosyaları açıkça belirtilir.

- **Share the day's collect** from the home page (under the feast line) and beside the *Günün Duası* heading in Morning and
  Evening Prayer. The card is drawn each time from the current text (form, text updates, edits) in the office-page style;
  a preview opens first, then the device's share menu (Windows: saved and copied).
- **The screen stays on** while an office or devotion is open.
- **MyBible, e-Sword and MySword translations** can be loaded like other Bible files (zipped too); locked modules and
  commentaries/dictionaries are explained.

## 3.5.2-gelistirme.2

- Cranmer'in ve README'nin çeviri yükleme açıklamaları yeni, esnek yükleme kurallarına göre yeniden yazıldı.
- Geliştirici kaynağına yapılan her değişiklik geliştirici uygulamalarını kendiliğinden yeniden oluşturur.

- Cranmer's and the README's upload explanations rewritten for the new, tolerant upload.
- Every change to the developer source now rebuilds the developer apps automatically.

## 3.5.2-gelistirme.1

- Çeviri yükleme çok daha hoşgörülü: basılı Kutsal Kitap düzeninde metin, Word, web sayfası, eski Türkçe Windows
  kodlaması; taranmış PDF açıklaması; ayrıntılı rapor; eksik kitaplar kitaplıktaki başka bir çeviriden.
- "Ya Allah / Ya Mesih" her yerde "Ey Allah / Ey Mesih" oldu.
- Takvimde bir güne dokununca bilgisi gösterilir, ikinci dokunuşta açılır.
- Litani'de okuyanın satırları artık kalın değil; küçük metin düzeltmeleri.

- Much more tolerant Bible upload (laid-out printed text, Word, web pages, old Turkish encoding, scanned-PDF explanation,
  detailed report, missing books from another library translation).
- "Ya Allah / Ya Mesih" → "Ey Allah / Ey Mesih" everywhere.
- Calendar: tap a day for its details, tap again to open it.
- Litany reader lines no longer bold; small text fixes.
