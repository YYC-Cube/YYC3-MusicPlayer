#!/usr/bin/env node
// 临时校验脚本：核实 CHANGELOG 事实清单
import fs from "node:fs";
import path from "node:path";

const ROOT = "/Volumes/Max/YYC3-Development/YYC3-MusicPlayer";
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf-8");

// 1. i18n 命名空间与词条数
for (const loc of ["src/app/i18n/locales/zh-CN.ts", "src/app/i18n/locales/en.ts"]) {
  const c = read(loc);
  const topKeys = [...c.matchAll(/^\s{2}([a-zA-Z0-9_]+):\s*\{/gm)].map((m) => m[1]);
  const leafCount = (c.match(/^\s{4}[a-zA-Z0-9_]+:\s*["'`]/gm) || []).length;
  console.log(`${loc}: 顶层命名空间=${topKeys.length} [${topKeys.join(",")}] 词条数=${leafCount}`);
}
console.log("i18n config:", read("src/app/i18n/config.ts").slice(0, 800));
console.log("---");

// 2. CI workflow
const ci = read(".github/workflows/ci.yml");
console.log("CI jobs:", [...ci.matchAll(/^  ([a-zA-Z0-9_-]+):/gm)].map((m) => m[1]).join(", "));
console.log("---");

// 3. PlaceholderPage 覆盖路由
const app = read("src/app/App.tsx");
console.log("PlaceholderPage 引用:", [...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]).join(", "));
console.log("---");

// 4. globals.css: @utility / @layer base / neon-glow
const css = read("src/styles/globals.css");
console.log("globals.css @utility:", [...css.matchAll(/@utility\s+([a-zA-Z0-9_-]+)/g)].map((m) => m[1]).join(", "));
console.log("globals.css @layer base 出现次数:", (css.match(/@layer base/g) || []).length);
console.log("globals.css neon-glow 出现次数:", (css.match(/neon-glow/g) || []).length);
console.log("globals.css @source:", [...css.matchAll(/@source[^\n]*/g)].map((m) => m[0]).join(" | "));
console.log("---");

// 5. tsconfig
const ts = read("tsconfig.json");
console.log("tsconfig noUnusedLocals:", ts.includes("noUnusedLocals"), "noUnusedParameters:", ts.includes("noUnusedParameters"));
console.log("tsconfig @/styles:", /"@\/styles\/\*"/.test(ts), [...ts.matchAll(/"@\/\*[^"]*"\s*:\s*\[[^\]]*\]/g)].map((m) => m[0]).join(" | "));
console.log("---");

// 6. index.html favicon
console.log("index.html:", read("index.html").replace(/\n/g, " "));
console.log("---");

// 7. public/yyc3-icons
console.log("yyc3-icons:", fs.readdirSync(path.join(ROOT, "public/yyc3-icons")).join(", "));
console.log("---");

// 8. default_theme.css 是否被引用
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (["node_modules", ".git", "dist"].includes(e.name)) continue;
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(ts|tsx|js|jsx|css|html)$/.test(e.name)) files.push(f);
  }
})(ROOT);
console.log("default_theme.css 引用:", files.filter((f) => f !== path.join(ROOT, "src/styles/default_theme.css") && fs.readFileSync(f, "utf-8").includes("default_theme")).map((f) => path.relative(ROOT, f)));
console.log("---");

// 9. Sidebar 路由
const sb = read("src/app/components/Sidebar.tsx");
console.log("Sidebar nav:", [...sb.matchAll(/(?:to|href|navigate)\s*[=:]\s*["'{]\s*["']?\/[a-z-]*/g)].map((m) => m[0]).join(" | "));
console.log("Sidebar navItems:", [...sb.matchAll(/to:\s*"([^"]*)"/g)].map((m) => m[1]).join(", "));
console.log("---");

// 10. Login/Register preventDefault
for (const f of ["src/app/components/LoginPage.tsx", "src/app/components/RegisterPage.tsx"]) {
  const c = read(f);
  console.log(`${f}: preventDefault=${c.includes("preventDefault")} onSubmit=${c.includes("onSubmit")}`);
}
console.log("---");

// 11. slider aria-label
const sl = read("src/app/components/ui/slider.tsx");
console.log("slider.tsx aria-label:", sl.includes("aria-label"), sl.match(/.*aria-label.*/g)?.join(" | "));
console.log("---");

// 12. ImageWithFallback alt
const iw = read("src/app/components/figma/ImageWithFallback.tsx");
console.log("ImageWithFallback alt 行:", iw.match(/.*alt.*/g)?.join(" | "));
console.log("---");

// 13. MusicPlayerBar progress
const mp = read("src/app/components/MusicPlayerBar.tsx");
console.log("MusicPlayerBar progress 行:", mp.match(/.*(progress|1:2|0:45|time).*/gi)?.slice(0, 12).join(" | "));
console.log("---");

// 14. docs 计数
function walkDocs(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walkDocs(f, out);
    else if (e.name.endsWith(".md")) out.push(f);
  }
  return out;
}
const all = walkDocs(path.join(ROOT, "docs"));
const numbered = all.filter((f) => /docs\/\d\d-/.test(f));
const numberedDocs = numbered.filter((f) => !f.endsWith("README.md"));
console.log("docs 全部 md:", all.length);
console.log("编号目录 md(含README):", numbered.length, "编号目录纯文档:", numberedDocs.length);
console.log("编号目录 md:", numbered.map((f) => path.relative(path.join(ROOT, "docs"), f)).join(", "));
console.log("---");

// 15. README badges / mermaid
const rm = read("README.md");
console.log("README badges:", (rm.match(/!\[[^\]]*\]\([^)]*\)/g) || []).length);
console.log("README mermaid:", (rm.match(/```mermaid/g) || []).length);
console.log("---");

// 16. preview_page.html
console.log("preview_page.html 存在:", fs.existsSync(path.join(ROOT, "preview_page.html")));
console.log("vite.figma.config 中 preview_page:", read("vite.figma.config.ts").includes("preview_page"));
