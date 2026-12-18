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
 * details: 音频源使用公开免费测试资源（Big Buck Bunny 音轨等 CC 协议内容），
 *          保证本地与 CI 环境均可真实解码播放；封面复用项目内 Unsplash 图。
 *
 * dependencies: ./queue
 * exports: DEMO_TRACKS, DEFAULT_QUEUE
 * notes: v2.0 替换为真实曲库 API；src 需保证 CORS 允许跨域（audio 元素要求）。
 */
import type { Track } from "./queue"

/** 演示曲目表（键与 i18n 词条 content.* 对齐） */
export const DEMO_TRACKS: Track[] = [
  {
    id: "neon-dreams",
    titleKey: "player.trackTitle",
    artistKey: "player.trackArtist",
    src: "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Calling.mp3",
    cover:
      "https://images.unsplash.com/photo-1667346271021-68904db3e8b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc1ODk2NTIwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "sevilla",
    titleKey: "content.trackSevilla",
    artistKey: "content.trackSevillaArtist",
    src: "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg",
    cover:
      "https://images.unsplash.com/photo-1653082658341-d18280d0c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG11c2ljJTIwd2F2ZXMlMjBncmFkaWVudHxlbnwxfHx8fDE3NTg5NjUyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "epoq",
    titleKey: "content.trackEpoq",
    artistKey: "content.trackEpoqArtist",
    src: "https://commondatastorage.googleapis.com/codeskulptor-assets/week7-brrring.m4a",
    cover:
      "https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
]

/** 默认播放队列（全曲目） */
export const DEFAULT_QUEUE: Track[] = [...DEMO_TRACKS]
