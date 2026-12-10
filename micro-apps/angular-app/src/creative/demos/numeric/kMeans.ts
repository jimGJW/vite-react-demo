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
 * 数值与优化 · K 均值聚类 —— 迭代分配 + 均值更新
 *
 * 契约（三端薄壳唯一依赖的东西）：
 *   create(ctx) → { resize, frame, pointer, setParam, action, destroy }
 * 写法上的四条硬约定见 `src/creative/README.md`；分组归属见 `src/creative/groups.js`。
 */
import { clamp, rand } from '../../utils/math'
import { makeFieldBuffer } from '../../utils/canvas'
import { hsl2rgb, makeRgbLut } from '../../utils/color'
import { random, applySeed } from '../../utils/random'

let demoSeed = 685

const kMeans = {
  id: 'k-means',
  title: 'K 均值聚类',
  tag: '迭代分配 + 均值更新',
  desc: '把点染成离它最近的那个质心的颜色，再把每个质心挪到它名下所有点的平均位置 —— 重复这两步，区域会自己「长」成一块块拼图。它不保证找到全局最优，只保证每一步都不会变差，所以最后一定停在一个局部最优上；初值选得不好就会卡在奇怪的分割上。',
  bg: '#04060d',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'k', label: '簇数 K', min: 2, max: 12, step: 1, value: 6 },
    { key: 'points', label: '点数', min: 60, max: 1200, step: 20, value: 420 },
    { key: 'speed', label: '迭代速度', min: 0.2, max: 4, step: 0.2, value: 1.2 },
  ],
  actions: [
    { key: 'reseed', label: '重新撒点' },
    { key: 'shuffle', label: '打乱质心' },
  ],
  // 创建演示实例：初始化场缓冲与聚类状态，返回生命周期方法
  create(ctx) {
    applySeed(demoSeed)
    const buf = makeFieldBuffer(5)
    const MAXP = 1200
    const MAXK = 12
    let w = 800
    let h = 360
    let k = 6
    let nPoints = 420
    let speed = 1.2
    const px = new Float32Array(MAXP)
    const py = new Float32Array(MAXP)
    const cxs = new Float32Array(MAXK)
    const cys = new Float32Array(MAXK)
    let acc = 0

    // 按簇数 k 生成一个 HSL→RGB 的颜色查找表
    const assignColor = () => makeRgbLut(Math.max(2, k), (v) => hsl2rgb(v * 360 + 10, 0.72, 0.55))
    let LUT = assignColor()

    // 重新撒点：生成高斯团加均匀噪声，并随机化质心
    const reseed = () => {
      /* 撒成几个高斯团 + 均匀噪声：比纯均匀更容易看出「聚类」的意义 */
      const clusterCount = Math.max(2, Math.round(k * 0.7))
      for (let i = 0; i < MAXP; i += 1) {
        if (random() < 0.82) {
          const c = (random() * clusterCount) | 0
          const cxx = ((c + 0.5) / clusterCount)
          px[i] = clamp(cxx + rand(-0.05, 0.05), 0, 1)
          py[i] = clamp(0.5 + rand(-0.16, 0.16), 0, 1)
        } else {
          px[i] = random()
          py[i] = random()
        }
      }
      shuffleCentroids()
    }

    // 打乱质心：重建颜色表并把各质心随机投放
    const shuffleCentroids = () => {
      LUT = assignColor()
      for (let i = 0; i < MAXK; i += 1) {
        cxs[i] = random()
        cys[i] = random()
      }
    }

    // 迭代一步：把点分给最近质心，再把质心挪到各自均值处
    const iterate = () => {
      const sx = new Float64Array(MAXK)
      const sy = new Float64Array(MAXK)
      const cnt = new Int32Array(MAXK)
      for (let i = 0; i < MAXP; i += 1) {
        if (i >= nPoints) break
        let best = 0
        let bd = Infinity
        for (let c = 0; c < k; c += 1) {
          const dd = (px[i] - cxs[c]) ** 2 + (py[i] - cys[c]) ** 2
          if (dd < bd) { bd = dd; best = c }
        }
        sx[best] += px[i]
        sy[best] += py[i]
        cnt[best] += 1
      }
      for (let c = 0; c < k; c += 1) {
        if (!cnt[c]) { cxs[c] = random(); cys[c] = random(); continue }
        cxs[c] = sx[c] / cnt[c]
        cys[c] = sy[c] / cnt[c]
      }
    }

    return {
      // 画布尺寸变化：更新宽高、重建场缓冲并重撒点
      resize(nw, nh) {
        w = nw
        h = nh
        buf.resize(w, h)
        reseed()
      },
      // 每帧：推进若干次迭代，绘制 Voronoi 区域、点与质心
      frame(ts, dt) {
        acc += dt * speed * 3
        let guard = 0
        while (acc >= 1 && guard < 6) { acc -= 1; iterate(); guard += 1 }
        if (guard >= 6) acc = 0

        /* 区域图：每个像素归给最近的质心 —— 这就是 Voronoi 分割 */
        const d = buf.data
        const gw = buf.width
        const gh = buf.height
        for (let gy = 0; gy < gh; gy += 1) {
          const uy = (gy + 0.5) / gh
          const row = gy * gw
          for (let gx = 0; gx < gw; gx += 1) {
            const ux = (gx + 0.5) / gw
            let best = 0
            let bd = Infinity
            for (let c = 0; c < k; c += 1) {
              const dd = (ux - cxs[c]) ** 2 + (uy - cys[c]) ** 2
              if (dd < bd) { bd = dd; best = c }
            }
            const ci = best * 3
            const p = (row + gx) * 4
            d[p] = LUT[ci] * 0.28
            d[p + 1] = LUT[ci + 1] * 0.28
            d[p + 2] = LUT[ci + 2] * 0.28
            d[p + 3] = 255
          }
        }
        buf.blit(ctx, w, h)

        /* 点与质心 */
        for (let i = 0; i < MAXP; i += 1) {
          if (i >= nPoints) break
          ctx.fillStyle = 'rgba(235, 244, 255, 0.85)'
          ctx.fillRect(px[i] * w - 1, py[i] * h - 1, 2.2, 2.2)
        }
        for (let c = 0; c < k; c += 1) {
          ctx.strokeStyle = '#ffffff'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(cxs[c] * w - 7, cys[c] * h)
          ctx.lineTo(cxs[c] * w + 7, cys[c] * h)
          ctx.moveTo(cxs[c] * w, cys[c] * h - 7)
          ctx.lineTo(cxs[c] * w, cys[c] * h + 7)
          ctx.stroke()
        }
      },
      // 本演示无指针交互
      pointer() {},
      // 参数变更：更新簇数 / 点数 / 迭代速度
      setParam(key, v) {
        if (key === 'seed') { demoSeed = v; applySeed(v) }
        if (key === 'k') { k = Math.min(MAXK, v); LUT = assignColor(); shuffleCentroids() }
        if (key === 'points') nPoints = Math.min(MAXP, v)
        if (key === 'speed') speed = v
      },
      // 动作按钮：重新撒点或打乱质心
      action(key) {
        if (key === 'reseed') reseed()
        if (key === 'shuffle') shuffleCentroids()
      },
      // 无需清理资源
      destroy() {},
    }
  },
}

export default kMeans
