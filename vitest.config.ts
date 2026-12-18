import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "node:path"
import packageAliases from "./.figma/make/migrated-package-aliases.json" assert { type: "json" }

/**
 * Vitest 独立配置 — 复用 vite 别名，环境 jsdom。
 * 不直接引用 vite.config.ts（其 Tailwind 插件与 CSS 管线在单测中无用且拖慢启动）。
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src/app") },
      // Figma Make 版本化别名（@radix-ui/react-slot@1.1.2 等）
      ...Object.entries(packageAliases).map(([find, replacement]) => ({
        find,
        replacement,
      })),
    ],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    css: false,
  },
})
