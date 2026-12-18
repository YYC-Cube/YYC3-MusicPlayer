/**
 * file: I18nProvider.tsx
 * description: 国际化 Provider — 基于 @yyc3/i18n-core 的 React 上下文集成
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[i18n],[react]
 *
 * brief: 装配 YYC³ 自研 i18n 引擎，向全应用提供语种状态与翻译函数。
 *
 * details: 使用 @yyc3/i18n-core 的 I18nEngine 单例，初始化时注册 zh-CN 与 en
 *          两套词条，默认语种锁定为中文并从 localStorage 恢复用户偏好。
 *          通过 useSyncExternalStore 订阅引擎变更，保证语种切换即时重渲染。
 *
 * dependencies: React, @yyc3/i18n-core
 * exports: I18nProvider, useI18n, I18nContext
 * notes: 必须在应用根部包裹 I18nProvider，否则 useI18n 将回退为默认中文。
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react"
import { I18nEngine, type Locale } from "@yyc3/i18n-core"
import {
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  LOCALE_STORAGE_KEY,
  SUPPORTED_LOCALES,
} from "./config"
import { zhCN } from "./locales/zh-CN"
import { en } from "./locales/en"

/**
 * 引擎单例。默认语种固定为 zh-CN（当前语种：中文，默认显示：中文），
 * fallback 为 en，保证任一语种词条缺失时仍可呈现可读文案。
 */
const engine = new I18nEngine({
  locale: DEFAULT_LOCALE,
  fallbackLocale: FALLBACK_LOCALE,
  missingKeyHandler: (key) => key,
})

engine.registerTranslation("zh-CN", zhCN)
engine.registerTranslation("en", en)

export interface I18nContextValue {
  /** 当前生效语种 */
  locale: Locale
  /** 翻译函数，缺失键返回键名本身 */
  t: (key: string, params?: Record<string, string>) => string
  /** 切换语种 */
  setLocale: (locale: Locale) => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)

function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return stored && (SUPPORTED_LOCALES as readonly string[]).includes(stored)
      ? stored as Locale
      : null
  } catch {
    return null
  }
}

/**
 * 恢复用户上次选择的语种。默认回落中文，保证「默认显示中文」的产品约定。
 */
function restoreLocale(): void {
  const stored = readStoredLocale()
  if (stored && stored !== engine.getLocale()) {
    void engine.setLocale(stored)
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    (onStoreChange) => engine.subscribe(onStoreChange),
    () => engine.getLocale(),
    () => engine.getLocale(),
  )

  const setLocale = useCallback((next: Locale) => {
    void engine.setLocale(next)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      /* 隐私模式下 localStorage 不可用时静默降级 */
    }
    document.documentElement.lang = next
  }, [])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: (key, params) => engine.t(key, params),
      setLocale,
    }),
    [locale, setLocale],
  )

  restoreLocale()

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

/**
 * 读取当前国际化上下文。未包裹 Provider 时返回中文默认实现的降级实例，
 * 避免在单元测试或局部渲染中抛出异常。
 */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  const fallback = useMemo<I18nContextValue>(
    () => ({
      locale: DEFAULT_LOCALE,
      t: (key, params) => engine.t(key, params),
      setLocale: () => undefined,
    }),
    [],
  )
  return context ?? fallback
}
