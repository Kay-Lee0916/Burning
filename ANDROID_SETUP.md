# 安卓手机安装与打开指南

本网站是一个纯静态网站，可以通过多种方式在安卓手机上访问。以下是几种常用方法，从简单到复杂排列。

## 方法一：通过已部署的网址访问（最简单）

如果网站已经部署到互联网（例如 GitHub Pages、Netlify、Vercel 或你自己的服务器），只需在安卓手机的浏览器中打开对应网址即可。

### 步骤
1. 获取网站的公网网址（例如 `https://yourusername.github.io/weightloss-site/`）。
2. 在安卓手机上打开 Chrome、Firefox 或任何浏览器。
3. 在地址栏输入网址，回车即可访问。
4. （可选）如果网站支持 PWA，浏览器可能会提示“添加到主屏幕”，点击后即可像应用一样安装。

## 方法二：在本地手机文件中打开（无需网络）

如果你只有本地文件（即本文件夹内的 HTML、CSS、JS 文件），可以将其复制到手机存储中，然后用浏览器打开本地文件。

### 步骤
1. **将文件复制到手机**：
   - 通过 USB 数据线连接手机和电脑，将整个 `减肥督促网站` 文件夹复制到手机的某个目录（例如 `内部存储/Download/`）。
   - 或者使用云盘（如百度网盘、Google Drive）上传文件夹，然后在手机上下载并解压。
2. **在手机上使用文件管理器**找到该文件夹，点击 `index.html` 文件。
3. 系统会提示选择打开方式，选择 Chrome 或其它浏览器。
4. 网站将在浏览器中打开，但请注意：由于本地文件的安全限制，某些功能（如 Service Worker、部分 JavaScript  API）可能无法正常工作。

> **注意**：直接打开本地文件时，CSS 和 JavaScript 通常可以正常加载，但外部资源（如图片、字体）需要网络连接。如果图片使用外部 URL（Unsplash），则需要联网才能显示。

## 方法三：在手机本地运行 HTTP 服务器（功能最完整）

在手机上启动一个本地 HTTP 服务器，这样网站将以 `http://localhost:端口` 的方式运行，所有功能（包括 AJAX、Service Worker）均可正常使用。

### 推荐应用
- **KS Web**（推荐）：功能强大的 Android 本地服务器，支持 PHP、MySQL，但纯静态网站只需简单的 HTTP 服务。
- **Serveo**：简单的 HTTP 服务器应用。
- **Termux**（高级用户）：通过命令行安装 Python 或 Node.js，然后用命令启动 HTTP 服务器。

### 使用 KS Web 的步骤
1. 从 Google Play 商店安装 **KS Web**（全名 “KSWEB: web server for Android”）。
2. 打开 KS Web，点击左上角菜单，选择 “HTTP”。
3. 将 “端口” 设置为 `8080`（或其它未被占用的端口）。
4. 点击 “根目录”，选择你存放网站文件的文件夹（例如 `内部存储/Download/减肥督促网站`）。
5. 返回主界面，点击右上角的播放按钮启动服务器。
6. 打开手机浏览器，访问 `http://localhost:8080` 即可看到网站。
7. 在同一 WiFi 网络下的其他设备（如另一部手机、平板）也可以访问，但需要知道手机的局域网 IP（例如 `http://192.168.1.100:8080`）。

### 使用 Termux 的步骤（适合开发者）
1. 安装 Termux（Google Play 或 F-Droid）。
2. 打开 Termux，更新包列表：`pkg update && pkg upgrade`
3. 安装 Python：`pkg install python`
4. 进入网站目录：`cd /storage/emulated/0/Download/减肥督促网站`
   （注意：可能需要先运行 `termux-setup-storage` 获取存储权限）
5. 启动 HTTP 服务器：`python -m http.server 8080`
6. 在浏览器中访问 `http://localhost:8080`

## 方法四：打包为 Android 应用（高级）

如果你想将网站封装成一个独立的 APK 文件，安装后像普通应用一样点击图标打开，可以使用以下工具：

- **WebView Gold**（付费）：将网址或本地 HTML 打包成 APK。
- **PWA Builder**（免费）：如果网站符合 PWA 标准，可以生成 APK。
- **Apache Cordova / Capacitor**（需要开发环境）：将网站打包为混合应用。

### 简易 PWA 封装步骤
1. 确保网站支持 PWA（即包含 `manifest.json` 和 `service-worker.js`）。
2. 访问 [PWA Builder](https://www.pwabuilder.com/) 输入你的网址，按照指引生成 Android 应用包（APK）。
3. 下载 APK 并安装到手机（需开启“允许安装未知来源应用”）。

## 为本站添加 PWA 支持（可选）

为了让网站能够“安装到主屏幕”，你可以添加以下文件：

1. **manifest.json** – 定义应用名称、图标、主题色等。
2. **service-worker.js** – 实现离线缓存。

我已在本项目中创建了基础的 PWA 文件，位于 `pwa/` 目录（如果没有，请按照下述步骤创建）。

### 快速创建 PWA 文件
运行以下命令（在项目根目录）：
```bash
mkdir pwa
cd pwa
```
创建 `manifest.json` 和 `service-worker.js`（内容可参考在线模板）。

然后在 `index.html` 的 `<head>` 中添加：
```html
<link rel="manifest" href="/pwa/manifest.json">
<script>
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/pwa/service-worker.js');
}
</script>
```

## 总结推荐

- **只想快速查看**：使用方法二，直接打开本地 `index.html`。
- **希望完整功能且无需公网**：使用方法三（KS Web）。
- **已有公网域名**：使用方法一，并鼓励用户“添加到主屏幕”。
- **希望像真应用一样安装**：使用方法四（PWA 封装）。

## 常见问题

**Q：打开本地文件后图片不显示？**
A：因为图片使用了外部 URL（Unsplash），请确保手机联网。如果想离线使用，请将图片下载到 `images/` 文件夹并修改 HTML 中的链接。

**Q：在浏览器中打开后布局错乱？**
A：可能是手机浏览器缓存了旧 CSS，尝试强制刷新（长按刷新按钮 → “清除缓存并硬性重新加载”）。

**Q：如何让网站全屏显示，不显示浏览器地址栏？**
A：添加 PWA 支持并“添加到主屏幕”，启动时将全屏运行。

**Q：能否在应用商店上架？**
A：可以，但需要将网站打包为 APK 并通过 Google Play 审核（通常需要隐私政策、应用截图等）。

---

如有更多问题，请参考项目根目录的 `README.md` 或联系开发者。