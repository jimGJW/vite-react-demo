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
 * 天体与力学 · 交通流与幽灵堵车 —— Nagel-Schreckenberg 元胞模型
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */

import { random, applySeed } from '../../utils/random'

let demoSeed = 736

const traffic = {
  id: 'traffic',
  title: '交通流与幽灵堵车',
  tag: 'Nagel-Schreckenberg 元胞模型',
  desc: '环形路上每辆车只遵守四条规则：尽量加速、看到前车就减速、有概率随机慢一下、然后前进。没有任何「堵车」的规则，但只要密度超过某个值，一圈里就会自己冒出走走停停的波 —— 幽灵堵车就是这么来的。点「制造拥堵」能在车流里插一个急刹，看它怎么长成一整列堵车。',
  bg: '#04060e',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'density', label: '车辆密度', min: 0.08, max: 0.6, step: 0.02, value: 0.24 },
    { key: 'vmax', label: '最高车速', min: 1, max: 8, step: 1, value: 5 },
    { key: 'brake', label: '随机慢化', min: 0, max: 0.6, step: 0.02, value: 0.24 },
  ],
  actions: [
    { key: 'jam', label: '制造拥堵' },
    { key: 'reset', label: '重新布车' },
  ],
  /**
   * 创建 demo 实例：初始化环形元胞的尺寸、车辆数组与速度历史，
   * 返回薄壳契约要求的 { resize, frame, pointer, setParam, action, destroy }。
   *
   * @param {CanvasRenderingContext2D} ctx 画布上下文（薄壳已按 dpr 设好 transform，按 CSS px 绘制）
   * @returns {object} 契约接口对象
   */
  create(ctx) {
    applySeed(demoSeed)
    const MAXN = 340
    const MAXC = 900
    let w = 800
    let h = 360
    let density = 0.24
    let vmax = 5
    let brake = 0.24
    let ncells = MAXC
    let occ = new Int16Array(MAXC)
    let vel = new Int16Array(MAXC)
    let nCars = 0
    let speedHistory = []

    /** 按当前密度重新布车：清空占用与速度数组，均匀撒点并随机初速 */
    const rebuild = () => {
      occ.fill(-1)
      vel.fill(0)
      nCars = 0
      const want = Math.min(MAXN, Math.round(ncells * density))
      for (let k = 0; k < want; k += 1) {
        const p = Math.floor((k * ncells) / want)
        occ[p] = 0
        vel[p] = (random() * (vmax + 1)) | 0
        nCars += 1
      }
      speedHistory = []
    }

    /**
     * 推进一个时间步：依次执行「加速 → 跟车减速 → 随机慢化 → 前进」四条规则，
     * 并把平均车速记入历史（用于绘制堵车波曲线）。
     */
    const stepOnce = () => {
      /* 1) 加速 2) 看前车距离减速 3) 随机慢化 —— 按位置顺序更新，避免同一格撞两次 */
      const order = []
      for (let i = 0; i < ncells; i += 1) if (occ[i] === 0) order.push(i)
      const sum = { v: 0 }
      for (const i of order) {
        let v = Math.min(vmax, vel[i] + 1)
        let gap = 1
        while (gap < ncells && occ[(i + gap) % ncells] !== 0) gap += 1
        v = Math.min(v, gap - 1)
        if (v > 0 && random() < brake) v -= 1
        vel[i] = v
        sum.v += v
      }
      /* 4) 前进：先清空再落位，避免顺序造成偏差 */
      const nxt = new Int16Array(ncells).fill(-1)
      const nv = new Int16Array(ncells)
      for (const i of order) {
        const j = (i + vel[i]) % ncells
        nxt[j] = 0
        nv[j] = vel[i]
      }
      occ = nxt
      vel = nv
      speedHistory.push(nCars ? sum.v / nCars : 0)
      if (speedHistory.length > 240) speedHistory.shift()
    }

    return {
      /** 画布尺寸变化：按新宽度重算元胞数量并重新布车 */
      resize(nw, nh) {
        w = nw
        h = nh
        ncells = Math.max(120, Math.floor(w / 2))
        occ = new Int16Array(ncells)
        vel = new Int16Array(ncells)
        rebuild()
        ctx.fillStyle = '#04060e'
        ctx.fillRect(0, 0, w, h)
      },
      /**
       * 逐帧推进并绘制：跑若干个时间步，画出环路上的车辆（慢车偏红、快车偏青），
       * 并把平均车速曲线画在下方。
       *
       * @param {number} ts 毫秒时间戳（薄壳保证第一个形参是 ts）
       * @param {number} dt 距上一帧的秒数，薄壳已 clamp 到 ≤ 0.05
       */
      frame(ts, dt) {
        const n = Math.max(1, Math.min(6, Math.round(6 * Math.min(dt * 60, 2))))
        for (let i = 0; i < n; i += 1) stepOnce()

        ctx.fillStyle = '#04060e'
        ctx.fillRect(0, 0, w, h)

        /* 环路画成一条横向长带（首尾相接，右端接左端） */
        const y0 = h * 0.3
        const rowH = h * 0.2
        ctx.fillStyle = 'rgba(30, 40, 66, 0.55)'
        ctx.fillRect(0, y0, w, rowH)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, y0 + rowH / 2)
        ctx.lineTo(w, y0 + rowH / 2)
        ctx.stroke()

        const cw = w / ncells
        for (let i = 0; i < ncells; i += 1) {
          if (occ[i] !== 0) continue
          const v = vel[i]
          const t = vmax ? v / vmax : 0
          /* 慢车偏红、快车偏青：堵车波在画面上一眼可辨 */
          ctx.fillStyle = `hsl(${200 - t * 190}, 88%, ${40 + t * 28}%)`
          ctx.fillRect(i * cw, y0 + rowH * 0.22, Math.max(2, cw * 0.92), rowH * 0.56)
        }

        /* 平均速度曲线：堵车一旦形成，整条线会往下掉一个台阶 */
        const gx = 10
        const gy = h * 0.6
        const gwd = w - 20
        const ght = h * 0.3
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'
        ctx.fillRect(gx, gy, gwd, ght)
        ctx.strokeStyle = '#8ee6ff'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        for (let i = 0; i < speedHistory.length; i += 1) {
          const x = gx + (i / 239) * gwd
          const y = gy + ght - (speedHistory[i] / Math.max(1, vmax)) * ght
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        const last = speedHistory.length ? speedHistory[speedHistory.length - 1] : 0
        ctx.fillText(`车 ${nCars}  ·  平均车速 ${last.toFixed(2)} / ${vmax}`, gx + 8, gy + 16)
      },
      // 本 demo 不响应指针交互
      pointer() {},
      // 面板参数变更：改密度需要重新布车，改车速与慢化概率只需即时生效
      setParam(key, v) {
        if (key === 'seed') { demoSeed = v; applySeed(v) }
        if (key === 'density') { density = v; rebuild() }
        if (key === 'vmax') vmax = v
        if (key === 'brake') brake = v
      },
      // 操作按钮：reset 重新布车；jam 随机让一段车急刹，制造局部扰动
      action(key) {
        if (key === 'reset') rebuild()
        if (key === 'jam') {
          /* 随机挑一段连续几辆车一起急刹到底 —— 一个局部扰动就够了 */
          const start = (random() * ncells) | 0
          for (let k = 0; k < 12; k += 1) {
            const i = (start + k) % ncells
            if (occ[i] === 0) vel[i] = 0
          }
        }
      },
      // 无需释放资源
      destroy() {},
    }
  },
}

export default traffic
