/**
 * 数术阵法 · 数据底座共用断言工具（零依赖）
 *
 * 六个新阵（一元 / 两仪 / 三才 / 四象 / 六道 / 七星）与既有五行、八卦、九宫
 * 共用同一套「诚实分层」约定：每条阵位都必须同时给出可核原文、通行之说与
 * 阵法取用三档，外加颜色、facts 短标签与连接关系。字段一旦缺一，页面上
 * 「可核 / 通行 / 演绎」的徽标就与内容对不上号，所以统一收敛到本文件断言。
 */
import { deepEq, eq, length, ok } from './harness.mjs'

/**
 * 断言阵位条目：数量、key 唯一、字段齐备。
 * @param {Array<object>} items 阵位数组
 * @param {number} count 期望数量
 * @param {string} label 阵名（用于报错信息）
 */
export function assertItems(items, count, label) {
  length(items, count, `${label} 阵位数`)
  const keys = new Set(items.map((it) => it.key))
  eq(keys.size, count, `${label} 阵位 key 不唯一`)
  for (const it of items) {
    ok(typeof it.name === 'string' && it.name.length > 0, `${label}.${it.key} 缺 name`)
    ok(typeof it.sub === 'string' && it.sub.length > 0, `${label}.${it.key} 缺 sub`)
    ok(/^#[0-9a-f]{6}$/i.test(it.color || ''), `${label}.${it.key} 颜色不是 #rrggbb：${it.color}`)
    ok(Array.isArray(it.facts) && it.facts.length > 0, `${label}.${it.key} 缺 facts 短标签`)
    ok(typeof it.origin === 'string' && it.origin.length > 0, `${label}.${it.key} 缺出处`)
    ok(typeof it.quote === 'string' && it.quote.length > 0, `${label}.${it.key} 缺原文引文`)
    ok(typeof it.common === 'string' && it.common.length > 0, `${label}.${it.key} 缺通行之说`)
    ok(typeof it.lore === 'string' && it.lore.length > 0, `${label}.${it.key} 缺阵法取用`)
  }
}

/**
 * 断言诚实分层徽标恰为「可核 / 通行 / 演绎」三档且档位序号递增。
 * @param {Array<{label: string, tier: number}>} tiers 分层徽标
 * @param {string} label 阵名
 */
export function assertTiers(tiers, label) {
  length(tiers, 3, `${label} 诚实分层应恰为三档`)
  deepEq(tiers.map((t) => t.tier), [1, 2, 3], `${label} 分层档位序号不是 1/2/3`)
  for (const t of tiers) {
    ok(typeof t.label === 'string' && t.label.length > 0, `${label} 有一条分层徽标没有文案`)
  }
}

/**
 * 断言连线两端都存在于阵位中，且线型合法。
 * @param {Array<{from: string, to: string, kind?: string}>} edges 连线
 * @param {Array<object>} items 阵位数组
 * @param {string} label 阵名
 */
export function assertEdges(edges, items, label) {
  const keys = new Set(items.map((it) => it.key))
  for (const e of edges) {
    ok(keys.has(e.from), `${label} 连线起点 ${e.from} 不是阵位`)
    ok(keys.has(e.to), `${label} 连线终点 ${e.to} 不是阵位`)
    ok(e.kind === 'solid' || e.kind === 'dash', `${label} 连线线型非法：${e.kind}`)
  }
}

/**
 * 断言阵位角度合法：0–360 内、互不重合；一元阵允许用 pos 定点而不设角度。
 * @param {Array<object>} items 阵位数组
 * @param {string} label 阵名
 */
export function assertAngles(items, label) {
  const withAngle = items.filter((it) => typeof it.angle === 'number')
  for (const it of withAngle) {
    ok(it.angle >= 0 && it.angle < 360, `${label}.${it.key} 角度越界：${it.angle}`)
  }
  const seen = new Set(withAngle.map((it) => it.angle))
  eq(seen.size, withAngle.length, `${label} 有阵位角度重合`)
  for (const it of items) {
    if (it.pos) {
      ok(it.pos.x >= 0 && it.pos.x <= 100 && it.pos.y >= 0 && it.pos.y <= 100,
        `${label}.${it.key} pos 越界：${JSON.stringify(it.pos)}`)
    }
  }
}

/**
 * 断言阵名 / 导语 / 齐聚演出名 / 强调色齐备。
 * @param {object} mod 阵数据模块导出的文案集合
 * @param {string} label 阵名
 */
export function assertCopy(mod, label) {
  ok(typeof mod.TITLE === 'string' && mod.TITLE.length > 0, `${label} 缺阵名`)
  ok(typeof mod.INTRO === 'string' && mod.INTRO.length > 0, `${label} 缺导语`)
  ok(typeof mod.ASSEMBLE === 'string' && mod.ASSEMBLE.length > 0, `${label} 缺齐聚演出名`)
  ok(/^#[0-9a-f]{6}$/i.test(mod.ACCENT || ''), `${label} 强调色非法：${mod.ACCENT}`)
}
