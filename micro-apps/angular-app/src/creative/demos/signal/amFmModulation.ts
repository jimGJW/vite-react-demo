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
 * 信号与波形 · 调幅与调频 —— 同一条调制信号，两种加载方式
 *
 * AM 改幅度、FM 改相位，画三条带：上=载波、中=调制波、下=合成结果。
 * 三条线各一次 stroke（按颜色分桶），避免几千个顶点来回切状态。
 */
const TAU = Math.PI * 2
const COLORS = ['#67e8f9', '#fbbf24', '#f472b6']

const amFmModulation = {
  id: 'am-fm-modulation',
  title: '调幅与调频',
  tag: 'AM / FM 一眼看懂',
  desc: '同样一条低频调制波，AM 把信息写进幅度，FM 把信息写进瞬时频率。上带是载波，中带是调制信号，下带是合成结果：把「调制深度」拉到 0 时下带退化成纯正弦，拉满时 AM 出现过零包络、FM 出现明显的疏密变化。点画布切换 AM / FM。',
  bg: '#05070f',
  params: [
    { key: 'carrier', label: '载波频率', min: 4, max: 32, step: 2, value: 14 },
    { key: 'modFreq', label: '调制频率', min: 0.5, max: 8, step: 0.5, value: 2 },
    { key: 'depth', label: '调制深度', min: 0, max: 100, step: 5, value: 65 },
    { key: 'mode', label: '模式（0 AM 1 FM）', min: 0, max: 1, step: 1, value: 0 },
  ],
  actions: [{ key: 'toggle', label: '切换 AM / FM' }],
  /**
   * 构建调幅调频 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let carrier = 14
    let modFreq = 2
    let depth = 65
    let mode = 0
    let phase = 0

    /** 求某个时间位置的三条波形值 */
    const signals = (u) => {
      const mod = Math.sin(TAU * modFreq * u + phase * 0.8)
      const m = depth / 100
      const pure = Math.sin(TAU * carrier * u + phase * 2)
      const mixed = mode === 0
        ? ((1 + m * mod) / (1 + m)) * pure
        : Math.sin(TAU * carrier * u + m * 5 * mod + phase * 2)
      return [pure, mod, mixed]
    }

    return {
      /** 画布尺寸变化：更新宽高 */
      resize(nw, nh) {
        w = nw
        h = nh
      },
      /** 每帧推进相位并按颜色分桶画三条带 */
      frame(ts, dt) {
        phase += dt
        ctx.fillStyle = '#05070f'
        ctx.fillRect(0, 0, w, h)

        const band = h / 3
        for (let pass = 0; pass < 3; pass += 1) {
          ctx.strokeStyle = COLORS[pass]
          ctx.lineWidth = pass === 2 ? 1.8 : 1.2
          ctx.beginPath()
          for (let x = 0; x <= w; x += 2) {
            const v = signals(x / w)[pass]
            const y = band * (pass + 0.5) - v * band * 0.4
            if (x === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.stroke()
        }

        ctx.fillStyle = 'rgba(5, 7, 15, 0.78)'
        ctx.fillRect(0, 0, 210, 20)
        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`${mode === 0 ? 'AM 调幅' : 'FM 调频'} · 深度 ${depth}%`, 10, 14)
      },
      /** 指针交互：点击切换 AM / FM */
      pointer(kind) {
        if (kind !== 'down') return
        mode = mode === 0 ? 1 : 0
      },
      /** 更新运行参数：载波 / 调制频率 / 深度 / 模式 */
      setParam(key, v) {
        if (key === 'carrier') carrier = v
        if (key === 'modFreq') modFreq = v
        if (key === 'depth') depth = v
        if (key === 'mode') mode = v
      },
      /** 执行动作：toggle 切换 AM / FM */
      action(key) {
        if (key === 'toggle') mode = mode === 0 ? 1 : 0
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default amFmModulation
