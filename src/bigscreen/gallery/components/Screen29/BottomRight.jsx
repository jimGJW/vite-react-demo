/**
 * Screen29 · 右下（原 views/bottomRight.vue）
 * 工单修复以及满意度统计图（原 bottomRightChart.vue）—— 雷达 + 折线
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import {
  WEEK_CATEGORIES,
  WEEK_LINE_DATA,
  WEEK_MAX_DATA,
  RADAR_MY_DATA,
  RADAR_AVG_DATA,
} from './data.js'
import { Deco2 } from './Decorations.jsx'

export default function BottomRight() {
  const chartRef = useRef(null)

  useEffect(() => {
    const dom = chartRef.current
    if (!dom) return undefined

    const linearYtoG = new echarts.graphic.LinearGradient(0, 0, 1, 1, [
      { offset: 0, color: '#f5b44d' },
      { offset: 1, color: '#28f8de' },
    ])
    const linearGtoB = new echarts.graphic.LinearGradient(0, 0, 1, 0, [
      { offset: 0, color: '#43dfa2' },
      { offset: 1, color: '#28f8de' },
    ])
    const linearBtoG = new echarts.graphic.LinearGradient(0, 0, 1, 0, [
      { offset: 0, color: '#1c98e8' },
      { offset: 1, color: '#28f8de' },
    ])
    const areaBtoG = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: 'rgba(35,184,210,.2)' },
      { offset: 1, color: 'rgba(35,184,210,0)' },
    ])

    const chart = echarts.init(dom)
    chart.setOption({
      title: {
        text: '',
        textStyle: { color: '#D3D6DD', fontSize: 24, fontWeight: 'normal' },
        subtext: `2026/${WEEK_CATEGORIES[6]}`,
        subtextStyle: { color: '#fff', fontSize: 16 },
        top: 50,
        left: 80,
      },
      legend: {
        top: 120,
        left: 80,
        orient: 'vertical',
        itemGap: 15,
        itemWidth: 12,
        itemHeight: 12,
        data: ['平均指标', '我的指标'],
        textStyle: { color: '#fff', fontSize: 14 },
      },
      tooltip: { trigger: 'item' },
      radar: {
        center: ['68%', '27%'],
        radius: '40%',
        name: { color: '#fff' },
        splitNumber: 8,
        axisLine: { lineStyle: { color: linearYtoG, opacity: 0.6 } },
        splitLine: { lineStyle: { color: linearYtoG, opacity: 0.6 } },
        splitArea: {
          areaStyle: {
            color: '#fff',
            opacity: 0.1,
            shadowBlur: 25,
            shadowColor: '#000',
            shadowOffsetX: 0,
            shadowOffsetY: 5,
          },
        },
        indicator: [
          { name: '服务态度', max: 12000 },
          { name: '产品质量', max: 10 },
          { name: '任务效率', max: 12 },
          { name: '售后保障', max: 3.5 },
        ],
      },
      grid: { left: 90, right: 80, bottom: 40, top: '60%' },
      xAxis: {
        type: 'category',
        position: 'bottom',
        axisLine: true,
        axisLabel: { color: 'rgba(255,255,255,.8)', fontSize: 12 },
        data: WEEK_CATEGORIES,
      },
      yAxis: {
        name: '工单',
        nameLocation: 'end',
        nameGap: 24,
        nameTextStyle: { color: 'rgba(255,255,255,.5)', fontSize: 14 },
        max: 12000,
        splitNumber: 4,
        axisLine: { lineStyle: { opacity: 0 } },
        splitLine: { show: true, lineStyle: { color: '#fff', opacity: 0.1 } },
        axisLabel: { color: 'rgba(255,255,255,.8)', fontSize: 12 },
      },
      series: [
        {
          name: '',
          type: 'radar',
          symbolSize: 0,
          data: [
            {
              value: RADAR_AVG_DATA,
              name: '平均指标',
              itemStyle: { color: '#f8d351' },
              lineStyle: { opacity: 0 },
              areaStyle: {
                color: '#f8d351',
                shadowBlur: 25,
                shadowColor: 'rgba(248,211,81,.3)',
                shadowOffsetX: 0,
                shadowOffsetY: -10,
                opacity: 1,
              },
            },
            {
              value: RADAR_MY_DATA,
              name: '我的指标',
              itemStyle: { color: '#43dfa2' },
              lineStyle: { opacity: 0 },
              areaStyle: {
                color: linearGtoB,
                shadowBlur: 15,
                shadowColor: 'rgba(0,0,0,.2)',
                shadowOffsetX: 0,
                shadowOffsetY: 5,
                opacity: 0.8,
              },
            },
          ],
        },
        {
          name: '',
          type: 'line',
          smooth: true,
          symbol: 'emptyCircle',
          symbolSize: 8,
          itemStyle: { color: '#fff' },
          lineStyle: { color: linearBtoG, width: 3 },
          areaStyle: { color: areaBtoG },
          data: WEEK_LINE_DATA,
          markLine: {
            silent: true,
            data: [{ type: 'average', name: '平均值' }],
            precision: 0,
            label: { formatter: '平均值: \n {c}' },
            lineStyle: { color: 'rgba(248,211,81,.7)' },
          },
          tooltip: {
            position: 'top',
            formatter: '{c} m',
            backgroundColor: 'rgba(28,152,232,.2)',
            padding: 6,
          },
        },
        {
          name: '占位背景',
          type: 'bar',
          itemStyle: { show: true, color: '#000', opacity: 0 },
          silent: true,
          barWidth: '50%',
          data: WEEK_MAX_DATA,
          animation: false,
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
    <div className="s29-bottom-right">
      <div className="s29-bottom-right__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <path d="M1 12 5 7l3 3 6-7" stroke="#5cd9e8" strokeWidth="1.6" fill="none" />
            <path d="M1 15h14" stroke="#5cd9e8" strokeWidth="1" opacity="0.6" />
          </svg>
          <div className="s29-panel-title__group">
            <span>工单修复以及满意度统计图</span>
            <Deco2 className="s29-bottom-right__deco" />
          </div>
        </div>
        <div className="s29-bottom-right__chart" ref={chartRef} />
      </div>
    </div>
  )
}
