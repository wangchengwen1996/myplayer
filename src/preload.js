const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('videoLibrary', {
  chooseFolder: () => ipcRenderer.invoke('library:chooseFolder'),
});
