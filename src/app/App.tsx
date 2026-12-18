/**
 * file: App.tsx
 * description: 应用根组件 — 路由表、代码分割与全局 Provider 装配
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-19
 * status: active
 * tags: [component],[routing],[i18n]
 *
 * brief: 装配国际化 Provider、懒加载路由表与加载错误边界。
 *
 * details: 首页保持同步加载（LCP 关键路径）；关于/登录/注册/占位页
 *          走 React.lazy 路由级分割（G7）；Suspense 骨架与内容同尺寸
 *          防 CLS；ChunkErrorBoundary 在新版本部署后旧标签页 chunk
 *          失效时自动整页刷新自愈（G4）。
 *
 * dependencies: React, react-router-dom, motion
 * exports: App
 * notes: 新增页面时须同步 Sidebar 导航项，避免出现无对应路由的入口。
 */
import { Suspense, lazy } from "react"
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom"
import { AnimatePresence } from "motion/react"
import HomePage from "./components/HomePage"
import { ChunkErrorBoundary } from "./components/ChunkErrorBoundary"
import { I18nProvider } from "./i18n/I18nProvider"

/* 路由级代码分割：非首屏页面懒加载（G7） */
const RegisterPage = lazy(() => import("./components/RegisterPage"))
const LoginPage = lazy(() => import("./components/LoginPage"))
const AboutPage = lazy(() => import("./components/AboutPage"))
const PlaceholderPage = lazy(() => import("./components/PlaceholderPage"))

/** 骨架屏与页面内容同尺寸，防止 CLS */
function RouteSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div
        className="w-full max-w-md h-96 glass-card rounded-2xl animate-pulse"
        aria-hidden="true"
      />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/register"
          element={
            <Suspense fallback={<RouteSkeleton />}>
              <RegisterPage />
            </Suspense>
          }
        />
        <Route
          path="/login"
          element={
            <Suspense fallback={<RouteSkeleton />}>
              <LoginPage />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<RouteSkeleton />}>
              <AboutPage />
            </Suspense>
          }
        />
        {(["playlists", "favorites", "profile", "settings"] as const).map(
          (path) => (
            <Route
              key={path}
              path={`/${path}`}
              element={
                <Suspense fallback={<RouteSkeleton />}>
                  <PlaceholderPage
                    titleKey={`placeholder.${path}Title`}
                    descriptionKey={`placeholder.${path}Desc`}
                  />
                </Suspense>
              }
            />
          ),
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="dark size-full min-h-screen">
      <I18nProvider>
        <ChunkErrorBoundary>
          <Router>
            <AnimatedRoutes />
          </Router>
        </ChunkErrorBoundary>
      </I18nProvider>
    </div>
  )
}
