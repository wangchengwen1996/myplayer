const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const { pathToFileURL } = require('url');

const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.m4v',
  '.webm',
  '.mkv',
  '.mov',
  '.avi',
  '.flv',
  '.wmv',
  '.mpeg',
  '.mpg',
  '.3gp',
]);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 900,
    minHeight: 560,
    title: '本地视频播放器',
    backgroundColor: '#111318',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

async function scanDirectory(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const sortedEntries = entries.sort((a, b) => {
    if (a.isDirectory() !== b.isDirectory()) {
      return a.isDirectory() ? -1 : 1;
    }

    return a.name.localeCompare(b.name, 'zh-Hans-CN', {
      numeric: true,
      sensitivity: 'base',
    });
  });

  const children = [];

  for (const entry of sortedEntries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      const child = await scanDirectory(fullPath);
      if (child.children.length > 0 || child.videoCount > 0) {
        children.push(child);
      }
      continue;
    }

    if (!entry.isFile() || !VIDEO_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    children.push({
      type: 'file',
      name: entry.name,
      path: fullPath,
      url: pathToFileURL(fullPath).toString(),
    });
  }

  return {
    type: 'folder',
    name: path.basename(dirPath) || dirPath,
    path: dirPath,
    children,
    videoCount: children.reduce((count, child) => {
      return count + (child.type === 'file' ? 1 : child.videoCount);
    }, 0),
  };
}

ipcMain.handle('library:chooseFolder', async () => {
  const result = await dialog.showOpenDialog({
    title: '选择视频文件夹',
    properties: ['openDirectory'],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  return scanDirectory(result.filePaths[0]);
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
