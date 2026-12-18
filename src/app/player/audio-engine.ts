/**
 * file: audio-engine.ts
 * description: 音频引擎 — 模块级 audio 单例，独立于 React 生命周期
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [service],[player],[audio]
 *
 * brief: 提供真实音频播放的唯一通道，跨路由持久存活。
 *
 * details: audio 元素建于模块顶层而非 React 树内——这是播放不因路由切换
 *          或组件重渲染而中断的唯一保证（Feishin / Nuclear 同款模式）。
 *          引擎只负责「播」，状态与队列归 player-store；高频 timeupdate
 *          通过轻量订阅分发，由 UI 层以 transient update 直改 DOM，
 *          不触发 React 渲染。
 *
 * dependencies: 无（原生 HTMLAudioElement）
 * exports: audioEngine, AudioEngine
 * notes: Web Audio 可视化（AnalyserNode 桥接）属 v2.0，接入时需
 *        crossorigin="anonymous" 且音量改由 GainNode 接管。
 */

export interface AudioEngineEvents {
  /** 播放状态变化 */
  play: () => void
  /** 暂停 */
  pause: () => void
  /** 播放进度更新（currentTime / duration，高频，勿在此 setState） */
  timeupdate: (currentTime: number, duration: number) => void
  /** 当前曲目自然播放完毕 */
  ended: () => void
  /** 加载元数据完成（duration 可用） */
  loadedmetadata: () => void
  /** 加载或解码失败 */
  error: () => void
}

type Listener<K extends keyof AudioEngineEvents> = AudioEngineEvents[K]

export class AudioEngine {
  /** 唯一 audio 元素——模块单例持有，不进 React 树 */
  private readonly audio: HTMLAudioElement

  private readonly listeners: {
    [K in keyof AudioEngineEvents]: Set<Listener<K>>
  } = {
    play: new Set(),
    pause: new Set(),
    timeupdate: new Set(),
    ended: new Set(),
    loadedmetadata: new Set(),
    error: new Set(),
  }

  constructor() {
    this.audio = document.createElement("audio")
    this.audio.preload = "metadata"
    // 跨域音频要求 CORS，否则 Media Session 元数据与后续 Web Audio 桥接均失效
    this.audio.crossOrigin = "anonymous"

    this.audio.addEventListener("play", () => this.emit("play"))
    this.audio.addEventListener("pause", () => this.emit("pause"))
    this.audio.addEventListener("timeupdate", () => {
      this.emit("timeupdate", this.audio.currentTime, this.duration)
    })
    this.audio.addEventListener("ended", () => this.emit("ended"))
    this.audio.addEventListener("loadedmetadata", () =>
      this.emit("loadedmetadata"),
    )
    this.audio.addEventListener("error", () => this.emit("error"))
  }

  /** 订阅引擎事件；返回取消函数 */
  on<K extends keyof AudioEngineEvents,>(
    event: K,
    listener: Listener<K>,
  ): () => void {
    this.listeners[event].add(listener)
    return () => {
      this.listeners[event].delete(listener)
    }
  }

  private emit<K extends keyof AudioEngineEvents,>(
    event: K,
    ...args: Parameters<Listener<K>>
  ): void {
    this.listeners[event].forEach((listener) => {
      const callable = listener as (...a: unknown[]) => void
      callable(...args)
    })
  }

  /** 加载曲目（不自动播放） */
  load(src: string): void {
    if (this.audio.src !== src) {
      this.audio.src = src
      this.audio.load()
    }
  }

  async play(): Promise<void> {
    try {
      await this.audio.play()
    } catch {
      // 自动播放策略拒绝（用户未交互）或源不可达——静默，由 UI 状态兜底
      this.emit("pause")
    }
  }

  pause(): void {
    this.audio.pause()
  }

  seek(seconds: number): void {
    const clamped = Math.max(0, Math.min(seconds, this.duration || seconds))
    this.audio.currentTime = clamped
  }

  setVolume(value: number): void {
    this.audio.volume = Math.max(0, Math.min(1, value / 100))
  }

  get currentTime(): number {
    return this.audio.currentTime
  }

  get duration(): number {
    return Number.isFinite(this.audio.duration) ? this.audio.duration : 0
  }

  get paused(): boolean {
    return this.audio.paused
  }
}

/** 模块级单例：全应用唯一 audio 通道 */
export const audioEngine = new AudioEngine()
