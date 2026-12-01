/* Gives the page a small, fixed set of desktop functions (no general file access). */
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("gdDesktop", {
  saveTexts: (overrides) => ipcRenderer.invoke("gd:save-texts", overrides),
  writeContent: (files) => ipcRenderer.invoke("gd:write-content", files),
  openContentFolder: () => ipcRenderer.invoke("gd:open-content"),
  info: () => ipcRenderer.invoke("gd:info")
});
