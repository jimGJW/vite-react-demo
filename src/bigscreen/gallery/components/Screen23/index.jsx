/**
 * Screen23 · 大屏 23（大数据可视化通用模版）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/23
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/23/
 *   - 样式见 index.scss（已套 .screen-23 命名空间，comon0.css）
 *   - 6 个 echarts 容器（echarts1~3 / pe01~03 / lastecharts）用全量 echarts 入口，模拟配置
 *   - 顶部时钟、静态统计卡片照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置未前置，此处均使用模拟数据。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/23/images'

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

export default function Screen23() {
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
      setTimeStr(`${y}年${mt}月${day}日${h}时${m}分${s}秒`)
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

    initChart(refs.current.e3, barOption('echarts3'))
    initChart(refs.current.p1, pieOption('pe01'))
    initChart(refs.current.p2, pieOption('pe02'))
    initChart(refs.current.p3, pieOption('pe03'))
    initChart(refs.current.e1, barOption('echarts1'))
    initChart(refs.current.e2, pieOption('echarts2'))
    initChart(refs.current.last, barOption('lastecharts'))

    return () => {
      clearInterval(timer)
      charts.forEach((c) => c.dispose())
    }
  }, [])

  return (
    <div className="screen-23" ref={rootRef} style={{ fontSize: '96px' }}>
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
            <div className="boxall" style={{ height: 'calc(15% - .15rem)' }}>
              <ul className="row h100 row1">
                {[1, 4, 5].map((i, idx) => (
                  <li key={idx} className="col-4">
                    <div className="bar1">
                      <img src={`${IMG}/icon${i}.png`} alt="" />
                      <h3><span>字段名称</span>{[200, 1200, 150][idx]}个</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="boxall" style={{ height: 'calc(43% - .15rem)' }}>
              <ul className="sec h100">
                {[
                  ['icon4.png', '字段名称', '24356件', '同比', '34%', 'up.png'],
                  ['icon5.png', '字段名称', '243567封', '同比', '34%', 'up.png'],
                  ['icon6.png', '字段名称', '24356笔', '同比', '50%', 'down.png'],
                ].map(([icon, name, val, cmp, pct, arrow], i) => (
                  <li key={i}>
                    <div>
                      <p><img src={`${IMG}/${icon}`} alt="" />{name}</p>
                      <div className="barnav">
                        <div className="bar2"><span style={{ width: '50%' }} /></div>
                        <span>{val}</span>
                      </div>
                    </div>
                    <div className="zaf">
                      <p>{cmp}</p>
                      <p><span>{pct}<i>%</i></span><img src={`${IMG}/${arrow}`} alt="" /></p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="boxall" style={{ height: 'calc(42% - .15rem)' }}>
              <div className="alltitle">模块标题</div>
              <div className="boxnav" id="echarts3" ref={(el) => { refs.current.e3 = el }} />
            </div>
          </li>
          <li>
            <div className="boxall" style={{ height: 'calc(20% - .15rem)' }}>
              <ul className="row h100 clearfix">
                <li className="col-6">
                  <div className="sqzs h100">
                    <p>业绩总览</p>
                    <h1>1938272</h1>
                  </div>
                </li>
                <li className="col-6">
                  <ul className="row h100 clearfix">
                    {[1, 2, 3].map((i) => (
                      <li key={i} className="col-4">
                        <div className="tit01">字段名称</div>
                        <div className="piebox" id={`pe0${i}`} ref={(el) => { refs.current[`p${i}`] = el }} />
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
            <div className="boxall" style={{ height: 'calc(38% - .15rem)' }}>
              <div className="alltitle">模块标题</div>
              <div className="boxnav h100" id="echarts1" ref={(el) => { refs.current.e1 = el }} />
            </div>
            <div className="boxall" style={{ height: 'calc(42% - .15rem)' }}>
              <div className="alltitle">模块标题 </div>
              <div className="boxnav" id="echarts2" ref={(el) => { refs.current.e2 = el }} />
            </div>
          </li>
          <li>
            <div className="boxall" style={{ height: 'calc(15% - .15rem)' }}>
              <ul className="row h100 row1">
                {[['icon7.png', '251项'], ['icon8.png', '34家'], ['icon9.png', '150项']].map(([icon, val], i) => (
                  <li key={i} className="col-4">
                    <div className="bar1 bar2">
                      <img src={`${IMG}/${icon}`} alt="" />
                      <h3><span>字段名称</span>{val}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="boxall" style={{ height: 'calc(43% - .15rem)' }}>
              <div className="alltitle">模块标题</div>
              <div className="boxnav" id="lastecharts" ref={(el) => { refs.current.last = el }} />
            </div>
            <div className="boxall" style={{ height: 'calc(42% - .15rem)' }}>
              <div className="alltitle">排行榜</div>
              <div className="boxnav paim">
                <ul className="h100">
                  {[1, 2, 3].map((i) => (
                    <li key={i}>
                      <span>{i}</span>
                      <div className="pmnav">
                        <p>标题名称标题名称标题名称标题名称</p>
                        <div className="pmbar"><span style={{ width: '100%' }} /><i>500</i></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}
