/**
 * 阵法穿梭导航 · 数据底座断言（零依赖）
 * 守住 src/components/Honghuang/zhenList.js：二十四阵路由唯一、强调色合法、
 * 分组合法，且数术序列九阵 + 洪荒招牌二阵 + 洪荒名阵十三座恰好对齐。
 * FormationNav、总览页与洪荒战场都依赖本清单，写错会直接让导航漏阵或跳错页。
 * 注意：group 'honghuang' 十三阵为战场专用素材，无独立演武页路由，
 * 总览页将其统一指向 /zhen-war，故须单独校验其档案字段齐备。
 */
import { ZHEN_LIST, ZHEN_SEQUENCE, ZHEN_NOVEL, ZHEN_HONGHUANG } from '../../src/components/Honghuang/zhenList.js'
import { eq, length, ok } from './harness.mjs'

export default [
  ['阵法总数为 24 且路由唯一', () => {
    length(ZHEN_LIST, 24, '阵法总数应为 24')
    const routes = ZHEN_LIST.map((z) => z.to)
    eq(new Set(routes).size, 24, '二十四阵路由有重复')
  }],

  ['每条阵法字段齐备且合法', () => {
    for (const z of ZHEN_LIST) {
      ok(z.to.startsWith('/zhen-'), `路由应以 /zhen- 开头：${z.to}`)
      ok(typeof z.title === 'string' && z.title.length > 0, `${z.to} 缺中文名`)
      ok(typeof z.symbol === 'string' && z.symbol.length > 0, `${z.to} 缺符号`)
      ok(/^#[0-9a-f]{6}$/i.test(z.accent || ''), `${z.to} 强调色非法：${z.accent}`)
      ok(['sequence', 'novel', 'honghuang'].includes(z.group), `${z.to} 分组非法：${z.group}`)
      if (z.group === 'honghuang') {
        ok(typeof z.faction === 'string' && z.faction.length > 0, `${z.to} 名阵缺阵营 faction`)
        for (const f of ['desc', 'origin', 'usage', 'literature']) {
          ok(typeof z[f] === 'string' && z[f].length > 0, `${z.to} 名阵缺档案字段 ${f}`)
        }
        ok(z.attrs && Object.keys(z.attrs).length === 6, `${z.to} 名阵六维表征不齐`)
        ok(typeof z.scale === 'number' && z.scale >= 4, `${z.to} 名阵规模品级应 ≥ 4`)
      }
    }
  }],

  ['数术序列九阵 + 洪荒招牌二阵 + 洪荒名阵十三座', () => {
    length(ZHEN_SEQUENCE, 9, '数术序列应为九阵')
    length(ZHEN_NOVEL, 2, '洪荒招牌应为二阵')
    length(ZHEN_HONGHUANG, 13, '洪荒名阵应为十三座')
    eq(ZHEN_SEQUENCE.length + ZHEN_NOVEL.length + ZHEN_HONGHUANG.length, 24, '三分组之和应为 24')
  }],
]
