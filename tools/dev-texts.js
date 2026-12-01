/* Developer text channel (private repository only): writes guncelleme/latest.json and guncelleme/dev-<id>.json
 * from content/modern.js and content/traditional.js. The developer app reads them with its read-only key,
 * applies the texts at once and saves the two files into its own content folder.
 *   node tools/dev-texts.js <out-dir>
 * The id is the same fingerprint the app computes for the texts it was started with (js/updates.js → fingerprint). */
const fs = require("fs"), path = require("path"), cp = require("child_process");
const root = path.join(__dirname, ".."), out = process.argv[2] || path.join(root, "build", "dev-texts");
function fingerprint(str) { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8) + "-" + str.length.toString(36); }
const load = (f) => { const p = path.join(root, "content", f); delete require.cache[require.resolve(p)]; return require(p); };
const texts = { modern: load("modern.js").modern, traditional: load("traditional.js").traditional };
const id = fingerprint(JSON.stringify(texts));
let time = new Date().toISOString();
try { const t = cp.execSync("git log -1 --format=%cI -- content/modern.js content/traditional.js", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); if (t) time = new Date(t).toISOString(); } catch (e) { }
const raw = { modern: fs.readFileSync(path.join(root, "content/modern.js"), "utf8"), traditional: fs.readFileSync(path.join(root, "content/traditional.js"), "utf8") };
fs.mkdirSync(path.join(out, "guncelleme"), { recursive: true });
const file = "dev-" + id + ".json";
fs.writeFileSync(path.join(out, "guncelleme", file), JSON.stringify({ schema: 1, id, time, texts, raw }));
fs.writeFileSync(path.join(out, "guncelleme", "latest.json"), JSON.stringify({ schema: 1, id, time, file }, null, 2));
console.log("Developer texts", id, time);
module.exports = { fingerprint };
