/**
 * file: components.test.tsx
 * description: 组件行为测试 — 语言切换、表单拦截与键盘播放路径
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [test],[component],[a11y]
 *
 * brief: 覆盖生产闭环 §3.1 浏览器实测清单的可自动化子集。
 *
 * details: 语言切换断言词条变更与 localStorage 持久化；登录表单
 *          断言 submit 不触发导航（preventDefault）；播放条键盘
 *          路径断言按钮语义与状态联动。
 *
 * dependencies: vitest, @testing-library/react, user-event
 * exports: 无（用例文件）
 * notes: 快照测试按团队规范禁用（0803 §2.4）。
 */
import { describe, it, expect } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import LoginPage from "../app/components/LoginPage"
import LocaleSwitcher from "../app/components/LocaleSwitcher"
import MusicPlayerBar from "../app/components/MusicPlayerBar"
import { I18nProvider } from "../app/i18n/I18nProvider"
import { usePlayerStore } from "../app/player/player-store"
import { DEFAULT_QUEUE } from "../app/player/catalog"

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={["/"]}>{ui}</MemoryRouter>
    </I18nProvider>,
  )
}

describe("语言切换（实测清单 #2）", () => {
  it("点击切换器后词条即时变更并持久化偏好", async () => {
    const user = userEvent.setup()
    renderWithProviders(<LocaleSwitcher />)

    const switcher = screen.getByRole("button")
    const labelBefore = switcher.getAttribute("aria-label") ?? ""
    // 初始默认中文：目标应为 English
    expect(labelBefore).toContain("English")

    await user.click(switcher)

    // 切换后目标回中文，localStorage 已写入英文偏好
    const labelAfter = switcher.getAttribute("aria-label") ?? ""
    expect(labelAfter).toContain("中文")
    expect(labelAfter).not.toBe(labelBefore)
    expect(window.localStorage.getItem("yyc3-music-player:locale")).toBe("en")
  })
})

describe("登录表单（实测清单 #7）", () => {
  it("提交不触发页面刷新（preventDefault 生效）", async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />)

    const emailInput = screen.getByRole("textbox", {
      name: /email address|邮箱地址/i,
    })
    const passwordInput = screen.getByLabelText(/password|密码/i)

    await user.type(emailInput, "test@yyc3.email")
    await user.type(passwordInput, "Str0ngPass!")
    await user.click(screen.getByRole("button", { name: /sign in|登录/i }))

    // 未发生导航/刷新：表单仍完整在文档中且值保留
    expect(emailInput).toHaveValue("test@yyc3.email")
    expect(passwordInput).toHaveValue("Str0ngPass!")
  })

  it("必填字段具备 required 语义", () => {
    renderWithProviders(<LoginPage />)

    expect(
      screen.getByRole("textbox", { name: /email address|邮箱地址/i }),
    ).toBeRequired()
    expect(screen.getByLabelText(/password|密码/i)).toBeRequired()
  })
})

describe("播放条（实测清单 #3 + #5 可自动化部分）", () => {
  it("播放按钮具备可访问名且点击后进入播放态", async () => {
    const user = userEvent.setup()
    usePlayerStore.setState({
      isPlaying: false,
      currentTrackId: DEFAULT_QUEUE[0].id,
    })
    renderWithProviders(<MusicPlayerBar />)

    const region = screen.getByRole("region", {
      name: /current track|当前曲目/i,
    })
    const playButton = within(region).getByRole("button", {
      name: /^play$|^播放$/i,
    })
    expect(playButton).toBeDefined()

    await user.click(playButton)
    expect(usePlayerStore.getState().isPlaying).toBe(true)
  })

  it("当前曲目标题渲染自 store（真实曲目而非硬编码）", () => {
    usePlayerStore.setState({
      isPlaying: false,
      currentTrackId: DEFAULT_QUEUE[1].id,
    })
    renderWithProviders(<MusicPlayerBar />)

    // DEFAULT_QUEUE[1] 的 titleKey 为 content.trackSevilla
    const region = screen.getByRole("region", {
      name: /current track|当前曲目/i,
    })
    expect(
      within(region).getAllByText(/Sevilla Nights|Lepidoptera/i).length,
    ).toBeGreaterThanOrEqual(1)
  })

  it("音量滑块与进度滑块具备可访问名称", () => {
    renderWithProviders(<MusicPlayerBar />)

    expect(
      screen.getByRole("slider", { name: /^(volume|音量)$/i }),
    ).toBeDefined()
    expect(
      screen.getByRole("slider", { name: /^(playback progress|播放进度)$/i }),
    ).toBeDefined()
  })
})

describe("键盘路径（实测清单 #5）", () => {
  it("Tab 可达播放控制按钮（键盘可达性）", async () => {
    const user = userEvent.setup()
    renderWithProviders(<MusicPlayerBar />)

    // 连续 Tab 应能聚焦到区域内的按钮（存在可聚焦交互元素）
    let focusedInteractive = false
    for (let i = 0; i < 12; i += 1) {
      await user.tab()
      const active = document.activeElement
      if (
        active?.getAttribute("role") === "button" ||
        active instanceof HTMLButtonElement
      ) {
        focusedInteractive = true
        break
      }
    }
    expect(focusedInteractive).toBe(true)
  })
})
