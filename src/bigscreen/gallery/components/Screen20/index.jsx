/**
 * Screen20 · 大屏 20（消防大数据平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/20
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/20/img/
 *   - 样式见 index.scss（已套 .screen-20 命名空间，合并 main.css+jq22.css）
 *   - 9 个 echarts 容器（echartAqpf/echartsgztj/echartshjtj/echartsjgbj/echartsldbj/echartsrcxj/echartsxfjs/echartszfjgtj/echartWbtj）
 *     用全量 echarts 入口，模拟配置
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置未前置，此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/20/img'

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

export default function Screen20() {
  const rootRef = useRef(null)
  const refs = useRef({})

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const charts = []
    const initChart = (ref, option) => {
      const el = ref
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.current.aqpf, barOption('安全评分'))
    initChart(refs.current.gztj, pieOption('建筑安全评分排名'))
    initChart(refs.current.hjtj, lineOption('消火栓统计'))
    initChart(refs.current.jgbj, barOption('机关单位'))
    initChart(refs.current.ldbj, pieOption('楼道报警'))
    initChart(refs.current.rcxj, barOption('人员巡检'))
    initChart(refs.current.xfjs, lineOption('消防栓'))
    initChart(refs.current.zfjgtj, pieOption('综合评分排名'))
    initChart(refs.current.wbtj, barOption('违章统计'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  const rankItems = [
    ['甘肃省兰州市博物馆', '70'],
    ['残联主要职责', '65'],
    ['委老干部局主要职责', '60'],
    ['公安局主要职责', '55'],
    ['民政局主要职责', '50'],
  ]

  return (
    <div className="screen-20" ref={rootRef}>
      <div className="main" id="appIndex">
        <div className="header">
          <img src={`${IMG}/logo.png`} alt="" style={{ width: 80, height: 84, marginRight: 20 }} />
          <img src={`${IMG}/lzxfdsjpt.png`} alt="智慧消防大数据平台" />
          <div className="dateBox">
            <span id="time">
              {new Date().toLocaleString('zh-CN', { hour12: false })}
            </span>
          </div>
        </div>

        <div className="content">
          {/* 左侧 */}
          <div className="leftBox col-md-2">
            <div className="pingfen">
              <div>
                <div className="pfTitle">
                  <img src={`${IMG}/aqpf.png`} alt="" />
                  <span className="titleText">安全评分</span>
                </div>
                <div className="pfcontent">
                  <div className="leftBox">
                    <img src={`${IMG}/aqdj.png`} alt="" />
                    <span>安全等级</span>
                  </div>
                  <div id="echartAqpf" style={{ width: '105px', height: '105px', paddingLeft: 20, marginBottom: 32 }} ref={(el) => { refs.current.aqpf = el }} />
                </div>
              </div>
            </div>
            <div className="paimin">
              <div>
                <div className="pfTitle" style={{ marginBottom: 30 }}>
                  <img src={`${IMG}/jzaqpf.png`} alt="" style={{ marginRight: 10 }} />
                  <span className="titleText">建筑安全评分排名</span>
                </div>
                <div id="FontScroll">
                  <ul>
                    {rankItems.map(([name, score], i) => (
                      <li key={i}>
                        <a href="#">
                          <span className="leftSpan">{name}</span>
                          <span>{score}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 中间 */}
          <div className="col-md-8">
            <div id="echartsgztj" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.gztj = el }} />
            <div id="echartshjtj" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.hjtj = el }} />
          </div>

          {/* 右侧 */}
          <div className="col-md-2">
            <div id="echartsjgbj" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.jgbj = el }} />
            <div id="echartsldbj" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.ldbj = el }} />
            <div id="echartsrcxj" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.rcxj = el }} />
            <div id="echartsxfjs" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.xfjs = el }} />
            <div id="echartszfjgtj" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.zfjgtj = el }} />
            <div id="echartWbtj" style={{ width: '100%', height: '200px' }} ref={(el) => { refs.current.wbtj = el }} />
          </div>
        </div>
      </div>
    </div>
  )
}
