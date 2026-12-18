import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Search, Bell, ChevronDown } from "lucide-react"
import { Input } from "./ui/input"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { Button } from "./ui/button"
import LocaleSwitcher from "./LocaleSwitcher"
import { useI18n } from "../i18n/I18nProvider"

export default function Header() {
  const { t } = useI18n()

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-64 right-0 glass-card border-b border-purple-500/30 p-4 z-30"
    >
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              aria-hidden="true"
            />
            <label htmlFor="global-search" className="sr-only">
              {t("header.searchLabel")}
            </label>
            <Input
              id="global-search"
              type="search"
              placeholder={t("header.searchPlaceholder")}
              className="pl-12 glass border-purple-500/30 focus:border-purple-400 focus:ring-purple-400/20 focus:neon-glow rounded-xl"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 mx-8">
          <Link
            to="/"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            {t("nav.home")}
          </Link>
          <Link
            to="/about"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            {t("nav.about")}
          </Link>
        </nav>

        {/* User Section */}
        <div className="flex items-center gap-4">
          {/* Locale Switcher */}
          <LocaleSwitcher />

          {/* Notifications */}
          <motion.button
            type="button"
            aria-label={t("header.notifications")}
            title={t("header.notifications")}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 text-gray-400 hover:text-purple-400 transition-colors rounded-lg hover:bg-purple-500/10"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            <span
              className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full neon-glow-pink"
              aria-hidden="true"
            />
          </motion.button>

          {/* Profile Dropdown */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-white text-sm">{t("header.userName")}</p>
              <p className="text-gray-400 text-xs">{t("header.userTier")}</p>
            </div>

            <motion.button
              type="button"
              aria-label={t("header.userMenu")}
              aria-haspopup="menu"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Avatar className="w-10 h-10 border-2 border-purple-500/30 neon-glow">
                <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  JD
                </AvatarFallback>
              </Avatar>
              <ChevronDown
                className="w-4 h-4 text-gray-400"
                aria-hidden="true"
              />
            </motion.button>
          </div>

          {/* Auth Buttons (for demo) */}
          <div className="flex items-center gap-2 ml-4">
            <Link to="/login">
              <Button
                variant="ghost"
                className="text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
              >
                {t("nav.login")}
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white neon-glow-pink">
                {t("nav.signUp")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
