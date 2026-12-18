#!/usr/bin/env node
/**
 * file: check-bundle-size.mjs
 * description: 包体积门禁 — 首屏 JS gzip 预算校验
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [script],[performance],[quality-gate]
 *
 * brief: 构建后读取产物清单，超预算则以非零码退出阻断 CI。
 *
 * details: 预算口径（行业研究 0801 §3.3）：首屏同步 JS ≤ 200KB gzip。
 *          首屏 JS = index.html 直引 script（入口 + modulepreload）；
 *          懒加载路由 chunk 与 CSS 不计入首屏预算，单独汇报。
 *
 * dependencies: node:fs, node:zlib
 * exports: 无（CLI 前置脚本，exit 0/1）
 * notes: 本地与 CI 同款命令：node scripts/check-bundle-size.mjs。
 */
import { readFileSync, existsSync, readdirSync } from "node:fs"
import { gzipSync } from "node:zlib"
import { join } from "node:path"

const DIST = "dist"
const JS_BUDGET_KB = 200
const CSS_BUDGET_KB = 50

function fail(message) {
  console.error(`[bundle-size] ✗ ${message}`)
  process.exit(1)
}

if (!existsSync(join(DIST, "index.html"))) {
  fail("dist/index.html 不存在，请先执行 pnpm run build")
}

const html = readFileSync(join(DIST, "index.html"), "utf8")

/** 提取 index.html 直引的 JS 与 CSS（首屏关键路径） */
const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1])
const preloads = [...html.matchAll(/<link[^>]*rel="modulepreload"[^>]*href="([^"]+)"/g)].map((m) => m[1])
const stylesheets = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1])

const firstScreenJs = [...new Set([...scripts, ...preloads])]
const firstScreenCss = [...new Set([...stylesheets])]

function gzipSizeKb(assetPath) {
  const content = readFileSync(join(DIST, assetPath.replace(/^\//, "")))
  return gzipSync(content).length / 1024
}

let totalJsKb = 0
console.log("[bundle-size] 首屏 JS（入口 + modulepreload）：")
for (const asset of firstScreenJs) {
  if (!asset.endsWith(".js")) continue
  const kb = gzipSizeKb(asset)
  totalJsKb += kb
  console.log(`  ${asset}  ${kb.toFixed(1)} KB (gzip)`)
}

let totalCssKb = 0
for (const asset of firstScreenCss) {
  if (!asset.endsWith(".css")) continue
  const kb = gzipSizeKb(asset)
  totalCssKb += kb
  console.log(`  ${asset}  ${kb.toFixed(1)} KB (gzip)`)
}

/** 懒加载 chunk 总量（参考汇报，不计入首屏预算） */
const allAssets = readdirSync(join(DIST, "assets")).filter((f) => f.endsWith(".js"))
const lazyKb = allAssets
  .filter((f) => !firstScreenJs.some((s) => s.endsWith(f)))
  .reduce((sum, f) => sum + gzipSizeKb(`/assets/${f}`), 0)

console.log("")
console.log(`首屏 JS 合计：${totalJsKb.toFixed(1)} KB (gzip) / 预算 ${JS_BUDGET_KB} KB`)
console.log(`首屏 CSS 合计：${totalCssKb.toFixed(1)} KB (gzip) / 预算 ${CSS_BUDGET_KB} KB`)
console.log(`懒加载路由 chunk：${lazyKb.toFixed(1)} KB (gzip，不计首屏预算)`)

if (totalJsKb > JS_BUDGET_KB) {
  fail(`首屏 JS ${totalJsKb.toFixed(1)} KB 超出预算 ${JS_BUDGET_KB} KB`)
}
if (totalCssKb > CSS_BUDGET_KB) {
  fail(`首屏 CSS ${totalCssKb.toFixed(1)} KB 超出预算 ${CSS_BUDGET_KB} KB`)
}

console.log(`[bundle-size] ✓ 全部通过（首屏 JS+CSS ${(totalJsKb + totalCssKb).toFixed(1)} KB）`)
