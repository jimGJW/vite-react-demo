import { useEffect, useRef, useState } from 'react'

/**
 * Canvas 仪表盘：requestAnimationFrame 缓动到目标值，DPR 高清适配，容器尺寸自适应。
 * 思路来自某大屏项目的 Canvas 仪表盘（原用第三方动画库），改为零依赖。
 */
/**
 * Canvas 仪表盘组件：rAF 缓动逼近目标值并重绘圆弧，DPR 高清 + 容器自适应。
 * @param {number} [value=0] - 目标数值
 * @param {number} [max=100] - 量程上限
 * @param {string} [title] - 底部标题
 * @param {string} [unit=''] - 数值单位
 * @param {string} [color='#1677ff'] - 进度弧颜色
 * @param {number} [height=200] - 容器高度（像素），画布取高度与容器宽的较小值
 * @returns {JSX.Element} 仪表盘节点
 */
export default function CanvasGauge({
  value = 0,
  max = 100,
  title,
  unit = '',
  color = '#1677ff',
  height = 200,
}) {
  const canvasRef = useRef(null)
  const [display, setDisplay] = useState(0)
  const displayRef = useRef(0)

  // 数值变化时启动 rAF 缓动，逼近目标值后停帧
  useEffect(() => {
    let raf = 0
    // 缓动一帧：向目标值逼近，足够近则吸附并停止
    const step = () => {
      const cur = displayRef.current
      const next = cur + (value - cur) * 0.12
      displayRef.current = Math.abs(value - next) < 0.5 ? value : next
      setDisplay(displayRef.current)
      if (displayRef.current !== value) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])

  // 画布绘制：DPR 高清适配 + 容器尺寸自适应，随显示值重绘
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    // 绘制底盘弧、进度弧与中心数值/单位
    const draw = () => {
      const parent = canvas.parentElement
      const L = Math.max(120, Math.min(parent.clientWidth, height))
      const dpr = window.devicePixelRatio || 1
      canvas.style.width = `${L}px`
      canvas.style.height = `${L}px`
      canvas.width = L * dpr
      canvas.height = L * dpr
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, L, L)
      const cx = L / 2
      const cy = L / 2
      const r = L * 0.4
      const start = Math.PI * 0.75
      const end = Math.PI * 2.25
      ctx.lineWidth = L * 0.08
      ctx.lineCap = 'round'
      ctx.strokeStyle = '#eef0f5'
      ctx.beginPath()
      ctx.arc(cx, cy, r, start, end)
      ctx.stroke()
      const ratio = Math.min(1, Math.max(0, display / max))
      ctx.strokeStyle = color
      ctx.beginPath()
      ctx.arc(cx, cy, r, start, start + (end - start) * ratio)
      ctx.stroke()
      ctx.fillStyle = '#1f2330'
      ctx.textAlign = 'center'
      ctx.font = `${L * 0.18}px sans-serif`
      ctx.fillText(Math.round(display).toString(), cx, cy + L * 0.02)
      ctx.fillStyle = '#8a93a6'
      ctx.font = `${L * 0.08}px sans-serif`
      ctx.fillText(unit, cx, cy + L * 0.16)
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(canvas.parentElement)
    return () => ro.disconnect()
  }, [display, color, height, max, unit])

  return (
    <div className="st-gauge" style={{ height }}>
      <canvas ref={canvasRef} />
      {title && <div className="st-gauge__title">{title}</div>}
    </div>
  )
}
