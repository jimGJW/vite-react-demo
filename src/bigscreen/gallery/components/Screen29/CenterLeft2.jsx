/**
 * Screen29 · 左上二（原 views/centerLeft2.vue）
 * 数据情况雷达图（极坐标柱状，原 centreLeft2Chart.vue）
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { POLAR_CATEGORIES, POLAR_DATA } from './data.js'
import { Deco1 } from './Decorations.jsx'

export default function CenterLeft2() {
  const chartRef = useRef(null)

  useEffect(() => {
    const dom = chartRef.current
    if (!dom) return undefined

    const chart = echarts.init(dom)
    chart.setOption({
      angleAxis: {
        interval: 1,
        type: 'category',
        data: POLAR_CATEGORIES,
        z: 10,
        axisLine: {
          show: true,
          lineStyle: { color: '#00c7ff', width: 1, type: 'solid' },
        },
        axisLabel: {
          interval: 0,
          show: true,
          color: '#00c7ff',
          margin: 8,
          fontSize: 12,
        },
      },
      radiusAxis: {
        min: 0,
        max: 100,
        interval: 20,
        axisLine: {
          show: true,
          lineStyle: { color: '#00c7ff', width: 1, type: 'solid' },
        },
        axisLabel: {
          formatter: '{value} %',
          show: false,
          padding: [0, 0, 20, 0],
          color: '#00c7ff',
          fontSize: 16,
        },
        splitLine: {
          lineStyle: { color: '#00c7ff', width: 1, type: 'solid' },
        },
      },
      legend: {
        show: true,
        orient: 'vertical',
        top: 'center',
        bottom: '0%',
        itemWidth: 16,
        itemHeight: 8,
        itemGap: 16,
        textStyle: { color: '#A3E2F4', fontSize: 12, fontWeight: 0 },
        data: ['A'],
      },
      polar: {},
      series: [
        {
          name: 'A',
          type: 'bar',
          radius: ['20%', '100%'],
          coordinateSystem: 'polar',
          data: POLAR_DATA.map((item) => ({
            value: item.value,
            itemStyle: { color: item.color },
          })),
        },
      ],
    })

    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [])

  return (
    <div className="s29-left2">
      <div className="s29-left2__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z M8 1.5V8l5 3" fill="none" stroke="#5cd9e8" strokeWidth="1.4" />
          </svg>
          <div className="s29-panel-title__group">
            <span>数据情况雷达图</span>
            <Deco1 className="s29-panel-title__deco" />
          </div>
        </div>

        <div className="s29-left2__chart">
          <div className="s29-left2__chart-dom" ref={chartRef} />
        </div>
      </div>
    </div>
  )
}
