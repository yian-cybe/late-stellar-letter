# 迟到的星际来信

一份来自屏幕另一端的互动成年礼。用原生 HTML、CSS、JavaScript、Canvas 和 SVG 制作，双击网页即可体验。

## 本地预览

双击 [index.html](index.html)，用浏览器打开。插画、脚本和样式都在这个文件夹内。复制或分享离线版本时，请保留整个文件夹。

也可以在项目目录用 PowerShell 启动本地预览：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

打开 [本机预览](http://127.0.0.1:8765/)。关闭预览服务器时，在终端按 `Ctrl+C`。

## 换成你的来信

打开 [js/config.js](js/config.js) 修改以下字段，保存后刷新页面。

| 字段 | 显示位置或用途 |
| --- | --- |
| `recipientName` | 投递记录和信纸抬头。 |
| `senderName` | 信纸落款。 |
| `birthdayDate` | 投递记录和落款。留空会隐藏日期。 |
| `letter` | 一项是一段，打开后逐段显现。 |
| `secretMessage` | 城堡小房间里的书。 |
| `blessings` | 点击森林星星时抽取的祝福。 |
| `age` | 成年人使用说明书内显示的年龄。 |
| `title` | 浏览器标签页、序章标题和终章落款。 |
| `musicSrc` | 可选音频的站内路径，例如 `assets/music/theme.mp3`。填入音频路径后，访客可点击页首的音乐按钮播放或暂停。 |

地图、任务与信件的探索进度保留在当前页面。刷新后从序章开始。许愿会在页面上化作流星并消失，代码中没有上传或存储愿望的逻辑。

## 部署成可分享网址

使用任意静态托管服务，上传 `index.html`、`css/`、`js/` 和 `assets/`，保留目录结构，并让 `index.html` 位于托管目录根部。项目无需安装依赖或执行构建。

在 GitHub Pages 的 **Settings → Pages** 中选择从分支部署，指定 `main` 和根目录 `/`。`.nojekyll` 让 GitHub 直接发布静态文件。 [GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

如使用 Cloudflare Pages，在 **Workers & Pages** 中选择创建应用和直接上传，将项目文件夹拖入上传区并部署。部署成功后，用平台分配的 `pages.dev` 地址打开网站，并实际验证序章、地图、信件和许愿。 [Cloudflare Pages 直接上传文档](https://developers.cloudflare.com/pages/get-started/direct-upload/)

信件和昵称会随静态文件一起发送给访客。若只希望收件人访问，使用托管服务的访问限制，并从未登录的窗口验证访问权限。

## 文件说明

- `index.html` 和 `css/style.css` 提供页面框架和基础样式，`css/motion.css` 管理开场镜头、场景背景和探索星图。
- `js/config.js` 集中维护个性化内容。
- `js/scenes.js` 描述各章节、任务、彩蛋和交互面板。
- `js/main.js` 管理章节导航、探索进度、页面交互和可选音乐。
- `js/effects.js` 同步滚动与航线镜头，绘制背景星空、终章流星和烟花。
- `assets/` 存放原创 SVG 插画、徽记与两种尺寸的星环背景。

## 沉浸版设计

序章让背景星环、远近星尘和信封以不同速度移动。滚动到约三成时出现收件人信息，接近终点时出现投递结果。也可以点击「跟随航线」逐段看，或直接查收。减少动态效果模式会显示静态构图和投递结果。

参考了 MotionSites 公开提示词描述动画的方式：先规定全屏主视觉和前后景，再明确滚动如何控制镜头、每段文字何时出现、移动端怎样构图。站内的星云、信封和世界插画均为本地素材。 [NovaAI 滚动示例](https://www.motionsites.ai/lesson/build-scroll-animated-website-with-ai) · [Aether Lane 分层示例](https://www.motionsites.ai/lesson/build-animated-website-with-ai)

## 验证记录

- Chromium 在 1440×900、390×844、320×568 三种尺寸跑通完整故事，逐个验证探索区域、任务、五处彩蛋、信件、终章和返回路径。检查中没有横向溢出或控制台错误。
- 终章已验证 Canvas 流星和烟花。开启系统减少动态效果时，会保留故事和许愿交互。
- 断网时直接打开本地 `index.html` 仍可进入故事。许愿提交没有产生网络请求或浏览器存储记录。测试音频只在点击音乐按钮后加载和播放，可再次点击暂停。
- 生日日期待补。音乐素材可按需加入。真机和 Safari 尚未验证。
