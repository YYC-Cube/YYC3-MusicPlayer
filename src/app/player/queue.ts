/**
 * file: queue.ts
 * description: 播放队列类型定义 — 曲目、队列与顺序模式
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [type],[player],[queue]
 *
 * brief: 定义播放器的曲目与队列数据契约。
 *
 * details: 队列只存曲目引用（id 索引），shuffle 采用 default + shuffledIndex
 *          双数组映射（Feishin 同款方案），原顺序不破坏。
 *
 * dependencies: 无
 * exports: Track, RepeatMode, PlayOrder
 * notes: v2.0 接入真实曲库 API 时，Track 增加来源与流地址字段。
 */

/** 播放曲目 */
export interface Track {
  /** 曲目唯一标识 */
  id: string
  /** 标题（展示文案走 i18n 词条，此处为键名） */
  titleKey: string
  /** 艺人（i18n 键名） */
  artistKey: string
  /** 音频源地址（演示曲目为公开 CDN 资源） */
  src: string
  /** 封面图地址 */
  cover: string
}

/** 循环模式 */
export type RepeatMode = "off" | "all" | "one"

/** 播放顺序 */
export type PlayOrder = "default" | "shuffle"
