/**
 * Screen29 · 左下（原 views/bottomLeft.vue）
 * 数据统计图（原 bottomLeftChart.vue）—— 柱线混合图
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import {
  BOTTOM_CATEGORIES,
  BOTTOM_LINE_DATA,
  BOTTOM_BAR_DATA,
  BOTTOM_RATE_DATA,
} from './data.js'

export default function BottomLeft() {
  const chartRef = useRef(null)

  useEffect(() => {
    const dom = chartRef.current
    if (!dom) return undefined

    const chart = echarts.init(dom)
    chart.setOption({
      title: {
        text: '',
        x: 'center',
        y: 0,
        textStyle: { color: '#B4B4B4', fontSize: 16, fontWeight: 'normal' },
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.1)',
        axisPointer: {
          type: 'shadow',
          label: { show: true, backgroundColor: '#7B7DDC' },
        },
      },
      legend: {
        data: ['已贯通', '计划贯通', '贯通率'],
        textStyle: { color: '#B4B4B4' },
        top: '0%',
      },
      grid: { x: '8%', width: '88%', y: '4%' },
      xAxis: {
        data: BOTTOM_CATEGORIES,
        axisLine: { lineStyle: { color: '#B4B4B4' } },
        axisTick: { show: false },
      },
      yAxis: [
        {
          splitLine: { show: false },
          axisLine: { lineStyle: { color: '#B4B4B4' } },
          axisLabel: { formatter: '{value} ' },
        },
        {
          splitLine: { show: false },
          axisLine: { lineStyle: { color: '#B4B4B4' } },
          axisLabel: { formatter: '{value} ' },
        },
      ],
      series: [
        {
          name: '贯通率',
          type: 'line',
          smooth: true,
          showAllSymbol: true,
          symbol: 'emptyCircle',
          symbolSize: 8,
          yAxisIndex: 1,
          itemStyle: { color: '#F02FC2' },
          data: BOTTOM_RATE_DATA,
        },
        {
          name: '已贯通',
          type: 'bar',
          barWidth: 10,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#956FD4' },
              { offset: 1, color: '#3EACE5' },
            ]),
          },
          data: BOTTOM_BAR_DATA,
        },
        {
          name: '计划贯通',
          type: 'bar',
          barGap: '-100%',
          barWidth: 10,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(156,107,211,0.8)' },
              { offset: 0.2, color: 'rgba(156,107,211,0.5)' },
              { offset: 1, color: 'rgba(156,107,211,0.2)' },
            ]),
          },
          z: -12,
          data: BOTTOM_LINE_DATA,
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
    <div className="s29-bottom-left">
      <div className="s29-bottom-left__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <rect x="2" y="8" width="3" height="6" fill="#5cd9e8" />
            <rect x="6.5" y="4" width="3" height="10" fill="#5cd9e8" />
            <rect x="11" y="1" width="3" height="13" fill="#5cd9e8" />
          </svg>
          <div className="s29-panel-title__group">
            <span>数据统计图</span>
          </div>
        </div>
        <div className="s29-bottom-left__chart" ref={chartRef} />
      </div>
    </div>
  )
}
