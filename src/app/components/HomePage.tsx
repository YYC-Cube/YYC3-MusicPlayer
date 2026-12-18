/**
 * file: HomePage.tsx
 * description: 首页 — Hero 横幅、精选专辑与热门歌单
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-19
 * status: active
 * tags: [component],[home],[ui]
 *
 * brief: 渲染首页主视图，包含 Hero、精选专辑与热门歌单三个区块。
 *
 * details: 全部文案走国际化词条；播放按钮显隐同时响应鼠标悬停与键盘聚焦，
 *          保证键盘用户同样可见；Hero 与专辑卡片的播放按钮接通真实
 *          播放内核（演示曲目映射）。
 *
 * dependencies: React, react-router-dom, motion, lucide-react
 * exports: HomePage
 * notes: 专辑与歌单数据当前为静态常量，后续接入 API 时保留 titleKey 作为映射锚点。
 */
import { motion } from "motion/react"
import { useState } from "react"
import { Play, Heart, MoreHorizontal } from "lucide-react"
import Header from "./Header"
import Sidebar from "./Sidebar"
import MusicPlayerBar from "./MusicPlayerBar"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { useI18n } from "../i18n/I18nProvider"
import { usePlayerStore } from "../player/player-store"
import { DEMO_TRACKS } from "../player/catalog"

const featuredAlbums = [
  {
    id: 1,
    titleKey: "content.albumNeonNights",
    artistKey: "content.albumNeonNightsArtist",
    image:
      "https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 2,
    titleKey: "content.albumCyberDreams",
    artistKey: "content.albumCyberDreamsArtist",
    image:
      "https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-cyan-500 to-purple-500",
  },
  {
    id: 3,
    titleKey: "content.albumElectricPulse",
    artistKey: "content.albumElectricPulseArtist",
    image:
      "https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-pink-500 to-cyan-500",
  },
  {
    id: 4,
    titleKey: "content.albumFutureBass",
    artistKey: "content.albumFutureBassArtist",
    image:
      "https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnN0cmFjaW8lMjBuZW9uJTIwc3RhZ2UlMjBmZXN0aXZhbCUyMG5lb24lMjBzdGFnZXMlMjBldmlsb3Npb24lMjBiZWR1Y2NpbSUyMG5lb25uY2UlMjB8JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-purple-600 to-pink-600",
  },
  {
    id: 5,
    titleKey: "content.albumRetroWave",
    artistKey: "content.albumRetroWaveArtist",
    image:
      "https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-cyan-600 to-purple-600",
  },
  {
    id: 6,
    titleKey: "content.albumDigitalHorizon",
    artistKey: "content.albumDigitalHorizonArtist",
    image:
      "https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-pink-600 to-cyan-600",
  },
]

const playlists = [
  {
    id: 1,
    titleKey: "content.playlistTopHits",
    count: 50,
    image:
      "https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    titleKey: "content.playlistChillElectronic",
    count: 38,
    image:
      "https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    titleKey: "content.playlistWorkoutEnergy",
    count: 42,
    image:
      "https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnN0cmFjaW8lMjBuZW9uJTIwc3RhZ2UlMjBmZXN0aXZhbCUyMG5lb24lMjBzdGFnZXMlMjBldmlsb3Npb24lMjBiZWR1Y2NpbSUyMG5lb25uY2UlMjB8JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    titleKey: "content.playlistLateNightVibes",
    count: 29,
    image:
      "https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
]

export default function HomePage() {
  const { t } = useI18n()
  const [hoveredAlbum, setHoveredAlbum] = useState<number | null>(null)
  const playTrackNow = usePlayerStore((s) => s.playTrackNow)

  /** 专辑序号 → 演示曲目（演示态映射；v2.0 曲库 API 接入后替换） */
  const handlePlayAlbum = (albumIndex = 0) => {
    const trackId = DEMO_TRACKS[albumIndex % DEMO_TRACKS.length]?.id
    if (trackId) playTrackNow(trackId)
  }

  return (
    <motion.div exit={{ opacity: 0 }} className="min-h-screen pb-24">
      <Header />
      <Sidebar />

      <main className="ml-64 pt-20 p-6">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div
            className="relative h-80 rounded-3xl overflow-hidden glass-card neon-glow mb-8"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(232, 121, 249, 0.8)), url('https://images.unsplash.com/photo-1629276299993-c2d8f9adc5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnN0cmFjaW8lMjBuZW9uJTIwc3RhZ2UlMjBmZXN0aXZhbCUyMG5lb24lMjBzdGFnZXMlMjBldmlsb3Npb24lMjBiZWR1Y2NpbSUyMG5lb25uY2UlMjB8JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
            <div className="relative h-full flex items-center p-12">
              <div>
                <motion.h1
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl font-bold text-white mb-4"
                >
                  {t("home.heroTitle")}
                </motion.h1>
                <motion.p
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl text-gray-200 mb-8 max-w-md"
                >
                  {t("home.heroDescription")}
                </motion.p>
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Button
                    type="button"
                    aria-label={t("home.heroCta")}
                    onClick={() => handlePlayAlbum()}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl neon-glow-pink text-lg"
                  >
                    <Play className="w-5 h-5 mr-2" aria-hidden="true" />
                    {t("home.heroCta")}
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Featured Albums */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            {t("home.featuredAlbums")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredAlbums.map((album, index) => {
              const albumTitle = t(album.titleKey)
              const albumArtist = t(album.artistKey)
              return (
                <motion.div
                  key={album.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredAlbum(album.id)}
                  onMouseLeave={() => setHoveredAlbum(null)}
                  onFocus={() => setHoveredAlbum(album.id)}
                  onBlur={() => setHoveredAlbum(null)}
                >
                  <Card className="glass-card border-purple-500/30 hover:neon-glow transition-all duration-300 group h-full">
                    <CardContent className="p-4">
                      <div className="relative mb-4">
                        <div className="aspect-square rounded-xl overflow-hidden">
                          <ImageWithFallback
                            src={album.image}
                            alt={t("home.albumAlt", { title: albumTitle })}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{
                            scale: hoveredAlbum === album.id ? 1 : 0,
                            opacity: hoveredAlbum === album.id ? 1 : 0,
                          }}
                          transition={{ duration: 0.2 }}
                          className="absolute bottom-2 right-2"
                        >
                          <Button
                            type="button"
                            size="sm"
                            aria-label={t("home.albumPlayLabel", {
                              title: albumTitle,
                              artist: albumArtist,
                            })}
                            onClick={() => handlePlayAlbum(index)}
                            className={`w-10 h-10 rounded-full bg-gradient-to-r ${album.gradient} text-white shadow-lg neon-glow-pink p-0`}
                          >
                            <Play className="w-4 h-4" aria-hidden="true" />
                          </Button>
                        </motion.div>
                      </div>
                      <h3 className="text-white font-medium mb-1 truncate">
                        {albumTitle}
                      </h3>
                      <p className="text-gray-400 text-sm truncate">
                        {albumArtist}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Popular Playlists */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            {t("home.popularPlaylists")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {playlists.map((playlist, index) => {
              const playlistTitle = t(playlist.titleKey)
              return (
                <motion.div
                  key={playlist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="glass-card border-purple-500/30 hover:neon-glow transition-all duration-300 group h-full">
                    <CardContent className="p-0">
                      <div className="flex items-center gap-4 p-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={playlist.image}
                            alt={t("home.albumAlt", { title: playlistTitle })}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-white font-medium mb-1 truncate">
                            {playlistTitle}
                          </h3>
                          <p className="text-gray-400 text-sm">
                            {t("content.playlistCount", {
                              count: String(playlist.count),
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            aria-label={t("home.playlistLikeLabel", {
                              title: playlistTitle,
                            })}
                            className="text-gray-400 hover:text-pink-400 p-2"
                          >
                            <Heart className="w-4 h-4" aria-hidden="true" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            aria-label={t("home.playlistMoreLabel", {
                              title: playlistTitle,
                            })}
                            className="text-gray-400 hover:text-white p-2"
                          >
                            <MoreHorizontal
                              className="w-4 h-4"
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.section>
      </main>

      <MusicPlayerBar />
    </motion.div>
  )
}
