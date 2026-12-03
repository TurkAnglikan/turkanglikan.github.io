/* Copies the app into a build folder, for one target and one edition.
 *   node tools/build-www.js [www|electron] [developer|user]
 *   www      → build/www            (developer)   build/www-user        (user)
 *   electron → build/electron       (developer)   build/electron-user   (user)
 * The user edition has no editing: the edit markup (<!--EDIT--> … <!--/EDIT-->) and the
 * permanent-change script are left out, js/edition.js says "user", and the desktop shell
 * gets no file-saving bridge and no developer tools.
 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const target = process.argv[2] === "electron" ? "electron" : "www";
const edition = process.argv[3] === "user" ? "user" : "developer";
const out = path.join(root, "build", target + (edition === "user" ? "-user" : ""));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const items = ["index.html", "app.css", "manifest.webmanifest", "sw.js", "icon.svg", "icon.ico", "icon-192.png", "icon-512.png", "content", "data", "js", "lib", "img", "fonts"];
for (const it of items) fs.cpSync(path.join(root, it), path.join(out, it), { recursive: true });
const version = require(path.join(root, "package.json")).version;

const REL = require("./release-info.js");
fs.writeFileSync(path.join(out, "js/release.js"), REL.releaseJs(REL.info(root)));
fs.writeFileSync(path.join(out, "js/edition.js"), '/* Edition, set when the app is built. */\nvar GD_EDITION = "' + edition + '";\n');
if (edition === "user") {
  let html = fs.readFileSync(path.join(out, "index.html"), "utf8").replace(/<!--EDIT-->[\s\S]*?<!--\/EDIT-->\n?/g, "");
  fs.writeFileSync(path.join(out, "index.html"), html);
  fs.rmSync(path.join(out, "js/apply-overrides.js"), { force: true });
  fs.rmSync(path.join(out, "js/github-send.js"), { force: true });
  // and the editing code itself
  let app = fs.readFileSync(path.join(out, "js/app.js"), "utf8").replace(/[ \t]*\/\*EDIT\*\/[\s\S]*?\/\*\/EDIT\*\/\n?/g, "");
  fs.writeFileSync(path.join(out, "js/app.js"), app);
  let sw = fs.readFileSync(path.join(out, "sw.js"), "utf8").replace(/^\s*"js\/apply-overrides\.js",\n/m, "").replace(/^\s*"js\/github-send\.js",\n/m, "").replace(/var VERSION = "([^"]*)";/, 'var VERSION = "$1-user";');
  fs.writeFileSync(path.join(out, "sw.js"), sw);
} else {
  let html = fs.readFileSync(path.join(out, "index.html"), "utf8").replace(/<!--\/?EDIT-->\n?/g, "");
  fs.writeFileSync(path.join(out, "index.html"), html);
}

if (target === "electron") {
  let main = fs.readFileSync(path.join(root, "electron/main.js"), "utf8").replace(/const EDITION = "[^"]*";/, 'const EDITION = "' + edition + '";');
  fs.writeFileSync(path.join(out, "main.js"), main);
  if (edition === "user") fs.writeFileSync(path.join(out, "preload.js"), "/* User edition: no desktop functions are given to the page. */\n");
  else fs.copyFileSync(path.join(root, "electron/preload.js"), path.join(out, "preload.js"));
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "electron/package.json"), "utf8"));
  pkg.version = version;
  if (/-deneme/.test(version) && edition === "user") { pkg.name += "-deneme"; pkg.productName += " (Deneme)"; }   // trial: its own settings folder, beside the real app
  pkg.description = pkg.description + (edition === "user" ? "" : " (geliştirici sürümü)");
  fs.writeFileSync(path.join(out, "package.json"), JSON.stringify(pkg, null, 2));
  // the user edition needs no edit-related helper in the desktop shell either
  if (edition === "user") { fs.rmSync(path.join(out, "js/apply-overrides.js"), { force: true }); fs.rmSync(path.join(out, "js/github-send.js"), { force: true }); }
}
console.log("Ready:", path.relative(root, out), "(" + edition + ")");
