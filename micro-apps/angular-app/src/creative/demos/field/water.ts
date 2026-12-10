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
 * 场与流体 · 水波方程 —— 二维波动方程数值解
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */
import { clamp, rand } from '../../utils/math'
import { applySeed } from '../../utils/random'

let demoSeed = 548

const water = {
  id: 'water',
  title: '水波方程',
  tag: '二维波动方程数值解',
  desc: '两个高度场交替当「当前 / 上一帧」，用 h[n+1] = (邻域和)/2 - h[n-1] 迭代 —— 这就是离散化的二维波动方程。点一下加一个波源，波会真的反射、干涉、衰减。',
  bg: '#04060f',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'damp', label: '阻尼', min: 0.9, max: 0.999, step: 0.001, value: 0.986 },
    { key: 'drop', label: '落点强度', min: 40, max: 400, step: 10, value: 180 },
  ],
  actions: [
    { key: 'rain', label: '随便下点雨' },
    { key: 'calm', label: '静下来' },
  ],
  /**
   * 构建水波方程 demo 实例：初始化缓冲、参数与离屏画布，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    applySeed(demoSeed)
    /* 半分辨率网格：一半的像素，四分之一的计算量，放大后反而更柔和 */
    const RES = 2
    let w = 800
    let h = 360
    let gw = 0
    let gh = 0
    let cur = null
    let prev = null
    let damp = 0.986
    let drop = 180
    let off = null
    let offCtx = null
    let img = null

    /** 分配半分辨率高度场缓冲与离屏画布/图像数据 */
    const alloc = () => {
      gw = Math.floor(w / RES)
      gh = Math.floor(h / RES)
      cur = new Float32Array(gw * gh)
      prev = new Float32Array(gw * gh)
      off.width = gw
      off.height = gh
      offCtx = off.getContext('2d')
      img = offCtx.createImageData(gw, gh)
    }

    /** 在以 (gx,gy) 为圆心、半径 r 的圆形区域里压下一个凹陷波源 */
    const splash = (gx, gy, amp, r) => {
      for (let y = -r; y <= r; y += 1) {
        for (let x = -r; x <= r; x += 1) {
          const xx = gx + x
          const yy = gy + y
          if (xx < 1 || yy < 1 || xx >= gw - 1 || yy >= gh - 1) continue
          const d = Math.hypot(x, y)
          if (d > r) continue
          cur[yy * gw + xx] -= amp * (1 - d / r)
        }
      }
    }

    return {
      /** 画布尺寸变化：确保离屏画布存在并重建高度场 */
      resize(nw, nh) {
        w = nw
        h = nh
        if (!off) off = document.createElement('canvas')
        alloc()
        ctx.fillStyle = '#04060f'
        ctx.fillRect(0, 0, w, h)
        ctx.imageSmoothingEnabled = true
      },
      /** 每帧按波动方程迭代一步并据横向斜率着色渲染 */
      frame() {
        /* 波在边上反射而不是被吸收 —— 角落会出现漂亮的干涉条纹 */
        for (let y = 1; y < gh - 1; y += 1) {
          const row = y * gw
          for (let x = 1; x < gw - 1; x += 1) {
            const i = row + x
            const v = (cur[i - 1] + cur[i + 1] + cur[i - gw] + cur[i + gw]) * 0.5 - prev[i]
            prev[i] = v * damp
          }
        }
        const tmp = cur
        cur = prev
        prev = tmp

        const d = img.data
        for (let y = 1; y < gh - 1; y += 1) {
          const row = y * gw
          for (let x = 1; x < gw - 1; x += 1) {
            const i = row + x
            const v = cur[i]
            /* 用横向斜率当高光：波面朝向光源时才亮，看上去有水感 */
            const slope = cur[i + 1] - cur[i - 1]
            const lit = clamp(Math.abs(slope) * 0.09, 0, 1)
            const t = clamp(v * 0.012 + 0.5, 0, 1)
            const o = i * 4
            d[o] = clamp(12 + t * 40 + lit * 210, 0, 255)
            d[o + 1] = clamp(34 + t * 96 + lit * 225, 0, 255)
            d[o + 2] = clamp(74 + t * 150 + lit * 240, 0, 255)
            d[o + 3] = 255
          }
        }
        offCtx.putImageData(img, 0, 0)
        ctx.drawImage(off, 0, 0, w, h)
      },
      /** 指针交互：在点击或移动处投下一个波源 */
      pointer(kind, x, y) {
        if (kind === 'down' || kind === 'move') splash(Math.round(x / RES), Math.round(y / RES), drop, 4)
      },
      /** 更新运行参数：阻尼与落点强度 */
      setParam(k, v) {
        if (k === 'seed') { demoSeed = v; applySeed(v) }
        if (k === 'damp') damp = v
        if (k === 'drop') drop = v
      },
      /** 执行动作：rain 随机下点雨，calm 平息水面 */
      action(key) {
        if (key === 'rain') {
          for (let i = 0; i < 14; i += 1) {
            splash(Math.round(rand(2, gw - 3)), Math.round(rand(2, gh - 3)), drop, 3)
          }
        }
        if (key === 'calm') {
          cur.fill(0)
          prev.fill(0)
        }
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default water
