---
file: CHANGELOG.md
title: YYC³ SoundWave 变更日志
description: YYC³ SoundWave 变更日志 — 版本化记录新增、修复、变更与移除
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [changelog, release, music-player]
category: general
language: zh-CN
audience: developers
complexity: basic
project: yyc3-music-player
phase: development
---

# YYC³ SoundWave 变更日志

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

本日志遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 格式与语义化版本规范。

## [1.1.0] - 2026-12-19

「能响」里程碑：真实音频播放内核、测试体系、五道 CI 门禁与 GitHub Pages 生产发布闭环。项目从「UI 原型」升级为「可在线访问、可真实播放、可自动验证发布」的生产应用。

### 新增 (Added)

- **真实播放内核**（`src/app/player/`）：`audio-engine.ts` 模块级 `<audio>` 单例建于 React 之外——播放跨路由存活（铁律一）；`player-store.ts` Zustand 5.1.0 单 store 三 slice（player/queue/settings），`partialize` 持久化仅保留队列/索引/音量/顺序，排除 isPlaying 瞬态（铁律二）；队列 shuffle 用索引映射保序（Feishin 同款）；高频进度经引擎订阅以 transient update 直改 DOM 不触发 React 渲染（铁律三）。
- **Media Session API 集成**（`use-media-session.ts`）：锁屏/系统媒体控制——元数据（title/artist/album/artwork 多尺寸）+ play/pause/previoustrack/nexttrack/seekto 五个 actionHandler + positionState 实时同步；artwork 以 `import.meta.env.BASE_URL` 锚定。
- **演示曲目内置**（`public/demos/`，CC0）：3 首 MP3 同源加载零 CORS 风险、离线可用；路径经构建基址锚定，任意入口路径（含 Pages 404 回退壳）下资源可达。
- **测试体系**（Vitest 4 + RTL 16 + user-event + jest-dom，21 用例全绿）：播放内核 11（切换/回绕/循环/随机/引擎桥接）、双语词条对齐 3（键路径/数量/ICU 参数三重断言，防漂移）、组件行为 7（语言切换持久化、表单拦截、键盘路径、滑块可访问名）；jsdom 媒体元素 mock（注册表模式）+ ResizeObserver 补齐。
- **路由级代码分割**：AboutPage/LoginPage/RegisterPage/PlaceholderPage 四页 `React.lazy`（28.5KB gzip 按需），首屏同步 JS 从 156.4KB 降至 151.2KB；Suspense 骨架同尺寸防 CLS。
- **ChunkErrorBoundary**：新版本部署后旧标签页懒加载 chunk 失效时识别 chunk 类错误并一次刷新自愈（sessionStorage 防循环），其余渲染错误展示降级 UI。
- **包体积门禁**（`scripts/check-bundle-size.mjs`）：首屏 JS ≤ 200KB gzip / CSS ≤ 50KB，超预算 CI 阻断；当前 151.2KB / 16.8KB。
- **GitHub Pages 生产发布流水线**（`deploy-pages.yml`）：build（verify 全门禁 + `FIGMA_PUBLIC_URL=/YYC3-MusicPlayer` 基址构建 + 404.html SPA 回退 + 基址锚定断言）→ deploy（Pages 发布）→ verify-online（首页/404/品牌图/六端图标/三首演示曲目/深链 SPA 外壳/入口资源基址 八类线上探测，失败输出回滚指引）。
- **`make-spa-fallback.mjs` 双职责**：生成 `dist/404.html`（Pages 未命中路径渲染 SPA 外壳）+ 改写产物 HTML 根路径资源引用为带基址（修复插件注入标签不被 Vite base 改写的缺口）。
- **包脚本**：`test` / `test:watch` / `check-bundle-size` / `make-spa-fallback`；`verify` 扩为五道门禁串联。

### 修复 (Fixed)

- **CI verify 作业 404.html 缺失**：产物校验先于 `make-spa-fallback` 执行导致失败；补生成步骤后顺序正确。
- **部署流水线 Pages 未启用失败**：首次运行时 Pages 站点不存在（Setup Pages 404）；经 API 启用 workflow 源后重跑全绿。
- **演示音源两轮不可达**：googleapis CDN 在受限网络无响应 → 换 SoundHelix（HTTP 200 但无 CORS 头，`crossOrigin="anonymous"` 模式被浏览器拦截 net::ERR_FAILED）→ 最终内置仓库 `public/demos/` 同源加载（线上实测 HTTP 206 audio/mpeg 真实流）。
- **Pages 子路径资源 404（基址锚定）**：三条根路径引用在 `/YYC3-MusicPlayer/` 部署下断链——演示音源相对路径按 404 壳文档 URL 解析错位、Media Session artwork 硬编码 `/yyc3-icons/`、`index.html` 手工 `apple-touch-icon`（插件注入的 favicon 会被 Vite 改写 base 而手工标签不会）；全部改用 `import.meta.env.BASE_URL` 或产物改写器锚定。
- **HomePage CTA 类型错误**：`onClick={handlePlayAlbum}` 默认参签名与事件处理器不兼容；改为箭头包裹显式传参。

### 变更 (Changed)

- **CI verify 作业**：从「格式/类型/构建/产物」扩为「格式/测试/类型/构建/体积/产物」六步（单元测试前置到类型检查前，最短路径失败）。
- **`package.json`**：version 1.0.0 → 1.1.0；format/format:check 作用域纳入 `src/app/player` 与 `src/test`。
- **`MusicPlayerBar`**：播放/上一首/下一首/随机/循环全部绑定 store 真实动作；shuffle/repeat 激活态视觉反馈（`aria-pressed` + 高亮）；进度拖动 seek 与时间显示由引擎 timeupdate 驱动。

### 生产环境

- **线上地址**：<https://yyc-cube.github.io/YYC3-MusicPlayer/>
- **发布方式**：push main 自动触发 deploy-pages（三作业：build → deploy → verify-online），CI 与部署流水线四轮全绿实证。
- **回滚方式**：`git revert` + 重触发流水线（禁 force push main）；Pages 产物随 commit 锚定可追溯。

### 验证记录

| 门禁 | 结果 |
| ---- | ---- |
| `pnpm run verify`（格式/测试/类型/构建/体积） | ✅ 五道全绿 |
| 单元测试 | ✅ 21/21（3 套件） |
| CI verify + security 双作业 | ✅ success（多轮） |
| Deploy Pages build → deploy → verify-online | ✅ success（三作业） |
| 线上探测（curl 八项） | ✅ 首页/404/图/图标/三曲目 200、深链 SPA 外壳、资源基址 |
| 浏览器实测（生产） | ✅ 播放按钮↔暂停状态翻转（可信手势）、音频请求 HTTP 206 audio/mpeg、控制台零错误 |
| 浏览器实测（开发） | ✅ 跨路由 /playlists 播放不中断（Media Session playing）、语言即时切换、表单无刷新 |

> 环境说明：IDE 内嵌 webview 中程序化点击不构成可信用户手势，自动播放策略会拒绝 `audio.play()`（引擎捕获后回写暂停态）——此为环境限制而非缺陷；真实浏览器手势下播放正常（按钮态与 206 流已双验证）。

## [1.0.0] - 2026-12-18

首个开源化基线版本：完成全链路审核修复、双语音国际化底座接入、文档体系对齐团队标规与开源社区健康文件补全。

### 新增 (Added)

- **双语音国际化底座**：接入 YYC³ 自研 `@yyc3/i18n-core` 3.6.1，当前语种与默认展示语种为中文（zh-CN），英文（en）为副语种；覆盖导航、搜索、首页、播放条、认证、关于、表单与无障碍标签共 10 个命名空间约 120 条词条；语言偏好持久化于 localStorage，切换即时生效无页面刷新。
- **`LocaleSwitcher` 语言切换组件**：中文 / English 一键切换，含无障碍名称与悬停反馈。
- **`PlaceholderPage` 占位页组件**：为 `/playlists`、`/favorites`、`/profile`、`/settings` 四个规划中功能提供统一落地页，消除导航静默重定向。
- **GitHub Actions CI**（`.github/workflows/ci.yml`）：`verify` 作业串联格式校验 → TypeScript 类型检查 → 生产构建 → 构建产物完整性校验（index.html、品牌图、六端图标目录、favicon 注入、`lang="zh-CN"`）；`security` 作业执行 `pnpm audit --audit-level=high`；触发于 push / PR 至 main 与 develop，含并发取消与最小权限配置。
- **README 徽章体系与可视化架构**：五组徽章（合规治理 / 工程质量 / 技术栈 / 生态能力 / 文档）、四张 Mermaid 图（整体分层 / 路由表 / 国际化数据流 / 构建部署链路 / 质量门禁流程）、完整文档矩阵导航。
- **开源社区健康文件**：`LICENSE`（MIT）、`CODE_OF_CONDUCT.md`（Contributor Covenant v2.1 中文化）、`CONTRIBUTING.md`（含双语词条同步铁律）、`SECURITY.md`（私密报告渠道与分级响应时限）。
- **文档体系**：`docs/` 下新建 8 个项目级编号目录（00 总览 / 01 规划设计 / 02 开发 / 03 测试 / 04 部署 / 05 运营 / 06 合规 / 07 资产）共 31 篇文档与文档总索引 `docs/README.md`，全部遵循团队标规 13 字段 front matter 与标头标尾。
- **包脚本**：`typecheck`（tsc --noEmit）、`format:check`、`verify`（格式 + 类型 + 构建一键串联）。

### 修复 (Fixed)

- **Tailwind CSS v4 霓虹变体失效**：`.neon-glow` / `.neon-glow-pink` / `.neon-glow-cyan` 原定义于 `@layer base` 内，Tailwind v4 不会为其生成变体规则，导致 12 处 `hover:` / `focus:` / `group-hover:` 辉光交互静默失效；改用 `@utility` 注册后经构建产物验证 `neon-glow:hover` / `:focus` / `neon-glow-cyan:hover` 规则正常生成。
- **侧边导航路由缺口**：Sidebar 声明的 `/playlists`、`/favorites`、`/profile`、`/settings` 无对应路由，点击后被 catch-all 规则静默弹回首页；补建 `PlaceholderPage` 路由后浏览器实测路径与渲染均正确。
- **表单提交触发原生刷新**：登录 / 注册 `<form>` 缺少 `onSubmit` 拦截，点击提交按钮导致页面刷新丢失状态；补 `preventDefault` 并补齐 `name` / `required` / `autoComplete` / `minLength` 字段语义。
- **播放条进度与时间显示矛盾**：时间标签硬编码 `2:34` / `4:12`，与进度滑块数值无关联；改为由同一 `progress` 状态推导（35% → 1:28），拖动滑块时时间联动。
- **滑块可访问名落点错误**：shadcn `Slider` 包装未将 `aria-label` 传递至 Radix `Thumb`（`role="slider"` 元素），读屏无法获取名称；包装层显式透传后经可访问性快照验证名称正确落在 slider 元素上。
- **`ImageWithFallback` 降级分支覆盖调用方 alt**：错误占位分支硬编码 `alt="Error loading image"`，丢失原始语义；改为保留原 alt 并移除非标准 DOM 属性 `data-original-url`。
- **Web 标签页 favicon 缺失**：`public/yyc3-icons/` 六端图标资产零引用；通过 `.figma/make/site.json` 的 `icons.icon` 注入 `<link rel="icon">`，并在 `index.html` 补 `apple-touch-icon`。
- **`@source` 扫描范围过宽**：Tailwind 内容扫描上溯至仓库根，拖慢构建且可能误抓非源码目录；收紧为 `../../src/**`。
- **`src/` 死导入与死代码**：`App.tsx` 未使用的 `motion` 导入、`MusicPlayerBar.tsx` 未使用的 `Button` 导入、`AboutPage.tsx` 未使用的 `ImageWithFallback` 导入、`default_theme.css` 被 `globals.css` 全量覆盖的 118 行死样式。
- **TypeScript 严格性缺口**：`tsconfig` 缺 `noUnusedLocals` / `noUnusedParameters`（团队编码规范要求）；已开启并全绿通过。
- **`@yyc3` scope registry 指向错误**：`.npmrc` 将 `@yyc3` scope 指向 Figma 私有 registry，无令牌时安装 `@yyc3/i18n-core` 返回 HTTP 401（本地与 CI 均阻断）；改指公开 npm registry 后安装成功。
- **文档断链 3 处**：`YYC3-代码语法-测试核验.md` 相对路径多写一层（`.../../`）、验收系统 README 指向不存在的 `YYC3-开源治理-可视化交互` 目录、其余链接经全站扫描清零。

### 变更 (Changed)

- **包名与元数据**：`package.json` 的 `name` 由 `figma-make-app` 改为 `yyc3-music-player`；补齐 `license: "MIT"` 与 `description` 字段。
- **站点元信息**：`.figma/make/site.json` 补齐 `title`（SoundWave · YYC³ 音乐社区）、中文 `description`、`language: zh-CN`、`icons.icon` 与 `openGraph.image`；移除原错误描述文案。
- **TypeScript 路径映射**：`tsconfig` 补 `@/styles/*` 映射，与 `vite.config.ts` 的 alias 对齐。
- **格式化工具作用域**：`oxfmt` 无配置能力且默认双引号无分号，与 shadcn 上游风格冲突；`format` / `format:check` 脚本作用域限定为项目自有源码（应用组件 + i18n + 入口），`ui/` 目录保持上游同步风格。
- **文档体系对齐**：`docs/YYC3-项目闭环-验收系统/` 17 篇文档 front matter 的 `category`（自造 `acceptance`/`architecture` 改为合法枚举）、`audience`（多值改单值）、`tags`（中文/大写/超量改英文小写 2-4 个）与超限 `description` 全部修正；`YYC3-会话任务提示词.md` 与 `yanyu-cloud-logo.md` 补齐标规格式。

### 移除 (Removed)

- **Figma Make 残留路由**：`/preview_page.html` 迁移遗留路由从路由表删除。

### 验证记录

| 门禁 | 结果 |
| ---- | ---- |
| `pnpm run format:check` | ✅ 16 个自有源码文件全部通过 |
| `pnpm run typecheck` | ✅ 零错误（strict + noUnusedLocals + noUnusedParameters） |
| `pnpm run build` | ✅ 689ms 构建成功，主包 487.79 kB（gzip 156.40 kB） |
| `pnpm audit --audit-level=high` | ✅ No known vulnerabilities found |
| docs 全站相对链接扫描 | ✅ 287 条本地链接，0 断链（跳过代码块） |
| README 相对引用校验 | ✅ 41 条本地引用，0 断链 |
| 浏览器实测 | ✅ 首页中文默认渲染、语言即时切换、/playlists 占位页、登录表单提交不刷新、控制台零错误零警告 |

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.1.0 | 2026-12-19 | 「能响」里程碑：真实播放内核 + 测试体系 + 五道门禁 + Pages 生产闭环 | YYC³ Team |
| v1.0.0 | 2026-12-18 | 首个开源化基线版本：全链路审核修复 + 双语 i18n 底座 + CI + 文档体系 + 社区健康文件 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
