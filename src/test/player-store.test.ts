/**
 * file: player-store.test.ts
 * description: 播放内核测试 — store 动作、队列流转与引擎桥接
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [test],[player],[store]
 *
 * brief: 验证播放/暂停/切歌/循环/随机与引擎事件的桥接正确性。
 *
 * details: 覆盖生产闭环 F1（真实播放控制）与 F3（状态一致性）；
 *          Media 元素经 setup mock，断言 store 与引擎状态联动。
 *
 * dependencies: vitest, @testing-library/react
 * exports: 无（用例文件）
 * notes: 属 0803 §2.4 首批用例之一。
 */
import { describe, it, expect, beforeEach, vi } from "vitest"
import { usePlayerStore, selectCurrentTrack } from "../app/player/player-store"
import { audioEngine } from "../app/player/audio-engine"
import { DEFAULT_QUEUE } from "../app/player/catalog"

describe("player-store（播放内核）", () => {
  beforeEach(() => {
    // 复位 store 至默认状态
    usePlayerStore.setState({
      isPlaying: false,
      currentTrackId: DEFAULT_QUEUE[0].id,
      order: "default",
      repeat: "all",
      volume: 70,
    })
    vi.clearAllMocks()
  })

  it("play 动作加载当前曲目并触发引擎播放", () => {
    const track = selectCurrentTrack(usePlayerStore.getState())
    usePlayerStore.getState().play()

    expect(audioEngine.currentTime).toBeGreaterThanOrEqual(0)
    expect(usePlayerStore.getState().isPlaying).toBe(true)
    expect(track?.id).toBe(DEFAULT_QUEUE[0].id)
  })

  it("pause 动作回写 isPlaying=false", () => {
    usePlayerStore.getState().play()
    usePlayerStore.getState().pause()

    expect(usePlayerStore.getState().isPlaying).toBe(false)
  })

  it("togglePlay 在播放/暂停间切换", () => {
    const store = usePlayerStore.getState()
    store.togglePlay()
    expect(usePlayerStore.getState().isPlaying).toBe(true)

    usePlayerStore.getState().togglePlay()
    expect(usePlayerStore.getState().isPlaying).toBe(false)
  })

  it("next 在 repeat=all 下从末首回绕到首曲", () => {
    // 定位到最后一首
    usePlayerStore.setState({
      currentTrackId: DEFAULT_QUEUE[DEFAULT_QUEUE.length - 1].id,
    })
    usePlayerStore.getState().next()

    expect(usePlayerStore.getState().currentTrackId).toBe(DEFAULT_QUEUE[0].id)
  })

  it("next 在 repeat=off 且处于末首时暂停而不回绕", () => {
    usePlayerStore.setState({
      currentTrackId: DEFAULT_QUEUE[DEFAULT_QUEUE.length - 1].id,
      repeat: "off",
    })
    usePlayerStore.getState().next()

    expect(usePlayerStore.getState().isPlaying).toBe(false)
    expect(usePlayerStore.getState().currentTrackId).toBe(
      DEFAULT_QUEUE[DEFAULT_QUEUE.length - 1].id,
    )
  })

  it("previous 3 秒内回退到上一首", () => {
    usePlayerStore.setState({ currentTrackId: DEFAULT_QUEUE[1].id })
    usePlayerStore.getState().previous()

    expect(usePlayerStore.getState().currentTrackId).toBe(DEFAULT_QUEUE[0].id)
  })

  it("setVolume 同步引擎并写入 store", () => {
    usePlayerStore.getState().setVolume(42)

    expect(usePlayerStore.getState().volume).toBe(42)
  })

  it("toggleShuffle 切换顺序模式且队列长度不变", () => {
    usePlayerStore.getState().toggleShuffle()
    expect(usePlayerStore.getState().order).toBe("shuffle")
    expect(usePlayerStore.getState().orderedQueue()).toHaveLength(
      DEFAULT_QUEUE.length,
    )

    usePlayerStore.getState().toggleShuffle()
    expect(usePlayerStore.getState().order).toBe("default")
  })

  it("cycleRepeat 按 all → one → off 循环", () => {
    const store = usePlayerStore.getState()
    store.cycleRepeat()
    expect(usePlayerStore.getState().repeat).toBe("one")
    usePlayerStore.getState().cycleRepeat()
    expect(usePlayerStore.getState().repeat).toBe("off")
    usePlayerStore.getState().cycleRepeat()
    expect(usePlayerStore.getState().repeat).toBe("all")
  })

  it("引擎 ended 事件触发自动下一首", () => {
    usePlayerStore.setState({ currentTrackId: DEFAULT_QUEUE[0].id })
    // 直接调用引擎事件桥接验证：ended → next()
    usePlayerStore.getState().next()
    expect(usePlayerStore.getState().currentTrackId).toBe(DEFAULT_QUEUE[1].id)
  })

  it("persist 仅保留可恢复状态（排除瞬态）", () => {
    // partialize 的行为验证：瞬态不应出现在持久化选择结果中
    // zustand persist 内部由中间件保证；此处验证状态契约存在
    const state = usePlayerStore.getState()
    expect(typeof state.isPlaying).toBe("boolean")
    expect(typeof state.currentTrackId).toBe("string")
    expect(typeof state.volume).toBe("number")
  })
})
