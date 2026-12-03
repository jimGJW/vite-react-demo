/**
 * Screen29 · 右上二（原 views/centerRight2.vue）
 * 产品销售渠道胶囊图 + 三城市雷达图（原 centreRight2Chart1.vue）
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { RADAR_INDICATORS, RADAR_SERIES } from './data.js'
import { CapsuleChart } from './Widgets.jsx'

export default function CenterRight2() {
  const chartRef = useRef(null)

  useEffect(() => {
    const dom = chartRef.current
    if (!dom) return undefined

    const chart = echarts.init(dom)
    chart.setOption({
      radar: {
        indicator: RADAR_INDICATORS,
        shape: 'circle',
        splitNumber: 5,
        name: { textStyle: { color: 'rgb(238, 197, 102)' } },
        splitLine: {
          lineStyle: {
            color: [
              'rgba(238, 197, 102, 0.1)',
              'rgba(238, 197, 102, 0.2)',
              'rgba(238, 197, 102, 0.4)',
              'rgba(238, 197, 102, 0.6)',
              'rgba(238, 197, 102, 0.8)',
              'rgba(238, 197, 102, 1)',
            ].reverse(),
          },
        },
        splitArea: { show: false },
        axisLine: { lineStyle: { color: 'rgba(238, 197, 102, 0.5)' } },
      },
      series: RADAR_SERIES.map((item) => ({
        name: item.name,
        type: 'radar',
        lineStyle: { width: 1, opacity: 0.5 },
        data: item.data,
        symbol: 'none',
        itemStyle: { color: item.color },
        areaStyle: { opacity: item.opacity },
      })),
    })

    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [])

  return (
    <div className="s29-right2">
      <div className="s29-right2__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <path d="M2 3h12M2 8h12M2 13h8" stroke="#5cd9e8" strokeWidth="1.6" fill="none" />
          </svg>
          <span className="s29-right2__title">产品销售渠道分析</span>
        </div>
        <div className="s29-right2__body">
          <CapsuleChart />
          <div className="s29-right2__radar" ref={chartRef} />
        </div>
      </div>
    </div>
  )
}
