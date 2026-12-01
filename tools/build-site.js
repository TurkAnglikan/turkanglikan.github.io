/* Builds the website (GitHub Pages) into build/site:
 *   index.html          download page
 *   uygulama/           the user edition as a web app (iPhone, iPad, Mac, any browser)
 *   indir/GunlukDua.html  the user edition as one offline file
 *   guncelleme/         latest.json and the current texts, read by the installed apps
 *   node tools/build-site.js
 */
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.join(__dirname, ".."), out = path.join(root, "build", "site");
const REL = require("./release-info.js");
const run = (args) => cp.execFileSync(process.execPath, args, { cwd: root, stdio: "inherit" });

fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
run([path.join(__dirname, "build-www.js"), "www", "user"]);
fs.cpSync(path.join(root, "build", "www-user"), path.join(out, "uygulama"), { recursive: true });
run([path.join(__dirname, "build-single.js"), "user"]);
const info = REL.updateFiles(root, out);
fs.mkdirSync(path.join(out, "indir"), { recursive: true });
fs.copyFileSync(path.join(root, "out", "GunlukDua-" + info.version + ".html"), path.join(out, "indir", "GunlukDua.html"));
fs.mkdirSync(path.join(out, "img"), { recursive: true });
for (const f of ["logo.png", "wall-wide.webp", "wall-phone.webp", "cursor.png", "cursor@2x.png"]) fs.copyFileSync(path.join(root, "img", f), path.join(out, "img", f));
for (const f of ["icon-192.png", "icon.svg"]) fs.copyFileSync(path.join(root, f), path.join(out, f));
fs.mkdirSync(path.join(out, "fonts"), { recursive: true });
for (const f of fs.readdirSync(path.join(root, "fonts"))) if (/^(grenze|libre-caslon)/.test(f)) fs.copyFileSync(path.join(root, "fonts", f), path.join(out, "fonts", f));
fs.writeFileSync(path.join(out, ".nojekyll"), "");

const DL = REL.REPO + "/releases/latest/download/";
const date = new Date(info.textsTime).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const card = (id, title, text, buttons, note) => `
  <section class="card" id="${id}">
    <h2>${title}</h2>
    <p>${text}</p>
    <div class="btns">${buttons.map((b, i) => `<a class="btn${i ? " ghost" : ""}" href="${esc(b[1])}"${b[2] ? ` download` : ""}>${b[0]}</a>`).join("")}</div>
    ${note ? `<p class="note">${note}</p>` : ""}
  </section>`;

const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Günlük Dua — indir</title>
<meta name="description" content="Anglikan günlük dualar: sabah, öğle, akşam ve gece duası — çağdaş ve geleneksel Türkçe.">
<link rel="icon" href="icon-192.png" type="image/png">
<style>
@font-face { font-family: "Grenze Gotisch"; font-weight: 600; font-display: swap; src: url("fonts/grenze-gotisch-latin-ext-600-normal.woff2") format("woff2"); unicode-range: U+0100-024F, U+1E00-1EFF; }
@font-face { font-family: "Grenze Gotisch"; font-weight: 600; font-display: swap; src: url("fonts/grenze-gotisch-latin-600-normal.woff2") format("woff2"); unicode-range: U+0000-00FF; }
@font-face { font-family: "Libre Caslon Text"; font-weight: 400; font-display: swap; src: url("fonts/libre-caslon-text-latin-ext-400-normal.woff2") format("woff2"); unicode-range: U+0100-024F, U+1E00-1EFF; }
@font-face { font-family: "Libre Caslon Text"; font-weight: 400; font-display: swap; src: url("fonts/libre-caslon-text-latin-400-normal.woff2") format("woff2"); unicode-range: U+0000-00FF; }
:root { --ink: #2a211a; --soft: #5d5044; --paper: #fbf6ea; --crimson: #a8233b; --gold: #cfa24c; --blue: #22465f; }
* { box-sizing: border-box; }
html { cursor: image-set(url("img/cursor.png") 1x, url("img/cursor@2x.png") 2x) 1 1, auto; }
body { margin: 0; color: var(--ink); font: 17px/1.55 "Libre Caslon Text", Georgia, serif; background: #1b1714; min-height: 100vh; }
body::before { content: ""; position: fixed; inset: 0; z-index: -1; background: url("img/wall-wide.webp") center / cover no-repeat; }
@media (orientation: portrait) { body::before { background-image: url("img/wall-phone.webp"); } }
.page { position: relative; max-width: 46rem; margin: 2.5rem auto; padding: 2.2rem 2.4rem 2rem; background: var(--paper);
  border: 7px solid var(--crimson); outline: 1px dashed var(--gold); outline-offset: -13px; box-shadow: inset 0 0 0 3px var(--gold), 0 12px 40px rgba(0,0,0,.45); }
@media (max-width: 600px) { .page { margin: 0; min-height: 100vh; padding: 1.6rem 1.2rem; } }
header { display: flex; align-items: center; gap: 1rem; margin-bottom: .4rem; }
header img { width: 76px; height: 76px; }
h1 { margin: 0; font: 600 2.6rem/1 "Grenze Gotisch", serif; color: var(--crimson); letter-spacing: .01em; }
.sub { margin: .2rem 0 0; color: var(--soft); font-size: .95rem; }
.ver { margin: 1rem 0 1.4rem; padding: .6rem .9rem; border-left: 4px solid var(--gold); background: #f3ead4; font-size: .95rem; }
h2 { margin: 0 0 .3rem; font: 600 1.6rem/1.1 "Grenze Gotisch", serif; color: var(--blue); }
.card { padding: 1.1rem 0 1.2rem; border-top: 1px solid #e3d6b8; }
.card.mine { margin: 0 -1rem; padding: 1.1rem 1rem 1.2rem; background: #f6eedb; border: 1px solid var(--gold); border-radius: 3px; }
.card.mine h2::after { content: " · bu cihaz için"; font: italic 400 .85rem "Libre Caslon Text", serif; color: var(--crimson); }
.card p { margin: .2rem 0 .7rem; }
.btns { display: flex; flex-wrap: wrap; gap: .6rem; }
.btn { display: inline-block; padding: .55rem 1.1rem; background: var(--crimson); color: #fff; text-decoration: none; border-radius: 3px; font-size: .95rem; box-shadow: inset 0 0 0 1px rgba(255,255,255,.25); }
.btn:hover { background: #8d1c31; }
.btn.ghost { background: transparent; color: var(--crimson); border: 1px solid var(--crimson); }
.note { font-size: .88rem; color: var(--soft); }
footer { margin-top: 1.4rem; padding-top: 1rem; border-top: 1px solid #e3d6b8; font-size: .85rem; color: var(--soft); }
footer a, .note a { color: var(--blue); }
</style>
</head>
<body>
<main class="page">
  <header><img src="img/logo.png" alt=""><div><h1>Günlük Dua</h1><p class="sub">Anglikan günlük dualar — sabah, öğle, akşam ve gece · çağdaş ve geleneksel Türkçe</p></div></header>
  <p class="ver">Son sürüm <b>${esc(info.version)}</b> · metinler <b>${esc(date)}</b> tarihli. Kurulu uygulamalar yeni metinleri açılışta kendiliğinden alır; yeni program sürümü çıkınca da haber verir.</p>
${card("windows", "Windows", "Windows 10 ve 11 için. Kurulum programını indirip açın.", [["Kurulumu indir (.exe)", DL + "GunlukDua-Windows-Kurulum.exe"], ["Taşınabilir (.zip, kurulumsuz)", DL + "GunlukDua-Windows-tasinabilir.zip"]],
  "Windows “bilinmeyen yayımcı” uyarısı gösterebilir: <i>Ek bilgi → Yine de çalıştır</i> deyin. Yeni sürümü eskisinin üzerine kurabilirsiniz; ayarlarınız ve yüklediğiniz çeviriler kalır.")}
${card("android", "Android", "Android 5 ve sonrası için.", [["APK indir", DL + "GunlukDua-Android.apk"]],
  "İndirdikten sonra dosyaya dokunun; telefon izin isterse <i>Bu kaynaktan izin ver</i> deyin. Güncellerken yeni APK'yı aynı şekilde kurun; verileriniz kalır.")}
${card("apple", "iPhone, iPad ve Mac", "Uygulama tarayıcıda açılır ve internet olmadan da çalışır.", [["Web uygulamasını aç", "uygulama/"]],
  "iPhone/iPad: Safari'de açın, <i>Paylaş → Ana Ekrana Ekle</i>. Mac: Safari'de <i>Dosya → Dock'a Ekle</i>. Web uygulaması her zaman en son sürümdür.")}
${card("linux", "Linux", "64 bit Linux için.", [["İndir (.tar.gz)", DL + "GunlukDua-Linux.tar.gz"]], "Açıp klasördeki <code>gunluk-dua</code> dosyasını çalıştırın.")}
${card("file", "Tek dosya", "Kurulum gerektirmeyen tek bir HTML dosyası: çift tıklayınca herhangi bir tarayıcıda açılır.", [["GunlukDua.html indir", "indir/GunlukDua.html", true]])}
  <footer>
    Tüm sürümler: <a href="${REL.REPO}/releases">GitHub'daki sürümler</a> · Kaynak: <a href="${REL.REPO}">github.com/TurkAnglikan/turkanglikan.github.io</a><br>
    Kaynak metinler: Book of Common Prayer (1662 ve 1979, kamu malı). Türkçe metin KKDEU ve 1941 Kitabı Mukaddes'in dilini izler.
  </footer>
</main>
<script>
(function () {
  var ua = navigator.userAgent, id = /Android/i.test(ua) ? "android" : /iPhone|iPad|iPod|Macintosh/i.test(ua) ? (/Macintosh/.test(ua) && !("ontouchend" in document) ? "apple" : "apple") : /Windows/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux" : "";
  var el = id && document.getElementById(id);
  if (el) { el.classList.add("mine"); el.parentNode.insertBefore(el, document.querySelector(".card")); }
})();
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(out, "index.html"), html);
console.log("Site ready: build/site (" + info.version + ", texts " + info.textsId + ")");
