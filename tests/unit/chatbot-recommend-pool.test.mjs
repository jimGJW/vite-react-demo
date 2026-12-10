/**
 * 推荐问三池轮换单测（src/components/ChatBot/recommendPool.js）
 * - 每批三类各一条，避免某一类整批不露脸
 * - 一轮之内不重复，整轮走完后自动重开
 * - 池子缺失 / 条目不足时不崩、只返回可用的那几条
 */
import { eq, ok, length } from './harness.mjs'
import { normalizePools, pickBatch, pickFromPools } from '../../src/components/ChatBot/recommendPool.js'

const POOLS = {
  query: ['q1', 'q2', 'q3'],
  action: ['a1', 'a2', 'a3'],
  knowledge: ['k1', 'k2', 'k3'],
}

export default [
  ['每批三类各取一条，文案与 id 同步', () => {
    const batch = pickBatch(POOLS)
    length(batch.texts, 3, '首批应三类各一条')
    length(batch.shown, 3, '已展示累积应为 3')
    eq(new Set(batch.shown).size, 3, '同一批 id 不应重复')
    ok(batch.texts.every((text) => /^[qak]\d$/.test(text)), '文案应来自三池原始条目')
    /* SSR 与 hydrate 各抽一次也必须同款：首批固定取每池第一条，不靠 Math.random */
    eq(JSON.stringify(batch.texts), JSON.stringify(['q1', 'a1', 'k1']), '首批应是确定顺序，SSR/CSR 才不会漂移')
  }],
  ['一轮之内不重复，整轮走完后按池重开', () => {
    let shown = []
    let last = []
    const seen = []
    for (let i = 0; i < 3; i += 1) {
      const batch = pickBatch(POOLS, shown, last)
      seen.push(...batch.last)
      shown = batch.shown
      last = batch.last
    }
    eq(seen.length, 9, '三轮应覆盖 9 条')
    eq(new Set(seen).size, 9, '一轮之内不应重复')
    /* 第 4 批：三池都已走完一轮，shown 重置为本批 ids，仍应给出三条 */
    const next = pickBatch(POOLS, shown, last)
    length(next.texts, 3, '整轮重开后仍应三类各一条')
    eq(JSON.stringify(seen), JSON.stringify([301, 101, 1, 302, 102, 2, 303, 103, 3]),
      '三轮应按池内顺序推进，不能随机跳')
    eq(JSON.stringify(next.texts), JSON.stringify(['q1', 'a1', 'k1']), '重开后应回到每池第一条')
  }],
  ['池子缺失或条目不足时只返回可用条目', () => {
    const normalized = normalizePools({ query: ['只有查数'], action: [] })
    length(normalized.queryList, 1, '查数池应有 1 条')
    length(normalized.actionList, 0, '空池应为空数组')
    const { picked } = pickFromPools(normalized.queryList, normalized.actionList, normalized.issueList, [], [])
    length(picked, 1, '只有一个池有内容时应只返回一条')
    eq(picked[0].text, '只有查数', '返回的应是可用池里的条目')
  }],
]
