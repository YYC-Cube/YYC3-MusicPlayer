#!/usr/bin/env node
// 临时：批量修正 docs/YYC3-项目闭环-验收系统/ 目录 front matter 的
// category / audience / tags / description 四个字段（仅正文之前的 front matter 块内）
import fs from "node:fs";
import path from "node:path";

const DIR =
  "/Volumes/Max/YYC3-Development/YYC3-MusicPlayer/docs/YYC3-项目闭环-验收系统";

// file -> { category, audience, tags, description }
const MAP = {
  "README.md": {
    category: "general",
    audience: "developers",
    tags: "[index, acceptance, navigation, quality-gate]",
    description: "YYC³ 闭环验收体系目录索引 — 13 阶段标准与专项方案",
  },
  "YYC3-上线部署-稳定运维.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, deployment, release, rollback]",
    description: "YYC³ 闭环验收 — 上线门禁、灰度回滚与稳定运维体系",
  },
  "YYC3-代码语法-测试核验.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, syntax, quality-gate, typescript]",
    description: "YYC³ 闭环验收 — 代码语法质量检测与核验标准",
  },
  "YYC3-全局统一-验收标准.md": {
    category: "technical",
    audience: "stakeholders",
    tags: "[acceptance, standard, quality-gate, architecture]",
    description: "YYC³ 闭环验收 — 全局统一验收标准总纲",
  },
  "YYC3-全局验收-闭环提示.md": {
    category: "policy",
    audience: "developers",
    tags: "[acceptance, prompt, workflow, closure]",
    description: "YYC³ 闭环验收 — 提示词模板与执行口径",
  },
  "YYC3-功能逻辑-验收标准.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, functional, business-logic, quality-gate]",
    description: "YYC³ 闭环验收 — 功能完整性与业务逻辑核验",
  },
  "YYC3-单元框架-审核验收.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, vitest, playwright, ci-cd]",
    description: "YYC³ 闭环验收 — 测试框架搭建与配置审核",
  },
  "YYC3-多维分析-安全加固.md": {
    category: "policy",
    audience: "developers",
    tags: "[acceptance, owasp, security, compliance]",
    description: "YYC³ 闭环验收 — 多维分析与安全加固验收标准",
  },
  "YYC3-数据调取-拓展建议.md": {
    category: "project",
    audience: "developers",
    tags: "[acceptance, data, api-design, scalability]",
    description: "YYC³ 闭环验收 — 数据获取策略与 API 扩展建议",
  },
  "YYC3-文档体系-闭环审核.md": {
    category: "policy",
    audience: "developers",
    tags: "[acceptance, documentation, closure, quality-gate]",
    description: "YYC³ 闭环验收 — 文档体系闭环审核与质量保障",
  },
  "YYC3-智能验收-AI赋能.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, ai, llm, code-review]",
    description: "YYC³ 闭环验收 — 智能验收与 AI 赋能标准",
  },
  "YYC3-测试用例-审核验收.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, test-case, coverage, e2e]",
    description: "YYC³ 闭环验收 — 测试用例生成与审核标准",
  },
  "YYC3-深度审核-性能优化.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, audit, performance, optimization]",
    description: "YYC³ 闭环验收 — 深度审核与性能优化验收标准",
  },
  "YYC3-深度探索-高级功能.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, exploration, feature, quality-gate]",
    description: "YYC³ 闭环验收 — 深度探索与高级功能验收标准",
  },
  "YYC3-现状审核-分析建议.md": {
    category: "project",
    audience: "stakeholders",
    tags: "[acceptance, audit, analysis, improvement]",
    description: "YYC³ 闭环验收 — 现状审核与多维分析优化建议",
  },
  "YYC3-组件测试-验收标准.md": {
    category: "technical",
    audience: "developers",
    tags: "[acceptance, react, component, a11y]",
    description: "YYC³ 闭环验收 — 组件测试与交互验证标准",
  },
  "YYC3-统一数据平台-架构方案.md": {
    category: "design",
    audience: "developers",
    tags: "[data-platform, architecture, observability, integration]",
    description: "YYC³ 闭环验收 — 统一数据平台架构设计",
  },
  "YYC3-闭环验证-验收标准.md": {
    category: "policy",
    audience: "developers",
    tags: "[acceptance, closure, traceability, quality-gate]",
    description: "YYC³ 闭环验收 — 全链路闭环验证与追溯标准",
  },
};

let changed = 0;
for (const [name, patch] of Object.entries(MAP)) {
  const full = path.join(DIR, name);
  const content = fs.readFileSync(full, "utf-8");
  if (!content.startsWith("---\n")) throw new Error(`${name}: no front matter`);

  const endIdx = content.indexOf("\n---\n", 4);
  if (endIdx === -1) throw new Error(`${name}: unclosed front matter`);

  const fm = content.slice(4, endIdx);
  const body = content.slice(endIdx + 5);

  const lines = fm.split("\n");
  const seen = new Set();
  const out = lines.map((line) => {
    const m = /^([a-z_]+):/.exec(line);
    if (!m) return line;
    const key = m[1];
    if (key in patch) {
      seen.add(key);
      return `${key}: ${patch[key]}`;
    }
    return line;
  });
  for (const key of Object.keys(patch)) {
    if (!seen.has(key)) throw new Error(`${name}: field ${key} not found`);
  }

  const newContent = "---\n" + out.join("\n") + "\n---\n" + body;
  if (newContent !== content) {
    fs.writeFileSync(full, newContent, "utf-8");
    changed++;
    console.log(`updated: ${name}`);
  } else {
    console.log(`unchanged: ${name}`);
  }
}
console.log(`total changed: ${changed}`);
