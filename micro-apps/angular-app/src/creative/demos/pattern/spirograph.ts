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
 * 几何与图案 · 万花尺 —— 内摆线 / 外摆线
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */
import { TAU, clamp } from '../../utils/math'
import { random, applySeed } from '../../utils/random'

let demoSeed = 1088

const spirograph = {
  id: 'spirograph',
  title: '万花尺',
  tag: '内摆线 / 外摆线',
  desc: '小齿轮在大齿轮内圈（或外圈）滚动时，齿轮上某个孔画出的轨迹就是这些曲线。参数只有三个整数：大轮半径 R、小轮半径 r、笔孔偏心率 d。r 与 R 的比值决定了花瓣数，而 d 决定花瓣是胖是瘦 —— 三个数字就能生成一整个图案库。',
  bg: '#04060c',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'big', label: '大轮 R', min: 12, max: 60, step: 1, value: 31 },
    { key: 'small', label: '小轮 r', min: 3, max: 30, step: 1, value: 11 },
    { key: 'offset', label: '笔孔 d', min: 0.1, max: 1, step: 0.02, value: 0.62 },
    { key: 'speed', label: '落笔速度', min: 0.1, max: 4, step: 0.1, value: 1.4 },
  ],
  actions: [
    { key: 'again', label: '换参数' },
    { key: 'outer', label: '内摆↔外摆' },
  ],
  /**
   * 创建万花尺演示实例：初始化内外摆参数与进度状态，返回薄壳约定的生命周期方法。
   * @param {CanvasRenderingContext2D} ctx 画布 2D 上下文
   * @returns {{resize:Function, frame:Function, pointer:Function, setParam:Function, action:Function, destroy:Function}} 生命周期方法集合
   */
  create(ctx) {
    applySeed(demoSeed)
    let w = 800
    let h = 360
    let big = 31
    let small = 11
    let offset = 0.62
    let speed = 1.4
    let t = 0
    let outer = false
    let hold = 0
    let hue = 0

    /* 一圈走完的 θ 上限：两轮齿数的最小公倍数决定闭合点 */
    const period = () => {
      // 递归求最大公约数（决定曲线闭合所需的最小周期）
      const g = (a, b) => (b ? g(b, a % b) : a)
      const rr = Math.max(1, Math.round(small))
      return (TAU * rr) / g(Math.max(1, Math.round(big)), rr)
    }

    /**
     * 清空画布：铺满背景色。
     * @returns {void}
     */
    const clear = () => {
      ctx.fillStyle = '#04060c'
      ctx.fillRect(0, 0, w, h)
    }

    /**
     * 求笔孔在参数 th 处的坐标（内摆线/外摆线由 outer 开关切换）。
     * @param {number} th 旋转角（弧度）
     * @returns {number[]} [x, y] 未做缩放的曲线坐标
     */
    const at = (th) => {
      const R = big
      const r = small
      const d = r * offset
      const k = outer ? R / r + 1 : R / r - 1
      /* 外摆线：圆心在 (R+r)cosθ；内摆线：圆心在 (R−r)cosθ */
      const base = outer ? R + r : R - r
      const x = base * Math.cos(th) - d * Math.cos(k * th)
      const y = base * Math.sin(th) - d * Math.sin(k * th)
      return [x, y]
    }

    return {
      /**
       * 画布尺寸变化：更新宽高并清空画布。
       * @param {number} nw 新画布宽度
       * @param {number} nh 新画布高度
       * @returns {void}
       */
      resize(nw, nh) {
        w = nw
        h = nh
        clear()
      },
      /**
       * 每帧沿曲线推进并逐段描边；画完一圈后停顿片刻再随机换色重画。
       * @param {number} ts 帧时间戳（毫秒，本演示未用）
       * @param {number} dt 距上一帧的时间间隔（秒）
       * @returns {void}
       */
      frame(ts, dt) {
        if (hold > 0) {
          hold -= dt
          if (hold <= 0) { clear(); t = 0; hue = random() * 360 }
          return
        }
        const total = period()
        const steps = Math.round(240 * speed * clamp(dt * 60, 0.4, 2))
        const S = Math.min(w, h) * 0.42 / (big + small)
        const cx = w / 2
        const cy = h / 2
        let prev = at(t)
        ctx.lineWidth = 1
        ctx.lineCap = 'round'
        for (let i = 0; i < steps; i += 1) {
          t += total / 1600
          if (t > total) { hold = 1.2; break }
          const cur2 = at(t)
          /* 色相随 θ 推进，闭合处与起始处颜色自然接上 */
          ctx.strokeStyle = `hsla(${(hue + (t / total) * 300) % 360}, 86%, 64%, 0.8)`
          ctx.beginPath()
          ctx.moveTo(cx + prev[0] * S, cy + prev[1] * S)
          ctx.lineTo(cx + cur2[0] * S, cy + cur2[1] * S)
          ctx.stroke()
          prev = cur2
        }
      },
      // 本演示无指针交互
      pointer() {},
      /**
       * 参数热更新：改小轮半径时保证其严格小于大轮，随后清屏重画。
       * @param {string} key 参数名（big / small / offset / speed）
       * @param {number} v 参数值
       * @returns {void}
       */
      setParam(key, v) {
        if (key === 'seed') { demoSeed = v; applySeed(v) }
        if (key === 'big') big = v
        if (key === 'small') { small = v; if (small >= big) small = big - 1 }
        if (key === 'offset') offset = v
        if (key === 'speed') speed = v
        clear()
        t = 0
        hold = 0
      },
      /**
       * 动作按钮：again 随机换一组参数，outer 在内摆线与外摆线之间切换。
       * @param {string} key 动作名
       * @returns {void}
       */
      action(key) {
        if (key === 'again') {
          big = 12 + ((random() * 49) | 0)
          small = 3 + ((random() * Math.min(28, big - 3)) | 0)
          hue = random() * 360
          clear()
          t = 0
          hold = 0
        }
        if (key === 'outer') { outer = !outer; clear(); t = 0; hold = 0 }
      },
      // 无需清理资源
      destroy() {},
    }
  },
}

export default spirograph
