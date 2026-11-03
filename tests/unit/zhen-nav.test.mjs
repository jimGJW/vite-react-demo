/**
 * 阵法穿梭导航 · 数据底座断言（零依赖）
 * 守住 src/components/Honghuang/zhenList.js：十一阵路由唯一、强调色合法、
 * 分组合法，且数术序列九阵 + 洪荒招牌二阵恰好对齐。
 * FormationNav 与总览页都依赖本清单，写错会直接让导航漏阵或跳错页。
 */
import { ZHEN_LIST, ZHEN_SEQUENCE, ZHEN_NOVEL } from '../../src/components/Honghuang/zhenList.js'
import { eq, length, ok } from './harness.mjs'

export default [
  ['阵法总数为 11 且路由唯一', () => {
    length(ZHEN_LIST, 11, '阵法总数应为 11')
    const routes = ZHEN_LIST.map((z) => z.to)
    eq(new Set(routes).size, 11, '十一阵路由有重复')
  }],

  ['每条阵法字段齐备且合法', () => {
    for (const z of ZHEN_LIST) {
      ok(z.to.startsWith('/zhen-'), `路由应以 /zhen- 开头：${z.to}`)
      ok(typeof z.title === 'string' && z.title.length > 0, `${z.to} 缺中文名`)
      ok(typeof z.symbol === 'string' && z.symbol.length > 0, `${z.to} 缺符号`)
      ok(/^#[0-9a-f]{6}$/i.test(z.accent || ''), `${z.to} 强调色非法：${z.accent}`)
      ok(z.group === 'sequence' || z.group === 'novel', `${z.to} 分组非法：${z.group}`)
    }
  }],

  ['数术序列九阵 + 洪荒招牌二阵', () => {
    length(ZHEN_SEQUENCE, 9, '数术序列应为九阵')
    length(ZHEN_NOVEL, 2, '洪荒招牌应为二阵')
    eq(ZHEN_SEQUENCE.length + ZHEN_NOVEL.length, 11, '两分组之和应为 11')
  }],
]
