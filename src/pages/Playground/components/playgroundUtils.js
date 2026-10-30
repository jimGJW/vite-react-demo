/**
 * Playground playgroundUtils · 创意演示页的小工具
 * ===============================================================
 * 做什么：按 demo 下标取参数默认值（defaultsFor）、下标 → 分组映射（GROUP_OF）、
 * 编号格式化（pad2，下标从 0 起显示为 01 起）。
 * 数据来源：DEMOS / DEMO_GROUPS 来自 @/creative（82 个 demo 的注册表）。
 * 关键约定：GROUP_OF 假设分组是连续下标区间 [from, to]，若改为交叠分组需重写。
 */

import { DEMOS, DEMO_GROUPS } from '@/creative/index.js'

/** demo 下标 → 参数默认值对象（key → value）。@param {number} index @returns {Record<string, number>} */
export const defaultsFor = (index) => Object.fromEntries(
  (DEMOS[index]?.params ?? []).map((p) => [p.key, p.value]),
)

/** 下标 → 所属分组序号。分组是连续区间，所以线性扫一遍就够（模块级算一次） */
export const GROUP_OF = DEMOS.map((_, i) => DEMO_GROUPS.findIndex((g) => i >= g.from && i <= g.to))

/** demo 下标 → 两位编号字符串（01 起）。@param {number} n @returns {string} */
export const pad2 = (n) => String(n + 1).padStart(2, '0')
