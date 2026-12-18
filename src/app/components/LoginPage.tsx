/**
 * file: LoginPage.tsx
 * description: 登录页 — 邮箱密码登录与第三方登录入口
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[auth],[ui]
 *
 * brief: 渲染登录表单与第三方登录入口。
 *
 * details: 表单补齐 name / required / autoComplete 属性并拦截 submit，
 *          避免提交后触发原生页面刷新导致状态丢失；文案全部国际化。
 *
 * dependencies: React, react-router-dom, motion, lucide-react
 * exports: LoginPage
 * notes: 认证接口尚未接入，提交回调目前仅阻止默认行为。
 */
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Music, Mail, Lock, Apple } from "lucide-react"
import { Chrome } from "lucide-react-0.487.0"
import { useI18n } from "../i18n/I18nProvider"

export default function LoginPage() {
  const { t } = useI18n()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background:
          "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #e879f9 100%)",
      }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-card w-full max-w-md p-8 rounded-2xl neon-glow-cyan"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow-cyan"
          >
            <Music className="w-8 h-8 text-white" aria-hidden="true" />
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {t("auth.loginTitle")}
          </h1>
          <p className="text-gray-300 mt-2">{t("auth.loginSubtitle")}</p>
        </div>

        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault()
            // TODO: 接入真实认证接口
          }}
        >
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Label htmlFor="email" className="text-gray-200 mb-2 block">
              {t("auth.email")}
            </Label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                aria-hidden="true"
              />
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={t("auth.emailPlaceholder")}
                className="pl-12 glass border-cyan-500/30 focus:border-cyan-400 focus:ring-cyan-400/20 focus:neon-glow-cyan rounded-xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Label htmlFor="password" className="text-gray-200 mb-2 block">
              {t("auth.password")}
            </Label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                aria-hidden="true"
              />
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder={t("auth.passwordPlaceholder")}
                className="pl-12 glass border-cyan-500/30 focus:border-cyan-400 focus:ring-cyan-400/20 focus:neon-glow-cyan rounded-xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white py-3 rounded-xl neon-glow-cyan transition-all duration-300 hover:scale-105"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center gap-2"
              >
                {t("auth.signIn")}
                <Music className="w-5 h-5" aria-hidden="true" />
              </motion.span>
            </Button>
          </motion.div>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-6"
        >
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[rgba(18,18,27,0.8)] text-gray-400">
                {t("auth.orContinueWith")}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card p-3 rounded-xl border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 flex items-center justify-center gap-2 hover:neon-glow-cyan"
            >
              <Chrome className="w-5 h-5 text-cyan-400" aria-hidden="true" />
              <span className="text-gray-200">{t("auth.google")}</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card p-3 rounded-xl border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 flex items-center justify-center gap-2 hover:neon-glow-cyan"
            >
              <Apple className="w-5 h-5 text-cyan-400" aria-hidden="true" />
              <span className="text-gray-200">{t("auth.apple")}</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-6"
        >
          <p className="text-gray-300">
            {t("auth.noAccount")}{" "}
            <Link
              to="/register"
              className="text-cyan-400 hover:text-purple-400 transition-colors duration-300 underline"
            >
              {t("auth.signUpHere")}
            </Link>
          </p>
        </motion.div>
      </motion.div>

      {/* Background decoration */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>
    </motion.div>
  )
}
