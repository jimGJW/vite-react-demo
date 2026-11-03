/**
 * 八卦阵 · 数据底座单测（零依赖）
 *
 * 八卦阵与「九宫八卦阵」是两件事：本阵突出八卦本身，所以卦符 Unicode 序、
 * 三爻（自下而上，1 为阳爻）、后天方位三者必须同时正确 —— 错一个，
 * 盘面上那个卦形画出来就是错的，而肉眼对着卦符很难看出差别。
 * 「说卦」原文则是阵名「八卦阵」三个字的出处，也一并钉住。
 */
import { deepEq, eq, length, ok } from './harness.mjs'
import {
  BAGUA,
  BAGUA_COUNT,
  BAGUA_ORDER,
  GUA_BY_KEY,
  GUA_RING,
  GUA_DIR,
  GUA_COLOR,
  LINES_YAO,
  DIR_ANGLE,
  TAIJI,
  guaCuo,
  guaZong,
} from '../../src/components/Honghuang/bagua-data.js'

export default [
  ['八卦恰为八纯卦', () => {
    eq(BAGUA_COUNT, 8, '八卦应为 8 位')
    length(BAGUA, 8, '八卦数组长度')
    eq(new Set(BAGUA.map((g) => g.key)).size, 8, '卦名不唯一')
    deepEq(BAGUA.map((g) => g.key), BAGUA_ORDER, '八卦次序应合 Unicode 卦符序')
  }],

  ['卦符与三爻正确（自下而上，1 为阳爻）', () => {
    for (const g of BAGUA) {
      eq(g.symbol, String.fromCodePoint(0x2630 + BAGUA_ORDER.indexOf(g.key)), `${g.key} 的卦符不对`)
      eq(g.lines, LINES_YAO[g.key], `${g.key} 三爻应为 ${LINES_YAO[g.key]}`)
      ok(/^[01]{3}$/.test(g.lines), `${g.key} 三爻必须是三位 0/1`)
    }
    eq(new Set(BAGUA.map((g) => g.lines)).size, 8, '三爻不应重复')
  }],

  ['后天方位依《说卦》：震东、坎北、离南、兑西，四维各居其隅', () => {
    for (const g of BAGUA) {
      eq(g.direction, GUA_DIR[g.key], `${g.key} 卦位不是${GUA_DIR[g.key]}`)
    }
    eq(GUA_BY_KEY.震.direction, '东')
    eq(GUA_BY_KEY.坎.direction, '北')
    eq(GUA_BY_KEY.离.direction, '南')
    eq(GUA_BY_KEY.兑.direction, '西')
    eq(GUA_BY_KEY.乾.direction, '西北')
    eq(GUA_BY_KEY.坤.direction, '西南')
    eq(GUA_BY_KEY.艮.direction, '东北')
    eq(GUA_BY_KEY.巽.direction, '东南')
  }],

  ['环布角度与方位一一对应且互不重合', () => {
    length(GUA_RING, 8, '环布应为 8 位')
    const angles = GUA_RING.map((g) => g.angle)
    eq(new Set(angles).size, 8, '卦位角度重合')
    for (const g of GUA_RING) {
      eq(g.angle, DIR_ANGLE[g.direction], `${g.key} 的环布角度与方位不符`)
    }
  }],

  ['每卦有鲜明且互不相同的配色（用于阵盘/全图区分）', () => {
    const hex = /^#[0-9a-fA-F]{6}$/
    const colors = BAGUA.map((g) => g.color)
    eq(colors.length, 8, '应有 8 个卦色')
    ok(colors.every((c) => hex.test(c)), '每卦色必须是合法 #RRGGBB')
    eq(new Set(colors).size, 8, '八卦配色必须两两不同以便区分')
    for (const g of BAGUA) {
      eq(g.color, GUA_COLOR[g.key], `${g.key} 卦色应与 GUA_COLOR 一致`)
    }
  }],

  ['中宫为太极（无卦居中），八卦各配其象', () => {
    ok(TAIJI && TAIJI.symbol === '☯', '中宫应为太极')
    eq(TAIJI.direction, '中', '太极方位应为中')
    for (const g of BAGUA) {
      for (const f of ['virtue', 'image', 'family', 'body', 'animal']) {
        ok(g[f] && String(g[f]).length > 0, `${g.key} 缺 ${f}`)
      }
      ok(g.origin && g.quote && g.lore, `${g.key} 的三档诚实分层不全`)
      ok(g.quote.includes('《周易·说卦》') || g.origin.includes('说卦'), `${g.key} 出处未标明《说卦》`)
    }
  }],

  ['错卦（六爻全反）正确且互逆', () => {
    const pairs = [['乾', '坤'], ['兑', '艮'], ['离', '坎'], ['震', '巽']]
    for (const [a, b] of pairs) {
      eq(guaCuo(a), b, `${a} 错卦应为 ${b}`)
      eq(guaCuo(b), a, `${b} 错卦应为 ${a}`)
    }
    // 错卦结果必为合法卦名
    for (const g of BAGUA) {
      ok(GUA_BY_KEY[guaCuo(g.key)] !== undefined, `${g.key} 错卦越界`)
    }
  }],

  ['综卦（上下倒置）正确，部分纯卦为自身', () => {
    eq(guaZong('乾'), '乾', '乾 综自身')
    eq(guaZong('坤'), '坤', '坤 综自身')
    eq(guaZong('离'), '离', '离 综自身')
    eq(guaZong('坎'), '坎', '坎 综自身')
    eq(guaZong('兑'), '巽', '兑 综巽')
    eq(guaZong('巽'), '兑', '巽 综兑')
    eq(guaZong('震'), '艮', '震 综艮')
    eq(guaZong('艮'), '震', '艮 综震')
    for (const g of BAGUA) {
      ok(GUA_BY_KEY[guaZong(g.key)] !== undefined, `${g.key} 综卦越界`)
    }
  }],
]
