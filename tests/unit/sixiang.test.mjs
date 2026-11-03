/**
 * 四象阵 · 数据底座单测（零依赖）
 *
 * 四象两说并行：易学的太少阴阳、天文的苍龙朱雀白虎玄武。本阵取后天四正方位
 * （东青龙 / 南朱雀 / 西白虎 / 北玄武），每一位还必须带着自己那一方的七宿名，
 * 否则「东方苍龙」四个字就悬空 —— 宿名一错，方位与星区的对应就成了假话。
 */
import { deepEq, eq, ok } from './harness.mjs'
import {
  SIXIANG,
  SIXIANG_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/sixiang-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

/** 四方七宿（各宿名连写，便于整体比对） */
const SEVEN_LODGES = {
  青龙: '角亢氐房心尾箕',
  朱雀: '井鬼柳星张翼轸',
  白虎: '奎娄胃昴毕觜参',
  玄武: '斗牛女虚危室壁',
}

export default [
  ['四象恰为四位', () => {
    eq(SIXIANG_COUNT, 4, '四象阵应恰为 4 位')
    assertItems(SIXIANG, 4, '四象阵')
    deepEq(SIXIANG.map((i) => i.name).sort(), ['玄武', '白虎', '朱雀', '青龙'].sort(), '四象名目不符')
    eq(CENTER, null, '四象阵不该另有中宫')
  }],

  ['后天四正方位：青龙东、朱雀南、白虎西、玄武北', () => {
    const dir = { 青龙: 90, 朱雀: 180, 白虎: 270, 玄武: 0 }
    for (const it of SIXIANG) {
      eq(it.angle, dir[it.name], `${it.name} 方位不是后天四正位`)
    }
  }],

  ['每象配自己那一方的七宿，且宿名无讹', () => {
    for (const it of SIXIANG) {
      const lodges = SEVEN_LODGES[it.name]
      ok(lodges, `${it.name} 不在四方七宿之列`)
      const has = it.facts.some((f) => f === lodges)
      ok(has, `${it.name} 未配本方七宿（应含 ${lodges}）`)
    }
  }],

  ['易学四象之「太少阴阳」与四神兽说并存标注', () => {
    const tags = SIXIANG.flatMap((it) => it.facts)
    for (const t of ['少阳', '太阳', '少阴', '太阴']) {
      ok(tags.includes(t), `四象未标注${t}`)
    }
  }],

  ['四象环相连成方，与《系辞》原文可核', () => {
    eq(EDGES.length, 4, '四象应恰有四条连线')
    assertEdges(EDGES, SIXIANG, '四象阵')
    ok(SIXIANG.some((i) => i.quote.includes('四象')), '「两仪生四象」原文不见了')
    assertTiers(TIERS, '四象阵')
    assertAngles(SIXIANG, '四象阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '四象阵')
  }],
]
