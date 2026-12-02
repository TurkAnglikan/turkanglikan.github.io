# Günlük Dua — Anglican Daily Prayer in Turkish

The four daily offices — **Sabah** (Morning), **Öğle** (Midday), **Akşam** (Evening) and **Gece** (Night Prayer / Compline) — in two forms of Turkish:

| | Geleneksel (traditional) | Çağdaş (modern) |
|---|---|---|
| Morning and Evening Prayer | Book of Common Prayer **1662** | Book of Common Prayer **1979** (Rite II) |
| Midday and Night Prayer | Book of Common Prayer **1979** | Book of Common Prayer **1979** |
| Calendar and lectionary | 1662 Calendar, Table of Lessons, 30-day psalter | 1979 Calendar, two-year Daily Office Lectionary |
| Turkish style | *Kitabı Mukaddes* (1941) | *Kutsal Kitap ve Deuterokanonik Kitaplar* (KKDEU) |
| Deuterocanonical readings | KKDEU (not in the 1941 Bible) | KKDEU |

Open `index.html` in a browser, or run `Gunluk Dua.exe` from the Windows build. Nothing needs the internet except the Bible-reading links.

## Why the 1979 book for Midday and Compline

Common Worship (Church of England) was requested first. Its copyright terms forbid altering or translating the texts, or putting them in an app, without written permission from the Archbishops' Council. No other CofE-authorised Midday or Compline exists in public-domain contemporary English. So, as instructed, the public-domain 1979 BCP is used for both forms. If permission for Common Worship is obtained later, the texts can be swapped in `content/traditional.js` (`noonday`, `compline`) and `content/modern.js`.

## Editions

The app is built in two editions from the same files:

| | **Kullanıcı (user)** | **Geliştirici (developer)** |
|---|---|---|
| For | everyone you share it with | you, to prepare texts |
| Edit mode, *Kalıcı yap*, export/import of edits | — (not in the program at all) | ✓ |
| Edits saved on the device | ignored | applied |
| Text files | packed (`resources\app.asar` on Windows, inside the APK) | open in `resources\app\content` |
| Desktop developer tools | off | on (menu, Alt → Görünüm) |
| Windows install folder | `%LOCALAPPDATA%\Programs\Gunluk Dua` | `…\Gunluk Dua Gelistirici` |
| Android package | `tr.gunlukdua.app` — "Günlük Dua" | `tr.gunlukdua.app.dev` — "Günlük Dua (Geliştirici)" |
| Files | `GunlukDua-…` | `GunlukDua-Gelistirici-…` |

Both editions can be installed side by side. Bible uploads and settings are kept per device (on a desktop the two editions share them). Workflow: prepare texts in the developer edition and press *Kalıcı yap*, copy the changed `content/modern.js` / `content/traditional.js` into the source folder, and build the user edition for distribution.

Building: `node tools/build-www.js [www|electron] [user|developer]`, `node tools/build-single.js [user|developer]`, `sh tools/build-apk.sh [user|developer]`, and for Windows `makensis -DEDITION=user|developer -DVERSION=… -DSRC=<app folder> tools/installer/installer.nsi`. The edit-only parts are marked in the sources (`<!--EDIT-->`, `/*EDIT*/`, `// EDIT-BEGIN`) and are removed from the user build.

**Bible references** in the services (the reference under a reading, psalm headings) are links: they open the passage in the browser — bible.com (KKDEU for the modern form, 1941 for the traditional); deuterocanonical readings link to KKDEU in both forms, since the 1941 Bible does not contain them.

## Features

- **Calendar** (button in the header, or click the date): month view for the calendar of the selected form (1662 or 1979). Colours: plain = no feast, beige = lesser feast or commemoration (black-letter day), pink = principal feast or holy day (red-letter day). The bar under each date shows the liturgical colour. Tap a day once to see its date, name, liturgical colour, season and rank below the calendar; tap it again (or press *Bu günün dualarını aç*, or double-click) to open its prayers.
- **Settings (Aa):** light / sepia / dark theme; text size (slider or A− / A+); rubric colour black or red; one or two evening readings (modern).
- **Ctrl+F** (or the Ara button) searches inside the current office, with a match count, ↑ / ↓ (or Enter / Shift+Enter) and Esc to close. **Ctrl+C / Ctrl+V / Ctrl+A** work everywhere, and right-click gives Copy / Paste in the desktop app.
- **Bible library:** upload translations and choose which one is used for modern readings, traditional readings and traditional deuterocanonical readings. Without a translation, each office lists its passages at the bottom with links.
- **Edit mode:** change any text in the app itself (see *Editing texts*).
- Arrow keys ← / → move between days.
- **Share the day's collect:** *Bugünün duasını paylaş* under the feast line on the home page, and a small icon (a cream prayer card with a crimson cross and a gilded arrow, in the emblems' stained-glass colours) beside the *Günün Duası* heading in Morning and Evening Prayer. A card is drawn on the device each time from the text as it is then — the chosen form, text updates and edits included — in the look of the office page (crimson-and-gold frame, chalice roundel, gothic drop cap, liturgical colour, the app's name). A preview opens first; *Paylaş* hands it to the phone's share menu (any app). Where there is no share menu (the Windows app, some browsers) the picture is saved and copied, ready to paste. Only the collect is shared, never Bible text.
- **Chant view (ezgili okuma):** the music note beside the day's name turns it on. Sung parts appear on a red four-line staff with square notes above the syllables, each with a play button (a wordless voice and/or organ gives the pitch and rhythm; tone colour, pitch and speed can be set); every other text stays as usual. Tones: John Merbecke, *The Booke of Common Praier Noted* (1550, from Andrew Dunning's CC0 transcription) for the versicles and responses, Gloria Patri, Praise ye the Lord / Alleluia, Kyrie and suffrages; the traditional English Litany chant (The Hymnal 1982, S 67, public domain) for the Great Litany. The sound (a wordless sung vowel and an organ, with a little church echo) is computed for the whole piece when play is pressed and then played back like a recording, so slow phones never fall behind. Nothing is stored as fixed notes: `js/chant.js` splits the current text into Turkish syllables, finds the word stress and applies each tone's rule, so edits and text updates are sung too. Hidden in edit mode.
- **Phones:** prayer pages start right under the header; speakers are marked ℣ (reader) and ℟ (people) with a key under the office title; each section heading has one emblem above it; the default text size is 19 (21 on larger screens).
- **The screen stays on** while an office or devotion is open (Android: the app keeps the screen awake; browsers and the Windows app: the Wake Lock API). Leaving the office lets the screen sleep again.

## Design

The whole app follows the stained-glass windows of the wallpaper: crimson, gold, deep blue and teal, with dark "leading" lines.

- **Logo:** `img/logo.png` (header), `icon.ico` (Windows window, shortcuts, installer), `icon-192.png` / `icon-512.png` (web, phones), `android-app/res/mipmap-*` (Android). Replace these files (same names and sizes) to change it.
- **Wallpaper:** the cathedral picture around the page, in three shapes: `img/wall-wide.webp` (landscape screens), `img/wall-tablet.webp` (portrait tablets), `img/wall-phone.webp` (phones). The page itself always sits on its own paper, so the picture never runs behind the text. In the dark theme the picture is slightly dimmed.
- **Page frame:** a crimson band with gold quarries between dark leading, like the window borders, with a fine gold rule inside.
- **Emblems:** small stained-glass roundels (crimson rim with gold quarries, blue diapered field, emblem in gold, cream, crimson and teal) beside every section heading, the office title and the office tabs: candle for the opening, heart for confession, dove for absolution, lyre for psalms, book for readings, Chi-Rho for the creed, censer for prayers, chalice for the collect of the day, fish for mission, sunrise / sun / lamp / moon for the four offices. Colours are fixed. They are original drawings in `js/ornaments.js`, where the heading-to-emblem map is too.
- **Drop caps:** a gothic initial (Grenze Gotisch, SIL OFL) in gold on a blue diapered field inside a crimson frame with gold quarries — on prayers, collects, the confession, the creed, the Te Deum, canticles and the Lord's Prayer, not on responses. Switched off in edit mode so the whole text stays editable.
- **Cursor:** the illuminated arrow (`img/cursor.png`, `img/cursor@2x.png`) in the desktop app and on the website; text fields keep the text cursor.

## Uploading Bible texts

Settings → **Çeviri yükle…** → drag files in or click to choose (several files at once is fine, e.g. one USFM file per book). The app detects the format and shows a report — Old and New Testament books found and missing, chapters that may be incomplete, a sample verse — then asks for a name and a role. If nothing is found it shows the file's first lines and what it looks for. Books missing from the chosen translation are read from another translation in the library (never one chosen for the other form), otherwise shown as links. Supported formats:

| Format | Notes |
|---|---|
| USFM (`.usfm`, `.sfm`) | Publishers' standard format; footnotes and cross-references are removed. |
| USX (`.usx`) | Paratext / Digital Bible Library XML. |
| OSIS (`.xml`, `.osis`) | Including milestone verses. |
| Zefania XML | Common in free Bible software. |
| JSON | This app's own format `{meta:{name}, books:{GEN:{"1":{"1":"…"}}}}`, verse lists `[{book, chapter, verse, text}]`, nested `{Genesis:{"1":["…"]}}`, and getBible-style files. |
| CSV / TSV | Columns book, chapter, verse, text (header optional; Turkish headers kitap, bölüm, ayet, metin work too). |
| Plain text (`.txt`) | Either one entry per line — a verse `Yaratılış 1:1 Başlangıçta…`, a passage `Matta 6:9–13 Ey göklerde olan…` (several verses without numbers) or a whole chapter `Mezmur 95 Gelin, RAB'be…` — **or** laid out like a printed Bible: a book title line (`YARATILIŞ`, `MATTA İNCİLİ`, `Pavlus'un Romalılar'a Mektubu`), chapter headings (`1. Bölüm`, `BÖLÜM 1`, `Bap 1`, `Chapter 1`, `Yaratılış 1` or a lone number) and verse numbers at line starts or inside paragraphs (`1 Başlangıçta … 2 Yer boştu…`, also `1.`, `(1)`, `[1]`, glued `2Yer`). Numbers count as verse numbers only when they continue the sequence; short section headings are dropped. UTF-8 or the old Turkish Windows encoding (detected). |
| Word (`.docx`), web page (`.html`) | Turned into lines and read like plain text. |
| MyBible, e-Sword, MySword | Translations made for these Bible programs: MyBible (`….SQLite3`, also zipped), e-Sword (`.bblx`, `.bbli`) and MySword (`.bbl.mybible`). They are small SQLite databases, read on the device with sql.js (loaded only when such a file is chosen). Strong's numbers, notes and formatting are removed. Paid or locked modules keep their text encrypted and can't be read; commentaries and dictionaries are recognised and refused with an explanation. |
| PDF | Any PDF with selectable text, in either plain-text layout (raised verse numbers and large chapter numbers are handled). Scanned PDFs (pictures of pages) can't be read; the app says so and suggests what to do. |

Book names can be in KKDEU, 1941 or English form, abbreviations, USFM codes or 1–66 numbers. Translations are stored on the device (IndexedDB) and can be renamed or deleted.

For a traditional reading from a deuterocanonical book, the app first uses the translation set as *Geleneksel — deuterokanonik*, then the traditional translation.

**Copyright.** KKDEU and the 1941 *Kitabı Mukaddes* are © Kitabı Mukaddes Şirketi. Their notice allows quotation without written permission only up to 100 verses and not a whole book, so no Bible text is bundled. Upload only texts you have permission to use.

## Editing texts

There are two ways.

**1. In the app:** Settings → *Düzenleme modunu aç*. Every text gets a dashed outline; click, type, then press Enter or click elsewhere. Changed texts are marked with a line on the left. At first the changes are kept on this device only, per form, and apply wherever that text appears (e.g. editing the Gloria once changes it everywhere). *Dışa aktar* saves them to a JSON file, *İçe aktar* loads that file on another device, and *Tümünü sıfırla* restores the originals.

**Kalıcı yap** (in the edit bar or in Settings; click twice to confirm) writes the changes into the app's own text files:
- *Desktop app:* `content/modern.js` and `content/traditional.js` are rewritten directly and the app reloads. Before each save the old files are copied to `content/yedek/<date-time>/`, so any change can be undone by copying a file back. *Metin dosyalarını aç* opens the folder. A change the app can't place in the files (rare: a text assembled by the program) stays as an on-device edit and is reported.
- *Web version:* the files on a website can't be changed from a browser, so the two updated files are downloaded instead; put them in the `content` folder of the website (see *Sharing the app*).

**2. In the files (permanent, for everyone):** all wording is in plain JavaScript files in `content/`. Open one in any text editor (Notepad, VS Code), change the text between the quotation marks, save and reload the app. Keep the quotation marks and commas; write `\"` for a quotation mark inside a text. In the Windows build the files are in `resources\app\content\` next to `Gunluk Dua.exe` (the app is packaged without asar so these stay editable).

| File | Contents |
|---|---|
| `content/traditional.js` | Traditional texts: the 1662 Morning and Evening Prayer, every 1662 collect, the canticles, Creed, Litany-type prayers, and Midday and Compline from the 1979 book. Section headings (`sec`), rubrics (`rub`) and responses (`r`) are separate keys. |
| `content/modern.js` | Modern texts: 1979 Rite II Morning and Evening Prayer, Midday, Compline, canticles, and all 1979 collects (`proper`). The collect endings are the variables `E`, `E2` and `E3` at the top. |
| `content/calendar-traditional.js` | Traditional names of Sundays, seasons, red-letter days, black-letter days and fasts. |
| `content/calendar-modern.js` | Modern names of Sundays, seasons, holy days and lesser feasts. |
| `content/names.js` | Bible book names (KKDEU and 1941 forms), weekdays, months. |

## Translation notes

**Modern (KKDEU style):** *Tanrı*, *RAB/Rab*, *Kutsal Ruh*, *lütuf* (grace), *esenlik*, *yücelik*, *hükümranlık*, *elçi* (apostle), *müjde* (gospel), *Bakire* (Virgin), *hor görmek* (shun), *kutsallar*, *paydaşlık*, *Her Şeye Gücü Yeten*, *Halleluya*, *Amin*; *O / O'nun* capitalised for God; apostrophes on proper names. Response to "Rab sizinle olsun": "Seninle de olsun."

**Traditional (1941 style):** *Allah*, *Ruhulkudüs*, *inayet*, *selâmet*, *izzet*, *melekût*, *resul*, *mukaddes*, *Peder* (priest), *Episkopos* (bishop), *hamd*, *-eyle*, *ta ki*, circumflexes kept. This version applies the requested corrections:
- capital **O / O'nun**, **Sen / Seni / Sana / Senin …** for God and Christ (in both versions; also **Ad / Adın / Adı …** in the modern one), *Bakire* for the Virgin Mary, *amentü* for the Creed, and apostrophes on all proper names (*Allah'ın*, *Mesih'e*, *Ruhulkudüs'ün*);
- *dirildi / dirilmek / diriliş* everywhere instead of *kıyam*;
- Creed: "… İsa Mesih'e iman ederim … oturdu … yargılamak için tekrar gelecektir … mukaddes Evrensel kiliseye, azizlerin iştirakına, günahların afvına, bedenin dirilişine ve ebedî hayata iman ederim";
- "Rab sizinle olsun. / Ve senin ruhunla."; "Sana kulluk etmek tam hürriyettir"; "hizmetçilerine yetki ve emir vermiştir"; "takva ile, doğruluk ile ve ağır başlılıkla yaşıyalım"; "Çobanlarımızın" capitalised; the redundant "yine o Rabbimiz İsa Mesih" removed;
- saints under their Turkish names where one exists (*Altınağızlı Yuhanna*, *Aya Yorgi*, *Myra (Demre) Episkoposu Aziz Nikolaos*).

**Adaptations from the 1662 text:** prayers for the King are generalised to "those who govern us"; the prayer for the Royal Family and the State Services (29 May, 5 November) are omitted.

**1979 calendar choices:** only the lesser feasts of the 1979 book itself (no trial-use additions); Independence Day omitted. Lesser feasts are not kept on Sundays, in Holy Week, Easter Week or Ash Wednesday. Martyrs, apostles and evangelists are red, other holy days white.

## Sharing and updating (GitHub)

**Website:** https://turkanglikan.github.io/ — the download page for everyone. It offers the user edition only:

| Device | Download | Notes |
|---|---|---|
| Windows | `GunlukDua-Windows-Kurulum.exe` (or the portable `.zip`) | Installs for the current user, no administrator rights. Not code-signed: *Ek bilgi → Yine de çalıştır*. A new version installs over the old one. |
| Android | `GunlukDua-Android.apk` | Tap the file, allow installing from that source. A new version installs over the old one (same signing key). |
| iPhone, iPad, Mac | the web app at `/uygulama/` | Safari → Share → *Ana Ekrana Ekle* (Mac: File → Add to Dock). Always the newest version. |
| Linux | `GunlukDua-Linux.tar.gz` | Extract, run `gunluk-dua/gunluk-dua`. |
| Any computer | `indir/GunlukDua.html` | One offline file. |

The download buttons point at `releases/latest/download/<name>`, so they always fetch the newest GitHub release; release files keep the same names in every version.

**How updates reach people**

- *Texts* — automatic. Each time the user app opens (Windows, Linux, Android, single file), it reads `guncelleme/latest.json` from the website. If newer texts were published, it downloads `guncelleme/texts-<id>.json`, checks it (plain data only: every entry must keep its kind, and no markup is accepted) and uses it from then on, even offline. The web app always has the newest texts. *Ayarlar → Güncellemeler* shows the program version and the date of the texts, with a button to check now.
- *Program* — when `package.json` on GitHub has a higher version than the installed app, the app shows "Yeni sürüm var: … — İndir", which opens the download page. People install the new version over the old one; settings and uploaded Bibles stay.
- The developer edition never takes texts from the website (its own files are the source), but it does announce new program versions.

**Publishing new texts (your “approve” step)**

1. In the developer edition, edit and press *Kalıcı yap*.
2. *Metin dosyalarını aç* shows `modern.js` and `traditional.js`. Press *GitHub'da yayımla* (or open https://github.com/TurkAnglikan/turkanglikan.github.io/upload/main/content), drag the two files in, and press *Commit changes*.
3. GitHub Actions (*Yayın durumu*) checks the texts — every office of every day 2025–2031 must build — and publishes the website. If the check fails, nothing is published and everyone keeps the previous texts. A run takes 1–3 minutes.

**Publishing a new program version.**
1. Raise `version` in `package.json` and `android:versionCode`/`versionName` in `android-app/AndroidManifest.xml`.
2. Sign the Android app on your own machine (the key never goes to GitHub): `KEYPASS=… sh tools/build-apk.sh user`, then copy `out/GunlukDua-<version>.apk` to `android-app/release/GunlukDua-Android.apk`.
3. Push, then push a tag `v<version>` (or Actions → *Sürüm yayımla* → *Run workflow*). The workflow `.github/workflows/release.yml` builds the Windows installer and portable zip (on a Windows machine, with the program icon), the Linux package and the single file, and publishes the release with the APK. Installed apps then show the new-version notice.

**Trial versions (deneme).** A bigger change can be tried without touching the published version:
- The work lives on the `deneme` branch with a version like `3.4.0-deneme.1`.
- The web version appears at https://turkanglikan.github.io/deneme/ (the real web app stays at `/uygulama/`).
- *Actions → Sürüm yayımla → Run workflow → branch: deneme* makes a **pre-release** with `GunlukDua-Deneme-…` files. The download page never shows pre-releases.
- The trial Android app installs beside the real one as "Günlük Dua (Deneme)"; the trial Windows zip runs without installing and keeps its own settings.
- **Keep it:** merge `deneme` into `main`, set the final version (e.g. `3.4.0`) and publish a normal release.
- **Throw it away:** delete the `deneme` branch (*Code → Branches → 🗑*) and the pre-release (*Releases → the deneme release → Delete*). The next site build removes `/deneme/`. Uninstall "Günlük Dua (Deneme)" from phones. Nothing else changes.

**Files in this system:** `js/release.js` (version and texts the app was built with; written by `tools/release-info.js`), `js/updates.js` (the update check), `tools/build-site.js` (the website), `.github/workflows/site.yml` (the automatic build). To move the site elsewhere, change `SITE` and `REPO` in `tools/release-info.js` and the links in `index.html`.

**Keep private:** `android-app/gunlukdua.jks` and its password are never put in the repository (see `.gitignore`). Android only installs an update over an existing copy if it is signed with the same key.

**What other people need.** Bible texts are not included: each person uploads their own licensed translation in Settings, on each device. The 1662 Prayer Book is under Crown copyright in the United Kingdom; distribution there should be cleared with the Crown's patentee (Cambridge University Press).

**Later: app stores.** Google Play needs the Capacitor steps below (Android Studio, a signed bundle, a one-off developer fee). Apple's App Store needs a Mac with Xcode and a paid developer account. The Microsoft Store accepts the Windows build.

## Changes

Each version's changes are listed in `DEGISIKLIKLER.md` (Turkish and English, newest first). The developer build copies the matching section into the notes of its GitHub release.

## Building

```
npm test                 # every office, both forms, every day 2025–2031; and the Bible importer
npm run serve            # local web server on http://localhost:8080
npm run build:win        # Windows app in dist/ (needs Node 18+)
```

### Phone (Android / Play Store, later iOS)

The app is an offline web app (service worker + manifest), so it can be installed from a browser on a phone ("Add to Home screen") as soon as it is hosted on HTTPS. For the Play Store it is wrapped with Capacitor (configuration included):

1. Install Node 18+, Android Studio and a JDK 17.
2. `npm install`
3. `npm run android:init` (first time; creates `android/`), afterwards `npm run android:sync` after each change.
4. `npm run android:open`, then in Android Studio: *Build → Generate Signed Bundle (AAB)*.
5. Upload the `.aab` in the Google Play Console. Change `appId` in `capacitor.config.json` to your own domain-style id before the first upload; it cannot be changed later.

iOS works the same way with `npx cap add ios` on a Mac with Xcode. When you change files, raise `VERSION` in `sw.js` so installed copies update.

## Sources and licences

- 1979 Book of Common Prayer: public domain. 1662 Book of Common Prayer: public domain outside the UK (Crown copyright in the UK).
- 1979 Daily Office Lectionary data: reubenlillie/daily-office (MIT).
- Design: after dailyoffice2019.com (MIT). Fonts: Libre Caslon Text (SIL OFL, `fonts/OFL.txt`), Grenze Gotisch for drop caps (SIL OFL, `fonts/OFL-GrenzeGotisch.txt`). Logo, wallpaper and cursor images supplied by the project.
- Bible links: bible.com versions 2308 (KKDEU) and 2028 (KMEYA).
- PDF reading: pdf.js 3.11 (Apache 2.0, `lib/pdfjs-LICENSE.txt`).
- Chant: John Merbecke, *The Booke of Common Praier Noted* (1550), transcription by Andrew Dunning (CC0, github.com/sarum-chant/bcp-noted); The Great Litany, The Hymnal 1982 S 67 (© 1927 Wallace Goodrich, public domain).
- MyBible / e-Sword / MySword reading: sql.js 1.13 (MIT, `lib/sqljs-LICENSE.txt`); its WebAssembly part is kept as text in `lib/sql-wasm-bin.js` so nothing has to be fetched.

## Please review

- A native speaker, ideally clergy, should check all translations, especially the collects and the new 1979 texts.
- Turkish saints' names: forms such as *Aziz Nikolaos* vs *Noel Baba* and the names of later Western saints are choices that may need local preference.
- KKDEU and 1941 book names for some smaller books (Bel ile Ejderha, the letters to individuals) are unverified.
- The 1662 Table of Lessons was transcribed from an online edition; spot-check it against a printed Prayer Book.
