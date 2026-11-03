/**
 * 两仪阵 · 数据底座单测（零依赖）
 *
 * 两仪 = 阴阳，必须恰好两位、太极居中；且两位分居东西（阴阳鱼横置），
 * 与「一元居中」「三才三角」区分开。少了任何一条，盘面就会张冠李戴。
 */
import { deepEq, eq, ok } from './harness.mjs'
import {
  LIANGYI,
  LIANGYI_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/liangyi-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

export default [
  ['两仪恰为阴阳二位', () => {
    eq(LIANGYI_COUNT, 2, '两仪阵应恰为 2 位')
    assertItems(LIANGYI, 2, '两仪阵')
    deepEq(LIANGYI.map((i) => i.name).sort(), ['阴', '阳'].sort(), '两仪应为阴与阳')
  }],

  ['阴阳分居东西、太极居中', () => {
    const yang = LIANGYI.find((i) => i.key === 'yang')
    const yin = LIANGYI.find((i) => i.key === 'yin')
    eq(yang.angle, 90, '阳应居东（右）')
    eq(yin.angle, 270, '阴应居西（左）')
    ok(CENTER && CENTER.name === '太极', '两仪阵核心应为太极')
    eq(CENTER.pos.x, 50, '太极未居中 x')
    eq(CENTER.pos.y, 50, '太极未居中 y')
  }],

  ['阴阳以中轴相贯，且两端都是阵位', () => {
    eq(EDGES.length, 1, '两仪应只有一条连线')
    eq(EDGES[0].from, 'yang')
    eq(EDGES[0].to, 'yin')
    assertEdges(EDGES, LIANGYI, '两仪阵')
  }],

  ['《周易·系辞》原文与三档分层齐备', () => {
    ok(LIANGYI.some((i) => i.quote.includes('两仪')), '「两仪」原文不见了')
    assertTiers(TIERS, '两仪阵')
    assertAngles(LIANGYI, '两仪阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '两仪阵')
  }],
]
