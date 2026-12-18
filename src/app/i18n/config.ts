/**
 * file: config.ts
 * description: 国际化配置 — 语种枚举、默认语种与文案标签
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [config],[i18n],[locale]
 *
 * brief: 定义 YYC³ SoundWave 的双语策略常量。
 *
 * details: 当前语种固定为简体中文（zh-CN），默认显示中文；英文（en）为副语种。
 *          双语覆盖范围为全局全维度：导航、页面、播放器、认证、关于、表单与无障碍文本。
 *
 * dependencies: @yyc3/i18n-core
 * exports: DEFAULT_LOCALE, FALLBACK_LOCALE, SUPPORTED_LOCALES, LOCALE_LABELS, LOCALE_STORAGE_KEY
 * notes: 新增语种时需同步补充 locales/ 下的词条文件与此处枚举。
 */

/** 默认展示语种 — 中文 */
export const DEFAULT_LOCALE = "zh-CN"

/** 缺失词条回退语种 — 英文 */
export const FALLBACK_LOCALE = "en"

/** 全局支持语种（双语覆盖） */
export const SUPPORTED_LOCALES = ["zh-CN", "en"] as const

export type SupportedLocale = typeof SUPPORTED_LOCALES[number]

/** 语言持久化存储键 */
export const LOCALE_STORAGE_KEY = "yyc3-music-player:locale"

/** 语言切换器展示文案 */
export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  "zh-CN": "简体中文",
  en: "English",
}
