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
 * 粒子与渲染 · 萤火虫同步 —— 脉冲耦合振荡器
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */
import { TAU, clamp, rand } from '../../utils/math'
import { random, applySeed } from '../../utils/random'

let demoSeed = 954

const fireflies = {
  id: 'fireflies',
  title: '萤火虫同步',
  tag: '脉冲耦合振荡器',
  desc: '每只萤火虫都是一个自激振荡器，闪光时把附近同伴的相位往前推一点 —— Mirollo–Strogatz 模型。耦合足够强时，一片随机的闪烁会在几秒内自发锁相。右下角那个数字是序参量 |mean(e^{i2πφ})|，1.00 就是完全同步。',
  bg: '#05080d',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'couple', label: '耦合强度', min: 0, max: 0.6, step: 0.02, value: 0.22 },
    { key: 'period', label: '闪烁周期(s)', min: 0.8, max: 6, step: 0.2, value: 2.4 },
  ],
  actions: [
    { key: 'scatter', label: '打乱相位' },
    { key: 'burst', label: '全部点亮' },
  ],
  /**
   * 中文说明：创建「萤火虫同步」演示实例。
   * 内部维护 N 个自激振荡器（位置、速度、相位、辉光），每帧推进相位并在闪光时按距离耦合邻居相位。
   * @param {CanvasRenderingContext2D} ctx - 画布 2D 上下文，由薄壳注入
   * @returns {{resize: Function, frame: Function, pointer: Function, setParam: Function, action: Function, destroy: Function}} 演示契约对象
   */
  create(ctx) {
    applySeed(demoSeed)
    const N = 150
    let w = 800
    let h = 360
    let couple = 0.22
    let period = 2.4
    let radius = 90
    let order = 0
    let bugs = []

    /**
     * 中文说明：随机撒布 N 只萤火虫（位置、速度、相位各随机），并按画布尺寸设定耦合半径。
     * @returns {void}
     */
    const scatter = () => {
      bugs = Array.from({ length: N }, () => ({
        x: rand(20, w - 20),
        y: rand(20, h - 20),
        vx: rand(-14, 14),
        vy: rand(-14, 14),
        phase: random(),
        glow: 0,
      }))
      radius = Math.min(w, h) * 0.28
    }

    return {
      /**
       * 中文说明：画布尺寸变化时更新宽高、重新撒布萤火虫并重铺背景。
       * @param {number} nw - 新画布宽度（像素）
       * @param {number} nh - 新画布高度（像素）
       * @returns {void}
       */
      resize(nw, nh) {
        w = nw
        h = nh
        scatter()
        ctx.fillStyle = '#05080d'
        ctx.fillRect(0, 0, w, h)
      },
      /**
       * 中文说明：绘制一帧 —— 推进每只萤火虫的相位与位置，处理闪光时的相位耦合，
       * 再画辉光与本体，最后计算并展示同步度序参量。
       * @param {number} ts - requestAnimationFrame 时间戳（毫秒）
       * @param {number} dt - 距上一帧的间隔（毫秒），用于推进相位与衰减辉光
       * @returns {void}
       */
      frame(ts, dt) {
        ctx.fillStyle = 'rgba(5, 8, 13, 0.28)'
        ctx.fillRect(0, 0, w, h)

        /* 相位推进 + 闪光时按距离把邻居相位往前推（脉冲耦合） */
        for (const b of bugs) {
          b.phase += dt / period
          b.glow = Math.max(0, b.glow - dt * 2.6)
          b.x += b.vx * dt
          b.y += b.vy * dt
          if (b.x < 12 || b.x > w - 12) b.vx *= -1
          if (b.y < 12 || b.y > h - 12) b.vy *= -1
          b.x = clamp(b.x, 12, w - 12)
          b.y = clamp(b.y, 12, h - 12)
        }
        for (const b of bugs) {
          if (b.phase < 1) continue
          b.phase -= 1
          b.glow = 1
          for (const o of bugs) {
            if (o === b || o.phase >= 1) continue
            const d = Math.hypot(o.x - b.x, o.y - b.y)
            if (d > radius) continue
            o.phase = Math.min(1, o.phase + couple * (1 - d / radius))
          }
        }

        let sx = 0
        let sy = 0
        for (const b of bugs) {
          sx += Math.cos(b.phase * TAU)
          sy += Math.sin(b.phase * TAU)
          if (b.glow > 0.02) {
            const r = 3 + b.glow * 5
            const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 5)
            g.addColorStop(0, `rgba(253, 230, 138, ${0.85 * b.glow})`)
            g.addColorStop(1, 'rgba(253, 230, 138, 0)')
            ctx.fillStyle = g
            ctx.beginPath()
            ctx.arc(b.x, b.y, r * 5, 0, TAU)
            ctx.fill()
          }
          ctx.fillStyle = `rgba(250, 250, 210, ${0.34 + b.glow * 0.66})`
          ctx.beginPath()
          ctx.arc(b.x, b.y, 1.8 + b.glow * 1.6, 0, TAU)
          ctx.fill()
        }
        order = Math.hypot(sx / N, sy / N)

        /* 序参量：0 = 各闪各的，1 = 完全同步 */
        ctx.font = '600 13px -apple-system, "SF Mono", monospace'
        ctx.textAlign = 'right'
        ctx.textBaseline = 'bottom'
        ctx.fillStyle = 'rgba(190, 210, 235, 0.75)'
        ctx.fillText(`同步度 ${order.toFixed(2)}`, w - 14, h - 26)
        ctx.fillStyle = 'rgba(148, 163, 184, 0.25)'
        ctx.fillRect(w - 154, h - 18, 140, 5)
        ctx.fillStyle = order > 0.85 ? '#4ade80' : order > 0.45 ? '#fbbf24' : '#f87171'
        ctx.fillRect(w - 154, h - 18, 140 * order, 5)
        ctx.textAlign = 'left'
        ctx.textBaseline = 'alphabetic'
      },
      // 占位：本演示不响应指针交互
      pointer() {},
      // 设置耦合强度与闪烁周期
      setParam(k, v) {
        if (k === 'seed') { demoSeed = v; applySeed(v) }
        if (k === 'couple') couple = v
        if (k === 'period') period = v
      },
      // 「打乱相位」重掷所有相位；「全部点亮」让所有个体立刻闪光
      action(key) {
        if (key === 'scatter') for (const b of bugs) b.phase = random()
        if (key === 'burst') for (const b of bugs) { b.phase = 1; b.glow = 1 }
      },
      // 占位：没有需要释放的资源
      destroy() {},
    }
  },
}

export default fireflies
