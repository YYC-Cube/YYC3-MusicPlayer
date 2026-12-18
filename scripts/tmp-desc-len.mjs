#!/usr/bin/env node
// 临时：统计所有文档 description 长度（全字符 & 中文字符）
import fs from "node:fs";
import path from "node:path";

const ROOT = "/Volumes/Max/YYC3-Development/YYC3-MusicPlayer";
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "dist", "scripts"].includes(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else if (e.name.endsWith(".md")) out.push(f);
  }
  return out;
}
const files = walk(path.join(ROOT, "docs"));
for (const f of [...files, path.join(ROOT, "README.md"), path.join(ROOT, "CODE_OF_CONDUCT.md"), path.join(ROOT, "CONTRIBUTING.md"), path.join(ROOT, "SECURITY.md")].sort()) {
  const c = fs.readFileSync(f, "utf-8");
  const m = c.match(/^description:\s*(.*)$/m);
  if (!m) { console.log(`${path.relative(ROOT, f)}\tNO-DESC`); continue; }
  const d = m[1].trim();
  const cn = (d.match(/[\u4e00-\u9fff]/g) || []).length;
  console.log(`${path.relative(ROOT, f)}\tlen=${d.length}\tcn=${cn}\t${d.length > 50 ? "OVER" : ""}\t${d}`);
}
