#!/usr/bin/env node
// 临时辅助脚本：导出所有 Markdown 文件的 front matter 与结构信息
import fs from "node:fs";
import path from "node:path";

const ROOT = "/Volumes/Max/YYC3-Development/YYC3-MusicPlayer";

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

const files = walk(path.join(ROOT, "docs"));
files.push(path.join(ROOT, "README.md"));
files.push(path.join(ROOT, "CHANGELOG.md"));
files.push(path.join(ROOT, "CODE_OF_CONDUCT.md"));
files.push(path.join(ROOT, "CONTRIBUTING.md"));
files.push(path.join(ROOT, "SECURITY.md"));
files.push(path.join(ROOT, "LICENSE.md"));

for (const f of files.sort()) {
  if (!fs.existsSync(f)) continue;
  const content = fs.readFileSync(f, "utf-8");
  const rel = path.relative(ROOT, f);
  console.log("===== " + rel);
  if (!content.startsWith("---\n")) {
    console.log("  <<< NO FRONT MATTER >>>");
  } else {
    const end = content.indexOf("\n---\n", 4);
    if (end === -1) {
      console.log("  <<< UNCLOSED FM >>>");
    } else {
      const fm = content.slice(4, end);
      for (const line of fm.split("\n")) console.log("  " + line);
    }
  }
  // H1
  const noCode = content.replace(/```[\s\S]*?```/g, "");
  const h1 = noCode.match(/^# .+$/m);
  console.log("  H1: " + (h1 ? h1[0] : "<<<NONE>>>"));
  console.log("  HAS-SLOGAN: " + content.includes("Words Initiate Quadrants, Language Serves as Core for Future"));
  console.log("  HAS-HISTORY: " + content.includes("## 变更历史"));
  console.log("  HAS-FOOTER: " + content.includes('<p align="center">'));
  console.log("");
}
