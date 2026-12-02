/* Builds one self-contained HTML file: styles, fonts, pictures, scripts, data, pdf.js and sql.js inside.
 * Open it by double-clicking; nothing else is needed.
 *   node tools/build-single.js [user|developer]   → out/GunlukDua-<v>.html  or  out/GunlukDua-Gelistirici-<v>.html */
const fs = require("fs"), path = require("path"), cp = require("child_process");
const top = path.join(__dirname, ".."), edition = process.argv[2] === "developer" ? "developer" : "user";
cp.execFileSync(process.execPath, [path.join(__dirname, "build-www.js"), "www", edition], { stdio: "ignore" });
const root = path.join(top, "build", edition === "user" ? "www-user" : "www"), rd = (f) => fs.readFileSync(path.join(root, f));
const js = (t) => t.toString("utf8").replace(/<\/script/gi, "<\\/script");
let html = rd("index.html").toString("utf8");
const MIME = { woff2: "font/woff2", png: "image/png", webp: "image/webp", jpg: "image/jpeg", svg: "image/svg+xml" };
let css = rd("app.css").toString("utf8").replace(/url\(\s*["']?((?:fonts|img)\/[^)"']+)["']?\s*\)/g, (_, f) => 'url("data:' + MIME[f.split(".").pop()] + ";base64," + rd(f).toString("base64") + '")');
html = html.replace('<link rel="manifest" href="manifest.webmanifest">\n', "")
  .replace('<link rel="icon" href="icon-192.png" type="image/png">', '<link rel="icon" type="image/png" href="data:image/png;base64,' + rd("icon-192.png").toString("base64") + '">')
  .replace('<link rel="apple-touch-icon" href="icon-192.png">', "")
  .replace('src="img/logo.png"', 'src="data:image/png;base64,' + rd("img/logo.png").toString("base64") + '"')
  .replace('src="img/amblem.webp"', 'src="data:image/webp;base64,' + rd("img/amblem.webp").toString("base64") + '"')
  .replace('<link rel="stylesheet" href="app.css">', () => "<style>\n" + css + "\n</style>")
  .replace(/<script src="([^"]+)"><\/script>/g, (_, src) => "<script>/* " + src + " */\n" + js(rd(src)) + "\n</script>");
const libs = ["lib/pdf.worker.min.js", "lib/pdf.min.js", "lib/sql-wasm.js", "lib/sql-wasm-bin.js"].map((f) => '<script type="text/x-gd-lib" data-src="' + f + '">' + js(rd(f)) + "</script>").join("\n");
html = html.replace("</body>", libs + "\n</body>");
const version = require(path.join(top, "package.json")).version;
fs.mkdirSync(path.join(top, "out"), { recursive: true });
const out = path.join(top, "out", (edition === "user" ? "GunlukDua-" : "GunlukDua-Gelistirici-") + version + ".html");
fs.writeFileSync(out, html);
console.log("Built", path.relative(top, out), (fs.statSync(out).size / 1048576).toFixed(1) + " MB", "(" + edition + ")");
