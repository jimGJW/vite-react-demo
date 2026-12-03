/**
 * src/lib/legacy/hub.js · 存量工作台五个模块路由清单（唯一真源）
 * ===============================================================
 * 供页内统一导航（LegacyHubNav）与侧栏高亮判定（Layout）共用，
 * 避免两处各写一份路径、新增模块时漏改其中一边。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：label 中文直给。
 */

export const LEGACY_HUB_ITEMS = [
  { label: '项目介绍', value: '/legacy/intro' },
  { label: '项目总览', value: '/legacy' },
  { label: '功能索引', value: '/legacy/features' },
  { label: '模块总览', value: '/legacy/modules' },
  { label: '好方法与组件', value: '/legacy/methods' },
]

/** 模块路径集合（侧栏用来区分「模块页」与「项目详情页」） */
export const LEGACY_HUB_PATHS = LEGACY_HUB_ITEMS.map((item) => item.value)
