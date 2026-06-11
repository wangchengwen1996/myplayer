# My Local Video Player

一个基于 Electron 的本地视频播放器，适合管理和连续观看本地文件夹里的视频。

## 项目背景

本项目的出发点很简单：本地有一批视频文件，但普通播放器通常需要一个一个手动打开，或者无法按照文件夹和文件名顺序连续播放。对于按课程、剧集、录屏、素材目录保存的视频来说，这种体验很不方便。

这个播放器希望解决以下问题：

- 可以直接选择一个本地视频文件夹。
- 自动扫描文件夹和子文件夹中的视频。
- 按目录树展示视频内容。
- 点击任意视频后开始播放。
- 当前视频播放结束后，自动切换到下一个视频。
- 支持基础播放控制，例如播放、暂停、快进、快退、倍速。
- 右侧列表可以隐藏，方便接近全屏观看。

## 主要功能

- 本地文件夹选择
- 视频目录树展示
- 按文件名自然排序
- 点击列表播放指定视频
- 自动播放下一个视频
- 上一集 / 下一集
- 播放 / 暂停
- 快进 10 秒 / 快退 10 秒
- 倍速播放：0.5x、0.75x、1x、1.25x、1.5x、2x、3x
- 隐藏 / 显示右侧视频列表

## 支持的视频格式

当前会扫描以下后缀的视频文件：

- `.mp4`
- `.m4v`
- `.webm`
- `.mkv`
- `.mov`
- `.avi`
- `.flv`
- `.wmv`
- `.mpeg`
- `.mpg`
- `.3gp`

实际能否播放取决于 Electron/Chromium 当前支持的媒体解码能力。

## 技术栈

- Electron
- 原生 HTML / CSS / JavaScript
- electron-builder

## 本地运行

安装依赖：

```bash
npm install
```

启动应用：

```bash
npm start
```

## 打包

Windows x64：

```bash
npm run dist:win
```

macOS Intel 芯片：

```bash
npm run dist:mac:x64
```

macOS Apple Silicon 芯片：

```bash
npm run dist:mac:arm64
```

macOS 两种架构一起打包：

```bash
npm run dist:mac
```

说明：macOS 安装包需要在 macOS 环境中构建。

## 输出目录

打包后的文件会输出到：

```text
release/
```

Windows 当前配置会生成：

- 安装版：`My Local Video Player-版本号-win-installer-x64.exe`
- 免安装版：`My Local Video Player-版本号-win-portable-x64.exe`

## 项目结构

```text
src/
  main.js              Electron 主进程，负责窗口创建、文件夹选择和目录扫描
  preload.js           安全暴露 IPC API 给渲染进程
  renderer/
    index.html         页面结构
    styles.css         页面样式
    renderer.js        播放器、目录树和播放队列逻辑
```

## 使用方式

1. 启动应用。
2. 点击「打开文件夹」。
3. 选择包含视频的本地目录。
4. 在右侧目录树中点击视频开始播放。
5. 播放结束后会自动播放列表中的下一个视频。

## 许可证

当前项目未设置开源许可证。
