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
 * 几何与图案 · 莫尔条纹 —— 两组细密光栅叠加
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */
import { TAU } from '../../utils/math'

const moire = {
  id: 'moire',
  title: '莫尔条纹',
  tag: '两组细密光栅叠加',
  desc: '两组很密的同心圆（或平行线）稍微错开一点点，就会看到一层尺度大得多的宽条纹 —— 这就是莫尔条纹。它的周期放大了两个光栅的「差频」，所以两套精密栅格之间哪怕只有千分之几的误差，也会被放大成肉眼可见的花纹。精密测量和防伪印刷用的都是这个原理。',
  bg: '#03050e',
  params: [
    { key: 'layers', label: '层数', min: 2, max: 5, step: 1, value: 3 },
    { key: 'spacing', label: '栅距', min: 3, max: 22, step: 0.5, value: 7 },
    { key: 'speed', label: '错开速度', min: 0, max: 1.2, step: 0.02, value: 0.22 },
    { key: 'kind', label: '图案(0圆1线)', min: 0, max: 1, step: 1, value: 0 },
  ],
  actions: [
    { key: 'spin', label: '换个错开量' },
    { key: 'swap', label: '圆↔直线' },
  ],
  /**
   * 创建 demo 实例：初始化层数、栅距与错开速度等可变参数，
   * 返回薄壳契约要求的 { resize, frame, pointer, setParam, action, destroy }。
   *
   * @param {CanvasRenderingContext2D} ctx 画布上下文（薄壳已按 dpr 设好 transform，按 CSS px 绘制）
   * @returns {object} 契约接口对象
   */
  create(ctx) {
    let w = 800
    let h = 360
    let layers = 3
    let spacing = 7
    let speed = 0.22
    let kind = 0
    let t = 0

    return {
      /** 画布尺寸变化：只记录新宽高并清屏，图案本身与尺寸无关 */
      resize(nw, nh) {
        w = nw
        h = nh
        ctx.fillStyle = '#03050e'
        ctx.fillRect(0, 0, w, h)
      },
      /**
       * 逐帧绘制：按层数叠画多组光栅，每层只差极小的角度与偏移，
       * 两组光栅的差频被放大成肉眼可见的莫尔宽条纹。
       *
       * @param {number} ts 毫秒时间戳（薄壳保证第一个形参是 ts）
       * @param {number} dt 距上一帧的秒数，薄壳已 clamp 到 ≤ 0.05
       */
      frame(ts, dt) {
        t += dt * speed
        ctx.fillStyle = '#03050e'
        ctx.fillRect(0, 0, w, h)

        const cx = w / 2
        const cy = h / 2
        const reach = Math.hypot(w, h) * 0.55
        ctx.lineWidth = 1.4
        for (let L = 0; L < layers; L += 1) {
          /* 每层只差一点点角度与偏移；差频就是莫尔条纹的周期 */
          const rot = L * 0.026 + t * 0.02 * (L % 2 ? 1 : -1)
          const shift = Math.sin(t + L) * spacing * 1.6
          ctx.save()
          ctx.translate(cx + shift * Math.cos(rot), cy + shift * Math.sin(rot))
          ctx.rotate(rot)
          ctx.strokeStyle = `hsla(${190 + L * 40}, 88%, 62%, 0.5)`
          ctx.beginPath()
          if (kind) {
            for (let x = -reach; x <= reach; x += spacing) {
              ctx.moveTo(x, -reach)
              ctx.lineTo(x, reach)
            }
          } else {
            for (let r = spacing; r <= reach; r += spacing) {
              ctx.moveTo(r, 0)
              ctx.arc(0, 0, r, 0, TAU)
            }
          }
          ctx.stroke()
          ctx.restore()
        }
      },
      // 本 demo 不响应指针交互
      pointer() {},
      /** 设置面板参数：层数、栅距、错开速度与图案类型 */
      setParam(key, v) {
        if (key === 'layers') layers = v
        if (key === 'spacing') spacing = v
        if (key === 'speed') speed = v
        if (key === 'kind') kind = v
      },
      // 操作按钮：spin 换错开量，swap 在同心圆与平行线之间切换
      action(key) {
        if (key === 'spin') t += 37
        if (key === 'swap') kind = kind ? 0 : 1
      },
      // 无需释放资源
      destroy() {},
    }
  },
}

export default moire
