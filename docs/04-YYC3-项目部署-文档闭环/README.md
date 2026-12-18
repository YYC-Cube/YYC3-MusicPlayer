---
file: README.md
title: YYC³ SoundWave 项目部署 · 文档闭环 — 目录索引
description: SoundWave 部署阶段文档索引 — 构建发布流程与 CI/CD 流水线说明
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: active
tags: [index, navigation, deployment, music-player]
category: general
language: zh-CN
audience: developers
complexity: basic
project: yyc3-music-player
phase: production
---

# YYC³ SoundWave 项目部署 · 文档闭环 — 目录索引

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

## 一、目录职责

本目录存放 **SoundWave 项目级部署文档**：说明产物从哪里来、怎么构建、发到哪里去、发错了怎么退回来。

本目录只覆盖 **静态站点** 这一种交付形态（部署 adapter 为 `static`），不涉及容器化、服务端渲染或后端服务编排 —— 本项目当前没有服务端。

### 1.1 与其他目录的分工

| 层级 | 目录 | 管辖内容 |
| ---- | ---- | ---- |
| 设计级 | [01-YYC3-项目规划-设计阶段](../01-YYC3-项目规划-设计阶段/README.md) | 部署拓扑的设计结论、构建链路、`base` 与子路径托管的关系 |
| 开发级 | [02-YYC3-项目开发-实施阶段](../02-YYC3-项目开发-实施阶段/README.md) | 源码组织与编码约定 |
| 测试级 | [03-YYC3-项目测试-审核阶段](../03-YYC3-项目测试-审核阶段/README.md) | 质量门禁定义、覆盖率目标 |
| 部署级 | 本目录 | 构建产物、发布动作、回滚动作、流水线排障 |
| 运营级 | [05-YYC3-项目运营-维护阶段](../05-YYC3-项目运营-维护阶段/README.md) | 上线之后的监控、告警与故障处置 |

## 二、文档清单

| 序号 | 文档 | 说明 | 版本 | 状态 |
| ---- | ---- | ---- | ---- | ---- |
| 01 | [YYC³ SoundWave 构建与发布流程](./0401-YYC3-项目部署-构建与发布流程.md) | 环境要求、构建命令与产物结构、本地预览、分环境发布、SPA fallback、CDN 与缓存、回滚策略、发布检查清单 | v1.0.0 | active |
| 02 | [YYC³ SoundWave CI/CD 流水线](./0402-YYC3-项目部署-CI-CD流水线.md) | CI workflow 逐段解析、本地复现门禁、lockfile 同步规则、失败排查清单 | v1.0.0 | active |

## 三、阅读顺序建议

| 场景 | 建议顺序 | 目标 |
| ---- | -------- | ---- |
| 第一次发布 | 01 → 02 | 先弄清产物与发布动作，再理解流水线如何拦截 |
| 本地跑通一次完整构建 | 01（构建与本地预览两节） | 得到可交付的 `dist/` |
| CI 红了要排查 | 02（失败排查清单） | 按现象定位到具体步骤 |
| 线上访问深链 404 | 01（SPA fallback 一节） | 静态托管回退配置 |
| 发错了要回滚 | 01（回滚策略一节） | 恢复上一个可用版本 |

## 四、目录不变量

1. 文件名统一为 `{序号}-YYC3-{功能}-{描述}.md`，序号 4 位数字（0401–0499），项目段使用 ASCII `YYC3`
2. 全部文档使用《YYC³ 团队通用-标头标尾》§二 的 Markdown 标头与 §4.3 的完整标尾
3. `file` 字段与磁盘文件名完全一致；`title` 字段与正文 H1 完全一致
4. 正文品牌一律写作 `YYC³`；文件名、包名、代码标识一律使用 ASCII `YYC3`
5. `tags` 为合法 YAML 流式序列，2–4 个英文小写词；`category` 取七个枚举值之一
6. `audience` 取 `developers` / `managers` / `users` / `stakeholders`；`complexity` 取四个枚举值之一
7. `description` 不超过 50 个中文字符
8. 文档中出现的命令一律使用 `pnpm`，禁止 `npm` / `yarn`
9. 部署相关结论必须与 `.figma/make/deploy.json`、`.figma/make/site.json`、`.github/workflows/ci.yml`、`package.json` 保持一致，写错即失效
10. **部署形态前提**：本项目为纯静态 SPA（`BrowserRouter`），静态托管必须配置 SPA fallback，否则深链 404

## 五、配套目录

- [YYC³ 音乐社区 · 文档总索引](../README.md) — `docs/` 根索引
- [YYC³ SoundWave 项目总览手册](../00-YYC3-项目总览-目录索引/001-YYC3-项目总览-项目总览手册.md) — 项目定位与技术栈总览
- [YYC³ SoundWave 快速开始指南](../00-YYC3-项目总览-目录索引/002-YYC3-项目总览-快速开始指南.md) — 环境要求与安装启动
- [YYC³ SoundWave 前端架构设计](../01-YYC3-项目规划-设计阶段/0101-YYC3-项目规划-前端架构设计.md) — 构建链路与部署拓扑设计结论
- [YYC³ SoundWave 测试策略与质量门禁](../03-YYC3-项目测试-审核阶段/0301-YYC3-项目测试-测试策略与质量门禁.md) — 门禁定义
- [YYC³ 开发者-部署运维](../YYC3-团队通用-开发指南/YYC3-开发者-部署运维.md) — 团队级部署运维基线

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
