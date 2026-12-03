import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import ProjectTitle from './ProjectTitle'

const TITLE = {
  order: '01',
  en: 'environmental monitoring',
  cn: '环境监测',
}

const CATEGORIES = ['齿轮箱温度', '机舱温度', '环境温度']
const INITIAL_DATA = [19, 68, 70]

function buildOption(data) {
  return {
    grid: { left: 80, right: 30, bottom: 0, top: 0 },
    xAxis: {
      type: 'value',
      show: false,
      axisTick: { show: false },
      splitLine: { show: false },
      max: 200,
      splitNumber: 4,
    },
    yAxis: {
      type: 'category',
      data: CATEGORIES,
      axisTick: { show: false },
      splitLine: { show: false },
      axisLine: { show: false, lineStyle: { color: '#fff' } },
    },
    series: [
      {
        data,
        type: 'bar',
        showBackground: true,
        backgroundStyle: { color: '#123e59' },
        barCategoryGap: 11,
        itemStyle: {
          normal: {
            label: {
              show: true,
              position: [212, 4],
              formatter: '{c} ℃',
              textStyle: { color: '#1e9ec5', fontSize: 11, fontWeight: 'bolder' },
            },
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#15c5e8' },
              { offset: 1, color: '#15c5e8' },
            ]),
          },
        },
      },
    ],
  }
}

export default function Histogram() {
  const domRef = useRef(null)

  useEffect(() => {
    const el = domRef.current
    if (!el) return undefined
    const chart = echarts.init(el)
    chart.setOption(buildOption(INITIAL_DATA))
    const timer = setInterval(() => {
      const environment = parseInt(Math.random() * 100)
      const cabine = parseInt(Math.random() * 100)
      const gearBox = parseInt(Math.random() * 100)
      chart.setOption({ series: [{ data: [environment, cabine, gearBox] }] })
    }, 3000)
    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [])

  return (
    <div className="s30-histogram">
      <ProjectTitle options={TITLE} />
      <div ref={domRef} className="s30-histogram-chart" />
    </div>
  )
}
