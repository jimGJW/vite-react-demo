/**
 * 一元阵 · 数据底座单测（零依赖）
 *
 * 一元阵的全部诚实只有一件事：它确实只有一个位，且这个「一」在古籍里
 * 有据可查（《老子》「道生一」、《淮南子》太一为天地之心、《易·系辞》太极）。
 * 位数一旦被写成 2，页面标题「一元」就成了假话，所以直接钉死。
 */
import { eq, ok } from './harness.mjs'
import {
  YIYUAN,
  YIYUAN_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/yiyuan-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

export default [
  ['一元阵恰有一位，且独居盘心', () => {
    eq(YIYUAN_COUNT, 1, '一元阵应恰为 1 位')
    assertItems(YIYUAN, 1, '一元阵')
    eq(YIYUAN[0].pos.x, 50, '太一未居盘心 x')
    eq(YIYUAN[0].pos.y, 50, '太一未居盘心 y')
    eq(CENTER, null, '一元阵不该另有中宫')
    eq(EDGES.length, 0, '一元阵不该有连线')
  }],

  ['太一名号与《老子》原文可核', () => {
    eq(YIYUAN[0].name, '太一')
    ok(YIYUAN[0].quote.includes('道生一'), '《老子》「道生一」原文不见了')
    ok(YIYUAN[0].origin.includes('老子'), '出处里应标明《老子》')
  }],

  ['诚实分层三档与文案齐备', () => {
    assertTiers(TIERS, '一元阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '一元阵')
  }],

  ['一元阵与两仪阵不混淆（两仪才是 2 位）', () => {
    ok(!EDGES.some((e) => e.from === 'taiyi' && e.to === 'taiyi'), '一元阵不该有自环连线')
    assertAngles(YIYUAN, '一元阵')
  }],
]
