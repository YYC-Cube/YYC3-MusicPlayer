/**
 * file: main.tsx
 * description: 浏览器入口 — 挂载 React 根组件
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [entry],[react]
 *
 * brief: 挂载 SoundWave 应用根组件并引入全局样式。
 *
 * details: 以显式校验替换非空断言，根节点缺失时抛出可读错误，
 *          避免渲染期静默失败。
 *
 * dependencies: React, ReactDOM
 * exports: 无（副作用型入口模块）
 * notes: 需保证 index.html 中存在 id="root" 的容器元素。
 */
import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import App from "./app/App"
import "./styles/index.css"

const rootElement = document.getElementById("root")
if (!rootElement) {
  throw new Error("Root element #root not found in index.html")
}

ReactDOM.createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
