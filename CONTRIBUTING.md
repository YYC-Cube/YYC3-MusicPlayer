---
file: CONTRIBUTING.md
title: YYC³ SoundWave 贡献指南 — 环境 · 规范 · 门禁 · 流程
description: SoundWave 贡献指南 — 开发环境、分支提交、质量门禁与国际化流程
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [guide, contributing, frontend]
category: guide
language: zh-CN
audience: developers
complexity: basic
project: yyc3-music-player
phase: development
---

# YYC³ SoundWave 贡献指南 — 环境 · 规范 · 门禁 · 流程

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、欢迎与贡献类型

**YYC³ SoundWave**（包名 `yyc3-music-player`）是 YYC³（YanYuCloudCube™）团队的音乐社区 Web 应用，界面语言为霓虹玻璃拟态（glassmorphism），支持中英双语与无障碍交互。无论你是第一次接触本项目，还是资深前端工程师，都欢迎贡献。

项目当前处于 **development 阶段**，定位为「界面形态先行」：页面结构、视觉语言、双语体系与无障碍标注已落地，播放控制、认证接口与歌单数据仍为前端演示态。因此当前最需要的是下面四类贡献：

| 类型 | 说明 | 主要落点 |
| ---- | ---- | -------- |
| **文档贡献** | 完善 `docs/` 文档体系、修正表述错误、补齐已知限制说明 | `docs/**` |
| **代码贡献** | 新增页面与组件、修复缺陷、优化交互与响应式布局 | `src/app/**` |
| **翻译贡献** | 补齐 zh-CN / en 词条、校对文案、优化无障碍标签 | `src/app/i18n/locales/` |
| **讨论贡献** | 参与 Issue 讨论、提出改进建议、评审他人 PR | Issue / PR / Discussion |

> **贡献前请先阅读**：本仓库的[行为准则](./CODE_OF_CONDUCT.md)适用于 Issue、PR、Discussion、commit 与代码审查的全部互动场景；[安全政策](./SECURITY.md)规定了漏洞的保密报告渠道。

---

## 二、开发环境前置

| 工具 | 版本 | 说明 |
| ---- | ---- | ---- |
| **Node.js** | **22** | 由 `.mise.toml` 锁定，CI 使用同一版本 |
| **pnpm** | **10.34.3** | 由 `.mise.toml` 锁定，CI 使用同一版本 |

**包管理器必须使用 pnpm，禁止使用 npm 或 yarn。**

原因：仓库使用 `pnpm-lock.yaml`（`lockfileVersion: 9.0`），CI 以 `pnpm install --frozen-lockfile` 安装。npm / yarn 会生成异构锁文件，导致 CI 安装失败或解析出未经评审的依赖版本。

推荐使用 [mise](https://mise.jdx.dev/) 自动切换到锁定版本：

```bash
# 安装 mise 后，在仓库根目录执行即可自动应用 .mise.toml
mise install
```

或手工确认版本：

```bash
node --version   # 期望 v22.x
pnpm --version   # 期望 10.34.3
```

> **依赖安装注意**：`.npmrc` 中 `@yyc3:registry` 已显式指向公共 npm registry（`https://registry.npmjs.org/`），这是**必要配置**，请勿删除或改写该行，否则安装会以 `HTTP 401 Unauthorized` 失败。仓库中不需要任何 registry 令牌。

---

## 三、快速开始

```bash
# 1. 克隆仓库（仓库地址以 GitHub 仓库主页的 Code 按钮为准）
git clone <repository-url> yyc3-music-player
cd yyc3-music-player

# 2. 安装依赖（严格使用锁文件）
pnpm install --frozen-lockfile

# 3. 启动开发服务器（默认端口 8443，即 http://localhost:8443）
pnpm dev

# 4. 提交前跑完整质量门禁
pnpm verify
```

### 3.1 常用命令

| 命令 | 实际执行 | 说明 |
| ---- | -------- | ---- |
| `pnpm dev` | `vite --config vite.figma.config.ts` | 启动开发服务器，热更新 |
| `pnpm build` | `vite build --config vite.figma.config.ts` | 生产构建，产物输出到 `dist/` |
| `pnpm preview` | `vite preview --config vite.figma.config.ts` | 本地预览构建产物 |
| `pnpm typecheck` | `tsc --noEmit` | TypeScript 严格类型检查 |
| `pnpm format:check` | `oxfmt --check ...` | 校验受管文件格式 |
| `pnpm format` | `oxfmt ...` | 就地格式化受管文件 |
| `pnpm verify` | `format:check` → `typecheck` → `build` | **一键质量门禁**，提交前必跑 |

### 3.2 环境变量

| 变量 | 默认值 | 说明 |
| ---- | ------ | ---- |
| `PORT` | `8443` | 开发 / 预览服务器端口，`strictPort: true` |
| `FIGMA_DEV_SERVER_HOST` | `0.0.0.0` | 监听地址 |
| `FIGMA_PUBLIC_URL` | 未设置 | 设置后作为构建 `base` 前缀，用于子路径托管 |

三个变量均为非敏感的构建期配置，仓库中**不需要 `.env` 文件**。

---

## 四、分支与提交规范

### 4.1 分支命名

从 `develop` 切出功能分支，使用以下前缀（斜杠分隔，全小写英文）：

| 前缀 | 用途 | 示例 |
| ---- | ---- | ---- |
| `feat/` | 新功能 | `feat/playlist-detail-view` |
| `fix/` | 缺陷修复 | `fix/sidebar-narrow-screen-layout` |
| `docs/` | 文档变更 | `docs/update-i18n-key-table` |
| `chore/` | 构建、依赖、工具链等杂项 | `chore/bump-vite-patch` |
| `refactor/` | 不改变外部行为的重构 | `refactor/extract-player-controls` |

约定：

- 从 `develop` 切分支，合并回 `develop`；`main` 为发布分支，由维护者统一合并；
- 一个分支只做一件事，便于评审与回滚；
- 提交 PR 前把 `develop` 合并进你的分支（`git merge develop`），避免 CI 因落后而失败。

### 4.2 提交信息（Conventional Commits）

```
<type>(<scope>): <subject>

<body>

<footer>
```

**type 取值**：`feat` | `fix` | `docs` | `style` | `refactor` | `perf` | `test` | `build` | `ci` | `chore` | `revert`

**常用 scope**：`app`、`i18n`、`components`、`styles`、`docs`、`ci`、`deps`

示例：

```text
feat(player): 支持随机播放与顺序播放切换

在 MusicPlayerBar 中新增播放模式状态，并在 random/sequential 之间循环切换。
按钮图标取自 lucide-react，aria-label 走 i18n 词条。

fix(sidebar): 修复窄屏下侧边栏遮挡主内容的问题

- 为侧边栏增加 lg 以下隐藏的响应式断点
- 主内容区移除固定 ml-64，改为 lg:ml-64

docs(i18n): 同步 en.ts 新增词条并补充键路径对照表

chore(deps): 升级 oxfmt 至 0.2.1

refactor(ui): 抽取播放条控制按钮为独立组件
```

**规则**：

- subject 使用中文或英文均可，但同一 PR 内保持一致；祈使句开头，不加句号；
- header 不超过 72 字符；
- 影响用户可见行为、依赖或配置变更时，必须写 body 说明「改了什么」与「为什么」；
- 破坏性变更在 footer 追加 `BREAKING CHANGE: <说明>`。

---

## 五、质量门禁

### 5.1 提交前必跑

**必须本地全绿才能提 PR**。以下三道门禁任何一道失败都会被 CI 拦下：

```bash
pnpm run format:check   # 1. 格式校验（oxfmt）
pnpm run typecheck      # 2. 类型检查（tsc --noEmit）
pnpm run build          # 3. 生产构建（vite build）
```

也可以用一条命令跑完全部三道：

```bash
pnpm verify
```

### 5.2 CI 会跑的检查

CI 定义在 `.github/workflows/ci.yml`，触发于 **push / PR 到 `main` 或 `develop`**，也支持 `workflow_dispatch` 手动触发，包含两个**并行且相互独立**的作业：

| 作业 | 步骤 | 失败意味着 |
| ---- | ---- | -------- |
| `verify` | `pnpm install --frozen-lockfile` → `pnpm run format:check` → `pnpm run typecheck` → `pnpm run build` → 产物完整性校验 | 格式漂移 / 类型报错 / 构建失败 / 产物缺失关键文件 |
| `security` | `pnpm install --frozen-lockfile` → `pnpm audit --audit-level=high` | 存在 high 及以上级别的依赖漏洞 |

> **关键认知**：`security` 作业未声明 `needs: verify`，两者**并行执行且互不依赖**。看到「verify 绿了」并不等于整体通过 —— 必须等两个作业都变绿。

`verify` 作业除三道门禁外，还包含**产物完整性校验**，断言 `dist/index.html`、`dist/yyc3-family.png`、`dist/yyc3-dong-music.png`、`dist/yyc3-icons/` 存在，且 `dist/index.html` 中已注入 favicon 与 `lang="zh-CN"`。修改 `public/` 资源或 `index.html` 时请留意这些断言。

### 5.3 常见失败与处理

| 报错 | 原因 | 处理 |
| ---- | ---- | ---- |
| `format:check` 不通过 | 受管文件格式漂移 | 执行 `pnpm format` 后重新提交 |
| `typecheck` 不通过 | TypeScript 严格模式报错（含 `noUnusedLocals`） | 删除未使用的 import / 变量 |
| `build` 不通过 | 打包期错误 | 本地执行 `pnpm build` 复现 |
| `audit` 不通过 | 存在 high / critical 漏洞 | 升级依赖并同步提交 `pnpm-lock.yaml` |
| CI 安装报 `401` | `.npmrc` 的 `@yyc3:registry` 覆盖行被改动 | 恢复该行指向公共 registry |

> **注意**：`oxfmt` 的受管范围由 `package.json` 显式列出，仅覆盖 `src/main.tsx`、`src/app/App.tsx`、`src/app/i18n`、`src/app/components/*.tsx`、`src/app/components/figma`。`src/app/components/ui/`（shadcn/ui 上游副本）与 `src/styles/` **不在受管范围内**，请勿顺手改写其格式。

---

## 六、代码规范要点

完整规范见 [YYC³ SoundWave 项目结构与代码规范](./docs/02-YYC3-项目开发-实施阶段/0201-YYC3-项目开发-项目结构与代码规范.md)，团队级约定见 [YYC³ 开发者-编码规范](./docs/YYC3-团队通用-开发指南/YYC3-开发者-编码规范.md)。以下为高频要点：

### 6.1 代码文件标头（强制）

**所有新增或修改的代码文件都必须携带 YYC³ 标头**，注释式写法，字段齐全：

```typescript
/**
 * file: PlaceholderPage.tsx
 * description: 功能占位页 — 尚未实现的导航路径的统一落地页
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[routing],[ui]
 *
 * brief: 为歌单 / 收藏 / 个人主页 / 设置等规划中功能提供可见的占位界面。
 *
 * details: 修复侧边导航点击后被 catch-all 静默重定向回首页的问题；
 *          页面复用 Header 与 Sidebar 布局，并给出明确的后续规划提示。
 *
 * dependencies: React, motion, lucide-react
 * exports: PlaceholderPage
 * notes: 功能落地后应替换为真实页面并移除对应路由的占位映射。
 */
```

> 代码标头是**注释文本**，`tags` 沿用 `[a],[b],[c]` 列举写法；文档 front matter 的 `tags` 必须写成合法 YAML 序列 `[a, b, c]`。二者不可混用。

### 6.2 命名与导出

| 对象 | 规范 | 实例 |
| ---- | ---- | ---- |
| 页面组件 | `PascalCase` + `Page` 后缀 | `HomePage.tsx` |
| 功能组件 | `PascalCase` | `Sidebar.tsx`、`MusicPlayerBar.tsx` |
| 原子组件 | kebab-case，位于 `components/ui/` | `alert-dialog.tsx` |
| 词条表 | 语种代码 + `CN` 首字母大写 | `zh-CN.ts`、`en.ts` |
| 导出风格 | 组件 `export default`；工具 / 类型 / Hook 具名导出 | — |

### 6.3 代码风格

- **应用层风格**：双引号、**不写行尾分号**、2 空格缩进（约 80 字符宽）；
- `src/app/components/ui/` 目录下的 shadcn/ui 上游副本**保持原样**，只做最小必要改动；
- 导入顺序：第三方库 → 本地组件 → 本地工具，组间空行；
- **禁止非空断言 `!`**，空值用显式校验处理；
- 组件内**不得出现硬编码可见文本**，一律走 `t("key")`；
- 表单 `onSubmit` 必须 `preventDefault()`；
- 装饰性图标加 `aria-hidden="true"`，功能性图标按钮必须有 `aria-label`，状态型按钮补 `aria-pressed` / `aria-current`；
- **禁止使用 `dangerouslySetInnerHTML`**；若未来需渲染原始 HTML，应引入 DOMPurify 类清洗库。

### 6.4 Tailwind 约定

- 自定义工具类一律用 `@utility` 注册，**禁止放进 `@layer base`**；
- 样式文件通过 `@source` 显式声明扫描范围，**新增文件必须位于 `src/**` 之下**，否则类名不会进入产物 CSS；
- 玻璃拟态卡片用 `glass-card`，发光用 `neon-glow` / `neon-glow-pink` / `neon-glow-cyan`。

---

## 七、文档规范要点

完整规范见 [YYC³ 团队标头标尾规范](./docs/YYC3-团队通用-标规文档/YYC3-团队通用-标头标尾.md) 与 [YYC³ 团队通用-命名规范](./docs/YYC3-团队通用-标规文档/YYC3-团队通用-命名规范.md)。

### 7.1 文件命名

| 文档类型 | 格式 | 示例 |
| -------- | ---- | -------- |
| 项目级文档（`docs/`） | `{序号}-{项目}-{功能}-{描述}.md` | `0201-YYC3-项目开发-项目结构与代码规范.md` |
| 标准规范文档 | `YYC3-{功能}-{描述}.md` | `YYC3-团队通用-标头标尾.md` |

规则：序号 3 位数字（001–999）；项目段用 ASCII 形式 `YYC3`；**文件名中禁止出现上标字符 `³`**。

### 7.2 文档标头（YAML front matter：13 个必填字段 + 2 个分类扩展字段）

```markdown
---
file: {文件名.md}
title: {与正文 H1 完全一致}
description: {≤50 中文字}
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [2-4 个英文小写词]
category: general
language: zh-CN
audience: developers
complexity: basic
project: yyc3-music-player
phase: development
---

# {与 title 完全一致的标题}
```

约束：

1. 字段顺序固定，必填字段不得增删；
2. `file` 必须与磁盘文件名**完全一致**；
3. `title` 必须与正文 **H1 完全一致**；
4. `created` / `updated` 使用 `YYYY-MM-DD`；
5. `tags` 必须是合法 YAML 流式序列 `[a, b, c]`，**禁止** `[a],[b],[c]`；
6. `description` ≤ 50 字；
7. 标题之后紧跟**标头标语块**（引用块形式，四行标语），正文内不得重复出现第二处标语块。

### 7.3 文档标尾

每篇文档末尾必须有**变更历史表**与**居中页脚**，标尾前有且仅有一条 `---` 分隔线。完整模板见 [YYC³ 团队标头标尾规范](./docs/YYC3-团队通用-标规文档/YYC3-团队通用-标头标尾.md) §4.3，其结构为：

| 顺序 | 元素 | 说明 |
| ---- | ---- | ---- |
| 1 | `## 变更历史` | 二级标题 |
| 2 | 变更历史表 | 表头为「版本 / 日期 / 变更内容 / 作者」 |
| 3 | `---` | 分隔线，**有且仅有一条** |
| 4 | 居中 HTML 块 | 以 `align="center"` 的 `<p>` 包裹，含品牌、两条中英标语与版权行 |

> 标尾内的标语为 `<i>` / `<sub>` 行内标签形式，与标头的引用块形式不同，二者不可互换。正文内**不得**再出现第二处标语块。

### 7.4 文档写作要求

- **如实描述现状**：只写项目**实际具备**的能力，「未来应补齐」的项单独标注为改进项，不混入现状描述；
- 新增或修改功能时**同步更新**对应的 `docs/` 文档，保持文档与代码一致；
- 引用其他文档用**相对路径**链接（如 `../02-YYC3-项目开发-实施阶段/0202-YYC3-项目开发-开发者指南.md`），确保在 GitHub 上可点击跳转；
- 引用代码位置时写明**完整路径**（如 `src/app/i18n/locales/zh-CN.ts`），便于检索。

---

## 八、国际化贡献流程

**本项目是双语项目，默认语种为中文**（`DEFAULT_LOCALE = "zh-CN"`，缺失词条回退英文 `FALLBACK_LOCALE = "en"`）。

### 8.1 铁律：键路径必须一一对应

`src/app/i18n/locales/zh-CN.ts` 与 `src/app/i18n/locales/en.ts` 的**键路径必须严格一一对应**。

**新增任何可见文案时，必须同时修改两侧** —— 只改一侧会导致该语种下显示原始键名（引擎的 `missingKeyHandler` 会返回键名本身）。

标准操作流程：

1. 在 `zh-CN.ts` 对应的命名空间下新增词条；
2. 在 `en.ts` **同一命名空间、同一键路径**下新增对应英文译文；
3. 确认两侧键数量一致、层级一致；
4. 组件中通过 `t("命名空间.键名")` 引用，**不得硬编码文案**；
5. 运行 `pnpm verify` 确认类型与格式通过。

### 8.2 命名空间结构

当前共有 10 组命名空间、120 条词条，覆盖品牌、导航、顶栏、首页、播放条、认证、关于、内容、社交与无障碍标签：

| 命名空间 | 覆盖内容 |
| -------- | -------- |
| `brand` | 品牌名、标语、社区名 |
| `nav` | 导航项、最近播放、登录注册、语言切换文案 |
| `header` | 搜索占位与标签、通知、用户菜单、用户名与等级 |
| `home` | Hero 标题描述、CTA、区块标题、各类无障碍标签 |
| `player` | 曲目信息、播放控制、进度、音量、收藏 |
| `auth` | 登录与注册表单的全部字段与提示 |
| `about` | 使命、四大特性、统计项、社交链接、页脚 |
| `content` | 内容区块文案 |
| `social` | 社交分享文案 |
| `a11y` | 无障碍标签 |

新增文案请放入**语义最贴切**的既有命名空间；确需新增命名空间时，两侧同步新增并在 PR 中说明理由。

### 8.3 插值与无障碍

- 需要变量时使用 ICU 风格插值：`t("home.albumPlayLabel", { title, artist })`，词条中写 `{title}` 占位符；
- 纯装饰性图标加 `aria-hidden="true"`，功能性图标按钮提供 `aria-label` 并走词条；
- 无障碍文本同样属于「可见文案」，必须双语齐全。

> 相关文档：[YYC³ SoundWave 国际化与多端适配](./docs/01-YYC3-项目规划-设计阶段/0102-YYC3-项目规划-国际化与多端适配.md)。

---

## 九、PR 流程与评审要点

### 9.1 提 PR 之前

- [ ] `pnpm run format:check` 通过
- [ ] `pnpm run typecheck` 通过
- [ ] `pnpm run build` 通过
- [ ] 新增文案已在 zh-CN / en 两侧同步
- [ ] 新增代码文件已带 YYC³ 标头
- [ ] 相关 `docs/` 文档已同步更新
- [ ] 提交信息符合 Conventional Commits
- [ ] PR 描述说明了**改了什么**、**为什么**、**如何验证**

### 9.2 PR 描述模板

```markdown
## 变更内容
（简述本次改动）

## 变更原因
（关联的 Issue 编号或背景说明）

## 验证方式
- [ ] pnpm run format:check
- [ ] pnpm run typecheck
- [ ] pnpm run build
- [ ] 手动验证步骤：...

## 影响范围
（是否触及 i18n、依赖、公共 API、构建配置）
```

### 9.3 评审要点

评审者按以下顺序关注：

1. **功能正确性** —— 是否实现了 Issue 描述的目标，有无引入回归；
2. **规范符合度** —— 命名、导出风格、标头、导入顺序是否合规；
3. **类型与安全** —— 是否规避非空断言与 `dangerouslySetInnerHTML`，是否有 XSS 注入面；
4. **国际化完整性** —— zh-CN / en 键路径是否一一对应；
5. **无障碍** —— 键盘可达、`aria-label` / `aria-hidden` / `aria-current` 是否补齐；
6. **依赖与性能** —— 是否引入新依赖（需核对许可证）、是否影响包体积与渲染性能；
7. **文档同步** —— `docs/` 是否与代码保持一致。

> PR 提出的疑问若长时间无人回应，可在 Issue 中 ping 维护者。评审以技术事实为准，**不接受人身攻击**，双方均受[行为准则](./CODE_OF_CONDUCT.md)约束。

### 9.4 Issue 规范

提交 Issue 时请：

- **标题**：`[类型] 简述问题`，例如 `[Bug] 窄屏下侧边栏遮挡主内容`；
- **正文**包含：复现步骤、期望结果、实际结果、环境信息（浏览器、Node 版本、pnpm 版本）；
- 缺陷类 Issue 请附**截图或录屏**；
- 一个 Issue 只提一个问题，多个问题请分开提交；
- 提问前先搜索是否已有同类 Issue，避免重复。

**标签建议**：

| 标签 | 含义 |
| ---- | ---- |
| `bug` | 缺陷 |
| `feature` | 功能需求或增强 |
| `docs` | 文档相关 |
| `i18n` | 国际化 / 翻译 |
| `a11y` | 无障碍 |
| `ui` | 界面与视觉 |
| `good first issue` | 适合新手认领的小任务 |
| `help wanted` | 需要外部协助 |

---

## 十、行为准则与安全漏洞报告

### 10.1 行为准则

参与本项目即表示同意[社区行为准则](./CODE_OF_CONDUCT.md)。该准则适用于本仓库的 Issue、PR、Discussion、commit 与代码审查等**所有互动场景**。

如需举报违反准则的行为，请发送邮件至 `admin@0379.email`，**不要**在公开 Issue 中举报。处理分级为：提醒 → 警告 → 临时封禁 / 永久封禁。

### 10.2 安全漏洞

**发现安全漏洞时，不要公开提交 Issue，也不要在 Discussion 中公开讨论细节。**

请发送邮件至 `admin@0379.email`，主题格式 `Security: [简述]`，邮件中附上复现步骤、影响范围与 PoC。我们承诺在 **72 小时内确认收到**。完整流程与分级时限见 [安全政策](./SECURITY.md)。

---

## 十一、许可证与版权归属

- 本项目采用 **MIT 许可证**，全文见 [LICENSE](./LICENSE)，`package.json` 中已声明 `"license": "MIT"`；
- **提交即表示同意**：你的贡献将以 MIT 许可证授权，与本仓库现有内容合并发布；
- 你保留自己贡献的著作权；贡献内容中的第三方素材（如 Unsplash 图片、shadcn/ui 源码）须保留其原有版权声明，详见 [src/app/Attributions.md](./src/app/Attributions.md)；
- 涉及第三方代码时须在 PR 中说明来源与许可证，评审时会核对[许可证矩阵](./docs/06-YYC3-项目合规-安全保障/0601-YYC3-项目合规-安全基线与许可证.md)；
- 版权主体为 **YanYuCloudCube™（YYC³）**，团队署名为 **YYC³ Team**；品牌写法与署名规则见 [YYC³ 团队标头标尾规范](./docs/YYC3-团队通用-标规文档/YYC3-团队通用-标头标尾.md)；
- 文件名、包名与代码标识一律使用 ASCII 形式 `YYC3`；正文中的主品牌写作 `YYC³`。

---

## 十二、相关文档

- [YYC³ SoundWave 项目说明（README）](./README.md) — 项目简介、快速上手与目录导览
- [YYC³ SoundWave 项目总览手册](./docs/00-YYC3-项目总览-目录索引/001-YYC3-项目总览-项目总览手册.md) — 项目事实基准
- [YYC³ SoundWave 快速开始指南](./docs/00-YYC3-项目总览-目录索引/002-YYC3-项目总览-快速开始指南.md) — 从零把项目跑起来
- [YYC³ SoundWave 项目结构与代码规范](./docs/02-YYC3-项目开发-实施阶段/0201-YYC3-项目开发-项目结构与代码规范.md) — 目录与风格约定
- [YYC³ SoundWave 开发者指南](./docs/02-YYC3-项目开发-实施阶段/0202-YYC3-项目开发-开发者指南.md) — 日常编码操作手册
- [YYC³ SoundWave 测试策略与质量门禁](./docs/03-YYC3-项目测试-审核阶段/0301-YYC3-项目测试-测试策略与质量门禁.md) — 门禁执行细节
- [YYC³ SoundWave CI/CD 流水线](./docs/04-YYC3-项目部署-文档闭环/0402-YYC3-项目部署-CI-CD流水线.md) — 流水线解析与排障
- [YYC³ SoundWave 安全基线与许可证](./docs/06-YYC3-项目合规-安全保障/0601-YYC3-项目合规-安全基线与许可证.md) — 依赖基线与许可矩阵
- [YYC³ 社区行为准则](./CODE_OF_CONDUCT.md) — 社区互动规范
- [YYC³ 安全政策](./SECURITY.md) — 漏洞报告渠道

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
