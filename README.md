# 科学减肥督促网站

这是一个基于 HTML、CSS 和 JavaScript 的静态网站，旨在提供科学减肥知识、督促工具、饮食计划、运动指导和社区支持。

## 功能特点

- **响应式设计**：适配手机、平板和桌面设备
- **导航菜单**：带有移动端汉堡菜单的顶部导航栏
- **多个页面**：首页、减肥知识、督促工具、饮食计划、运动指导、社区支持、登录/注册
- **交互功能**：表单验证、菜单切换、平滑滚动、订阅提醒
- **美观的UI**：使用现代CSS（Flexbox、Grid）、字体图标和渐变色彩

## 文件结构

```
e:/减肥督促网站/
├── index.html                 # 主页
├── css/
│   └── style.css             # 主样式表
├── js/
│   └── script.js             # 主JavaScript文件
├── images/                   # 图片资源目录（暂为空，使用外部图床）
├── pages/                    # 子页面
│   ├── knowledge.html       # 减肥知识
│   ├── tools.html           # 督促工具
│   ├── diet.html            # 饮食计划
│   ├── exercise.html        # 运动指导
│   ├── community.html       # 社区支持
│   ├── login.html           # 登录页面
│   └── register.html        # 注册页面
└── README.md                # 本文件
```

## 本地运行

1. 确保所有文件位于同一目录下。
2. 使用任何HTTP服务器托管根目录（例如 `index.html` 所在目录）。
3. 在浏览器中打开 `http://localhost:端口/` 即可访问。

### 快速启动HTTP服务器

**使用 Python（推荐）**：
```bash
python -m http.server 8000
```
然后在浏览器中访问 http://localhost:8000

**使用 Node.js（需安装 `http-server`）**：
```bash
npx http-server
```

**使用 PHP**：
```bash
php -S localhost:8000
```

## 部署到生产环境

### 静态托管服务

1. **GitHub Pages**
   - 将项目推送到GitHub仓库
   - 在仓库设置中启用GitHub Pages，选择根目录或 `/docs` 文件夹
   - 访问 `https://用户名.github.io/仓库名`

2. **Netlify**
   - 拖拽项目文件夹到Netlify控制台
   - 或连接Git仓库自动部署
   - 免费HTTPS、自定义域名

3. **Vercel**
   - 类似Netlify，适合前端静态站点

4. **传统Web服务器**
   - 将整个文件夹上传到服务器（如Apache、Nginx）的Web目录（例如 `/var/www/html`）
   - 配置服务器以提供静态文件

### 自定义域名

1. 在域名服务商处添加CNAME记录指向托管服务提供的地址。
2. 在托管平台配置自定义域名并启用HTTPS。

## 技术栈

- HTML5
- CSS3（Flexbox、Grid、媒体查询）
- JavaScript（原生ES6）
- 字体图标（Font Awesome 6）
- 谷歌字体（Noto Sans SC）

## 扩展建议

- **后端集成**：使用Node.js + Express 或 PHP 实现用户认证、数据存储。
- **数据库**：添加MySQL或MongoDB存储用户进度、文章内容。
- **PWA**：添加Service Worker和Manifest，支持离线访问。
- **更多页面**：添加博客系统、个人仪表盘。
- **SEO优化**：完善meta标签、结构化数据。

## 注意事项

- 当前使用的图片来自Unsplash图床，生产环境建议下载并托管到自己的CDN。
- 表单提交功能为前端模拟，实际需要后端接口支持。
- 网站设计为教育演示用途，可自由修改和分发。

## 许可证

本项目采用MIT许可证。详见LICENSE文件（可自行创建）。

---

**祝你减肥成功，健康生活！**