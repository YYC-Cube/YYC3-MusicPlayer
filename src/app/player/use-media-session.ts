/**
 * file: use-media-session.ts
 * description: Media Session Hook — 系统级媒体控制集成
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [hook],[player],[media-session]
 *
 * brief: 将播放状态桥接至锁屏/系统媒体控制中心。
 *
 * details: 元数据含多尺寸 artwork（复用 public/yyc3-icons/ 资产）；
 *          actionHandler 覆盖 play/pause/previoustrack/nexttrack/seekto；
 *          playbackState 与 positionState 随引擎事件同步。
 *          已知限制：iOS 真机 seekto 受 WebKit Bug 325118 影响，
 *          降级为不可拖动进度（play/pause/next 不受影响）。
 *
 * dependencies: React, ./audio-engine, ./player-store, i18n
 * exports: useMediaSession
 * notes: 需在播放器常驻组件（MusicPlayerBar）挂载，且仅在
 *        navigator.mediaSession 存在时激活。
 */
import { useEffect } from "react"
import { audioEngine } from "./audio-engine"
import { usePlayerStore, selectCurrentTrack } from "./player-store"
import { useI18n } from "../i18n/I18nProvider"

/** 构建基址（Pages 子路径 / 开发根路径），保证 artwork 锚定正确 */
const BASE = import.meta.env.BASE_URL

/** artwork 多尺寸复用六端图标资产 */
const ARTWORK_SIZES = [96, 192, 256, 384, 512].map((size) => ({
  src: `${BASE}yyc3-icons/android/mipmap-xxxhdpi/ic_launcher.png`,
  sizes: `${size}x${size}`,
  type: "image/png",
}))

export function useMediaSession(): void {
  const { t } = useI18n()

  useEffect(() => {
    const session = navigator.mediaSession
    if (!session) return

    const unsubscribeStore = usePlayerStore.subscribe((state, prev) => {
      const track = selectCurrentTrack(state)
      if (!track) return

      // 曲目或语言变化 → 更新元数据
      if (state.currentTrackId !== prev.currentTrackId) {
        try {
          session.metadata = new MediaMetadata({
            title: t(track.titleKey),
            artist: t(track.artistKey),
            album: "YYC³ SoundWave",
            artwork: ARTWORK_SIZES,
          })
        } catch {
          /* MediaMetadata 不可用时忽略 */
        }
      }
      session.playbackState = state.isPlaying ? "playing" : "paused"
    })

    const unsubscribeTime = audioEngine.on(
      "timeupdate",
      (currentTime, duration) => {
        if (duration > 0) {
          try {
            session.setPositionState?.({
              duration,
              position: currentTime,
              playbackRate: audioEngine.paused ? 0 : 1,
            })
          } catch {
            /* duration 非法时忽略 */
          }
        }
      },
    )

    // 系统控制动作 → 播放器
    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler]> = [
      ["play", () => usePlayerStore.getState().play()],
      ["pause", () => usePlayerStore.getState().pause()],
      ["previoustrack", () => usePlayerStore.getState().previous()],
      ["nexttrack", () => usePlayerStore.getState().next()],
      [
        "seekto",
        (details) => {
          if (typeof details.seekTime === "number") {
            audioEngine.seek(details.seekTime)
          }
        },
      ],
    ]
    handlers.forEach(([action, handler]) => {
      try {
        session.setActionHandler(action, handler)
      } catch {
        /* 浏览器不支持该 action 时忽略 */
      }
    })

    return () => {
      unsubscribeStore()
      unsubscribeTime()
      handlers.forEach(([action]) => {
        try {
          session.setActionHandler(action, null)
        } catch {
          /* 忽略清理异常 */
        }
      })
    }
  }, [t])
}
