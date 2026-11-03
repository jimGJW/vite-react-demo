/**
 * 三才阵 · 数据底座单测（零依赖）
 *
 * 三才 = 天 / 地 / 人，三位互参而不相离：天地人各据一方，三人之间的连线
 * 必成闭环（天—人—地—天）。少一条线，阵就散成三个孤点。
 */
import { deepEq, eq, ok } from './harness.mjs'
import {
  SANCAI,
  SANCAI_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/sancai-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

export default [
  ['三才恰为天地人三位', () => {
    eq(SANCAI_COUNT, 3, '三才阵应恰为 3 位')
    assertItems(SANCAI, 3, '三才阵')
    deepEq(SANCAI.map((i) => i.name).sort(), ['人', '地', '天'].sort(), '三才应为天、地、人')
  }],

  ['天尊地卑而人居侧（天北、地南、人西）', () => {
    eq(SANCAI.find((i) => i.key === 'tian').angle, 0, '天应居北（上）')
    eq(SANCAI.find((i) => i.key === 'di').angle, 180, '地应居南（下）')
    eq(SANCAI.find((i) => i.key === 'ren').angle, 270, '人应居西（左）')
    eq(CENTER, null, '三才阵不该另有中宫')
  }],

  ['三位互参成闭环', () => {
    eq(EDGES.length, 3, '三才应恰有三条连线')
    const pairs = EDGES.map((e) => [e.from, e.to].sort().join('-')).sort()
    deepEq(pairs, ['di-tian', 'ren-tian', 'di-ren'].sort(), '三才连线未成闭环')
    assertEdges(EDGES, SANCAI, '三才阵')
  }],

  ['《周易·说卦》原文与三档分层齐备', () => {
    ok(SANCAI.some((i) => i.quote.includes('立天之道曰阴与阳')), '《说卦》「立天之道」原文不见了')
    assertTiers(TIERS, '三才阵')
    assertAngles(SANCAI, '三才阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '三才阵')
  }],
]
