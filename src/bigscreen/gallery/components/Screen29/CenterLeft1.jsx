/**
 * Screen29 · 左上一（原 views/centerLeft1.vue）
 * 任务通过率玫瑰饼图 + 4 个循环增长的数字翻牌
 * 每个文件只导出一个组件。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import { LEFT1_NUMBERS, ROSE_COLORS, ROSE_DATA } from './data.js'
import { Deco3 } from './Decorations.jsx'
import { DigitalFlop } from './Widgets.jsx'

export default function CenterLeft1() {
  const chartRef = useRef(null)
  const [values, setValues] = useState(() => LEFT1_NUMBERS.map((item) => item.value))

  useEffect(() => {
    const dom = chartRef.current
    if (!dom) return undefined

    const chart = echarts.init(dom)
    chart.setOption({
      color: ROSE_COLORS,
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c} ({d}%)',
      },
      toolbox: { show: true },
      calculable: true,
      legend: {
        orient: 'horizontal',
        icon: 'circle',
        bottom: 0,
        x: 'center',
        data: ['rose1', 'rose2', 'rose3', 'rose4', 'rose5', 'rose6'],
        textStyle: { color: '#fff' },
      },
      series: [
        {
          name: '增值电信业务统计表',
          type: 'pie',
          radius: [10, 60],
          roseType: 'area',
          center: ['50%', '40%'],
          data: ROSE_DATA,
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

  useEffect(() => {
    const timer = setInterval(() => {
      setValues((prev) => prev.map((value, index) => value + index + 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="s29-left1">
      <div className="s29-left1__inner">
        <div className="s29-panel-title">
          <svg viewBox="0 0 16 16" className="s29-icon" aria-hidden="true">
            <rect x="2" y="8" width="3" height="6" fill="#5cd9e8" />
            <rect x="6.5" y="4" width="3" height="10" fill="#5cd9e8" />
            <rect x="11" y="1" width="3" height="13" fill="#5cd9e8" />
          </svg>
          <div className="s29-panel-title__group">
            <span>任务通过率</span>
            <Deco3 className="s29-panel-title__deco" />
          </div>
        </div>

        <div className="s29-left1__chart">
          <div className="s29-left1__chart-dom" ref={chartRef} />
        </div>

        <div className="s29-left1__bottom">
          {LEFT1_NUMBERS.map((item, index) => (
            <div className="s29-left1__data-item" key={item.text}>
              <div className="s29-left1__data-line">
                <DigitalFlop value={values[index]} decimals={1} prefix="￥" />
              </div>
              <p className="s29-left1__data-text">
                {item.text}<span className="s29-yellow">(件)</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
