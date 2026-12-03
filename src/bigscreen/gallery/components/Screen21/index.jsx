/**
 * Screen21 · 大屏 21（大数据可视化系统数据分析通用模版）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/21
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片/字体指向 public/data-viz-gallery/21/
 *   - 样式见 index.scss（已套 .screen-21 命名空间，comon0.css）
 *   - 9 个 echarts 容器（echarts1~6 / pe01~03）用全量 echarts 入口，模拟配置
 *   - 顶部时钟用 React useEffect 实现
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/js.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/21/images'

const pieOption = (title) => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['50%', '55%'],
    data: [
      { value: 335, name: '类别A' },
      { value: 310, name: '类别B' },
      { value: 234, name: '类别C' },
    ],
  }],
})

const barOption = (title) => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['A', 'B', 'C', 'D', 'E'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{
    name: title, type: 'bar', data: [120, 200, 150, 80, 70],
    itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#00d891' },
      { offset: 1, color: '#00579a' },
    ]) },
  }],
})

const lineOption = (title) => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{
    name: title, type: 'line', smooth: true,
    data: [120, 132, 101, 134, 90, 230],
    itemStyle: { color: '#00d891' },
    lineStyle: { width: 2 },
  }],
})

export default function Screen21() {
  const rootRef = useRef(null)
  const [timeStr, setTimeStr] = useState('')
  const refs = useRef({})

  useEffect(() => {
    /* 时钟 */
    const timer = setInterval(() => {
      const dt = new Date()
      const y = dt.getFullYear()
      const mt = String(dt.getMonth() + 1).padStart(2, '0')
      const day = String(dt.getDate()).padStart(2, '0')
      const h = String(dt.getHours()).padStart(2, '0')
      const m = String(dt.getMinutes()).padStart(2, '0')
      const s = String(dt.getSeconds()).padStart(2, '0')
      setTimeStr(`${y}/${mt}/${day} ${h}:${m}:${s}`)
    }, 1000)

    const charts = []
    const initChart = (ref, option) => {
      const el = ref
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.current.e1, barOption('echarts1'))
    initChart(refs.current.e2, pieOption('echarts2'))
    initChart(refs.current.e3, barOption('echarts3'))
    initChart(refs.current.e4, pieOption('echarts4'))
    initChart(refs.current.e5, lineOption('echarts5'))
    initChart(refs.current.e6, barOption('echarts6'))
    initChart(refs.current.pe1, pieOption('pe01'))
    initChart(refs.current.pe2, pieOption('pe02'))
    initChart(refs.current.pe3, pieOption('pe03'))

    return () => {
      clearInterval(timer)
      charts.forEach((c) => c.dispose())
    }
  }, [])


  return (
    <div className="screen-21" ref={rootRef} style={{ fontSize: '96px' }}>
      <div className="loading">
        <div className="loadbox">
          <img src={`${IMG}/loading.gif`} alt="" />
          页面加载中...
        </div>
      </div>

      <div className="head">
        <h1>大数据可视化系统数据分析通用模版</h1>
        <div className="time" id="showTime">{timeStr}</div>
      </div>

      <div className="mainbox">
        <ul className="clearfix">
          <li>
            <div className="boxall" style={{ height: 'calc(58% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts4" ref={(el) => { refs.current.e4 = el }} />
            </div>
            <div className="boxall" style={{ height: 'calc(42% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts3" ref={(el) => { refs.current.e3 = el }} />
            </div>
          </li>
          <li>
            <div className="boxall" style={{ height: 'calc(20% - .15rem)' }}>
              <ul className="row h100 clearfix">
                <li className="col-6">
                  <div className="sqzs h100">
                    <p>业绩总览</p>
                    <h1><span>30500</span>万</h1>
                  </div>
                </li>
                <li className="col-6">
                  <ul className="row h100 clearfix">
                    <li className="col-4">
                      <div className="tit01">标题名称</div>
                      <div className="piebox" id="pe01" ref={(el) => { refs.current.pe1 = el }} />
                    </li>
                    <li className="col-4">
                      <div className="tit01">标题名称</div>
                      <div className="piebox" id="pe02" ref={(el) => { refs.current.pe2 = el }} />
                    </li>
                    <li className="col-4">
                      <div className="tit01">标题名称</div>
                      <div className="piebox" id="pe03" ref={(el) => { refs.current.pe3 = el }} />
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="boxall" style={{ height: 'calc(38% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts1" ref={(el) => { refs.current.e1 = el }} />
            </div>
            <div className="boxall" style={{ height: 'calc(42% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts2" ref={(el) => { refs.current.e2 = el }} />
            </div>
          </li>
          <li>
            <div className="boxall" style={{ height: 'calc(33.333% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts5" ref={(el) => { refs.current.e5 = el }} />
            </div>
            <div className="boxall" style={{ height: 'calc(33.333% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div id="" style={{ width: '100%', height: '100%' }}>
                <table border="0" cellspacing="0">
                  <thead>
                    <tr>
                      <th></th>
                      <th>字段</th>
                      <th>字段</th>
                      <th>字段</th>
                      <th>字段</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>字段</th>
                      <td>8098</td>
                      <td>19.80%</td>
                      <td>22</td>
                      <td>368</td>
                    </tr>
                    <tr>
                      <th>字段</th>
                      <td>7506</td>
                      <td>6.70%</td>
                      <td>22</td>
                      <td>339</td>
                    </tr>
                    <tr>
                      <th>字段</th>
                      <td>3261</td>
                      <td>32.30%</td>
                      <td>10</td>
                      <td>325.7</td>
                    </tr>
                    <tr>
                      <th>字段</th>
                      <td>1993</td>
                      <td>201%</td>
                      <td>10</td>
                      <td>199</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="boxall" style={{ height: 'calc(33.333% - .15rem)' }}>
              <div className="alltitle">标题名称</div>
              <div className="boxnav" id="echarts6" style={{ height: 'calc(100% - .3rem)' }} ref={(el) => { refs.current.e6 = el }} />
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}
