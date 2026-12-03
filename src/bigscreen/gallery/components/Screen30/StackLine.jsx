import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'

function buildOption() {
  return {
    tooltip: { trigger: 'axis' },
    grid: { left: 10, right: 10, bottom: 20, top: 30, containLabel: true },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6', '7'],
      axisLine: { show: false, lineStyle: { color: '#028ab5ad' } },
      axisLabel: { color: '#7da2dc', fontSize: 10 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false, lineStyle: { color: '#028ab5ad' } },
      axisLabel: { color: '#7da2dc', fontSize: 10 },
      splitLine: { lineStyle: { color: ['#028ab545'] } },
    },
    series: [
      {
        name: '功率',
        type: 'line',
        data: [12, 6, 13, 5, 18, 15, 8],
        lineStyle: { color: '#15c5e8' },
        itemStyle: { normal: { color: '#15c5e8' } },
      },
      {
        name: '风速',
        type: 'line',
        data: [2, 4, 12, 15, 10, 11, 5],
        lineStyle: { color: '#c8a818' },
        itemStyle: { normal: { color: '#c8a818' } },
      },
    ],
  }
}

export default function StackLine() {
  const domRef = useRef(null)

  useEffect(() => {
    const el = domRef.current
    if (!el) return undefined
    const chart = echarts.init(el)
    chart.setOption(buildOption())
    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [])

  return <div ref={domRef} className="s30-stack-line" />
}
