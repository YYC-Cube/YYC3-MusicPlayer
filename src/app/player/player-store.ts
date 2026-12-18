/**
 * file: player-store.ts
 * description: 播放器全局状态 — player / queue / settings 三 slice 单 store
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [store],[player],[zustand]
 *
 * brief: 播放器唯一状态真源，桥接引擎事件与 UI 状态。
 *
 * details: 单 store + slices（Zustand 官方 Slices Pattern）；persist 中间件
 *          partialize 仅保留队列/索引/音量/顺序/循环，排除 isPlaying 等
 *          瞬态；shuffle 采用 shuffledIndex 索引映射保序（Feishin 同款）；
 *          高频 position 不入 store，由 UI 经引擎订阅直改 DOM。
 *
 * dependencies: zustand, ./audio-engine, ./catalog, ./queue
 * exports: usePlayerStore, playTrack, subscribeWithSelector re-export 类型
 * notes: useShallow 必备（v5 selector 返回新对象会无限循环）。
 */
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { audioEngine } from "./audio-engine"
import { DEFAULT_QUEUE, DEMO_TRACKS } from "./catalog"
import type { PlayOrder, RepeatMode, Track } from "./queue"

/* ------------------------------------------------------------------ */
/* Slice 状态与动作类型                                                */
/* ------------------------------------------------------------------ */

export interface PlayerSlice {
  isPlaying: boolean
  /** 当前曲目在 queue 中的 id（仅存引用，不复制对象） */
  currentTrackId: string | null
  togglePlay: () => void
  play: () => void
  pause: () => void
  /** 引擎事件回写（play 事件 → isPlaying=true） */
  syncFromEngine: () => void
  setCurrentTrack: (trackId: string, autoplay?: boolean) => void
}

export interface QueueSlice {
  queue: Track[]
  /** shuffle 时的乱序索引映射（映射值指向 queue 下标） */
  shuffledIndex: number[]
  playTrackNow: (trackId: string) => void
  next: () => void
  previous: () => void
  /** 队列内的展示/跳转顺序（default 或 shuffle 映射） */
  orderedQueue: () => Track[]
  currentOrderPosition: () => number
}

export interface SettingsSlice {
  volume: number
  order: PlayOrder
  repeat: RepeatMode
  setVolume: (value: number) => void
  toggleShuffle: () => void
  cycleRepeat: () => void
}

export type PlayerStore = PlayerSlice & QueueSlice & SettingsSlice

/* ------------------------------------------------------------------ */
/* 工具                                                                */
/* ------------------------------------------------------------------ */

/** 生成 [0, n) 的 Fisher-Yates 乱序映射 */
function shuffledMap(length: number): number[] {
  const map = Array.from({ length }, (_, i) => i)
  for (let i = map.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[map[i], map[j]] = [map[j], map[i]]
  }
  return map
}

/* ------------------------------------------------------------------ */
/* Store 实现                                                          */
/* ------------------------------------------------------------------ */

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      /* -------- player slice -------- */
      isPlaying: false,
      currentTrackId: DEFAULT_QUEUE[0]?.id ?? null,

      play: () => {
        const { currentTrackId, queue } = get()
        const track = queue.find((t) => t.id === currentTrackId)
        if (track) {
          audioEngine.load(track.src)
          void audioEngine.play()
        }
      },

      pause: () => {
        audioEngine.pause()
        set({ isPlaying: false })
      },

      togglePlay: () => {
        const { isPlaying, play, pause } = get()
        if (isPlaying) {
          pause()
        } else {
          play()
        }
      },

      syncFromEngine: () => set({ isPlaying: true }),

      setCurrentTrack: (trackId, autoplay = true) => {
        const { queue } = get()
        const track = queue.find((t) => t.id === trackId)
        if (!track) return
        set({ currentTrackId: trackId, isPlaying: autoplay })
        audioEngine.load(track.src)
        if (autoplay) void audioEngine.play()
      },

      /* -------- queue slice -------- */
      queue: DEFAULT_QUEUE,
      shuffledIndex: shuffledMap(DEFAULT_QUEUE.length),

      playTrackNow: (trackId) => {
        get().setCurrentTrack(trackId, true)
      },

      next: () => {
        const state = get()
        const order = state.orderedQueue()
        if (order.length === 0) return
        const pos = state.currentOrderPosition()
        // repeat=off 且已是最后一首：停在曲末
        if (state.repeat === "off" && pos === order.length - 1) {
          state.pause()
          return
        }
        const nextPos = (pos + 1) % order.length
        const nextTrack = order[nextPos]
        if (state.repeat === "one") {
          // 单曲循环：重播当前曲目
          audioEngine.seek(0)
          void audioEngine.play()
          return
        }
        state.setCurrentTrack(nextTrack.id, true)
      },

      previous: () => {
        const state = get()
        // 3 秒内回退视为重新播放当前曲目（行业惯例）
        if (audioEngine.currentTime > 3) {
          audioEngine.seek(0)
          return
        }
        const order = state.orderedQueue()
        if (order.length === 0) return
        const pos = state.currentOrderPosition()
        const prevPos = (pos - 1 + order.length) % order.length
        state.setCurrentTrack(order[prevPos].id, true)
      },

      orderedQueue: () => {
        const { queue, shuffledIndex, order } = get()
        return order === "shuffle"
          ? shuffledIndex.map((i) => queue[i]).filter(Boolean)
          : queue
      },

      currentOrderPosition: () => {
        const state = get()
        const order = state.orderedQueue()
        return Math.max(
          0,
          order.findIndex((t) => t.id === state.currentTrackId),
        )
      },

      /* -------- settings slice -------- */
      volume: 70,
      order: "default",
      repeat: "all",

      setVolume: (value) => {
        audioEngine.setVolume(value)
        set({ volume: value })
      },

      toggleShuffle: () => {
        const { order, queue, shuffledIndex } = get()
        if (order === "default") {
          set({
            order: "shuffle",
            // 进入 shuffle 时若映射长度不匹配则重生成
            shuffledIndex:
              shuffledIndex.length === queue.length
                ? shuffledIndex
                : shuffledMap(queue.length),
          })
        } else {
          set({ order: "default" })
        }
      },

      cycleRepeat: () => {
        const { repeat } = get()
        const cycle: RepeatMode[] = ["all", "one", "off"]
        set({ repeat: cycle[(cycle.indexOf(repeat) + 1) % cycle.length] })
      },
    }),
    {
      name: "yyc3-music-player:player:v1",
      // 仅持久化可恢复状态；isPlaying 等瞬态排除（Zustand 播放器三铁律之一）
      partialize: (state) => ({
        currentTrackId: state.currentTrackId,
        volume: state.volume,
        order: state.order,
        repeat: state.repeat,
      }),
    },
  ),
)

/* ------------------------------------------------------------------ */
/* 引擎事件桥接（模块级一次装配）                                       */
/* ------------------------------------------------------------------ */

audioEngine.on("play", () => {
  usePlayerStore.getState().syncFromEngine()
})

audioEngine.on("pause", () => {
  if (usePlayerStore.getState().isPlaying) {
    // ended 触发的 pause 由 next() 决定后续，此处仅对用户暂停回写
    usePlayerStore.setState({ isPlaying: false })
  }
})

audioEngine.on("ended", () => {
  usePlayerStore.getState().next()
})

audioEngine.on("error", () => {
  // 源不可达：静默停止并复位状态，UI 由 isPlaying=false 兜底
  usePlayerStore.setState({ isPlaying: false })
})

/** 初始化音量（persist 恢复后同步给引擎） */
audioEngine.setVolume(usePlayerStore.getState().volume)

/** 便捷选择器：当前曲目对象 */
export function selectCurrentTrack(state: PlayerStore): Track | undefined {
  return (
    state.queue.find((t) => t.id === state.currentTrackId) ?? DEMO_TRACKS[0]
  )
}
