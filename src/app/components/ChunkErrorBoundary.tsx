/**
 * file: ChunkErrorBoundary.tsx
 * description: 加载错误边界 — 懒加载 chunk 失效时整页安全兜底
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [component],[error-handling],[deployment]
 *
 * brief: 捕获懒加载 chunk 加载失败并触发整页刷新恢复。
 *
 * details: 新版本部署后旧标签页的懒加载 chunk 路径已失效（hash 变更），
 *          网络错误为 Failed to fetch / chunk load error；本边界识别
 *          该类错误后记录一次刷新标记（防循环）并整页刷新，让浏览器
 *          拉取新 index.html 与新 chunk 清单。其余渲染错误展示降级 UI。
 *
 * dependencies: React
 * exports: ChunkErrorBoundary
 * notes: 刷新标记存 sessionStorage，避免刷新后仍失败造成死循环。
 */
import { Component, type ErrorInfo, type ReactNode } from "react"

const RELOAD_FLAG = "yyc3-music-player:chunk-reloaded"

function isChunkLoadError(error: Error): boolean {
  const message = error.message.toLowerCase()
  return (
    message.includes("failed to fetch") ||
    message.includes("importing a module script failed") ||
    message.includes("unable to load chunk") ||
    message.includes("loading chunk") ||
    message.includes("dynamic import")
  )
}

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  isChunkError: boolean
}

export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, isChunkError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, isChunkError: isChunkLoadError(error) }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("[ChunkErrorBoundary]", error, info.componentStack)
  }

  componentDidMount(): void {
    // 边界成功挂载说明本轮加载健康，清除刷新标记
    try {
      window.sessionStorage.removeItem(RELOAD_FLAG)
    } catch {
      /* 隐私模式忽略 */
    }
  }

  componentDidUpdate(): void {
    if (!this.state.hasError) return
    if (!this.state.isChunkError) return

    // chunk 失效：一次刷新自愈；已在刷新后仍失败则展示降级 UI
    let alreadyReloaded = false
    try {
      alreadyReloaded = window.sessionStorage.getItem(RELOAD_FLAG) === "1"
    } catch {
      /* 隐私模式视为未刷新过 */
    }

    if (!alreadyReloaded) {
      try {
        window.sessionStorage.setItem(RELOAD_FLAG, "1")
      } catch {
        /* 忽略 */
      }
      window.location.reload()
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
          <div className="glass-card neon-glow border-purple-500/30 rounded-2xl p-10 text-center max-w-md">
            <h1 className="text-2xl font-bold text-white mb-3">
              YYC³ · SoundWave
            </h1>
            <p className="text-gray-300 mb-6">
              页面资源加载失败，可能是新版本已发布。
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              重新加载
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
