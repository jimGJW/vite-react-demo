/**
 * protocolRelease.js · 两批更新（28 项）在 AG-UI / A2UI 四页的版本迭代真源
 * ===============================================================
 * 用户要求「把二期新功能有选择性地集成进 agui/a2ui，写二期更新内容，两个协议里
 * 也做版本迭代介绍」；本文件直接以 mobile-old 的两批功能清单为唯一真源：
 *   · src/lib/mobileOld/updates.js · ALL_FEATURE_ITEMS（v1 8 + v2 20 = 28 项）；
 *   不另写一份清单，改更新项只改那一份，四个页面自动同步。
 *
 * 【集成方式】不新增案例（两侧各 10 个案例被守卫钉死）。每项带一条来自
 * featureDemo.js 的**专属演示问句**（"演示：<功能标题>"）与能力卡类型 kind；
 * 点卡片即发该问句 → runAgent 的 feature-demo 层命中 → 对话里真实演示能力。
 * 早期按序号轮转取案例 userText 的做法已废弃（点 token 却问成查工单）。
 *
 * 【字段来源】标题 / 说明 / 来源 / 落点从 mobile-old 真源透传；ask / kind 从
 * featureDemo.js 派生，前端不做任何字段加工与关键词判断。
 *
 * 内容属后端资产，经 GET /api/catalog 下发两个 scope；页面不 import 本文件。
 * 文案中文直给，不新增 i18n 键（与案例 zh / userText 同一处理原则）。
 */

import {
  ALL_FEATURE_ITEMS, UPDATE_CATEGORIES, UPDATE_RELEASES, V1_ITEMS, UPDATE_ITEMS,
} from '@lib/mobileOld/updates.js'
import { getFeatureDemo } from './featureDemo.js'

/** 两批版本里程碑（直接派生自真源，项数不写死） */
export const PROTOCOL_RELEASES = Object.freeze(
  UPDATE_RELEASES.map((r) => ({
    ...r,
    count: r.version === 'v1' ? V1_ITEMS.length : UPDATE_ITEMS.length,
    integrated: r.version === 'v1' ? V1_ITEMS.length : UPDATE_ITEMS.length,
    color: r.version === 'v1' ? 'blue' : 'gold',
  })),
)

/** 分类 → 徽标色（来自真源的 UPDATE_CATEGORIES，不另起配色表） */
const CATEGORY_COLOR = { render: 'purple', agui: 'blue', business: 'gold' }

/**
 * 全量 28 项版本迭代清单（两个 scope 下发同一份）。
 * 每项的 ask 来自 featureDemo.js 的**专属演示问句**（"演示：<功能标题>"），
 * 点卡片即发这条问句 → runAgent 的 feature-demo 层命中 → 对话里真实演示能力。
 * kind 决定渲染哪张能力卡；两侧同 ask、同 kind，只是协议编码出口不同。
 */
const ALL_RELEASE_ITEMS = ALL_FEATURE_ITEMS.map((item) => {
  const category = UPDATE_CATEGORIES[item.category] || {}
  const demo = getFeatureDemo(item.id)
  return {
    id: `rel-${item.id}`,
    featureId: item.id,
    version: item.version,
    date: item.date,
    title: item.title,
    detail: item.detail,
    source: item.source,
    landing: item.landing,
    category: item.category,
    categoryLabel: category.label || item.category,
    tagColor: category.color || CATEGORY_COLOR[item.category] || 'blue',
    /* 专属演示问句 + 能力卡类型：两侧共用，前端不做字段加工 */
    kind: demo?.kind || 'note',
    ask: demo?.ask || '',
    demoLabel: demo?.intro || '',
  }
})

/**
 * 按 scope 取本侧的迭代清单（两侧内容一致；保留 scope 字段供组件回显）。
 * @param {string} scope 'agui' | 'a2ui'
 * @returns {Array<object>} 28 项
 */
function forScope(scope) {
  return ALL_RELEASE_ITEMS.map((item) => ({ ...item, scope }))
}

/** AG-UI 页的版本迭代目录（28 项全量） */
export const AGUI_RELEASE_NOTES = Object.freeze({
  scope: 'agui',
  total: ALL_RELEASE_ITEMS.length,
  releases: PROTOCOL_RELEASES,
  integrated: forScope('agui'),
})

/** A2UI 页的版本迭代目录（同 28 项，映射到 A2UI 案例） */
export const A2UI_RELEASE_NOTES = Object.freeze({
  scope: 'a2ui',
  total: ALL_RELEASE_ITEMS.length,
  releases: PROTOCOL_RELEASES,
  integrated: forScope('a2ui'),
})

/**
 * 按 scope 取版本迭代目录。
 * @param {string} scope 'agui' | 'a2ui'
 * @returns {object} 目录
 */
export function getProtocolRelease(scope) {
  return scope === 'a2ui' ? A2UI_RELEASE_NOTES : AGUI_RELEASE_NOTES
}
