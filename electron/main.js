/* Günlük Dua — Windows/macOS/Linux desktop shell (Electron). */
const { app, BrowserWindow, shell, Menu, ipcMain, session } = require("electron");
const path = require("path");
const fs = require("fs");
// Edition, set at build time: "developer" (edit mode, permanent changes, developer tools) or "user" (none of these).
const EDITION = "developer";
const DEV = EDITION === "developer";

/* ── Permanent text changes: edit mode → content/*.js ──
 * Each save first copies the current files to content/yedek/<date-time>/ so nothing is lost. */
const CONTENT = path.join(__dirname, "content");
if (DEV) {
const GD_APPLY = require("./js/apply-overrides.js");
function stamp() { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`; }
ipcMain.handle("gd:info", () => ({ contentFolder: CONTENT, writable: (() => { try { fs.accessSync(CONTENT, fs.constants.W_OK); return true; } catch (e) { return false; } })() }));
ipcMain.handle("gd:open-content", () => shell.openPath(CONTENT));

// Developer texts received from the private repository: back up, then replace the two text files.
ipcMain.handle("gd:write-content", async (_e, files) => {
  const names = { modern: "modern.js", traditional: "traditional.js" }, ok = (t) => typeof t === "string" && t.length < 2e6 && t.includes("GD_TEXTS") && /^\s*\/\*/.test(t);
  if (!files || !ok(files.modern) || !ok(files.traditional)) return { ok: false, error: "Geçersiz metin dosyası" };
  try {
    const dir = path.join(CONTENT, "yedek", stamp());
    fs.mkdirSync(dir, { recursive: true });
    for (const k of Object.keys(names)) {
      const file = path.join(CONTENT, names[k]);
      if (fs.existsSync(file)) fs.copyFileSync(file, path.join(dir, names[k]));
      fs.writeFileSync(file + ".tmp", files[k], "utf8"); fs.renameSync(file + ".tmp", file);
    }
    const sw = path.join(__dirname, "sw.js");
    if (fs.existsSync(sw)) fs.writeFileSync(sw, GD_APPLY.bumpServiceWorker(fs.readFileSync(sw, "utf8")), "utf8");
    await session.defaultSession.clearCache();
    return { ok: true, backup: dir };
  } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
});
ipcMain.handle("gd:save-texts", async (_e, overrides) => {
  const result = { applied: { modern: [], traditional: [] }, skipped: { modern: [], traditional: [] }, backup: null };
  const files = { modern: "modern.js", traditional: "traditional.js" };
  const changed = {};
  for (const reg of Object.keys(files)) {
    const o = (overrides && overrides[reg]) || {};
    if (!Object.keys(o).length) continue;
    const file = path.join(CONTENT, files[reg]), src = fs.readFileSync(file, "utf8");
    const r = GD_APPLY.apply(src, o);
    result.applied[reg] = r.applied; result.skipped[reg] = r.skipped;
    if (r.applied.length) changed[reg] = { file, src, out: r.src };
  }
  if (!Object.keys(changed).length) return result;
  try {
    const dir = path.join(CONTENT, "yedek", stamp());
    fs.mkdirSync(dir, { recursive: true });
    for (const reg of Object.keys(changed)) fs.writeFileSync(path.join(dir, files[reg]), changed[reg].src, "utf8");
    for (const reg of Object.keys(changed)) {
      const tmp = changed[reg].file + ".tmp";
      fs.writeFileSync(tmp, changed[reg].out, "utf8"); fs.renameSync(tmp, changed[reg].file);
    }
    const sw = path.join(__dirname, "sw.js");
    if (fs.existsSync(sw)) fs.writeFileSync(sw, GD_APPLY.bumpServiceWorker(fs.readFileSync(sw, "utf8")), "utf8");
    result.backup = dir;
    await session.defaultSession.clearCache();
  } catch (err) {
    result.error = err.code === "EACCES" || err.code === "EPERM"
      ? "Uygulama klasörüne yazılamadı. Uygulamayı Belgeler veya Masaüstü gibi bir klasöre taşıyın (Program Files içinde dosya değiştirilemez)."
      : String(err.message || err);
  }
  return result;
});
}

function create() {
  const win = new BrowserWindow({
    width: 940, height: 1040, minWidth: 360, title: DEV ? "Günlük Dua (Geliştirici)" : "Günlük Dua", backgroundColor: "#fdfcf9", autoHideMenuBar: true, icon: path.join(__dirname, process.platform === "win32" ? "icon.ico" : "icon-512.png"),
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: false, devTools: DEV, preload: path.join(__dirname, "preload.js") }
  });

  // Hidden menu: keeps Ctrl+C / Ctrl+V / Ctrl+X / Ctrl+A / Ctrl+Z, zoom and full screen working everywhere.
  // Ctrl+F is handled by the app's own search bar. Press Alt to show this menu.
  const menu = Menu.buildFromTemplate([
    { label: "Düzen", submenu: [
      { role: "undo", label: "Geri al" }, { role: "redo", label: "Yinele" }, { type: "separator" },
      { role: "cut", label: "Kes" }, { role: "copy", label: "Kopyala" }, { role: "paste", label: "Yapıştır" }, { role: "selectAll", label: "Tümünü seç" }
    ] },
    { label: "Görünüm", submenu: [
      { role: "reload", label: "Yenile" }, { role: "zoomIn", label: "Yakınlaştır" }, { role: "zoomOut", label: "Uzaklaştır" }, { role: "resetZoom", label: "Gerçek boyut" },
      { type: "separator" }, { role: "togglefullscreen", label: "Tam ekran" }].concat(DEV ? [{ role: "toggleDevTools", label: "Geliştirici araçları" }] : []) }
  ]);
  Menu.setApplicationMenu(menu);
  win.setMenuBarVisibility(false);

  // Right-click menu for copy and paste.
  win.webContents.on("context-menu", (_e, p) => {
    const items = [];
    if (p.isEditable) items.push({ role: "cut", label: "Kes", enabled: p.editFlags.canCut });
    items.push({ role: "copy", label: "Kopyala", enabled: p.editFlags.canCopy });
    if (p.isEditable) items.push({ role: "paste", label: "Yapıştır", enabled: p.editFlags.canPaste });
    items.push({ type: "separator" }, { role: "selectAll", label: "Tümünü seç" });
    Menu.buildFromTemplate(items).popup({ window: win });
  });

  // Bible-reading links open in the normal web browser.
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); shell.openExternal(url); } });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
