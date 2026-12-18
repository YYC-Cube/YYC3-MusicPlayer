/**
 * file: setup.ts
 * description: 测试全局装配 — 媒体元素 mock 与环境清理
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [test],[setup],[mock]
 *
 * brief: jsdom 无真实音频能力，mock HTMLMediaElement 原型。
 *
 * details: play/pause mock 会在「调用实例」上派发事件（引擎回写状态
 *          的依据）；实例经闭包注册表传递，规避 formatter 剥离 this
 *          参数标注与 tsc 的冲突。currentTime/duration 可编程。
 *
 * dependencies: vitest
 * exports: 无（setupFiles 副作用）
 * notes: RTL 16 要求 @testing-library/dom 显式安装（已装）。
 */
import { afterEach, vi } from "vitest"
import { cleanup } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

/* jsdom 差异补齐：Radix 组件依赖 ResizeObserver（浏览器原生，jsdom 无） */
if (typeof window !== "undefined" && !window.ResizeObserver) {
  class ResizeObserverStub implements ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }
  window.ResizeObserver =
    (ResizeObserverStub as unknown as typeof ResizeObserver)
}

/* HTMLMediaElement mock：jsdom 无解码能力（行业标准做法） */
if (typeof window !== "undefined") {
  const mediaProto = window.HTMLMediaElement.prototype

  /**
   * 事件目标注册表：createElement 登记 media 元素，play()/pause()
   * 向注册表内实例派发事件（引擎持有唯一 audio 单例，语义等价）。
   * 经创建时登记规避 this 参数标注（oxfmt 会剥离该标注）。
   */
  const originalCreate = document.createElement.bind(document)
  const registered = new Set<HTMLMediaElement>()
  document.createElement = (((tag: string, opts?: ElementCreationOptions) => {
    const el = originalCreate(tag, opts)
    if (tag === "audio" || tag === "video") {
      registered.add(el as HTMLMediaElement)
    }
    return el
  }) as typeof document.createElement)

  const fireOnRegistered = (type: string): void => {
    registered.forEach((el) => el.dispatchEvent(new window.Event(type)))
  }

  mediaProto.play = (vi.fn(() => {
    fireOnRegistered("play")
    return Promise.resolve()
  }) as unknown as typeof mediaProto.play)

  mediaProto.pause = (vi.fn(() => {
    fireOnRegistered("pause")
  }) as unknown as typeof mediaProto.pause)
  mediaProto.load = vi.fn()

  // currentTime 可写读（默认 0）
  let mockCurrentTime = 0
  let mockDuration = 0
  Object.defineProperty(mediaProto, "currentTime", {
    get: () => mockCurrentTime,
    set: (v: number) => {
      mockCurrentTime = v
    },
    configurable: true,
  })
  Object.defineProperty(mediaProto, "duration", {
    get: () => mockDuration,
    set: (v: number) => {
      mockDuration = v
    },
    configurable: true,
  })
}

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  window.sessionStorage.clear()
})
