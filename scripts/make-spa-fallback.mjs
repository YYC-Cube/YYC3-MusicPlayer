#!/usr/bin/env node
/**
 * file: make-spa-fallback.mjs
 * description: SPA 回退页生成 — 复制 index.html 为 404.html
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [script],[deployment],[spa]
 *
 * brief: 构建后生成 dist/404.html，让 GitHub Pages 深链不 404。
 *
 * details: GitHub Pages 对未命中路径返回自带 404 页；把构建产物
 *          index.html 复制为 404.html 后，所有路径均渲染应用外壳，
 *          由前端路由接管（等效 SPA fallback）。
 *
 * dependencies: node:fs
 * exports: 无（CLI 前置脚本）
 * notes: 仅静态托管需要；自定义服务器应配 rewrite 规则而非此文件。
 */
import { copyFileSync, existsSync } from "node:fs"

const SRC = "dist/index.html"
const DEST = "dist/404.html"

if (!existsSync(SRC)) {
  console.error("[spa-fallback] ✗ dist/index.html 不存在，请先执行 pnpm run build")
  process.exit(1)
}

copyFileSync(SRC, DEST)
console.log("[spa-fallback] ✓ dist/404.html 已生成（GitHub Pages SPA 回退）")
