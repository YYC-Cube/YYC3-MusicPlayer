/**
 * file: LocaleSwitcher.tsx
 * description: 语言切换器 — 中文 / English 一键切换
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[i18n],[ui]
 *
 * brief: 提供双语切换入口，当前语种与可切换目标均带无障碍名称。
 *
 * details: 依据当前 locale 计算目标语种，使用 motion.button 保持与全局动效一致，
 *          并通过 aria-label 与 title 暴露当前状态与切换行为。
 *
 * dependencies: React, motion, lucide-react, @yyc3/i18n-core
 * exports: LocaleSwitcher
 * notes: 目标语种取 SUPPORTED_LOCALES 中非当前项，故仅支持双语文档化。
 */
import { motion } from "motion/react"
import { Languages } from "lucide-react"
import { useI18n } from "../i18n/I18nProvider"
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "../i18n/config"

export default function LocaleSwitcher() {
  const { locale, setLocale, t } = useI18n()
  const target = SUPPORTED_LOCALES.find(
    (item) => item !== locale,
  ) as SupportedLocale
  const label = t(
    target === "zh-CN" ? "nav.switchToChinese" : "nav.switchToEnglish",
  )

  return (
    <motion.button
      type="button"
      onClick={() => setLocale(target)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`${t("nav.language")}: ${label}`}
      title={label}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-purple-400 hover:bg-purple-500/10 transition-colors"
    >
      <Languages className="w-4 h-4" aria-hidden="true" />
      <span className="hidden sm:inline">{LOCALE_LABELS[target]}</span>
    </motion.button>
  )
}
