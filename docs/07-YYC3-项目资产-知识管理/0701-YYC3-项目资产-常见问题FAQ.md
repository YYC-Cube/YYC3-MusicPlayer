---
file: 0701-YYC3-项目资产-常见问题FAQ.md
title: YYC³ SoundWave 常见问题 FAQ — 环境 · 构建 · 依赖 · 运行时 · 国际化 · 贡献
description: SoundWave 常见问题 FAQ — 六类环境构建依赖运行时问题的现象原因与解决
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [faq, troubleshooting, guide, music-player]
category: guide
language: zh-CN
audience: developers
complexity: basic
project: yyc3-music-player
phase: production
---

# YYC³ SoundWave 常见问题 FAQ — 环境 · 构建 · 依赖 · 运行时 · 国际化 · 贡献

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、使用说明

本 FAQ 按 **环境 → 构建 → 依赖 → 运行时 → 国际化 → 贡献** 六类组织，每条包含三要素：

| 要素 | 含义 |
| ---- | ---- |
| **现象** | 可被观察到的具体表现，含报错原文或界面表现 |
| **原因** | 真实根因，指到具体的文件、配置或代码位置 |
| **解决** | 可直接执行的操作序列 |

**约定**：本项目所有命令统一使用 **pnpm**，禁止 `npm` / `yarn`。

## 二、环境类

### Q-01 端口 8443 被占用，开发服务器起不来

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm dev` 报 `Port 8443 is already in use` 后**直接退出**，不换端口重试 |
| **原因** | `vite.figma.config.ts` 的 `server` 配置了 `strictPort: true` —— 端口被占用时**不自动顺延**，直接失败。这是刻意的设计：避免端口漂移导致 Figma Make 的预览地址失效 |
| **解决** | 方案 A，换端口启动：`PORT=5173 pnpm dev`；方案 B，查出占用进程后结束：`lsof -i :8443` |

> 补充：`pnpm preview` **没有** `strictPort`，端口被占用时会自动顺延，因此预览服务器报出的端口可能不是 8443，以控制台输出为准。

### Q-02 怎么确认工具链版本是对的

| 项 | 内容 |
| -- | ---- |
| **现象** | 不确定本地 Node / pnpm 版本是否与 CI 一致 |
| **原因** | CI 固定使用 Node 22 与 pnpm 10.34.3（`.github/workflows/ci.yml`），本地版本不一致会出现「本地过、CI 挂」 |
| **解决** | 用 mise 统一管理：仓库根目录 `.mise.toml` 已锁定 `node = "22"` 与 `"npm:pnpm" = "10.34.3"`。执行 `mise install && mise use`，然后 `node -v`（应输出 v22.x）、`pnpm -v`（应输出 10.34.3） |

### Q-03 用 npm 或 yarn 安装后，项目行为异常

| 项 | 内容 |
| -- | ---- |
| **现象** | 用 `npm install` 或 `yarn` 后安装，CI 报锁文件错误；或本地 `node_modules` 结构异常 |
| **原因** | 项目的锁文件是 `pnpm-lock.yaml`（`lockfileVersion: 9.0`）。`npm` / `yarn` 会生成 `package-lock.json` / `yarn.lock` 这类**异构锁文件**，且 `node_modules` 布局与 pnpm 不同（pnpm 使用符号链接 + 硬链接的 store 结构） |
| **解决** | 清理后重装：`rm -rf node_modules package-lock.json yarn.lock` 然后 `pnpm install`。团队规范要求**全程只用 pnpm** |

### Q-04 开发服务器能访问但外部同事打不开

| 项 | 内容 |
| -- | ---- |
| **现象** | 本机 `http://localhost:8443` 正常，同事从另一台机器访问该地址连不上 |
| **原因** | `vite.figma.config.ts` 的 `server.host` 取 `process.env.FIGMA_DEV_SERVER_HOST`，**默认值为 `0.0.0.0`**（监听所有网卡）。若环境变量被设为 `127.0.0.1`，则只监听本地回环 |
| **解决** | 显式指定监听地址：`FIGMA_DEV_SERVER_HOST=0.0.0.0 pnpm dev`，并确认防火墙放行该端口 |

## 三、构建类

### Q-05 构建成功，但页面完全没样式

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm build` 成功，`dist/index.html` 正常生成，但页面上元素裸奔，无背景色、无布局、无发光效果 |
| **原因** | Tailwind CSS v4 的扫描范围是**显式声明**的。`src/styles/index.css` 中：<br>`@import 'tailwindcss' source(none);` 关闭了自动扫描；<br>`@source '../../src/**/*.{js,ts,jsx,tsx}';` 声明了唯一扫描范围。<br>**只有位于 `src/**` 下的文件才会被扫描生成工具类。** 若新增文件放在了 `src/` 之外（如项目根目录的 `scripts/`），其类名不会出现在产物 CSS 中 |
| **解决** | 把新增文件移入 `src/**` 之下；确需放在其他位置，则在 `src/styles/index.css` 的 `@source` 中补一条扫描规则 |

### Q-06 自定义工具类（`neon-glow`）加了但没有效果

| 项 | 内容 |
| -- | ---- |
| **现象** | 在 `globals.css` 里写了 `.neon-glow { box-shadow: ... }`，页面上没有任何发光效果；改用 `@utility neon-glow { }` 后才生效 |
| **原因** | **Tailwind CSS v4 中，写在 `@layer base` 内的类不产生变体规则**。这意味着 `@layer base` 中的 `neon-glow` 可以匹配基础用法，但 `hover:neon-glow`、`focus:neon-glow` 这类**变体用法不会生成任何 CSS 规则** —— 全局静默失效，且没有任何报错 |
| **解决** | **新增自定义工具类一律使用 `@utility` 注册，禁止放进 `@layer base`。** 项目当前的正确写法见 `src/styles/globals.css`：<br>`@utility neon-glow { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }`<br>`@utility neon-glow-pink { ... }`<br>`@utility neon-glow-cyan { ... }` |

> 这是一个曾经真实踩过的坑 —— 12 处 `hover:` / `focus:` 状态的霓虹发光曾因写进 `@layer base` 而全部静默失效。

### Q-07 预览环境和生产环境表现不一致

| 项 | 内容 |
| -- | ---- |
| **现象** | 预览环境一切正常，生产发布后出现异常 |
| **原因** | 两个通道的**构建模式不同**：预览用 `pnpm run build --mode development`（`sourcemap: 'inline'`、`minify: false`），生产用 `pnpm run build`（`sourcemap: false`、`minify: true`）。生产开启压缩后，某些依赖压缩行为的边界情况才会暴露 |
| **解决** | 用生产模式在本地复现：`pnpm run build && pnpm preview`。发布前的冒烟检查必须针对**生产产物**执行，不能只测预览环境 |

### Q-08 构建产物缺少图片或图标

| 项 | 内容 |
| -- | ---- |
| **现象** | 部署后站点 Logo、favicon、OG 图不显示；或 CI 报 `[artifact] yyc3-family.png 缺失` |
| **原因** | `public/` 目录的内容是**原样复制**到 `dist/` 根的，不参与打包与 hash。若 `public/` 下的文件被删除或改名，产物中就不会有 |
| **解决** | 恢复 `public/` 下的文件：`yyc3-family.png`（README 顶图与 Open Graph 图）、`yyc3-dong-music.png`（音乐项目配图）、`yyc3-icons/`（多端图标集）。验证：`ls dist/yyc3-family.png dist/yyc3-dong-music.png dist/yyc3-icons` |

### Q-09 favicon 没注入，CI 产物校验失败

| 项 | 内容 |
| -- | ---- |
| **现象** | CI 报 `[artifact] favicon 未注入`；本地 `dist/index.html` 里没有 `<link rel="icon">` |
| **原因** | favicon 由 `.figma/make/site.json` 的 `icons.icon` 字段在**构建期**注入。该字段当前指向 `/yyc3-icons/macos/AppIcon.iconset/icon_32x32.png`；若被清空或 `public/yyc3-icons/` 下对应文件缺失，就不会注入 |
| **解决** | 确认 `site.json` 的 `icons.icon` 非空，且 `public/yyc3-icons/macos/AppIcon.iconset/icon_32x32.png` 存在 |

> 同类问题：CI 的 `grep -q 'lang="zh-CN"'` 断言依赖 `site.json` 的 `language` 字段。这两条断言与 `site.json` 构成**契约关系** —— 改 `site.json` 时必须同步确认 CI 断言仍成立。

### Q-10 想把项目发布到域名的子路径下

| 项 | 内容 |
| -- | ---- |
| **现象** | 设置 `FIGMA_PUBLIC_URL` 后构建，静态资源路径带上了前缀，但客户端路由前缀错乱 |
| **原因** | `FIGMA_PUBLIC_URL` 会让构建 `base` 变为 `${FIGMA_PUBLIC_URL}/`，**资源引用**随之带前缀；但 `src/app/App.tsx` 中的 `<BrowserRouter>` **未设置 `basename`**，与 `base` 不一致 |
| **解决** | **当前状态下不要把本项目发布到子路径。** 如确有需求，需为 `<BrowserRouter>` 增加 `basename={import.meta.env.BASE_URL}`，并同步验证托管侧的 SPA fallback 在子路径下的行为 |

## 四、依赖类

### Q-11 安装依赖报 401 Unauthorized

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm install` 在拉取 `@yyc3/i18n-core` 时报 `401 Unauthorized`；本地与 CI 都可能出现 |
| **原因** | `@yyc3` scope 被解析到 Figma 托管 registry（`https://registry.figma.com/npm/.../registry/`）。该 registry **不镜像** `@yyc3/*` 包，且在没有 Figma 作用域令牌时**直接返回 401** |
| **解决** | 确认仓库根目录 `.npmrc` 中存在这一行：<br>`@yyc3:registry=https://registry.npmjs.org/`<br>若被删除或被更高优先级的配置（用户级 `~/.npmrc` 或环境变量）覆盖，重新写入后重跑 `pnpm install`。**不要**把 `@yyc3` 指向 Figma 私有 registry |

### Q-12 CI 报 `ERR_PNPM_OUTDATED_LOCKFILE`

| 项 | 内容 |
| -- | ---- |
| **现象** | CI 报 `Cannot install with frozen-lockfile because pnpm-lock.yaml is not up to date with package.json` |
| **原因** | `package.json` 改了但 `pnpm-lock.yaml` 没同步提交。CI 执行 `pnpm install --frozen-lockfile`，锁文件与 `package.json` 不一致即失败 |
| **解决** | 本地执行 `pnpm install` 更新锁文件，然后 `git add package.json pnpm-lock.yaml` 把两者**一起**提交 |

### Q-13 CI 报 `pnpm audit` 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `security` 作业失败，报告 high / critical 级别漏洞 |
| **原因** | 锁定版本存在已知高危漏洞，且上游已发布修复版本。审计范围是 `pnpm-lock.yaml` 中的**完整依赖树**（含传递依赖） |
| **解决** | `pnpm audit --audit-level=high` 查看漏洞包名与修复版本 → 升级依赖 → `pnpm install` → **同时提交 `package.json` 与 `pnpm-lock.yaml`** → 重跑本地全流程。若暂无修复版本，评估并记录结论，或用 `pnpm.overrides` 强制替换（需验证功能不破坏） |

### Q-14 `lucide-react` 为什么要装两个版本

| 项 | 内容 |
| -- | ---- |
| **现象** | `package.json` 里同时有 `lucide-react` 和 `lucide-react-0.487.0` 两个条目，看起来重复 |
| **原因** | `lucide-react-0.487.0` 是**别名安装**（`npm:lucide-react@0.487.0`），指向旧版本 0.487.0。项目当前使用两个版本：主版本 1.94.0（`import { Play } from "lucide-react"`）与旧版本 0.487.0（`import { Chrome } from "lucide-react-0.487.0"`）。**品牌图标**（Twitter / Instagram / Facebook / Github / Chrome / Apple）走旧版本，其余走主版本 |
| **解决** | 保持现状，导入时按需选择路径。**注意**：改动 `src/app/components/ui/` 下的文件时，导入语句用的是**带版本号的路径**（如 `import { Slot } from "@radix-ui/react-slot@1.1.2";`），这是别名机制 + `tsconfig.json` 的 `paths` 双重映射的结果，不要随意改写 |

### Q-15 Radix UI 包的导入路径为什么带版本号

| 项 | 内容 |
| -- | ---- |
| **现象** | `src/app/components/ui/sidebar.tsx` 中写的是 `import { Slot } from "@radix-ui/react-slot@1.1.2";`，看起来是无效的包名 |
| **原因** | 本项目采用**别名安装**机制：39 个包以 `radix-ui-react-slot-1.1.2` 这样的目录名安装，真实包名仍是 `@radix-ui/react-slot`。三处映射共同保证解析成功：① `package.json` 的 `"radix-ui-react-slot-1.1.2": "npm:@radix-ui/react-slot@1.1.2"`；② `tsconfig.json` 的 `paths`（每个别名 4 条规则）；③ `.figma/make/migrated-package-aliases.json` + `vite.figma.config.ts` 注入的 `resolve.alias` |
| **解决** | 不要「顺手改成正常包名」—— 正常包名（如 `@radix-ui/react-slot`）在当前安装布局下**不存在**，改了会直接构建失败。需要新增别名包时，三处必须同步修改 |

## 五、运行时类

### Q-16 直接访问 `/about` 或 `/login` 返回 404

| 项 | 内容 |
| -- | ---- |
| **现象** | 从站内点导航一切正常；但直接输入 `https://<域名>/about`、收藏的 `/login` 链接、外部分享的 `/register` 链接全部 404；刷新深链页面同样 404 |
| **原因** | 应用使用 `BrowserRouter`（HTML5 history）。浏览器请求 `/about` 时发的是 `GET /about`，静态托管服务器在磁盘上找不到 `about` 文件，默认返回 404，**`index.html` 从未被加载**，React 无法接管路由 |
| **解决** | 在**托管侧**配置 SPA fallback，把未知路径回退到 `index.html`：<br>· Nginx：`location / { try_files $uri $uri/ /index.html; }`<br>· 对象存储：把 4xx 错误文档设为 `index.html`<br>· CDN：用回源重写规则<br>**注意**：回退**只针对导航型路径**，不能覆盖 `/assets/*` —— 否则浏览器会用 HTML 解析 JS，报 MIME 类型错误 |

> 这是本项目部署中最典型、后果最直接的配置错误。站内导航正常会掩盖它，只有外部访问者才会踩到。

### Q-17 页面切换没有过渡动画，或切换时两页叠加

| 项 | 内容 |
| -- | ---- |
| **现象** | 点击侧边导航后页面瞬间切换，没有淡入淡出；偶尔看到旧页面与新页面短暂重叠 |
| **原因** | 路由动效由 `src/app/App.tsx` 的 `AnimatedRoutes` 组件实现，依赖两个条件：① `AnimatePresence` 的 `mode="wait"`；② `<Routes location={location} key={location.pathname}>` —— **key 必须是 `location.pathname`**，key 变化才触发卸载与重挂载。此外，**每个页面的根 `motion.div` 必须声明 `exit` 属性**（如 `exit={{ opacity: 0 }}`），否则 `mode="wait"` 下旧页面不会离场，会一直挂着直到新页面出现 |
| **解决** | 检查三点：① `AnimatePresence` 是否包在 `Routes` 外层；② `key` 是否为 `location.pathname`；③ 新页面的根 `motion.div` 是否有 `exit` 声明。三个页面（`HomePage` / `AboutPage` / `LoginPage` / `RegisterPage`）目前都正确声明了 `exit` |

### Q-18 点击侧边导航后被重定向回首页

| 项 | 内容 |
| -- | ---- |
| **现象** | 点击「我的歌单」「我的收藏」「个人主页」「设置」等入口，页面直接跳回首页，没有对应内容 |
| **原因** | 两种可能：① 路由表中该路径未注册，被 `path="*"` 捕获并 `<Navigate to="/" replace />` 静默重定向；② 路由注册了但 `Sidebar.tsx` 的 `navigationItems` 中没有对应项（反之亦然）—— 两处必须一一对应 |
| **解决** | 当前 `/playlists`、`/favorites`、`/profile`、`/settings` 四条路由由 `PlaceholderPage` 承接，**显示「建设中」占位卡而非跳转**。新增页面时必须：① 在 `App.tsx` 的路由表注册；② 在 `Sidebar.tsx` 的 `navigationItems` 添加入口 |

### Q-19 专辑封面裂了，显示成灰色占位块

| 项 | 内容 |
| -- | ---- |
| **现象** | 首页与关于页的封面显示为灰色方块（内联 SVG 图标） |
| **原因** | 封面全部指向 Unsplash 外链（`https://images.unsplash.com/photo-...`）。网络不可达、Unsplash 限流、或企业网络屏蔽该域名时，`ImageWithFallback` 组件的 `onError` 触发，降级为内联 base64 SVG 占位图 |
| **解决** | **这是降级行为，不是崩溃**，页面功能不阻断。① 换网络环境验证是否恢复；② 若需长期稳定，把封面资产本地化到 `public/` 并改用相对路径；③ 详见 [0501 监控与故障排查](../05-YYC3-项目运营-维护阶段/0501-YYC3-项目运营-监控与故障排查.md) 的 F-05 |

### Q-20 手机上页面被侧边栏挡住

| 项 | 内容 |
| -- | ---- |
| **现象** | 窄屏下左侧导航栏（固定 `w-64`）与底部播放条遮挡主内容，页面右侧被截断 |
| **原因** | **已知限制**：侧边栏使用 `fixed` 定位且固定宽度 `w-64`，主内容用 `ml-64` 偏移，播放条 `fixed` 底部。窄屏下没有抽屉化实现 |
| **解决** | 当前无快速修复。需改造为移动端抽屉式导航 —— 参考团队级《YYC³ 多端统一适配方案》的「移动端 H5 响应式版本」与「端侧裁剪矩阵」。改造前，窄屏设备不应作为主要入口 |

### Q-21 登录 / 注册点了没反应

| 项 | 内容 |
| -- | ---- |
| **现象** | 填写邮箱密码后点提交，按钮无反应；页面也不刷新；控制台无报错 |
| **原因** | **这是当前的设计状态，不是 bug**。`LoginPage` / `RegisterPage` 的表单 `onSubmit` 只做两件事：`event.preventDefault()`（阻止原生提交，避免页面刷新丢状态）与一行注释 `// TODO: 接入真实认证接口`。**认证后端尚未接入**，因此没有任何请求发出 |
| **解决** | 当前无可用解法 —— 这是「界面形态先行」阶段的既定状态。接入后端时的要求见 [0602 隐私与数据保护](../06-YYC3-项目合规-安全保障/0602-YYC3-项目合规-隐私与数据保护.md#六后续接入后端时的隐私要求) |

### Q-22 刷新页面后中文变成了别的语言，或语言偏好丢失

| 项 | 内容 |
| -- | ---- |
| **现象** | 切换到 English 后刷新页面，界面回到中文；或浏览器无痕模式下每次都回中文 |
| **原因** | 语言偏好存在 `localStorage["yyc3-music-player:locale"]`，在 `I18nProvider.tsx` 的 `setLocale` 中写入。隐私模式下 `localStorage` 不可用，写入会失败 —— 代码用 `try/catch` 静默降级，因此**不报错**，只是偏好没存下来 |
| **解决** | 检查浏览器是否允许站点存储数据；无痕模式属预期行为。清除站点数据也会重置语言偏好 |

## 六、国际化类

### Q-23 界面直接显示 `nav.home` 这种原始键名

| 项 | 内容 |
| -- | ---- |
| **现象** | 页面上出现 `nav.home`、`header.searchPlaceholder`、`player.currentTrack` 这样的点号字符串，而不是可读文案 |
| **原因** | `@yyc3/i18n-core` 引擎的 `missingKeyHandler` 被设为 `(key) => key` —— **缺失词条时返回键名本身**，这是刻意设计（便于定位问题而非显示空白）。因此看到键名就说明该词条未注册 |
| **解决** | 在 `src/app/i18n/locales/zh-CN.ts` 与 `en.ts` **两侧同时**补齐同一键路径。两个语种表的顶层命名空间必须严格一致（当前各 10 组命名空间、120 条词条），**两侧必须一一对应** |

### Q-24 切换语言后部分组件没跟着变

| 项 | 内容 |
| -- | ---- |
| **现象** | 点击语言按钮后，大部分文案切换了，但某些组件仍显示旧语言 |
| **原因** | 引擎采用订阅式响应：`useSyncExternalStore(engine.subscribe, engine.getLocale, engine.getLocale)`。组件必须通过 `useI18n()` 拿到 `t` 函数并在渲染中调用。若组件把 `t(...)` 的结果**存进了 state 或模块级常量**，或用了 `useMemo` 且依赖数组不含 `locale`，就不会随语种变化重渲染 |
| **解决** | 检查目标组件：① 是否正确调用了 `useI18n()`；② 是否在渲染体内直接调用 `t(key)`，而不是在 `useMemo` / `useState` 初始化时求值；③ `useMemo` 的依赖是否包含 `locale` |

### Q-25 新增一条文案要改哪些地方

| 项 | 内容 |
| -- | ---- |
| **现象** | 不清楚新增文案时的完整改动范围 |
| **原因** | 词条以**嵌套对象**形式声明，键路径用点号连接（如 `nav.home`）。词条表共 10 组命名空间：`brand`、`nav`、`header`、`home`、`player`、`auth`、`about`、`content`、`a11y`、`placeholder` |
| **解决** | 改 3 处：① `src/app/i18n/locales/zh-CN.ts` 加中文；② `src/app/i18n/locales/en.ts` 加英文（**必须同步**）；③ 组件中用 `t("命名空间.键名")` 调用。若新增的是**新命名空间**，还需在两个词条表中同时创建该顶层对象 |

### Q-26 `a11y` 命名空间是干什么的

| 项 | 内容 |
| -- | ---- |
| **现象** | 不理解为什么要单独一个 `a11y` 词条组 |
| **原因** | 该命名空间专门承载**辅助技术文本**（专辑封面替代文本、当前曲目封面、图片失败提示、跳到主内容等）。把它与「界面文案」分离，便于后续对无障碍文本做单独审计 —— 界面文案可以随时改，无障碍文本的改动需要更谨慎 |
| **解决** | 新增无障碍相关文本时统一放进 `a11y`，不要混入 `home` 或 `content` |

### Q-27 文档语言与界面语言不一致

| 项 | 内容 |
| -- | ---- |
| **现象** | 界面切到 English 后，`<html lang="zh-CN">` 没变，影响读屏软件发音与搜索引擎判断 |
| **原因** | `document.documentElement.lang` 由 `I18nProvider.tsx` 的 `setLocale` 在**切换时**更新。但 `site.json` 的 `language: "zh-CN"` 决定了**构建产物 `index.html` 的初始 `lang` 属性** —— 且 CI 有一条 `grep -q 'lang="zh-CN"'` 断言依赖它 |
| **解决** | 运行时切换行为是正常的（`lang` 会跟着变）。若要改**构建产物的初始语言**，需改 `.figma/make/site.json` 的 `language`，并**同步修改 CI 的断言** —— 否则 CI 会失败 |

## 七、贡献类

### Q-28 提交前必须做什么

| 项 | 内容 |
| -- | ---- |
| **现象** | 不清楚提交前的最低要求 |
| **原因** | CI 的 `verify` 作业与本地门禁一一对应，提交前跑通可避免浪费 CI 配额 |
| **解决** | ```bash
# 一键门禁（格式 → 类型 → 构建）
pnpm verify

# 依赖安全审计（与 CI security 作业一致）
pnpm audit --audit-level=high
```<br>如果格式校验失败，先跑 `pnpm format` 写回格式再重跑 `pnpm verify` |

### Q-29 格式校验失败了，但我不确定是不是自己的文件

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm run format:check` 失败，输出里有的文件自己从没改过 |
| **原因** | oxfmt 的受管范围由 `package.json` **显式列出**：`src/main.tsx`、`src/app/App.tsx`、`src/app/i18n`、`src/app/components/*.tsx`、`src/app/components/figma`。范围内的文件只要有格式偏差就会被检出 |
| **解决** | 直接跑 `pnpm format` 统一写回。**注意两个不在受管范围的目录**（这是**已知状态**，不是检查失效）：① `src/app/components/ui/` —— shadcn/ui 上游副本，保持原样以便后续同步升级；② `src/styles/` —— CSS 文件不由 oxfmt 处理 |

### Q-30 oxfmt 改出来的风格和 shadcn/ui 不一样

| 项 | 内容 |
| -- | ---- |
| **现象** | 跑完 `pnpm format` 后，业务代码的行尾分号被去掉、引号被统一成双引号，与 `src/app/components/ui/` 下的 shadcn/ui 副本风格不同 |
| **原因** | 两者本就不同源、不同管：oxfmt 是团队统一的格式化器（替代 Prettier 与 ESLint），其输出风格为**双引号 + 移除行尾分号 + 2 空格缩进**；shadcn/ui 是上游源码副本，**刻意不纳入** oxfmt 管理，以保留与上游一致的格式，便于后续同步升级 |
| **解决** | **不要把 shadcn/ui 的风格「统一」到业务代码里**，反之亦然。两套风格各自存在于自己的目录中是有意设计。评审时也需注意：`src/app/components/ui/` 与 `src/styles/` 的格式**不受门禁校验** |

### Q-31 类型检查报「未使用的变量」

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm typecheck` 报 `TS6133: 'X' is declared but its value is never read` |
| **原因** | `tsconfig.json` 开启了 `noUnusedLocals` 与 `noUnusedParameters` —— 任何未使用的导入、变量或参数都会让类型检查失败。这是有意的严格设置 |
| **解决** | 删掉未使用的导入或变量，或在确实需要「故意忽略」的地方使用 `_` 前缀（TypeScript 的约定）。**不要**用 `@ts-ignore` 绕过 —— 那只是把问题推迟到运行时 |

### Q-32 新增源文件要不要加代码标头

| 项 | 内容 |
| -- | ---- |
| **现象** | 不确定新文件是否需要加注释式标头 |
| **原因** | 团队规范要求业务源文件带 YYC³ 注释式标头（`file` / `description` / `author` / `version` / `created` / `updated` / `status` / `tags` / `brief` / `details` / `dependencies` / `exports` / `notes`） |
| **解决** | 新增业务文件时**立即**补齐标头。存量文件尚未补齐的（`src/app/components/AboutPage.tsx`、`Header.tsx` 及 `src/app/components/ui/**`）**建议在下次触碰该文件时顺手补齐**，不必专门为此开一次改动。<br>**注意两种 tags 写法的区别**：代码标头是**注释文本**，沿用 `[a],[b],[c]` 列举写法；文档 front matter 必须是合法 YAML 序列 `[a, b, c]` |

### Q-33 文档新增后要做哪些登记

| 项 | 内容 |
| -- | ---- |
| **现象** | 新写一篇文档后，不知道还差哪些步骤 |
| **原因** | 文档体系要求「文档不得超前于代码」，且每篇文档都要在目录 README 中登记，保证索引完整 |
| **解决** | 1. 文件名遵循 `{序号}-YYC3-{功能}-{描述}.md`，序号在目录内唯一且递增，项目段用 ASCII `YYC3`；2. front matter 的 `file` 与磁盘文件名一致、`title` 与正文 H1 完全一致；3. 正文 H1 之后接品牌标语引用块，正文内**不得**出现第二处标语块；4. 文末是「变更历史表 + 单条 `---` + 居中页脚」；5. 在**所在目录 README** 的文档清单表中登记（链接用 `./文件名.md`）。详见 [003 文档架构导航](../00-YYC3-项目总览-目录索引/003-YYC3-项目总览-文档架构导航.md) §五 |

### Q-34 文档里的相对链接怎么写

| 项 | 内容 |
| -- | ---- |
| **现象** | 不知道跨目录链接和根索引链接的写法 |
| **原因** | 相对链接必须指向真实存在的文件，否则在文档平台上变成死链 |
| **解决** | 四种写法：<br>· 同目录：`./文件名.md`<br>· 跨目录：`../目录名/文件名.md`（如 `../02-YYC3-项目开发-实施阶段/0202-YYC3-项目开发-开发者指南.md`）<br>· `docs/` 根 README：`../README.md`，链接文字统一为「YYC³ 音乐社区 · 文档总索引」<br>· 团队级既有目录：`../YYC3-团队通用-标规文档/README.md`（只读引用） |

### Q-35 提交前想自检一遍

| 项 | 内容 |
| -- | ---- |
| **现象** | 想一次性验证文档格式是否符合规范 |
| **原因** | 《YYC³ 团队通用-标头标尾》§六 给出了校验命令 |
| **解决** | ```bash
# 1. file 字段与磁盘文件名一致
for f in ./*.md; do printf '%s | ' "$(basename "$f")"; grep -m1 '^file: ' "$f"; done

# 2. 标头标语与标尾页脚各命中 1 次
grep -c 'Words Initiate Quadrants, Language Serves as Core for Future' ./*.md
grep -c '<p align="center">' ./*.md

# 3. 非法 tags 写法（应为空）
grep -n '^tags: \[[^]]*\],\[' ./*.md

# 4. 品牌写法残留（应为空）
grep -rn 'YanYuCloudCube-' ./
```<br>源码层面还有一项：`tsconfig.json` 的 `include` 覆盖 `src`、`vite.config.ts`、`vite.figma.config.ts` —— **新增的 `.ts` / `.tsx` 文件只要在 `src` 之下就自动纳入类型检查**，无需手动登记 |

## 八、相关文档

- [YYC³ SoundWave 快速开始指南](../00-YYC3-项目总览-目录索引/002-YYC3-项目总览-快速开始指南.md) — 环境要求、命令清单与启动问题
- [YYC³ SoundWave 文档架构导航](../00-YYC3-项目总览-目录索引/003-YYC3-项目总览-文档架构导航.md) — 文档分层、编号规则与新增流程
- [YYC³ SoundWave 开发者指南](../02-YYC3-项目开发-实施阶段/0202-YYC3-项目开发-开发者指南.md) — 路由、组件、状态与调试技巧
- [YYC³ SoundWave 项目结构与代码规范](../02-YYC3-项目开发-实施阶段/0201-YYC3-项目开发-项目结构与代码规范.md) — 目录约定与 oxfmt 作用范围
- [YYC³ SoundWave 构建与发布流程](../04-YYC3-项目部署-文档闭环/0401-YYC3-项目部署-构建与发布流程.md) — 产物、发布与 SPA fallback
- [YYC³ SoundWave CI/CD 流水线](../04-YYC3-项目部署-文档闭环/0402-YYC3-项目部署-CI-CD流水线.md) — 流水线失败排查
- [YYC³ SoundWave 监控与故障排查](../05-YYC3-项目运营-维护阶段/0501-YYC3-项目运营-监控与故障排查.md) — 故障处置手册
- [YYC³ SoundWave 安全基线与许可证](../06-YYC3-项目合规-安全保障/0601-YYC3-项目合规-安全基线与许可证.md) — 依赖基线与许可证矩阵
- [YYC³ 开发者-快速入门](../YYC3-团队通用-开发指南/YYC3-开发者-快速入门.md) — 团队级入门指南

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-12-18 | 首次创建 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
