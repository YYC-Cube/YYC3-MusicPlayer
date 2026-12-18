#!/usr/bin/env node
/**
 * file: make-spa-fallback.mjs
 * description: SPA 回退与基址修正 — 404.html 生成与根路径资源改写
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [script],[deployment],[spa]
 *
 * brief: 构建后生成 dist/404.html，并把根路径资源改写为带基址。
 *
 * details: GitHub Pages 对未命中路径返回 404 页；把构建产物
 *          index.html 复制为 404.html 后，所有路径均渲染应用外壳。
 *          同时将产物 HTML 中未被 Vite 改写的根路径资源引用
 *          （如插件注入的 apple-touch-icon）加上基址前缀，
 *          保证从任意入口路径（含 404 壳）加载时资源可达。
 *
 * dependencies: node:fs, node:path
 * exports: 无（CLI 前置脚本）
 * notes: 仅静态托管需要；自定义服务器应配 rewrite 规则而非此文件。
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs"

const DIST = "dist"
const INDEX = `${DIST}/index.html`
const FALLBACK = `${DIST}/404.html`

/** 基址：与 vite.figma.config.ts 的 FIGMA_PUBLIC_URL 约定一致 */
const base = process.env.FIGMA_PUBLIC_URL
  ? `${process.env.FIGMA_PUBLIC_URL.replace(/\/$/, "")}/`
  : "/"

if (!existsSync(INDEX)) {
  console.error("[spa-fallback] ✗ dist/index.html 不存在，请先执行 pnpm run build")
  process.exit(1)
}

let html = readFileSync(INDEX, "utf8")

/** 把以 / 开头且未含基址的本地资源引用改写为 /<base>… 形式 */
function rewriteRootAssets(html, base) {
  if (base === "/") return html
  const prefix = base.replace(/\/$/, "")
  // 仅改写 href/src 指向 public 资产（yyc3-*、demos/）且以 / 开头的引用
  return html.replace(
    /((?:href|src)=["'])(\/(?:yyc3-[^"']+|demos\/[^"']+|404\.html)["'])/g,
    `$1${prefix}$2`,
  )
}

html = rewriteRootAssets(html, base)
writeFileSync(INDEX, html)
writeFileSync(FALLBACK, html)

console.log(`[spa-fallback] ✓ dist/404.html 已生成（GitHub Pages SPA 回退）`)
console.log(`[spa-fallback] ✓ 根路径资源已按基址 ${base} 改写`)
