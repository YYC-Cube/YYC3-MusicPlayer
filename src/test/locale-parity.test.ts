/**
 * file: locale-parity.test.ts
 * description: 双语词条对齐测试 — zh-CN 与 en 键路径一一对齐
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-19
 * updated: 2026-12-19
 * status: active
 * tags: [test],[i18n],[quality-gate]
 *
 * brief: 防止双语维度漂移——新增词条漏改一侧时立即失败。
 *
 * details: 递归展平两份词条对象的键路径集合做差集断言；
 *          同时校验词条值为非空字符串（空串视同缺失）。
 *
 * dependencies: vitest
 * exports: 无（用例文件）
 * notes: 对应 CONTRIBUTING.md 的双语铁律与生产闭环 C1 标准。
 */
import { describe, it, expect } from "vitest"
import { zhCN } from "../app/i18n/locales/zh-CN"
import { en } from "../app/i18n/locales/en"

/** 递归展平嵌套对象的键路径（点分） */
function flattenKeys(
  obj: Record<string, unknown>,
  prefix = "",
): Map<string, string> {
  const result = new Map<string, string>()
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = flattenKeys(value as Record<string, unknown>, path)
      nested.forEach((v, k) => result.set(k, v))
    } else if (typeof value === "string") {
      result.set(path, value)
    }
  }
  return result
}

describe("双语词条对齐（生产闭环 C1）", () => {
  const zhKeys = flattenKeys(zhCN)
  const enKeys = flattenKeys(en)

  it("两侧键路径集合完全一致", () => {
    const missingInEn = [...zhKeys.keys()].filter((k) => !enKeys.has(k))
    const missingInZh = [...enKeys.keys()].filter((k) => !zhKeys.has(k))

    expect(
      missingInEn,
      `以下键缺失于 en.ts（新增文案必须两侧同步）: ${missingInEn.join(", ")}`,
    ).toEqual([])
    expect(
      missingInZh,
      `以下键缺失于 zh-CN.ts: ${missingInZh.join(", ")}`,
    ).toEqual([])
  })

  it("词条数量对等且非空", () => {
    expect(zhKeys.size).toBeGreaterThan(100)
    expect(zhKeys.size).toBe(enKeys.size)

    const emptyZh = [...zhKeys.entries()]
      .filter(([, v]) => v.trim() === "")
      .map(([k]) => k)
    const emptyEn = [...enKeys.entries()]
      .filter(([, v]) => v.trim() === "")
      .map(([k]) => k)
    expect(emptyZh, `zh-CN 空词条: ${emptyZh.join(", ")}`).toEqual([])
    expect(emptyEn, `en 空词条: ${emptyEn.join(", ")}`).toEqual([])
  })

  it("ICU 参数占位符两侧一致（防运行时插值失败）", () => {
    const paramPattern = /\{(\w+)\}/g
    for (const [key, zhValue] of zhKeys) {
      const enValue = enKeys.get(key)
      if (!enValue) continue
      const zhParams = (zhValue.match(paramPattern) ?? []).sort()
      const enParams = (enValue.match(paramPattern) ?? []).sort()
      expect(
        enParams,
        `键 ${key} 的 ICU 参数不一致：zh=${zhParams.join(",")} en=${enParams.join(",")}`,
      ).toEqual(zhParams)
    }
  })
})
