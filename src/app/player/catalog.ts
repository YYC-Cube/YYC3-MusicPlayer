/**
 * file: catalog.ts
 * description: 演示曲目数据源 — 可真实播放的本地曲目表
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [data],[player],[catalog]
 *
 * brief: 提供播放内核的演示曲目集合与默认队列。
 *
 * details: 音频源为仓库内置演示曲目（public/demos/，CC0/公共领域），
 *          同源加载零 CORS 风险、离线可用；封面复用 Unsplash 图。
 *          路径以 import.meta.env.BASE_URL 锚定（构建注入 /YYC3-MusicPlayer/），
 *          保证任意入口路径（含 Pages 404 回退壳）下资源均可达。
 *
 * dependencies: ./queue
 * exports: DEMO_TRACKS, DEFAULT_QUEUE
 * notes: v2.0 替换为真实曲库 API；src 需保证 CORS 允许跨域（audio 元素要求）。
 */
import type { Track } from "./queue"

/** 构建基址（Pages 子路径 / 开发根路径），保证资源锚定正确 */
const BASE = import.meta.env.BASE_URL

/** 演示曲目表（键与 i18n 词条 content.* 对齐） */
export const DEMO_TRACKS: Track[] = [
  {
    id: "neon-dreams",
    titleKey: "player.trackTitle",
    artistKey: "player.trackArtist",
    src: `${BASE}demos/track-1.mp3`,
    cover:
      "https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "sevilla",
    titleKey: "content.trackSevilla",
    artistKey: "content.trackSevillaArtist",
    src: `${BASE}demos/track-2.mp3`,
    cover:
      "https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "epoq",
    titleKey: "content.trackEpoq",
    artistKey: "content.trackEpoqArtist",
    src: `${BASE}demos/track-3.mp3`,
    cover:
      "https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
]

/** 默认播放队列（全曲目） */
export const DEFAULT_QUEUE: Track[] = [...DEMO_TRACKS]
