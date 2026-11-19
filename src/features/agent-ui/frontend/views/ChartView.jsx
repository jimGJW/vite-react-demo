/**
 * ChartView.jsx · ECharts 渲染器（一份 spec 画一张图）
 * ===============================================================
 * 只用项目唯一的 echarts 注册入口（src/lib/echarts.js），不在这里 import 'echarts'，
 * 否则会把全部图表类型再打一份进产物。
 *
 * 三个实现要点：
 *   1. 初始化与 setOption 分开两个 effect —— 卸载重建会丢动画并泄漏实例；
 *   2. 用 JSON.stringify(spec) 作为依赖：上层每次渲染都会新建对象，直接比引用会疯狂重绘；
 *   3. 容器宽高变化用 ResizeObserver 通知 resize（侧栏折叠、栅格换行都会触发）。
 *
 * 边界：只读 props.spec；ECharts option 由同层 protocol/chartSpec 的纯函数生成。
 */
import { useEffect, useMemo, useRef } from 'react'
import echarts from '@/lib/echarts'
import { buildChartOption } from '../protocol/chartSpec.js'
import './agent-ui.scss'

/**
 * 图表视图。
 * @param {object} props
 * @param {object} props.spec 图表规格（chartType / categories / series / unit）
 * @param {number} [props.height=220] 高度 px
 * @returns {JSX.Element} 图表容器
 */
export function ChartView({ spec, height = 220 }) {
  const boxRef = useRef(null)
  const chartRef = useRef(null)

  /* 规格先序列化：既做依赖，也顺手把不可序列化的脏值挡在 setOption 之外 */
  const specKey = useMemo(() => JSON.stringify(spec || {}), [spec])

  useEffect(() => {
    if (!boxRef.current) return undefined
    const inst = echarts.init(boxRef.current, null, { renderer: 'canvas' })
    chartRef.current = inst

    let observer = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => inst.resize())
      observer.observe(boxRef.current)
    }
    return () => {
      if (observer) observer.disconnect()
      inst.dispose()
      chartRef.current = null
    }
  }, [])

  useEffect(() => {
    const inst = chartRef.current
    if (!inst) return
    try {
      inst.setOption(buildChartOption(JSON.parse(specKey)), true)
    } catch {
      /* 规格被外部改坏（循环引用等）时清空画布，不要让整个渲染树崩掉 */
      inst.clear()
    }
  }, [specKey])

  return <div ref={boxRef} className="agentui-chart" style={{ height }} />
}
