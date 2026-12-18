/**
 * file: MusicPlayerBar.tsx
 * description: 底部播放条 — 真实播放控制、进度联动与系统媒体集成
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-19
 * status: active
 * tags: [component],[player],[ui]
 *
 * brief: 常驻底部播放控制条，接通真实音频播放内核。
 *
 * details: 播放/上一首/下一首/随机/循环全部绑定 player-store 动作；
 *          进度与时间经引擎 timeupdate 订阅以 transient update 直改
 *          DOM 文本，不触发 React 重渲染（三铁律之三）；
 *          Media Session 挂载于本组件（常驻外壳不因路由重挂载）。
 *
 * dependencies: React, motion, lucide-react, ../player/*
 * exports: MusicPlayerBar
 * notes: 拖动进度条时以本地 state 优先，松手回写引擎。
 */
import { motion } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Heart,
  Shuffle,
  Repeat,
} from "lucide-react"
import { Slider } from "./ui/slider"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { useI18n } from "../i18n/I18nProvider"
import { audioEngine } from "../player/audio-engine"
import { usePlayerStore, selectCurrentTrack } from "../player/player-store"
import { useMediaSession } from "../player/use-media-session"

function formatTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00"
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${String(seconds).padStart(2, "0")}`
}

export default function MusicPlayerBar() {
  const { t } = useI18n()

  // store 订阅（低频状态：播放态/曲目/设置）
  const isPlaying = usePlayerStore((s) => s.isPlaying)
  const currentTrack = usePlayerStore(selectCurrentTrack)
  const volume = usePlayerStore((s) => s.volume)
  const order = usePlayerStore((s) => s.order)
  const repeat = usePlayerStore((s) => s.repeat)
  const togglePlay = usePlayerStore((s) => s.togglePlay)
  const next = usePlayerStore((s) => s.next)
  const previous = usePlayerStore((s) => s.previous)
  const setVolume = usePlayerStore((s) => s.setVolume)
  const toggleShuffle = usePlayerStore((s) => s.toggleShuffle)
  const cycleRepeat = usePlayerStore((s) => s.cycleRepeat)

  const [isLiked, setIsLiked] = useState(false)

  // Media Session 挂载于常驻外壳（不因路由切换重挂载）
  useMediaSession()

  /* 高频进度：transient updates 直改 DOM 文本，绕过 React 渲染 */
  const elapsedRef = useRef<HTMLSpanElement>(null)
  const durationRef = useRef<HTMLSpanElement>(null)
  const [progress, setProgress] = useState([0])
  const [seeking, setSeeking] = useState(false)

  useEffect(() => {
    const unsubscribe = audioEngine.on(
      "timeupdate",
      (currentTime, duration) => {
        if (elapsedRef.current) {
          elapsedRef.current.textContent = formatTime(currentTime)
        }
        if (durationRef.current) {
          durationRef.current.textContent = formatTime(duration)
        }
        // 拖动中不回写滑块，避免抖动
        if (!seeking && duration > 0) {
          const percent = (currentTime / duration) * 100
          setProgress([Math.round(percent)])
        }
      },
    )
    return unsubscribe
  }, [seeking])

  const handleSeek = useCallback((value: number[]) => {
    setProgress(value)
    const duration = audioEngine.duration
    if (duration > 0) {
      audioEngine.seek((value[0] / 100) * duration)
    }
    setSeeking(false)
  }, [])

  const trackTitle = currentTrack
    ? t(currentTrack.titleKey)
    : t("player.trackTitle")
  const trackArtist = currentTrack
    ? t(currentTrack.artistKey)
    : t("player.trackArtist")

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 glass-card border-t border-purple-500/30 p-4 z-50"
      role="region"
      aria-label={t("player.currentTrack")}
    >
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        {/* Currently Playing */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative w-16 h-16 rounded-xl overflow-hidden neon-glow flex-shrink-0"
          >
            <ImageWithFallback
              src={currentTrack?.cover ?? ""}
              alt={t("a11y.currentTrackCover")}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
          <div className="min-w-0 flex-1">
            <h4 className="text-white truncate">{trackTitle}</h4>
            <p className="text-gray-400 text-sm truncate">{trackArtist}</p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            aria-label={isLiked ? t("player.unfavorite") : t("player.favorite")}
            aria-pressed={isLiked}
            className={`p-2 rounded-full transition-colors ${
              isLiked ? "text-pink-400" : "text-gray-400 hover:text-pink-400"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </motion.button>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-lg">
          <div className="flex items-center gap-4">
            <motion.button
              type="button"
              aria-label={t("player.shuffle")}
              aria-pressed={order === "shuffle"}
              onClick={toggleShuffle}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={
                order === "shuffle"
                  ? "text-purple-400 transition-colors"
                  : "text-gray-400 hover:text-purple-400 transition-colors"
              }
            >
              <Shuffle className="w-5 h-5" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              aria-label={t("player.previous")}
              onClick={previous}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-white transition-colors"
            >
              <SkipBack className="w-6 h-6" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              aria-label={isPlaying ? t("player.pause") : t("player.play")}
              aria-pressed={isPlaying}
              onClick={togglePlay}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white neon-glow-pink hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Play className="w-6 h-6 ml-1" aria-hidden="true" />
              )}
            </motion.button>
            <motion.button
              type="button"
              aria-label={t("player.next")}
              onClick={next}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-white transition-colors"
            >
              <SkipForward className="w-6 h-6" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              aria-label={t("player.repeat")}
              aria-pressed={repeat !== "off"}
              onClick={cycleRepeat}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={
                repeat !== "off"
                  ? "text-purple-400 transition-colors"
                  : "text-gray-400 hover:text-purple-400 transition-colors"
              }
            >
              <Repeat
                className={`w-5 h-5 ${repeat === "one" ? "fill-current" : ""}`}
                aria-hidden="true"
              />
            </motion.button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3 w-full">
            <span
              ref={elapsedRef}
              className="text-xs text-gray-400 w-10 text-right"
              aria-label={t("player.elapsed")}
            >
              0:00
            </span>
            <Slider
              value={progress}
              onValueChange={(value) => {
                setSeeking(true)
                setProgress(value)
              }}
              onValueCommit={handleSeek}
              max={100}
              step={1}
              aria-label={t("player.progress")}
              className="flex-1"
            />
            <span
              ref={durationRef}
              className="text-xs text-gray-400 w-10"
              aria-label={t("player.duration")}
            >
              0:00
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <Volume2 className="w-5 h-5 text-gray-400" aria-hidden="true" />
          <Slider
            value={[volume]}
            onValueChange={(value) => setVolume(value[0])}
            max={100}
            step={1}
            aria-label={t("player.volume")}
            className="w-24"
          />
        </div>
      </div>
    </motion.div>
  )
}
