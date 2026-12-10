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
 * 信号与波形 · 傅里叶合成 —— 谐波叠加逼近三种经典波形
 *
 * 方波只取奇次谐波（系数 1/n），锯齿取全部谐波（符号交替 / n），
 * 三角只取奇次谐波但系数按 1/n² 衰减。谐波数拉满时边缘的 Gibbs 振铃是同一个来源。
 * 写法约定见 `src/creative/README.md`。
 */
const TAU = Math.PI * 2
const LABELS = ['方波', '锯齿波', '三角波']

const fourierSynth = {
  id: 'fourier-synth',
  title: '傅里叶合成',
  tag: '谐波叠加 · Gibbs 振铃',
  desc: '任何周期信号都能拆成一串正弦波。方波只留奇次谐波、锯齿留全部谐波、三角波的奇次谐波按平方衰减——把「谐波数」从 1 拉到 31，能看到边缘那圈永远消不掉的过冲（Gibbs 现象）。点画布可直接切换波形。',
  bg: '#04070f',
  params: [
    { key: 'harmonics', label: '谐波数', min: 1, max: 31, step: 2, value: 9 },
    { key: 'frequency', label: '基频', min: 1, max: 10, step: 1, value: 3 },
    { key: 'shape', label: '波形（0方1锯2三角）', min: 0, max: 2, step: 1, value: 0 },
    { key: 'speed', label: '相位速度', min: 0, max: 3, step: 0.1, value: 0.7 },
  ],
  actions: [{ key: 'cycle', label: '切换波形' }],
  /**
   * 构建傅里叶合成 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let harmonics = 9
    let frequency = 3
    let shape = 0
    let speed = 0.7
    let phase = 0

    /** 第 n 次谐波在当前波形里的系数 */
    const coeff = (n) => {
      if (shape === 0) return n % 2 === 1 ? 1 / n : 0
      if (shape === 1) return (n % 2 === 1 ? 1 : -1) / n
      return n % 2 === 1 ? ((((n - 1) / 2) % 2 === 0) ? 1 : -1) / (n * n) : 0
    }

    /** 求归一化时间 u 处的合成波形值 */
    const waveAt = (u) => {
      let sum = 0
      for (let n = 1; n <= harmonics; n += 1) {
        sum += coeff(n) * Math.sin(TAU * frequency * u * n + phase * n)
      }
      return sum / 1.25
    }

    return {
      /** 画布尺寸变化：更新宽高 */
      resize(nw, nh) {
        w = nw
        h = nh
      },
      /** 每帧推进相位并重绘合成波形 */
      frame(ts, dt) {
        phase += dt * speed
        ctx.fillStyle = '#04070f'
        ctx.fillRect(0, 0, w, h)

        ctx.strokeStyle = 'rgba(130, 170, 220, 0.16)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, h / 2)
        ctx.lineTo(w, h / 2)
        ctx.stroke()

        ctx.strokeStyle = '#67e8f9'
        ctx.lineWidth = 1.7
        ctx.beginPath()
        for (let x = 0; x <= w; x += 2) {
          const y = h / 2 - waveAt(x / w) * h * 0.34
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()

        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`${LABELS[shape]} · 谐波 ${harmonics} · 基频 ${frequency}`, 12, 20)
      },
      /** 指针交互：点击切换波形 */
      pointer(kind) {
        if (kind !== 'down') return
        shape = (shape + 1) % LABELS.length
      },
      /** 更新运行参数：谐波数 / 基频 / 波形 / 相位速度 */
      setParam(key, v) {
        if (key === 'harmonics') harmonics = v
        if (key === 'frequency') frequency = v
        if (key === 'shape') shape = v
        if (key === 'speed') speed = v
      },
      /** 执行动作：cycle 切换波形 */
      action(key) {
        if (key === 'cycle') shape = (shape + 1) % LABELS.length
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default fourierSynth
