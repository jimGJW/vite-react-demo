/**
 * ⚠️ 自动生成，请勿手改。
 *
 * 源目录：src/creative/
 * 生成器：scripts/sync-creative-demos.mjs
 *
 * 改 demo 逻辑请改源目录里的文件，然后跑 `npm run sync:demos`。
 */
/* eslint-disable */
/**
 * 种子化随机源 —— 让「重开」能复现同一画面。
 *
 * 为什么不能直接用 Math.random
 * ----------------------------
 * 88 个 demo 里有 57 个靠随机数决定初始布局（粒子位置、元胞初态、天体分布…）。
 * Math.random 没有重置入口，薄壳的「重开」只是重建实例，于是每次重开画面都不同：
 * 想复现某次好看的初始条件只能碰运气，也没法把参数调好后稳定对照。
 *
 * 用法（每个 demo 的固定套路）
 * ---------------------------
 *   import { random, applySeed } from '../../utils/random'
 *
 *   let demoSeed = 1234            // 模块级：切换 demo 再切回来也记得住
 *
 *   create(ctx) {
 *     applySeed(demoSeed)            // 每次重建实例都从同一起点开始 → 画面可复现
 *     ...
 *     setParam(key, v) {
 *       if (key === 'seed') { demoSeed = v; applySeed(v) }   // 拖滑块 = 换一组初始条件
 *       ...
 *     }
 *   }
 *
 * 薄壳只做一件事：遍历 demo.params 调 setParam(key, value) 灌默认值。
 * 所以 seed 作为普通参数声明即可接入，React / Vue / Angular 三份薄壳零改动。
 *
 * 实现：mulberry32 —— 32 位状态、周期 2^32、单帧内几千次调用足够均匀。
 * 不用 Math.random 做种子派生，否则默认画面又会每次不同。
 */

/** 用种子造一个 [0, 1) 序列生成器；同种子必然得到同序列 */
const makeRng = (seed) => {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let currentSeed = 1
let rng = makeRng(currentSeed)

/** 切到指定种子并重置序列起点（demo 的 create / setParam('seed') 调） */
export const applySeed = (seed) => {
  currentSeed = Number(seed) >>> 0
  rng = makeRng(currentSeed)
}

/** [0, 1) 随机数 —— 直接替代 demo 里的 Math.random() */
export const random = () => rng()

/** [a, b) 随机数 —— utils/math.js 的 rand 转调这里，间接覆盖其余 demo */
export const randomBetween = (a, b) => a + rng() * (b - a)
