/**
 * file: MusicPlayerBar.tsx
 * description: 底部播放条 — 曲目信息、播放控制、进度与音量
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[player],[ui]
 *
 * brief: 渲染常驻底部的播放控制条。
 *
 * details: 进度条数值与时间显示由同一 progress 状态推导，消除原先
 *          「进度条变动但时间恒为 2:34 / 4:12」的矛盾；全部图标按钮
 *          补齐 aria-label 与 aria-pressed，装饰性图标标注 aria-hidden。
 *
 * dependencies: React, motion, lucide-react
 * exports: MusicPlayerBar
 * notes: 当前为本地 UI 状态演示，尚未接入 HTMLAudioElement 真实播放链路。
 */
import { motion } from "motion/react"
import { useState } from "react"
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

/** 曲目总时长（秒）— 演示曲目 */
const TRACK_DURATION_SECONDS = 252

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${String(seconds).padStart(2, "0")}`
}

export default function MusicPlayerBar() {
  const { t } = useI18n()
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState([35])
  const [volume, setVolume] = useState([70])
  const [isLiked, setIsLiked] = useState(false)

  const elapsedSeconds = (progress[0] / 100) * TRACK_DURATION_SECONDS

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
              src="https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt={t("a11y.currentTrackCover")}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
          <div className="min-w-0 flex-1">
            <h4 className="text-white truncate">{t("player.trackTitle")}</h4>
            <p className="text-gray-400 text-sm truncate">
              {t("player.trackArtist")}
            </p>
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
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Shuffle className="w-5 h-5" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              aria-label={t("player.previous")}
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
              onClick={() => setIsPlaying(!isPlaying)}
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
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-300 hover:text-white transition-colors"
            >
              <SkipForward className="w-6 h-6" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              aria-label={t("player.repeat")}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Repeat className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3 w-full">
            <span
              className="text-xs text-gray-400 w-10 text-right"
              aria-label={t("player.elapsed")}
            >
              {formatTime(elapsedSeconds)}
            </span>
            <Slider
              value={progress}
              onValueChange={setProgress}
              max={100}
              step={1}
              aria-label={t("player.progress")}
              className="flex-1"
            />
            <span
              className="text-xs text-gray-400 w-10"
              aria-label={t("player.duration")}
            >
              {formatTime(TRACK_DURATION_SECONDS)}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <Volume2 className="w-5 h-5 text-gray-400" aria-hidden="true" />
          <Slider
            value={volume}
            onValueChange={setVolume}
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
