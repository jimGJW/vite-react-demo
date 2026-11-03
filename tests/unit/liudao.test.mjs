/**
 * 六道阵 · 数据底座单测（零依赖）
 *
 * 六道的名目与善恶分档是佛典明载的，一字不可乱：天道、人道、阿修罗道为三善道，
 * 畜生道、饿鬼道、地狱道为三恶道；且必须首尾相衔成轮回环（前六道名目在引文里
 * 要能逐个对上）。名目错一个，「六道」就成了自造词。
 */
import { deepEq, eq, ok } from './harness.mjs'
import {
  LIUDAO,
  LIUDAO_COUNT,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from '../../src/components/Honghuang/liudao-data.js'
import { assertAngles, assertCopy, assertEdges, assertItems, assertTiers } from './formation-common.mjs'

/** 六道标准名目（《阿含经》序次） */
const SIX_NAMES = ['天道', '人道', '阿修罗道', '畜生道', '饿鬼道', '地狱道']
/** 六道的数据 key（连线用 key，不用显示名） */
const SIX_KEYS = ['tian', 'ren', 'asura', 'chusheng', 'egui', 'diyu']

export default [
  ['六道名目与序次与《阿含经》一致', () => {
    eq(LIUDAO_COUNT, 6, '六道阵应恰为 6 位')
    assertItems(LIUDAO, 6, '六道阵')
    deepEq(LIUDAO.map((i) => i.name), SIX_NAMES, '六道名目或序次不符')
  }],

  ['前三为三善道、后三为三恶道', () => {
    const tracks = LIUDAO.map((i) => i.track)
    deepEq(tracks.slice(0, 3), ['善道', '善道', '善道'], '前三道应属三善道')
    deepEq(tracks.slice(3), ['恶道', '恶道', '恶道'], '后三道应属三恶道')
  }],

  ['六道环首尾相衔、周而复始', () => {
    eq(EDGES.length, 6, '六道应恰有六条连线')
    for (let i = 0; i < EDGES.length; i++) {
      eq(EDGES[i].from, SIX_KEYS[i], `第 ${i + 1} 条连线起点错`)
      eq(EDGES[i].to, SIX_KEYS[(i + 1) % 6], `第 ${i + 1} 条连线终点错（末条应回到天道）`)
    }
    assertEdges(EDGES, LIUDAO, '六道阵')
  }],

  ['轮转居中，引文含六道全名', () => {
    ok(CENTER && CENTER.name === '轮转', '六道阵核心应为轮转')
    const quote = LIUDAO[0].quote
    for (const n of SIX_NAMES) {
      ok(quote.includes(n), `引文里缺「${n}」`)
    }
  }],

  ['分层与文案齐备', () => {
    assertTiers(TIERS, '六道阵')
    assertAngles(LIUDAO, '六道阵')
    assertCopy({ TITLE, INTRO, ASSEMBLE, ACCENT }, '六道阵')
  }],
]
