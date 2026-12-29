# plus.androidide.cn

AIDE+ 官网源码：首页、功能介绍、使用文档、插件和下载页，支持手机与电脑。计划部署到 <https://aide.eu.org/>，GitHub Pages 上的 <https://androidide-cn.github.io/plus.androidide.cn/> 同时作为预览和数据快照来源。

技术栈：Node.js 20+、Vue 3、Vite、Vuetify 4（Material Design 2 蓝图）、vue-i18n（中文 / English / Deutsch）。

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 首页：简介、亮点、仓库统计 |
| `/feature` | 功能特性，每项标注打开位置与使用方式，可按分类筛选和搜索 |
| `/docs/:id` | 使用文档，Markdown 位于 `src/docs/<语言>/` |
| `/download` | 下载页，数据来自 GitHub Releases |
| `/about` | 项目成员、社区入口与开源说明 |

## 下载数据

- 浏览器端实时请求 `api.github.com` 的 `AndroidIDE-CN/AIDE-Plus` 发布列表，并在会话内缓存 10 分钟。
- 构建前 `scripts/fetch-releases.mjs` 会生成 `public/releases.json` 快照；GitHub API 被限流或不可访问时，页面自动改用快照。
- GitHub 加速线路在 `src/config.ts` 的 `DOWNLOAD_MIRRORS`，下载页与插件页共用；分为能在网页里测速的和不能的。第三方站点常有变动，失效的要及时去掉，新增前先核对下载内容与直连一致。
- 蓝奏云：按文件名与 GitHub 附件对应，传上去的安装包名字相同就会出现“蓝奏云”按钮。官网由 `deploy/lanzou.php` 实时读列表并解析直链，解析不了时跳到分享页；GitHub Pages 用构建时 `scripts/fetch-lanzou.mjs` 生成的列表，只能打开分享页。

## 开发

```sh
npm install
npm run dev        # 本地开发
npm run build      # 拉取发布快照 + 类型检查 + 构建 + 生成子页面入口
npm run preview    # 预览构建结果
```

构建后 `scripts/spa-fallback.mjs` 会为每个路由复制一份 `index.html` 并生成 `404.html`，GitHub Pages 这类纯静态主机也能直接打开子页面。

## 修改内容

- 文案：`src/lang/{zh,en,de}.ts`；功能列表（含打开位置、使用方式）在 `src/lang/features.{zh,en,de}.ts`
- 功能分类与首页亮点：`src/data/features.ts`
- 截图：放在 `public/shots/<id>.webp`，标题在 i18n 的 `shots`；文档里写 `![标题](/shots/<id>.webp)`，读者可以用顶栏的图片按钮（窄屏在正文右上角）隐藏，选择会记住
- 插件页：构建时由 `scripts/fetch-plugins.mjs` 从 AIDE-Plus-Plugins 的目录生成，分类在 `src/api/plugins.ts`；详情弹窗是 `src/components/PluginDialog.vue`，清单里没有译文的内容点“翻译”后才发给 `src/api/translate.ts` 里的在线服务
- 致谢：`src/data/thanks.ts`，与公开仓库 AIDE-Plus 的 README 保持一致
- 文档：在 `src/docs/zh/`、`src/docs/en/` 与 `src/docs/de/` 新建同名 `.md`，再在 `src/docs/index.ts` 中登记顺序和图标，并在 i18n 的 `docs.items` 中加标题
- 社区链接、相关仓库、成员、下载线路：`src/config.ts`

功能页的打开位置按 2.3.5.8-alpha8 界面核对；插件文档按当前公开的宿主 API（33）维护。新增内容只描述用户可见、可用的行为，不公开内部实现。

## 部署到 aide.eu.org

```sh
npm run package    # 以 / 为根路径构建，并把 index.php（旧链接跳转）与 lanzou.php（蓝奏云解析）放进 dist/
```

1. 先备份服务器上的旧站。
2. 把 `dist/` 里的内容上传到网站根目录，删除旧站自己的页面文件。
3. **保留 `totals/` 目录**：应用的使用统计固定发到 `/totals/api.php`，删掉或改掉会让统计中断。
4. 在 nginx 里加上 `error_page 404 /404.html;`，不存在的地址会回到首页。
5. `lanzou.php` 需要 PHP 7.4+ 与 curl 扩展，并能访问蓝奏云；打开 `/lanzou.php` 能看到文件列表就说明可用。

旧链接 `index.php?page=…` 由 `index.php` 跳到新地址。发布列表与插件目录会优先取 GitHub Pages 上每 6 小时更新的快照，服务器不用定时重新部署。

## 自动部署

`.github/workflows/deploy-docs.yml`：

- 推送到 `main`、每 6 小时定时、手动运行或收到 `repository_dispatch`（type `release`）时构建，并部署到 GitHub Pages。需要在仓库 Settings → Pages 把 Source 设为 “GitHub Actions”。子路径由 `actions/configure-pages` 自动给出：项目页是 `/plus.androidide.cn/`，绑定自定义域名后是 `/`。
- Pull Request 只做构建检查并上传 `dist` 产物，不部署。

想在 AIDE-Plus 发版后立即刷新下载页，可在发版流程中调用：

```sh
curl -X POST -H "Authorization: Bearer <有本仓库权限的 token>" \
  https://api.github.com/repos/AndroidIDE-CN/plus.androidide.cn/dispatches \
  -d '{"event_type":"release"}'
```
