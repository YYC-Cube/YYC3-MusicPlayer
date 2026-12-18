/**
 * file: Sidebar.tsx
 * description: 全局侧边导航 — 主导航项与最近播放列表
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[navigation],[ui]
 *
 * brief: 渲染品牌标识、主导航与最近播放列表。
 *
 * details: 导航项 label 走国际化词条；当前项使用 aria-current="page" 标记；
 *          最近播放条目改为 button 语义，保证键盘可达。
 *
 * dependencies: React, react-router-dom, motion, lucide-react
 * exports: Sidebar
 * notes: 导航路径需与 App.tsx 路由表保持一一对应。
 */
import { motion } from "motion/react"
import { Link, useLocation } from "react-router-dom"
import { Home, Heart, ListMusic, Settings, User, Music } from "lucide-react"
import { useI18n } from "../i18n/I18nProvider"
import { usePlayerStore } from "../player/player-store"
import { DEMO_TRACKS } from "../player/catalog"

const navigationItems = [
  { icon: Home, labelKey: "nav.home", path: "/" },
  { icon: ListMusic, labelKey: "nav.playlists", path: "/playlists" },
  { icon: Heart, labelKey: "nav.favorites", path: "/favorites" },
  { icon: User, labelKey: "nav.profile", path: "/profile" },
  { icon: Settings, labelKey: "nav.settings", path: "/settings" },
]

const recentPlaylistKeys = [
  "content.recentlySynthwave",
  "content.recentlyChill",
  "content.recentlyElectronic",
]

export default function Sidebar() {
  const location = useLocation()
  const { t } = useI18n()
  const playTrackNow = usePlayerStore((s) => s.playTrackNow)

  /** 最近播放条目 → 播放（演示映射，按条目序号轮换曲目） */
  const handlePlayRecent = (itemIndex: number) => {
    const trackId = DEMO_TRACKS[itemIndex % DEMO_TRACKS.length]?.id
    if (trackId) playTrackNow(trackId)
  }

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-0 top-0 bottom-0 w-64 glass-card border-r border-purple-500/30 p-6 z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center neon-glow-pink">
          <Music className="w-6 h-6 text-white" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          {t("brand.name")}
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2" aria-label={t("nav.home")}>
        {navigationItems.map((item, index) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <motion.div
              key={item.path}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link
                to={item.path}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 neon-glow border border-purple-500/30"
                    : "text-gray-300 hover:text-white hover:bg-purple-500/10"
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-300 ${
                    isActive ? "text-purple-400" : "group-hover:scale-110"
                  }`}
                  aria-hidden="true"
                />
                <span className={isActive ? "text-purple-400" : ""}>
                  {t(item.labelKey)}
                </span>
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* Recently Played */}
      <div className="mt-8">
        <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-4">
          {t("nav.recentlyPlayed")}
        </h3>
        <div className="space-y-3">
          {recentPlaylistKeys.map((playlistKey, index) => (
            <motion.button
              type="button"
              key={playlistKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              className="flex w-full items-center gap-3 p-2 rounded-lg hover:bg-purple-500/10 cursor-pointer transition-colors group text-left"
              onClick={() => handlePlayRecent(index)}
            >
              <span
                className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex-shrink-0 group-hover:neon-glow-cyan transition-all duration-300"
                aria-hidden="true"
              />
              <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                {t(playlistKey)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
