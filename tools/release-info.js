/* Release information shared by the build and the website.
 *   info(root)              → {version, schema, textsId, textsTime, site}
 *   releaseJs(info)         → text of js/release.js
 *   updateFiles(root, dir)  → writes guncelleme/latest.json and guncelleme/texts-<id>.json into dir
 * Run directly to refresh js/release.js:  node tools/release-info.js
 */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), cp = require("child_process");

const SITE = "https://turkanglikan.github.io/";
const REPO = "https://github.com/TurkAnglikan/turkanglikan.github.io";
const SCHEMA = 1;   // raise only if the shape of the text files changes so that older apps could not use them

function texts(root) {
  const load = (f) => { const p = path.join(root, "content", f); delete require.cache[require.resolve(p)]; return require(p); };
  return { modern: load("modern.js").modern, traditional: load("traditional.js").traditional };
}
function textsTime(root) {
  try {
    const t = cp.execSync('git log -1 --format=%cI -- content/modern.js content/traditional.js', { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    if (t) return new Date(t).toISOString();
  } catch (e) { }
  const m = Math.max(...["modern.js", "traditional.js"].map((f) => fs.statSync(path.join(root, "content", f)).mtimeMs));
  return new Date(Math.floor(m / 1000) * 1000).toISOString();
}
function info(root) {
  const T = texts(root);
  return {
    version: require(path.join(root, "package.json")).version,
    schema: SCHEMA,
    textsId: crypto.createHash("sha256").update(JSON.stringify(T)).digest("hex").slice(0, 12),
    textsTime: textsTime(root),
    site: SITE
  };
}
function releaseJs(i) {
  return "/* Written when the app is built (tools/release-info.js): program version and the texts it came with. */\n" +
    "var GD_RELEASE = " + JSON.stringify(i) + ";\n";
}
function updateFiles(root, dir) {
  const i = info(root), out = path.join(dir, "guncelleme");
  fs.mkdirSync(out, { recursive: true });
  const name = "texts-" + i.textsId + ".json";
  fs.writeFileSync(path.join(out, name), JSON.stringify({ schema: i.schema, id: i.textsId, time: i.textsTime, texts: texts(root) }));
  fs.writeFileSync(path.join(out, "latest.json"), JSON.stringify({
    app: i.version, schema: i.schema, id: i.textsId, time: i.textsTime, texts: name,
    download: SITE, release: REPO + "/releases/latest"
  }, null, 2));
  return i;
}
module.exports = { info, releaseJs, updateFiles, SITE, REPO };

if (require.main === module) {
  const root = path.join(__dirname, "..");
  const i = info(root);
  fs.writeFileSync(path.join(root, "js/release.js"), releaseJs(i));
  console.log(i);
}
