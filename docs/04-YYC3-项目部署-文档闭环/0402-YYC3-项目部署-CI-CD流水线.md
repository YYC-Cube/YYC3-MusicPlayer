---
file: 0402-YYC3-项目部署-CI-CD流水线.md
title: YYC³ SoundWave CI/CD 流水线 — 触发 · 双作业 · 门禁 · 排障
description: SoundWave CI/CD 流水线 — 触发、双作业解析、锁文件同步与排障
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [devops, ci-cd, github-actions, quality-gate]
category: technical
language: zh-CN
audience: developers
complexity: intermediate
project: yyc3-music-player
phase: production
---

# YYC³ SoundWave CI/CD 流水线 — 触发 · 双作业 · 门禁 · 排障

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

## 一、流水线总览

本项目的持续集成由 `.github/workflows/ci.yml` 单文件定义，包含 **两个并行作业**：

| 作业 | 名称 | 职责 | 是否阻断合并 |
| ---- | ---- | ---- | ------------ |
| `verify` | Verify · 格式 / 类型 / 构建 | 格式校验、类型检查、生产构建、产物完整性验证 | 是 |
| `security` | Security · 依赖审计 | `pnpm audit --audit-level=high` 依赖安全扫描 | 是 |

> **重要认知**：两个作业是 **并行且互相独立** 的（`security` 未声明 `needs: verify`），任一失败都会让整条 workflow 失败。`security` 失败时，`verify` 可能仍然是绿的 —— 因此**只看「verify 通过」是不够的**。

### 1.1 流水线拓扑

```mermaid
graph TD
    Trigger["触发源 push PR workflow_dispatch"]
    Checkout["actions/checkout v4"]
    Pnpm["pnpm/action-setup v4 版本 10.34.3"]
    Node["actions/setup-node v4 Node 22 缓存 pnpm"]
    Install["pnpm install --frozen-lockfile"]

    VerifyJob["verify 作业"]
    Fmt["pnpm run format:check"]
    Type["pnpm run typecheck"]
    Build["pnpm run build 环境 CI true"]
    Artifact["产物完整性校验 六条断言"]

    SecJob["security 作业"]
    Audit["pnpm audit --audit-level=high"]

    Trigger --> Checkout
    Checkout --> Pnpm
    Pnpm --> Node
    Node --> Install
    Install --> VerifyJob
    Install --> SecJob
    VerifyJob --> Fmt --> Type --> Build --> Artifact
    SecJob --> Audit
```

### 1.2 与本地命令的一一对应

| CI 步骤 | 对应本地命令 | 失败意味着 |
| ------- | ------------ | ---------- |
| `Install dependencies` | `pnpm install --frozen-lockfile` | 锁文件不同步或 registry 不可达 |
| `Format check` | `pnpm run format:check` | 受管文件格式漂移 |
| `Type check` | `pnpm run typecheck` | TypeScript 严格模式报错 |
| `Production build` | `pnpm run build` | 打包失败 |
| `Verify build artifacts` | §三 的六条断言 | 产物缺失关键文件或 HTML 注入失效 |
| `Audit dependencies` | `pnpm audit --audit-level=high` | 存在 high 及以上级别漏洞 |

## 二、workflow 逐段解析

### 2.1 文件头与品牌标头

```yaml
# ============================================================
# YYC³（YanYuCloudCube™ · 注册商标）
# ...
# Copyright (c) 2026 YanYuCloudCube™（YYC³）| admin@0379.email
# ============================================================
# 持续集成：格式校验 · TypeScript 类型检查 · 生产构建 · 产物完整性验证
# ============================================================
name: CI
```

`name: CI` 决定 Actions 列表中的显示名。

### 2.2 触发条件

```yaml
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]
  workflow_dispatch:
```

| 触发器 | 条件 | 说明 |
| ------ | ---- | ---- |
| `push` | 目标分支为 `main` 或 `develop` | 推送到**其他分支**（如功能分支）**不会**触发 CI |
| `pull_request` | PR 目标分支为 `main` 或 `develop` | 功能分支上开 PR 到 `develop` 会触发 |
| `workflow_dispatch` | 手动触发 | 可在 Actions 页面手动重跑 |

**推论**：在功能分支上 `git push` **不会**产生 CI 运行记录。此时唯一的信号是本地 `pnpm verify`。PR 一开才会跑 CI，因此**不要等到 PR 才第一次跑流水线**。

### 2.3 权限声明

```yaml
permissions:
  contents: read
```

只读的仓库内容权限。这是**最小权限原则**的正确实践：CI 只需 checkout 代码，不需要写权限、不需要 `contents: write`，也不需要 `packages: write` 或 `id-token: write`。任何需要写权限的场景都不应通过修改这一段来解决。

### 2.4 并发组

```yaml
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
```

| 项 | 值 | 效果 |
| -- | -- | ---- |
| `group` | `ci-${{ github.ref }}` | 同一个 ref（分支或 PR）的运行归入同一组 |
| `cancel-in-progress` | `true` | 新运行启动时**取消同组正在运行的旧运行** |

**实际影响**：同一分支连续推送多次时，只有最新一次运行有意义，旧的会被取消。这带来两条操作要求：

1. **不要在 CI 运行期间改代码**，改了就推，旧运行被取消，新运行从头开始；
2. **必须学会读「被取消」的状态** —— 红色叉号如果是因为被新推送取消，那不是代码问题。

### 2.5 verify 作业

```yaml
jobs:
  verify:
    name: Verify · 格式 / 类型 / 构建
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10.34.3

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Format check
        run: pnpm run format:check

      - name: Type check
        run: pnpm run typecheck

      - name: Production build
        run: pnpm run build
        env:
          CI: true

      - name: Verify build artifacts
        run: |
          test -f dist/index.html || { echo "[artifact] dist/index.html 缺失"; exit 1; }
          test -f dist/yyc3-family.png || { echo "[artifact] README 顶图缺失"; exit 1; }
          test -f dist/yyc3-dong-music.png || { echo "[artifact] 音乐项目配图缺失"; exit 1; }
          test -d dist/yyc3-icons || { echo "[artifact] yyc3-icons 目录缺失"; exit 1; }
          grep -q '<link rel="icon"' dist/index.html || { echo "[artifact] favicon 未注入"; exit 1; }
          grep -q 'lang="zh-CN"' dist/index.html || { echo "[artifact] 文档语言未设为中文"; exit 1; }
          echo "[artifact] 构建产物校验通过"
```

逐步说明：

| 步骤 | 作用 | 关键点 |
| ---- | ---- | ---- |
| `Checkout` | 拉取代码 | `actions/checkout@v4` |
| `Setup pnpm` | 安装指定 pnpm | 显式 `version: 10.34.3`，与 `.mise.toml` 一致，不依赖 runner 预装版本 |
| `Setup Node.js` | 安装 Node 22 | `cache: pnpm` 启用依赖缓存，显著缩短安装时间 |
| `Install dependencies` | 严格安装 | `--frozen-lockfile` 保证锁文件与 `package.json` 一致 |
| `Format check` | oxfmt 校验 | **只校验不写回**，不合规直接失败 |
| `Type check` | `tsc --noEmit` | 不产出文件，只做类型判定 |
| `Production build` | `vite build` | `env: CI: true` 让 Vite 进入 CI 模式行为 |
| `Verify build artifacts` | 产物断言 | 六条断言全部通过才输出「构建产物校验通过」 |

**产物断言的两条隐含依赖**：

- `grep -q '<link rel="icon"'` 依赖 `.figma/make/site.json` 的 `icons.icon` 字段 —— 该字段为空则不注入 favicon，断言失败；
- `grep -q 'lang="zh-CN"'` 依赖 `site.json` 的 `language: "zh-CN"` —— 改成别的语种，断言立即失败。

**这两个断言把 `site.json` 变成了契约文件**：改 `site.json` 时必须同步改 CI 断言，或确认新值仍满足断言。

### 2.6 security 作业

```yaml
  security:
    name: Security · 依赖审计
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10.34.3

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Audit dependencies
        run: pnpm audit --audit-level=high
```

| 项 | 说明 |
| -- | ---- |
| 审计对象 | `pnpm-lock.yaml` 中锁定的**完整依赖树**（含传递依赖），不是只有 `package.json` 的直接依赖 |
| 判定阈值 | `--audit-level=high`：**high** 与 **critical** 级别的漏洞会导致非零退出码；moderate / low 不会阻断 |
| 触发漏洞的条件 | 漏洞存在于锁定版本，且上游已发布修复版本 |
| 与 verify 的关系 | 两个作业共用同一份安装步骤，但**没有 `needs` 依赖**，并行执行 |

**`security` 作业的固有局限**（必须如实认识）：

1. `pnpm audit` 依赖漏洞数据库的可用性，数据库不可达时可能直接失败而非「无漏洞」；
2. 它只看「已知漏洞」，无法发现恶意包、投毒、许可证风险 —— 后者见 [0601 安全基线与许可证](../06-YYC3-项目合规-安全保障/0601-YYC3-项目合规-安全基线与许可证.md)；
3. 它不校验 `pnpm-lock.yaml` 的完整性来源 —— 锁文件中的 `integrity` 哈希才是防篡改的实际屏障。

## 三、本地复现门禁命令

### 3.1 一键复现（推荐）

```bash
# 与 CI verify 作业完全等价
pnpm install --frozen-lockfile
pnpm run format:check
pnpm run typecheck
pnpm run build
```

或使用项目已封装的一键脚本：

```bash
pnpm verify
```

`pnpm verify` 的定义是 `format:check && typecheck && build`，与 CI 的三个步骤顺序一致。

### 3.2 补齐 security 作业

```bash
pnpm audit --audit-level=high
```

### 3.3 复现产物断言

```bash
test -f dist/index.html || { echo "[artifact] dist/index.html 缺失"; exit 1; }
test -f dist/yyc3-family.png || { echo "[artifact] README 顶图缺失"; exit 1; }
test -f dist/yyc3-dong-music.png || { echo "[artifact] 音乐项目配图缺失"; exit 1; }
test -d dist/yyc3-icons || { echo "[artifact] yyc3-icons 目录缺失"; exit 1; }
grep -q '<link rel="icon"' dist/index.html || { echo "[artifact] favicon 未注入"; exit 1; }
grep -q 'lang="zh-CN"' dist/index.html || { echo "[artifact] 文档语言未设为中文"; exit 1; }
echo "[artifact] 构建产物校验通过"
```

### 3.4 完整流水线本地脚本

把上述步骤串成一条可重复执行的命令：

```bash
#!/usr/bin/env bash
set -euo pipefail

# 1. 严格安装（锁文件必须与 package.json 一致）
pnpm install --frozen-lockfile

# 2. 格式校验
pnpm run format:check

# 3. 类型检查
pnpm run typecheck

# 4. 生产构建
CI=true pnpm run build

# 5. 产物完整性校验
test -f dist/index.html || { echo "[artifact] dist/index.html 缺失"; exit 1; }
test -f dist/yyc3-family.png || { echo "[artifact] README 顶图缺失"; exit 1; }
test -f dist/yyc3-dong-music.png || { echo "[artifact] 音乐项目配图缺失"; exit 1; }
test -d dist/yyc3-icons || { echo "[artifact] yyc3-icons 目录缺失"; exit 1; }
grep -q '<link rel="icon"' dist/index.html || { echo "[artifact] favicon 未注入"; exit 1; }
grep -q 'lang="zh-CN"' dist/index.html || { echo "[artifact] 文档语言未设为中文"; exit 1; }

# 6. 依赖安全审计
pnpm audit --audit-level=high

echo "[ci] 本地全流程通过"
```

> 第 4 步刻意带上 `CI=true`，与 CI 的 `env: CI: true` 保持一致。

### 3.5 与 CI 环境的差异

| 差异点 | CI | 本地 | 影响 |
| ------ | -- | ---- | ---- |
| 操作系统 | `ubuntu-latest` | macOS / Linux / Windows | 路径分隔符、shell 语法差异；产物断言用 `test` / `grep` 需 POSIX 环境 |
| 安装参数 | `--frozen-lockfile` | 建议同样使用 | 本地若用 `pnpm install`（非 frozen），会静默更新锁文件，造成「本地过 CI 挂」 |
| 构建环境变量 | `CI: true` | 建议同样设置 | Vite 的 CI 模式行为一致 |
| 依赖缓存 | `cache: pnpm` | 本地 pnpm store | 只影响速度，不影响结果 |
| Node / pnpm 版本 | 22 / 10.34.3 | 靠 `mise` 保证 | 版本漂移是最常见的「本地过 CI 挂」原因 |

## 四、如何本地跑通完整流水线

### 4.1 一次性跑通

```bash
# 0. 确认工具链
mise install && mise use
node -v && pnpm -v

# 1. 严格安装
pnpm install --frozen-lockfile

# 2. 跑完整门禁
pnpm verify
pnpm audit --audit-level=high
```

### 4.2 逐步排障顺序

当某一步失败时，**不要跳过**，按流水线顺序定位：

```mermaid
graph TD
    Start["本地复现入口"]
    I["pnpm install --frozen-lockfile"]
    F["pnpm run format:check"]
    T["pnpm run typecheck"]
    B["pnpm run build"]
    A["产物断言 六条"]
    S["pnpm audit --audit-level=high"]

    Start --> I
    I -->|失败 401| Fix1["检查 .npmrc 的 @yyc3 scope"]
    I -->|失败 lockfile| Fix2["pnpm install 更新锁文件并同提交"]
    I -->|通过| F
    F -->|失败| Fix3["pnpm format 后重跑"]
    F -->|通过| T
    T -->|失败| Fix4["修类型错误 未使用变量等"]
    T -->|通过| B
    B -->|失败| Fix5["查构建错误 配置或依赖"]
    B -->|通过| A
    A -->|失败| Fix6["查 site.json 与 public 目录"]
    A -->|通过| S
    S -->|失败| Fix7["升级漏洞依赖版本并更新锁文件"]
    S -->|通过| Done["本地全流程通过 可提交"]
```

### 4.3 提交前的推荐顺序

```bash
# 1. 修完代码后先格式化（写回）
pnpm format

# 2. 再校验（只读）
pnpm run format:check

# 3. 全量门禁
pnpm verify

# 4. 安全审计
pnpm audit --audit-level=high

# 5. 确认锁文件与 package.json 同在暂存区
git add package.json pnpm-lock.yaml
```

> `pnpm format` 的作用范围由 `package.json` 显式列出：`src/main.tsx`、`src/app/App.tsx`、`src/app/i18n`、`src/app/components/*.tsx`、`src/app/components/figma`。**`src/app/components/ui/` 与 `src/styles/` 不在受管范围内**，改动这些文件后不会被 oxfmt 校验，属已知状态。

## 五、lockfile 同步规则

### 5.1 规则

| 规则 | 说明 |
| ---- | ---- |
| **成对提交** | `package.json` 与 `pnpm-lock.yaml` 必须在**同一个 commit** 中 |
| **禁止手改** | `pnpm-lock.yaml` 由 pnpm 生成，禁止手工编辑 |
| **禁止混用包管理器** | 使用 `npm` 或 `yarn` 会生成异构锁文件（`package-lock.json` / `yarn.lock`），导致 CI 安装失败 |
| **CI 严格安装** | CI 执行 `pnpm install --frozen-lockfile`，锁文件与 `package.json` 不一致即失败 |
| **本地也应严格** | 本地推荐同样用 `--frozen-lockfile`，避免静默更新锁文件造成「本地过 CI 挂」 |

### 5.2 更新锁文件的正确做法

```bash
# 修改 package.json 后
pnpm install

# 二者一起提交
git add package.json pnpm-lock.yaml
git commit -m "chore: 更新依赖并同步锁文件"
```

### 5.3 误用其他包管理器的清理

```bash
rm -rf node_modules package-lock.json yarn.lock
pnpm install
```

### 5.4 Figma Make 托管安装脚本的差异

`.figma/make/install` 使用的是**宽松**参数：

```bash
pnpm install --ignore-scripts --prefer-offline --no-frozen-lockfile
```

| 参数 | 含义 | 与 CI 的差异 |
| ---- | ---- | ---- |
| `--ignore-scripts` | 不执行依赖的安装脚本 | CI 未禁用，CI 会执行 |
| `--prefer-offline` | 优先使用本地 store 缓存 | 仅影响速度 |
| `--no-frozen-lockfile` | **允许更新锁文件** | CI 用 `--frozen-lockfile`，不允许更新 |

**风险提示**：托管安装脚本会**静默更新** `pnpm-lock.yaml`。如果在 Figma Make 环境中执行过安装，本地工作区的锁文件可能已被改写，提交时容易把非预期的锁文件变更带进提交。提交前建议执行 `git diff pnpm-lock.yaml` 确认变更内容符合预期。

## 六、失败排查清单

### 6.1 registry 401 Unauthorized

| 项 | 内容 |
| -- | ---- |
| **现象** | 安装依赖时报 `401 Unauthorized`；常见于拉取 `@yyc3/i18n-core` 时 |
| **根因** | `@yyc3` scope 被解析到 Figma 托管 registry（`https://registry.figma.com/npm/.../registry/`），而该 registry 不镜像 `@yyc3/*` 包，且在没有 Figma 作用域令牌时直接返回 401 |
| **排查** | 1. 确认仓库根目录 `.npmrc` 存在且含 `@yyc3:registry=https://registry.npmjs.org/`；2. 确认该行未被删除或改写；3. 确认没有更高优先级的配置（如用户级 `~/.npmrc` 或环境变量 `NPM_CONFIG_@YYC3:REGISTRY`）覆盖了它 |
| **处置** | 在 `.npmrc` 中补回 `@yyc3:registry=https://registry.npmjs.org/` 这一行，然后重跑 `pnpm install`；**不要**把 `@yyc3` 指向 Figma 私有 registry |

### 6.2 frozen-lockfile 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `ERR_PNPM_OUTDATED_LOCKFILE`，或 `Cannot install with frozen-lockfile because pnpm-lock.yaml is not up to date with package.json` |
| **根因** | `package.json` 已改动但 `pnpm-lock.yaml` 未同步 |
| **排查** | 1. `git diff package.json pnpm-lock.yaml` 看是否只改了一个；2. 确认提交里两者都在 |
| **处置** | 本地执行 `pnpm install` 更新锁文件，再 `git add package.json pnpm-lock.yaml` 一并提交 |

### 6.3 产物校验失败

| 断言 | 失败信息 | 根因 | 处置 |
| ---- | -------- | ---- | ---- |
| `test -f dist/index.html` | `[artifact] dist/index.html 缺失` | 构建未产出入口，或 `build.outDir` 被改 | 检查 `vite.figma.config.ts` 的 `build` 配置与构建日志 |
| `test -f dist/yyc3-family.png` | `[artifact] README 顶图缺失` | `public/yyc3-family.png` 被删除或改名 | 恢复 `public/` 下的文件 |
| `test -f dist/yyc3-dong-music.png` | `[artifact] 音乐项目配图缺失` | 同上 | 恢复 `public/yyc3-dong-music.png` |
| `test -d dist/yyc3-icons` | `[artifact] yyc3-icons 目录缺失` | `public/yyc3-icons/` 被删除 | 恢复目录 |
| `grep -q '<link rel="icon"'` | `[artifact] favicon 未注入` | `.figma/make/site.json` 的 `icons.icon` 为空或路径失效 | 修正 `icons.icon`；同时确认 `public/yyc3-icons/macos/AppIcon.iconset/icon_32x32.png` 存在 |
| `grep -q 'lang="zh-CN"'` | `[artifact] 文档语言未设为中文` | `site.json` 的 `language` 被改动 | 若确需改语种，**必须同步修改 CI 断言**；否则改回 `zh-CN` |

> 修复顺序：先看构建步骤是否真的成功（若 build 失败，产物断言的失败只是连带结果），再看断言本身。

### 6.4 format:check 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm run format:check` 返回非零，提示文件格式不符 |
| **根因** | 新增或修改的受管文件未按 oxfmt 风格格式化 |
| **排查** | 失败输出会列出不合规的文件路径；对照 `package.json` 中 `format:check` 的路径列表确认该文件在受管范围内 |
| **处置** | 执行 `pnpm format` 写回格式，再跑 `pnpm verify` |

**易错点**：修改 `src/app/components/ui/**` 或 `src/styles/**` 的文件不会被 `format:check` 检出 —— 这两类目录不在 oxfmt 受管范围，属**已知状态**，不是检查失效。

### 6.5 typecheck 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `tsc --noEmit` 报类型错误 |
| **常见根因** | 1. 未使用的导入或变量（`noUnusedLocals` / `noUnusedParameters` 开启）；2. `strict` 下的空值访问；3. `noFallthroughCasesInSwitch` 命中 |
| **排查** | 错误输出带文件名与行号，直接定位 |
| **处置** | 逐条修复；不要用 `@ts-ignore` 绕过 —— 那只是把问题推迟到运行时 |

### 6.6 build 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `vite build` 非零退出 |
| **常见根因** | 1. 依赖未安装完整；2. `vite.figma.config.ts` 合并后配置有误；3. `vite.config.ts` 的路径别名解析失败；4. `src/styles/index.css` 的 `@source` 扫描范围问题（通常不导致 build 失败，但会导致样式缺失） |
| **排查** | 看构建日志第一处报错；本地复现 `pnpm run build` |
| **处置** | 修复后重跑；注意 `vite.figma.config.ts` 会 `mergeConfig` 用户配置 `vite.config.ts`，两者都要看 |

### 6.7 pnpm audit 失败

| 项 | 内容 |
| -- | ---- |
| **现象** | `pnpm audit --audit-level=high` 非零退出 |
| **根因** | 锁定版本存在 high / critical 级别已知漏洞 |
| **排查** | `pnpm audit` 的输出会列出漏洞包名、受影响版本范围、修复版本与漏洞来源 |
| **处置** | 升级到修复版本 → `pnpm install` 更新锁文件 → **同时提交 `package.json` 与 `pnpm-lock.yaml`** → 重跑本地全流程 |

**若漏洞无修复版本**：需要评估是否可接受（记录评估结论并知会评审方），或通过 `pnpm.overrides` 强制替换到安全版本 —— 后者需验证不破坏功能。

### 6.8 作业被取消

| 项 | 内容 |
| -- | ---- |
| **现象** | 运行状态显示 cancelled 而非 failed |
| **根因** | `concurrency` 的 `cancel-in-progress: true` —— 同 ref 上有新推送，旧运行被取消 |
| **处置** | 查看最新一次运行的结果；不是代码问题 |

## 七、相关文档

- [YYC³ SoundWave 构建与发布流程](./0401-YYC3-项目部署-构建与发布流程.md) — 构建产物、发布动作与回滚策略
- [YYC³ SoundWave 测试策略与质量门禁](../03-YYC3-项目测试-审核阶段/0301-YYC3-项目测试-测试策略与质量门禁.md) — 三道门禁的定义与覆盖边界
- [YYC³ SoundWave 快速开始指南](../00-YYC3-项目总览-目录索引/002-YYC3-项目总览-快速开始指南.md) — 环境要求与常见启动问题
- [YYC³ SoundWave 安全基线与许可证](../06-YYC3-项目合规-安全保障/0601-YYC3-项目合规-安全基线与许可证.md) — 依赖安全基线与供应链风险
- [YYC³ SoundWave 监控与故障排查](../05-YYC3-项目运营-维护阶段/0501-YYC3-项目运营-监控与故障排查.md) — 上线后的监控与处置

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
