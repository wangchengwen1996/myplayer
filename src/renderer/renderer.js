const appShell = document.querySelector('#appShell');
const openFolderButton = document.querySelector('#openFolderButton');
const toggleSidebarButton = document.querySelector('#toggleSidebarButton');
const toggleSidebarText = document.querySelector('#toggleSidebarText');
const treeRoot = document.querySelector('#treeRoot');
const libraryMeta = document.querySelector('#libraryMeta');
const videoPlayer = document.querySelector('#videoPlayer');
const emptyState = document.querySelector('#emptyState');
const nowPlaying = document.querySelector('#nowPlaying');
const prevButton = document.querySelector('#prevButton');
const rewindButton = document.querySelector('#rewindButton');
const playPauseButton = document.querySelector('#playPauseButton');
const forwardButton = document.querySelector('#forwardButton');
const nextButton = document.querySelector('#nextButton');
const rateSelect = document.querySelector('#rateSelect');

let currentLibrary = null;
let playlist = [];
let currentIndex = -1;

function flattenVideos(node, output = []) {
  if (!node) {
    return output;
  }

  if (node.type === 'file') {
    output.push(node);
    return output;
  }

  for (const child of node.children) {
    flattenVideos(child, output);
  }

  return output;
}

function formatFolderMeta(library) {
  if (!library) {
    return '未加载';
  }

  return `${library.videoCount} 个视频`;
}

function setActiveFile() {
  document.querySelectorAll('.file-row').forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.index) === currentIndex);
  });
}

async function playVideo(index) {
  if (index < 0 || index >= playlist.length) {
    return;
  }

  currentIndex = index;
  const item = playlist[currentIndex];
  videoPlayer.src = item.url;
  videoPlayer.playbackRate = Number(rateSelect.value);
  emptyState.classList.add('hidden');
  nowPlaying.textContent = item.name;
  setActiveFile();

  try {
    await videoPlayer.play();
  } catch {
    playPauseButton.textContent = '播放';
  }
}

function playNext() {
  if (currentIndex + 1 < playlist.length) {
    playVideo(currentIndex + 1);
  }
}

function playPrev() {
  if (currentIndex > 0) {
    playVideo(currentIndex - 1);
  }
}

function renderTreeNode(node) {
  if (node.type === 'file') {
    const index = playlist.findIndex((item) => item.path === node.path);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'file-row';
    button.dataset.index = String(index);
    button.title = node.path;
    button.innerHTML = `<span>▶</span><span class="tree-label"></span>`;
    button.querySelector('.tree-label').textContent = node.name;
    button.addEventListener('click', () => playVideo(index));
    return button;
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'folder';

  const row = document.createElement('button');
  row.type = 'button';
  row.className = 'folder-row';
  row.innerHTML = `
    <span class="folder-caret">▾</span>
    <span class="tree-label"></span>
    <span class="folder-count">${node.videoCount}</span>
  `;
  row.querySelector('.tree-label').textContent = node.name;

  const children = document.createElement('div');
  children.className = 'tree-children';
  for (const child of node.children) {
    children.appendChild(renderTreeNode(child));
  }

  row.addEventListener('click', () => {
    wrapper.classList.toggle('collapsed');
    row.querySelector('.folder-caret').textContent = wrapper.classList.contains('collapsed') ? '▸' : '▾';
  });

  wrapper.append(row, children);
  return wrapper;
}

function renderLibrary(library) {
  treeRoot.textContent = '';
  currentLibrary = library;
  playlist = flattenVideos(library);
  currentIndex = -1;
  libraryMeta.textContent = formatFolderMeta(library);

  if (!library || playlist.length === 0) {
    treeRoot.innerHTML = '<div class="empty-list">这个文件夹里没有找到可播放的视频文件。</div>';
    nowPlaying.textContent = '请选择一个包含视频的文件夹';
    return;
  }

  treeRoot.appendChild(renderTreeNode(library));
  nowPlaying.textContent = library.path;
}

openFolderButton.addEventListener('click', async () => {
  const library = await window.videoLibrary.chooseFolder();
  if (library) {
    renderLibrary(library);
  }
});

toggleSidebarButton.addEventListener('click', () => {
  appShell.classList.toggle('sidebar-hidden');
  toggleSidebarText.textContent = appShell.classList.contains('sidebar-hidden') ? '显示列表' : '隐藏列表';
});

prevButton.addEventListener('click', playPrev);
nextButton.addEventListener('click', playNext);

rewindButton.addEventListener('click', () => {
  videoPlayer.currentTime = Math.max(0, videoPlayer.currentTime - 10);
});

forwardButton.addEventListener('click', () => {
  const duration = Number.isFinite(videoPlayer.duration) ? videoPlayer.duration : videoPlayer.currentTime + 10;
  videoPlayer.currentTime = Math.min(duration, videoPlayer.currentTime + 10);
});

playPauseButton.addEventListener('click', () => {
  if (!videoPlayer.src && playlist.length > 0) {
    playVideo(0);
    return;
  }

  if (videoPlayer.paused) {
    videoPlayer.play();
  } else {
    videoPlayer.pause();
  }
});

rateSelect.addEventListener('change', () => {
  videoPlayer.playbackRate = Number(rateSelect.value);
});

videoPlayer.addEventListener('play', () => {
  playPauseButton.textContent = '暂停';
});

videoPlayer.addEventListener('pause', () => {
  playPauseButton.textContent = '播放';
});

videoPlayer.addEventListener('ended', playNext);

document.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLSelectElement) {
    return;
  }

  if (event.key === ' ') {
    event.preventDefault();
    playPauseButton.click();
  } else if (event.key === 'ArrowRight') {
    forwardButton.click();
  } else if (event.key === 'ArrowLeft') {
    rewindButton.click();
  } else if (event.key.toLowerCase() === 'n') {
    nextButton.click();
  } else if (event.key.toLowerCase() === 'p') {
    prevButton.click();
  }
});
