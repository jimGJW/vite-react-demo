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
 * 信号与波形 · 回声与卷积 —— 延迟叠加就是把信号卷上一串冲激
 *
 * 每个主脉冲按固定延迟复制 taps 次、每次乘 decay，结果就是一次极简卷积。
 * 画面首帧即完整（没有「慢慢长出来」的黑屏期），动画只是一条扫描线。
 */

const echoConvolution = {
  id: 'echo-convolution',
  title: '回声与卷积',
  tag: '延迟叠加 · 冲激响应',
  desc: '卷积听起来抽象，回声却是人人有过的体验：喊一声，墙壁把声音延迟一点、衰减一点还回来，还回来多少次取决于房间。这里每个主脉冲被复制 taps 次，按 delay 依次排开、逐次乘 decay——这就是信号和「一串冲激」的卷积。点画布再加一个主脉冲。',
  bg: '#060812',
  params: [
    { key: 'delay', label: '回声延迟', min: 0.05, max: 0.6, step: 0.05, value: 0.16 },
    { key: 'decay', label: '每次衰减', min: 0.1, max: 0.9, step: 0.05, value: 0.55 },
    { key: 'taps', label: '回声次数', min: 1, max: 6, step: 1, value: 4 },
    { key: 'pulses', label: '主脉冲数', min: 1, max: 4, step: 1, value: 2 },
  ],
  actions: [{ key: 'add', label: '加一个主脉冲' }],
  /**
   * 构建回声卷积 demo 实例：初始化参数与绘制状态，返回生命周期方法。
   * @param {object} ctx - 提供画布等运行环境
   * @returns {object} 含 resize/frame/pointer/setParam/action/destroy 的实例
   */
  create(ctx) {
    let w = 800
    let h = 360
    let delay = 0.16
    let decay = 0.55
    let taps = 4
    let pulses = 2
    let sweep = 0

    /** 主脉冲的归一化位置：按数量均匀铺开，留左边距 */
    const sources = () => Array.from({ length: pulses }, (_, i) => 0.08 + (i * 0.74) / Math.max(1, pulses - 1))

    /** 画一组竖条；同一颜色一次 beginPath */
    const drawBars = (items, color, width) => {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.beginPath()
      for (const it of items) {
        const x = it.at * w
        ctx.moveTo(x, h - 14)
        ctx.lineTo(x, h - 14 - it.amp * (h - 52))
      }
      ctx.stroke()
    }

    return {
      /** 画布尺寸变化：更新宽高 */
      resize(nw, nh) {
        w = nw
        h = nh
      },
      /** 每帧推进扫描线并重绘主脉冲 / 回声两组竖条 */
      frame(ts, dt) {
        sweep = (sweep + dt * 0.25) % 1
        ctx.fillStyle = '#060812'
        ctx.fillRect(0, 0, w, h)

        const main = []
        const echoes = []
        for (const at of sources()) {
          main.push({ at, amp: 1 })
          for (let i = 1; i <= taps; i += 1) {
            const pos = at + delay * i
            if (pos <= 1) echoes.push({ at: pos, amp: Math.pow(decay, i) })
          }
        }
        drawBars(echoes, '#f472b6', 2)
        drawBars(main, '#67e8f9', 3)

        const sx = sweep * w
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(sx, 8)
        ctx.lineTo(sx, h - 12)
        ctx.stroke()

        ctx.strokeStyle = 'rgba(140, 175, 220, 0.18)'
        ctx.beginPath()
        ctx.moveTo(0, h - 14)
        ctx.lineTo(w, h - 14)
        ctx.stroke()

        ctx.fillStyle = '#dff6ff'
        ctx.font = '12px ui-monospace, monospace'
        ctx.fillText(`延迟 ${delay.toFixed(2)} · 衰减 ${decay.toFixed(2)} · 回声 ${taps} · 主脉冲 ${pulses}`, 12, 20)
      },
      /** 指针交互：点击画布再加一个主脉冲 */
      pointer(kind) {
        if (kind !== 'down') return
        pulses = Math.min(4, pulses + 1)
      },
      /** 更新运行参数：延迟 / 衰减 / 回声次数 / 主脉冲数 */
      setParam(key, v) {
        if (key === 'delay') delay = v
        if (key === 'decay') decay = v
        if (key === 'taps') taps = v
        if (key === 'pulses') pulses = v
      },
      /** 执行动作：add 增加一个主脉冲（上限 4） */
      action(key) {
        if (key === 'add') pulses = Math.min(4, pulses + 1)
      },
      /** 清理资源（本 demo 无需额外释放） */
      destroy() {},
    }
  },
}

export default echoConvolution
