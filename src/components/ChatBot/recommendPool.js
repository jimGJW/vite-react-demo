/**
 * recommendPool —— 首屏推荐问「三池轮换」
 * ===============================================================
 * 移植自 hc-apm-mobile-old 的 pickDefaultIssue（YHAAO-30374）：
 * 推荐问分为查数（query）/ 操作（action）/ 知识（knowledge）三类池子，
 * 每批从三类各取一条 —— 一批就能看到三种能力，避免某一类整批不露脸。
 *
 * 三池**各自独立轮换**：某一类自己的条目走完一轮后只让那一类重头开始。
 * 共用一个计数器不行 —— 某类先抽空时另外两类会被连着抽。
 *
 * 选题三级偏好（pickOne）：
 *   ① 没出现过的、且不撞上一批 → ② 该类已轮完，至少别和上一批重复 → ③ 不与本批重复。
 *   第①级必须同时带上「不撞上一批」：整轮走完时 shownIds 清空，那一级退化成
 *   「全部」，会把第②级整个架空 —— 表现就是点「换一批」原地不动。
 *
 * 【为什么不用 Math.random】
 * 这个函数会在 SSR 首屏与浏览器 hydrate 各跑一次。随机源会让两侧选中不同条目，
 * React 只能整体重写引导卡；单测里的固定文案断言也跟着每次漂移。
 * 改成「按池内原始顺序取第一个可用项」后，轮换仍由 shownIds 的差集驱动，
 * 首批永远一致、点「换一批」仍会按池依次前进。
 */

/**
 * 从一个池子里挑一条。
 * @param {Array<{id:number, text:string}>} list 池子
 * @param {Array<number>} base 不可重复的 id 集（已展示累积；整轮重开后为空）
 * @param {Array<number>} lastBatch 上一批展示过的 id
 * @param {Array<number>} taken 本批已选中的 id
 * @returns {object|null} 选中的条目；池子全撞车时返回 null
 */
function pickOne(list, base, lastBatch, taken) {
  const hit = (ids, id) => ids.includes(id)
  const tiers = [
    (item) => !hit(base, item.id) && !hit(lastBatch, item.id) && !hit(taken, item.id),
    (item) => !hit(lastBatch, item.id) && !hit(taken, item.id),
    (item) => !hit(taken, item.id),
  ]
  for (const match of tiers) {
    const left = list.filter(match)
    if (left.length) return left[0]
  }
  return null
}

/**
 * 三池各取一条组成一批。
 * @param {Array<{id:number, text:string}>} queryList 查数类池
 * @param {Array<{id:number, text:string}>} actionList 操作类池
 * @param {Array<{id:number, text:string}>} issueList 知识类池
 * @param {Array<number>} shownIds 已展示过的 id（上一批累积下来的）
 * @param {Array<number>} lastBatchIds 上一批展示过的 id
 * @returns {{picked: Array<{id:number, text:string}>, fullRound: boolean}}
 *   fullRound = 三池都走完一轮，调用方据此用本批 ids 重开累积。
 */
export function pickFromPools(queryList, actionList, issueList, shownIds, lastBatchIds) {
  const pool = [...queryList, ...actionList, ...issueList]
  const fullRound = pool.every((item) => shownIds.includes(item.id))
  const base = fullRound ? [] : shownIds

  const picked = []
  for (const list of [queryList, actionList, issueList]) {
    const item = pickOne(list, base, lastBatchIds, picked.map((p) => p.id))
    if (item) picked.push(item)
  }
  return { picked, fullRound }
}

/**
 * 把调用方传入的三组文案归一化为带稳定 id 的池子。
 * id 按池类型分段（知识 1+、操作 101+、查数 301+），与旧项目一致，
 * 避免不同池之间 id 撞车被轮换去重误判为「已展示过」。
 * @param {{query: string[], action: string[], knowledge: string[]}} pools
 * @returns {{queryList: Array, actionList: Array, issueList: Array}}
 */
export function normalizePools(pools = {}) {
  const toItems = (list, base) =>
    (Array.isArray(list) ? list : [])
      .filter(Boolean)
      .map((text, i) => ({ id: base + i, text: String(text) }))
  return {
    queryList: toItems(pools.query, 301),
    actionList: toItems(pools.action, 101),
    issueList: toItems(pools.knowledge, 1),
  }
}

/**
 * 从三池抽一批：封装 shownIds / lastBatchIds 的状态流转，调用方把返回值整体存进
 * state 即可（texts 用于展示，shown/last 原样传回下一轮 pickBatch）。
 * @param {{query?: string[], action?: string[], knowledge?: string[]}} pools 三池文案
 * @param {number[]} [shown] 已展示 id 累积
 * @param {number[]} [last] 上一批 id
 * @returns {{texts: string[], shown: number[], last: number[]}}
 */
export function pickBatch(pools, shown = [], last = []) {
  const { queryList, actionList, issueList } = normalizePools(pools)
  const { picked, fullRound } = pickFromPools(queryList, actionList, issueList, shown, last)
  const ids = picked.map((item) => item.id)
  return {
    texts: picked.map((item) => item.text),
    shown: fullRound ? ids : [...shown, ...ids],
    last: ids,
  }
}

export default pickFromPools
