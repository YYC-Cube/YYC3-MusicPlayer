/**
 * file: App.tsx
 * description: 应用根组件 — 路由表与全局 Provider 装配
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[routing],[i18n]
 *
 * brief: 装配国际化 Provider、路由表与全局动效容器。
 *
 * details: 路由覆盖首页、关于、登录、注册及规划中的功能占位页；
 *          移除 Figma Make 残留的 /preview_page.html 路由；
 *          未匹配路径统一回退首页。
 *
 * dependencies: React, react-router-dom, motion
 * exports: App
 * notes: 新增页面时须同步 Sidebar 导航项，避免出现无对应路由的入口。
 */
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom"
import { AnimatePresence } from "motion/react"
import RegisterPage from "./components/RegisterPage"
import LoginPage from "./components/LoginPage"
import HomePage from "./components/HomePage"
import AboutPage from "./components/AboutPage"
import PlaceholderPage from "./components/PlaceholderPage"
import { I18nProvider } from "./i18n/I18nProvider"

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/playlists"
          element={
            <PlaceholderPage
              titleKey="placeholder.playlistsTitle"
              descriptionKey="placeholder.playlistsDesc"
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <PlaceholderPage
              titleKey="placeholder.favoritesTitle"
              descriptionKey="placeholder.favoritesDesc"
            />
          }
        />
        <Route
          path="/profile"
          element={
            <PlaceholderPage
              titleKey="placeholder.profileTitle"
              descriptionKey="placeholder.profileDesc"
            />
          }
        />
        <Route
          path="/settings"
          element={
            <PlaceholderPage
              titleKey="placeholder.settingsTitle"
              descriptionKey="placeholder.settingsDesc"
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="dark size-full min-h-screen">
      <I18nProvider>
        <Router>
          <AnimatedRoutes />
        </Router>
      </I18nProvider>
    </div>
  )
}
