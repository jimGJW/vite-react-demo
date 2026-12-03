/**
 * Screen29 · 通过率 / 达标率环形百分比图（原 centerChartRate.vue）
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'

export default function RateChart({
  id,
  tips,
  textStyle,
  ringColor,
  normal,
  shadowColor,
}) {
  const domRef = useRef(null)

  useEffect(() => {
    const dom = domRef.current
    if (!dom) return undefined

    const chart = echarts.init(dom)
    chart.setOption({
      title: [
        {
          text: `${tips * 1}%`,
          x: 'center',
          y: 'center',
          textStyle: { color: textStyle, fontSize: 16 },
        },
      ],
      series: [
        {
          type: 'pie',
          radius: ['75%', '80%'],
          center: ['50%', '50%'],
          hoverAnimation: false,
          color: ringColor,
          label: { normal: { show: false }, show: false },
          data: [
            {
              value: tips,
              itemStyle: {
                normal: {
                  color: normal,
                  shadowBlur: 10,
                  shadowColor,
                },
                color: normal,
                shadowBlur: 10,
                shadowColor,
              },
            },
            { value: 100 - tips },
          ],
        },
      ],
    })

    const onResize = () => chart.resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      chart.dispose()
    }
  }, [tips, textStyle, ringColor, normal, shadowColor])

  return <div id={id} className="s29-rate-chart" ref={domRef} />
}
