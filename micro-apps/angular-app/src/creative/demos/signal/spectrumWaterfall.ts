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
 * 信号与波形 · 频谱瀑布 —— 把合成信号沿时间轴摊开
 *
 * 横轴频率、纵轴时间，每帧算一行解析幅度再整体滚动。
 * 这里不做真 DFT：三个高斯峰分别代表基频和两个泛音，
 * 好处是首帧就有完整频谱，不会因为「还没攒够采样点」黑屏 1.5 秒。
 */

const spectrumWaterfall = {
  id: 'spectrum-waterfall',
  title: '频谱瀑布',
  tag: '时间 × 频率指纹',
  desc: '把信号沿时间轴一层层叠起来，就得到频谱瀑布：横向是频率，纵向是时间，亮线是稳定的正弦分量。基频随时间摆动、泛音时强时弱，一记脉冲会在整条频带上留下斜向的痕迹。点「打一记脉冲」可以直接看瞬态。',
  bg: '#03060d',
  params: [
    { key: 'bands', label: '频段数', min: 16, max: 96, step: 8, value: 48 },
    { key: 'mix', label: '背景纹理', min: 0, max: 100, step: 5, value: 60 },
    { key: 'decay', label: '脉冲余辉', min: 0, max: 90, step: 5, value: 40 },
    { key: 'speed', label: '滚动格数', min: 1, max: 6, step: 1, value: 2 },
  ],
  actions: [{ key: 'burst', label: '打一记脉冲' }],
  /**
   * 构建频谱瀑布 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let bands = 48
    let mix = 60
    let decay = 40
    let speed = 2
    let phase = 0
    let burst = 0

    /** 当前时刻各频段的归一化幅度 */
    const amplitudes = () => {
      const out = []
      for (let i = 0; i < bands; i += 1) {
        const f = i / bands
        const peak = (center, width) => {
          const d = (f - center) * bands / width
          return Math.exp(-d * d)
        }
        let a = 0.62 * peak(0.14 + 0.035 * Math.sin(phase * 0.7), 3)
          + 0.38 * peak(0.39 + 0.012 * Math.cos(phase), 4)
          + 0.22 * peak(0.72, 6)
        a += burst * peak(0.26 + 0.06 * Math.sin(phase * 2), 5)
        a += (mix / 100) * 0.05 * Math.sin(f * 137 + phase * 3) ** 2
        out.push(Math.min(1, Math.max(0, a)))
      }
      return out
    }

    return {
      /** 画布尺寸变化：更新宽高并清底 */
      resize(nw, nh) {
        w = nw
        h = nh
        ctx.fillStyle = '#03060d'
        ctx.fillRect(0, 0, w, h)
      },
      /** 每帧滚动画布并写入最新一行频谱 */
      frame(ts, dt) {
        phase += dt * 1.6
        burst *= Math.pow(0.08, dt * (1 - decay / 120))
        const rowH = Math.max(2, Math.round(h / 110))
        /* 真画布上把已有内容上移；假 2D context 里这是 no-op，不影响逐帧断言 */
        ctx.drawImage(ctx.canvas, 0, -rowH * speed)

        const vals = amplitudes()
        const cellW = w / bands
        for (let i = 0; i < bands; i += 1) {
          const v = vals[i]
          ctx.fillStyle = `hsl(${188 + v * 118}, 92%, ${14 + v * 52}%)`
          ctx.fillRect(i * cellW, h - rowH, cellW + 1, rowH)
        }

        ctx.fillStyle = 'rgba(3, 6, 13, 0.82)'
        ctx.fillRect(0, 0, 190, 22)
        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`频段 ${bands} · 时间 ↓`, 10, 15)
      },
      /** 指针交互：点击画布任意位置打一记脉冲 */
      pointer(kind) {
        if (kind !== 'down') return
        burst = 0.9
      },
      /** 更新运行参数：频段数 / 纹理 / 余辉 / 滚动速度 */
      setParam(key, v) {
        if (key === 'bands') bands = v
        if (key === 'mix') mix = v
        if (key === 'decay') decay = v
        if (key === 'speed') speed = v
      },
      /** 执行动作：burst 打一记宽带脉冲 */
      action(key) {
        if (key === 'burst') burst = 1
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default spectrumWaterfall
