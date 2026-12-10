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
 * 信号与波形 · 一阶滤波器响应 —— 同一输入，低通与高通的两副面孔
 *
 * 状态只有一个：y ← y + α·(x − y)，α = 1 − e^(−2π·fc·dt)。
 * 低通直接取 y，高通取 x − y —— 两条线共用同一次积分，不做第二份状态。
 */
const TAU = Math.PI * 2
const LABELS = ['阶跃', '方波', '正弦']

const filterResponse = {
  id: 'filter-response',
  title: '滤波器响应',
  tag: '一阶 RC · 低通 / 高通',
  desc: '一阶 RC 滤波器只有一个状态变量，却能解释「为什么高频变钝、低频能过」。上带黄线是输入，青线是输出：低通模式把方波磨成圆角，高通模式只留下跳变瞬间的尖峰。拖动「截止频率」看时间常数怎么变。',
  bg: '#050710',
  params: [
    { key: 'cutoff', label: '截止频率', min: 0.01, max: 0.5, step: 0.01, value: 0.08 },
    { key: 'inputFreq', label: '输入频率', min: 0.2, max: 3, step: 0.1, value: 0.8 },
    { key: 'mode', label: '模式（0低通1高通）', min: 0, max: 1, step: 1, value: 0 },
    { key: 'source', label: '输入（0阶1方2正）', min: 0, max: 2, step: 1, value: 1 },
  ],
  actions: [{ key: 'reset', label: '清空轨迹' }],
  /**
   * 构建滤波器响应 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let cutoff = 0.08
    let inputFreq = 0.8
    let mode = 0
    let source = 1
    let phase = 0
    let low = 0
    let history = []

    /** 按当前信号源求 t 时刻的输入值 */
    const inputAt = (t) => {
      const cycle = t % 1
      if (source === 0) return cycle < 0.6 ? 1 : 0
      if (source === 1) return cycle < 0.5 ? 1 : -1
      return Math.sin(t * TAU)
    }

    /** 画一条历史曲线；y 映射到指定带内 */
    const drawLine = (band, slot, color, width) => {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.beginPath()
      for (let i = 0; i < history.length; i += 1) {
        const x = (i / Math.max(1, history.length - 1)) * w
        const y = band * (slot + 0.5) - history[i][slot] * band * 0.38
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    return {
      /** 画布尺寸变化：更新宽高并按新宽度截断历史 */
      resize(nw, nh) {
        w = nw
        h = nh
        history = history.slice(-Math.max(2, Math.floor(w / 2)))
      },
      /** 每帧推进一次积分并绘制输入 / 输出两条轨迹 */
      frame(ts, dt) {
        phase += dt * inputFreq
        const x = inputAt(phase)
        const alpha = 1 - Math.exp(-TAU * cutoff * Math.min(dt, 0.05) * 4)
        low += alpha * (x - low)
        const out = mode === 0 ? low : x - low
        history.push([x, out])
        history = history.slice(-Math.max(2, Math.floor(w / 2)))

        ctx.fillStyle = '#050710'
        ctx.fillRect(0, 0, w, h)
        const band = h / 2
        drawLine(band, 0, '#fbbf24', 1.2)
        drawLine(band, 1, '#67e8f9', 1.9)

        ctx.fillStyle = 'rgba(5, 7, 16, 0.8)'
        ctx.fillRect(0, 0, 230, 20)
        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`${mode === 0 ? '低通' : '高通'} · ${LABELS[source]} · fc=${cutoff.toFixed(2)}`, 10, 14)
      },
      /** 指针交互：点击切换低通 / 高通 */
      pointer(kind) {
        if (kind !== 'down') return
        mode = mode === 0 ? 1 : 0
      },
      /** 更新运行参数：截止频率 / 输入频率 / 模式 / 信号源 */
      setParam(key, v) {
        if (key === 'cutoff') cutoff = v
        if (key === 'inputFreq') inputFreq = v
        if (key === 'mode') mode = v
        if (key === 'source') source = v
      },
      /** 执行动作：reset 清空历史轨迹 */
      action(key) {
        if (key === 'reset') {
          history = []
          low = 0
        }
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default filterResponse
