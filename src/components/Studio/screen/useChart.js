import { useEffect, useRef } from 'react'
import echarts from '@lib/echarts.js'

/**
 * useChart · Studio 内部图表生命周期
 * =====================================================================
 * 与 Kit 的 `useEcharts` 同源，多一个 `onReady(chart)` 回调：断轴柱状图需要
 * 在事件里调用 `chart.dispatchAction` 清空框选，因此必须能拿到实例。
 *
 * **实例不通过返回值暴露**——把 ref 放进返回对象会被 `react-hooks/refs`
 * 判为「渲染期读取 ref」。改由调用方在自己的 ref 里接管，符合本项目约定。
 */

/**
 * ECharts 生命周期 Hook（Studio 版）：在 Kit 的 useEcharts 基础上增加 onReady 回调。
 * @param {React.RefObject<HTMLElement>} elRef - 图表容器 ref，容器必须始终渲染且有确定高度
 * @param {object} option - ECharts 配置项，调用方须用 useMemo 包裹
 * @param {object} [opts] - 附加配置
 * @param {Object<string, Function>} [opts.onEvents] - 事件表：事件名 -> 处理函数
 * @param {Function} [opts.onReady] - init 完成后回调 (chart) => void，供调用方持有实例
 * @param {boolean} [opts.notMerge=false] - setOption 是否不与上次配置合并
 * @returns {void}
 */
export function useChart(elRef, option, { onEvents, onReady, notMerge = false } = {}) {
  const chartRef = useRef(null)
  const eventsRef = useRef(onEvents)
  const readyRef = useRef(onReady)

  // 同步最新的事件表与 onReady 回调到 ref，避免重复 init
  useEffect(() => {
    eventsRef.current = onEvents
    readyRef.current = onReady
  })

  // 初始化图表实例：绑定事件、自适应尺寸，卸载时销毁
  useEffect(() => {
    const el = elRef.current
    if (!el) return undefined

    const chart = echarts.init(el)
    chartRef.current = chart

    const bound = Object.keys(eventsRef.current || {}).map((name) => {
      // 事件转发：从 ref 取最新处理函数，避免闭包持有过期回调
      const handler = (params) => eventsRef.current?.[name]?.(params)
      chart.on(name, handler)
      return { name, handler }
    })

    readyRef.current?.(chart)

    // 容器尺寸变化 → 重算图表尺寸
    const resize = () => chart.resize()
    let observer = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(resize)
      observer.observe(el)
    } else {
      window.addEventListener('resize', resize)
    }

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      bound.forEach(({ name, handler }) => chart.off(name, handler))
      chart.dispose()
      chartRef.current = null
    }
  }, [elRef])

  // option 变化时增量更新图表配置
  useEffect(() => {
    chartRef.current?.setOption(option, notMerge)
  }, [option, notMerge])
}
