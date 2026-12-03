/**
 * data/legacy/seed.js · 脱敏内容层的确定性取数器
 * ===============================================================
 * 为什么单独成文件：多个存量项目的内容层都要「同种子同结果」，
 * 否则页面刷新后数据跳变，回归对比就没意义了。
 *
 * 约束：
 *   - 纯函数，无副作用，不调用 Date.now 与 Math.random（ESLint 也禁这两个）；
 *   - 不引入外部依赖；
 *   - 只产出通用示例值，不含任何真实标识。
 */

/**
 * mulberry32：32 位整数哈希型 PRNG，种子相同则序列完全相同。
 * @param {number} seed 种子
 * @returns {() => number} 返回 [0,1) 浮点数的取数器
 */
export function rng(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * 从数组里确定性取值。
 * @param {Array} pool 候选池
 * @param {() => number} r 取数器
 * @returns {*} 命中的元素
 */
export function pick(pool, r) {
  return pool[Math.floor(r() * pool.length) % pool.length]
}

/**
 * 生成形如 2026-03-14 的日期字符串。
 * @param {() => number} r 取数器
 * @param {number} y 年份
 * @returns {string} 日期
 */
export function dayOf(r, y) {
  const m = 1 + Math.floor(r() * 12)
  const d = 1 + Math.floor(r() * 28)
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
