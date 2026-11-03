/**
 * 七星阵 · 数据底座单测（零依赖）
 *
 * 七曜 = 日 + 月 + 五星（金木水火土），共七位；五星之间依五行相生相接：
 * 金生水、水生木、木生火、火生土、土生金。这条五环若接错，「七星阵」
 * 画出来的连线就是假的 —— 所以按序逐条断言，而不是只看环有没有闭合。
 */
import { deepEq, eq, ok } from './harness.mjs'
import {
  QIXING,
  QIXING_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/qixing-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

/** 七曜的环上排列序（日、月、五星） */
const DISPLAY_ORDER = ['日', '月', '金星', '木星', '水星', '火星', '土星']
/** 五星相生序（金→水→木→火→土→金），连线用 key */
const WUXING_KEYS = ['jin', 'shui', 'mu', 'huo', 'tu']

export default [
  ['七曜恰为日月五星七位', () => {
    eq(QIXING_COUNT, 7, '七星阵应恰为 7 位')
    assertItems(QIXING, 7, '七星阵')
    deepEq(QIXING.map((i) => i.name), DISPLAY_ORDER, '七曜名目或序次不符')
    ok(CENTER && CENTER.name === '七曜', '七星阵核心应为七曜总称')
  }],

  ['五星依五行相生相接，五环闭合', () => {
    eq(EDGES.length, 5, '五星相生应恰有五条连线')
    for (let i = 0; i < EDGES.length; i++) {
      eq(EDGES[i].from, WUXING_KEYS[i], `第 ${i + 1} 条连线起点错`)
      eq(EDGES[i].to, WUXING_KEYS[(i + 1) % 5], `第 ${i + 1} 条连线终点错`)
    }
    assertEdges(EDGES, QIXING, '七星阵')
  }],

  ['日月不入五行环（环上只有五星）', () => {
    ok(!EDGES.some((e) => e.from === 'ri' || e.from === 'yue' || e.to === 'ri' || e.to === 'yue'),
      '日月不应参与五行相生连线')
  }],

  ['七位均分环周（360/7）', () => {
    const angles = QIXING.map((i) => i.angle)
    const step = 360 / 7
    for (let i = 0; i < angles.length; i++) {
      ok(Math.abs(angles[i] - i * step) < 0.01, `第 ${i + 1} 位角度不是均分的 ${step}`)
    }
    assertAngles(QIXING, '七星阵')
  }],

  ['《史记·天官书》「日、月五星」原文与分层齐备', () => {
    ok(QIXING.some((i) => i.quote.includes('七曜')), '「日、月五星为七曜」原文不见了')
    assertTiers(TIERS, '七星阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '七星阵')
  }],
]
