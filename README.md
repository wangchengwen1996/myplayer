# My Local Video Player
My Local Video Player

一个基于 Electron 的本地视频播放器，适合管理和连续观看本地文件夹里的视频。
An Electron-based local video player for managing and continuously watching videos stored in local folders.

## 项目背景
Project Background

本项目的出发点很简单：我百度网盘下了一堆学习视频，然后我想看的时候发现我只能用本地的 VLC 和 Media Player，播放体验很差。
The idea behind this project is simple: I downloaded a lot of study videos from Baidu Netdisk, but when I wanted to watch them locally, VLC and Media Player gave me a poor viewing experience.

只能一集一集放，加列表还非常不智能，不能直接选中文件夹。
They usually make me play videos one by one, and their playlist handling is not smart enough to let me simply choose a folder.

我里面有 day01、day02、day03、day04 这样的视频目录，总不能每个都加一次吧。
My videos are organized in folders like day01, day02, day03, and day04, so adding every video manually is not practical.

快进还会卡顿，也无法按照文件夹和文件名顺序连续播放。
Seeking forward can lag, and the player cannot reliably continue playback according to folder and file name order.

对于按课程、剧集、录屏、素材目录保存的视频来说，这种体验很不方便。
For videos organized as courses, episodes, screen recordings, or media assets, this workflow is very inconvenient.

我受不了了，所以让 GPT-5.5 帮我写了这个播放器。
I got tired of that experience, so I asked GPT-5.5 to help me build this player.

我觉得会有和我一样问题的人也需要它。
I believe other people with the same problem may need it too.

我会在仓库里放上已经打包好的两个 Windows 播放器。
I will include two prebuilt Windows versions in this repository.

如果你只是自己长期使用，建议安装这个：
If you plan to use it regularly, install this version:

[My Local Video Player-1.0.0-win-installer-x64.exe](release/My%20Local%20Video%20Player-1.0.0-win-installer-x64.exe)
[My Local Video Player-1.0.0-win-installer-x64.exe](release/My%20Local%20Video%20Player-1.0.0-win-installer-x64.exe)

它是正常安装版，会创建开始菜单和桌面快捷方式。
This is the normal installer version. It creates Start Menu and desktop shortcuts.

另一个是免安装版：
The other one is the portable version:

[My Local Video Player-1.0.0-win-portable-x64.exe](release/My%20Local%20Video%20Player-1.0.0-win-portable-x64.exe)
[My Local Video Player-1.0.0-win-portable-x64.exe](release/My%20Local%20Video%20Player-1.0.0-win-portable-x64.exe)

它双击就能运行，适合放 U 盘、临时试用，或者不想安装到系统里的场景。
You can run it directly by double-clicking. It is useful for USB drives, quick testing, or cases where you do not want to install anything into the system.

我的建议是：长期用装 installer，只是试试看用 portable。
My recommendation is: use the installer for long-term use, and use the portable version if you only want to try it.

这个播放器希望解决以下问题：
This player is designed to solve the following problems:

- 可以直接选择一个本地视频文件夹。
- Choose a local video folder directly.

- 自动扫描文件夹和子文件夹中的视频。
- Automatically scan videos in the selected folder and its subfolders.

- 按目录树展示视频内容。
- Display videos as a folder tree.

- 点击任意视频后开始播放。
- Start playback by clicking any video.

- 当前视频播放结束后，自动切换到下一个视频。
- Automatically switch to the next video when the current one ends.

- 支持基础播放控制，例如播放、暂停、快进、快退、倍速。
- Support basic playback controls such as play, pause, forward, rewind, and playback speed.

- 右侧列表可以隐藏，方便接近全屏观看。
- Allow the right-side list to be hidden for a near-fullscreen viewing experience.

## 主要功能
Main Features

- 本地文件夹选择
- Local folder selection

- 视频目录树展示
- Video folder tree display

- 按文件名自然排序
- Natural sorting by file name

- 点击列表播放指定视频
- Play a selected video from the list

- 自动播放下一个视频
- Automatically play the next video

- 上一集 / 下一集
- Previous / next video

- 播放 / 暂停
- Play / pause

- 快进 10 秒 / 快退 10 秒
- Forward 10 seconds / rewind 10 seconds

- 倍速播放：0.5x、0.75x、1x、1.25x、1.5x、2x、3x
- Playback speeds: 0.5x, 0.75x, 1x, 1.25x, 1.5x, 2x, 3x

- 隐藏 / 显示右侧视频列表
- Hide / show the right-side video list

## 支持的视频格式
Supported Video Formats

当前会扫描以下后缀的视频文件：
The app currently scans video files with the following extensions:

- `.mp4`
- `.mp4`

- `.m4v`
- `.m4v`

- `.webm`
- `.webm`

- `.mkv`
- `.mkv`

- `.mov`
- `.mov`

- `.avi`
- `.avi`

- `.flv`
- `.flv`

- `.wmv`
- `.wmv`

- `.mpeg`
- `.mpeg`

- `.mpg`
- `.mpg`

- `.3gp`
- `.3gp`

实际能否播放取决于 Electron/Chromium 当前支持的媒体解码能力。
Actual playback support depends on the media decoding capabilities provided by Electron/Chromium.

## 技术栈
Tech Stack

- Electron
- Electron

- 原生 HTML / CSS / JavaScript
- Plain HTML / CSS / JavaScript

- electron-builder
- electron-builder

## 本地运行
Local Development

安装依赖：
Install dependencies:

```bash
npm install
```

启动应用：
Start the app:

```bash
npm start
```

## 打包
Packaging

Windows x64：
Windows x64:

```bash
npm run dist:win
```

macOS Intel 芯片：
macOS Intel:

```bash
npm run dist:mac:x64
```

macOS Apple Silicon 芯片：
macOS Apple Silicon:

```bash
npm run dist:mac:arm64
```

macOS 两种架构一起打包：
Build both macOS architectures:

```bash
npm run dist:mac
```

说明：macOS 安装包需要在 macOS 环境中构建。
Note: macOS packages need to be built on macOS.

## 输出目录
Output Directory

打包后的文件会输出到：
Packaged files are generated in:

```text
release/
```

Windows 当前配置会生成：
The current Windows configuration generates:

- 安装版：`My Local Video Player-版本号-win-installer-x64.exe`
- Installer: `My Local Video Player-version-win-installer-x64.exe`

- 免安装版：`My Local Video Player-版本号-win-portable-x64.exe`
- Portable version: `My Local Video Player-version-win-portable-x64.exe`

## 项目结构
Project Structure

```text
src/
  main.js              Electron 主进程，负责窗口创建、文件夹选择和目录扫描
  preload.js           安全暴露 IPC API 给渲染进程
  renderer/
    index.html         页面结构
    styles.css         页面样式
    renderer.js        播放器、目录树和播放队列逻辑
```

```text
src/
  main.js              Electron main process for window creation, folder selection, and directory scanning
  preload.js           Safely exposes IPC APIs to the renderer process
  renderer/
    index.html         Page structure
    styles.css         Page styles
    renderer.js        Player, folder tree, and playlist logic
```

## 使用方式
How To Use

1. 启动应用。
1. Start the app.

2. 点击「打开文件夹」。
2. Click "Open Folder".

3. 选择包含视频的本地目录。
3. Select a local folder that contains videos.

4. 在右侧目录树中点击视频开始播放。
4. Click a video in the right-side folder tree to start playback.

5. 播放结束后会自动播放列表中的下一个视频。
5. After the current video ends, the next video in the list will play automatically.

## 许可证
License

当前项目未设置开源许可证。
No open-source license has been set for this project yet.
