const { app, BrowserWindow, shell, Menu } = require("electron");
const path = require("path");
function create() {
  const win = new BrowserWindow({
    width: 900, height: 1000, minWidth: 380, title: "Günlük Dua", backgroundColor: "#fdfcf9",
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  Menu.setApplicationMenu(null);
  // Bible-reading links open in the normal web browser.
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); shell.openExternal(url); } });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
