/**
 * file: PlaceholderPage.tsx
 * description: 功能占位页 — 尚未实现的导航路径的统一落地页
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[routing],[ui]
 *
 * brief: 为歌单 / 收藏 / 个人主页 / 设置等规划中功能提供可见的占位界面。
 *
 * details: 修复侧边导航点击后被 catch-all 静默重定向回首页的问题；
 *          页面复用 Header 与 Sidebar 布局，并给出明确的后续规划提示。
 *
 * dependencies: React, motion, lucide-react
 * exports: PlaceholderPage
 * notes: 功能落地后应替换为真实页面并移除对应路由的占位映射。
 */
import { motion } from "motion/react"
import { Construction } from "lucide-react"
import Header from "./Header"
import Sidebar from "./Sidebar"
import { useI18n } from "../i18n/I18nProvider"

interface PlaceholderPageProps {
  /** 页面标题（国际化键） */
  titleKey: string
  /** 页面副标题（国际化键） */
  descriptionKey?: string
}

export default function PlaceholderPage({
  titleKey,
  descriptionKey,
}: PlaceholderPageProps) {
  const { t } = useI18n()

  return (
    <div className="min-h-screen pb-24">
      <Header />
      <Sidebar />

      <main className="ml-64 pt-20 p-6 flex items-center justify-center min-h-[60vh]">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card neon-glow border-purple-500/30 rounded-3xl p-12 text-center max-w-lg"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow-pink">
            <Construction className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">{t(titleKey)}</h1>
          {descriptionKey ? (
            <p className="text-gray-300 leading-relaxed">{t(descriptionKey)}</p>
          ) : null}
          <p className="text-sm text-gray-500 mt-6">YYC³ · SoundWave</p>
        </motion.section>
      </main>
    </div>
  )
}
