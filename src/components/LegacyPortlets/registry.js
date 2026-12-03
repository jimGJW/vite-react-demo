/**
 * components/LegacyPortlets/registry.js · 移植组件注册表
 * ===============================================================
 * 把旧项目里的高价值自研组件移植成 React 组件，在本站真实渲染
 * （不是截图、不是录屏、不是 iframe）。
 *
 * 元数据（名称 / 来源 / 说明 / 源文件）在 @lib/legacy/kit/portlets.js —— 纯数据、
 * Node 可 import，守卫测试要拿它与 demos.js 里采集到的源文件原文交叉核对。
 * 本文件只负责「把组件挂到元数据上」。
 *
 * ⚠ 不做 i18n：文案直给。
 */

import { PORTLET_META } from '@lib/legacy/kit/portlets.js'

/** portlet id → React 组件（移植组件随源项目去重清空） */
const COMPONENTS = {}

/**
 * 可运行的移植组件清单（元数据 + 组件）。
 * key 与展厅左侧「移植组件」分组一一对应。
 */
export const PORTLETS = PORTLET_META.map((meta) => ({
  ...meta,
  Component: COMPONENTS[meta.id],
}))

/** portlet id → 登记项 */
export const PORTLET_BY_ID = new Map(PORTLETS.map((p) => [p.id, p]))
