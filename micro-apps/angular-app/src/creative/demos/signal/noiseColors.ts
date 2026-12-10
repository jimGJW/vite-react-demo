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
 * 信号与波形 · 有色噪声 —— 白、粉、棕三种噪声的形状差异
 *
 * 白噪声每点独立；粉噪声把白噪声过低通（累积 0.96 倍）；棕噪声是积分器（随机游走）。
 * 时域上看「毛刺变少」，频域上看能量从高频搬到低频 —— 下半屏的直方图就是它的形状指纹。
 * 随机走 utils/random.js，seed 参数保证「重开」能复现同一段噪声。
 */
import { applySeed, random } from '../../utils/random'

const LABELS = ['白噪声', '粉噪声', '棕噪声']
const N = 600
let demoSeed = 733

const noiseColors = {
  id: 'noise-colors',
  title: '有色噪声',
  tag: '白 / 粉 / 棕噪声',
  desc: '噪声也分颜色：白噪声每点独立、刺耳；粉噪声把能量往低频搬一点，听起来更「自然」；棕噪声是随机游走，低频占绝对主导。上带是波形，下带是幅度直方图——从白到棕，尖峰会明显向中间收拢。拖「随机种子」换一段完全不同的噪声。',
  bg: '#050810',
  params: [
    { key: 'seed', label: '随机种子', min: 1, max: 9999, step: 1, get value() { return demoSeed } },
    { key: 'color', label: '噪声色（0白1粉2棕）', min: 0, max: 2, step: 1, value: 1 },
    { key: 'amplitude', label: '幅度', min: 10, max: 220, step: 10, value: 110 },
    { key: 'bins', label: '直方图格数', min: 8, max: 48, step: 4, value: 24 },
  ],
  actions: [{ key: 'regen', label: '重新生成' }],
  /**
   * 构建有色噪声 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let color = 1
    let amplitude = 110
    let bins = 24
    const buf = new Float32Array(N)
    let pink = 0
    let brown = 0

    /** 按当前噪声色采样一个点 */
    const sample = () => {
      const white = random() * 2 - 1
      if (color === 0) return white
      if (color === 1) {
        pink = pink * 0.96 + white * 0.1
        return Math.max(-1, Math.min(1, pink * 3))
      }
      brown = Math.max(-1, Math.min(1, brown + white * 0.02))
      return brown * 2.2
    }

    /** 从种子重新填满缓冲区（变色 / 换种子 / 重开都走这里） */
    const refill = () => {
      applySeed(demoSeed)
      pink = 0
      brown = 0
      for (let i = 0; i < N; i += 1) buf[i] = sample()
    }
    refill()

    return {
      /** 画布尺寸变化：更新宽高 */
      resize(nw, nh) {
        w = nw
        h = nh
      },
      /** 每帧移入一批新样本，画波形与直方图 */
      frame(ts, dt) {
        const shift = Math.max(1, Math.round(dt * 90))
        buf.copyWithin(0, shift)
        for (let i = N - shift; i < N; i += 1) buf[i] = sample()

        ctx.fillStyle = '#050810'
        ctx.fillRect(0, 0, w, h)
        const waveH = h * 0.6

        ctx.strokeStyle = 'rgba(140, 175, 220, 0.16)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, waveH * 0.5)
        ctx.lineTo(w, waveH * 0.5)
        ctx.stroke()

        ctx.strokeStyle = '#67e8f9'
        ctx.lineWidth = 1.1
        ctx.beginPath()
        for (let i = 0; i < N; i += 2) {
          const x = (i / (N - 1)) * w
          const y = waveH * 0.5 - buf[i] * (amplitude / 220) * waveH * 0.45
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()

        const counts = Array.from({ length: bins }, () => 0)
        for (let i = 0; i < N; i += 1) {
          const k = Math.min(bins - 1, Math.max(0, Math.floor(((buf[i] + 1.2) / 2.4) * bins)))
          counts[k] += 1
        }
        const baseY = h - 8
        const barW = w / bins
        let peak = 1
        for (const c of counts) peak = Math.max(peak, c)
        ctx.fillStyle = '#f472b6'
        for (let k = 0; k < bins; k += 1) {
          const bh = (counts[k] / peak) * h * 0.3
          ctx.fillRect(k * barW + 1, baseY - bh, Math.max(1, barW - 2), bh)
        }

        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`${LABELS[color]} · 种子 ${demoSeed}`, 12, 20)
      },
      /** 指针交互：点击重新生成一段噪声 */
      pointer(kind) {
        if (kind !== 'down') return
        refill()
      },
      /** 更新运行参数：换种子 / 噪声色 / 幅度 / 直方图格数都重新填充 */
      setParam(key, v) {
        if (key === 'seed') { demoSeed = v; applySeed(v) }
        if (key === 'color') color = v
        if (key === 'amplitude') amplitude = v
        if (key === 'bins') bins = v
        refill()
      },
      /** 执行动作：regen 按当前种子重新生成 */
      action(key) {
        if (key === 'regen') refill()
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default noiseColors
