/**
 * Screen26 · 大屏 26（酒机运行状态）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/26
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/26/img/
 *   - 样式见 index.scss（已套 .screen-26 命名空间，合并 base.css+style.css+scroll.css）
 *   - 12 个 echarts 容器（ychart1~4 / bbchart1~5 / hchart1~3 / bchart1~5）用全量 echarts 入口，模拟配置
 *   - 顶部时钟、下拉选择、工单列表照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/shipei.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import './index.scss'

const IMG = '/data-viz-gallery/26/img'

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

const orderItems = [
  ['私人诊所', '765', '+2.30', 'text-d'],
  ['公立医院', '765', '+2.30', 'text-d'],
  ['民营医院', '765', '-2.30', 'text-s'],
]

export default function Screen26() {
  const rootRef = useRef(null)
  const refs = {
    y1: useRef(null), y2: useRef(null), y3: useRef(null), y4: useRef(null),
    b1: useRef(null), b2: useRef(null), b3: useRef(null), b4: useRef(null), b5: useRef(null),
    h1: useRef(null), h2: useRef(null), h3: useRef(null),
  }

  useEffect(() => {
    const charts = []
    const initChart = (ref, option) => {
      const el = ref.current
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.y1, lineOption('ychart1'))
    initChart(refs.y2, lineOption('ychart2'))
    initChart(refs.y3, lineOption('ychart3'))
    initChart(refs.y4, lineOption('ychart4'))
    initChart(refs.b1, pieOption('bbchart1'))
    initChart(refs.b2, pieOption('bbchart2'))
    initChart(refs.b3, pieOption('bbchart3'))
    initChart(refs.b4, pieOption('bbchart4'))
    initChart(refs.b5, pieOption('bbchart5'))
    initChart(refs.h1, barOption('hchart1'))
    initChart(refs.h2, barOption('hchart2'))
    initChart(refs.h3, barOption('hchart3'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  const orderItems = [
    ['私人诊所', '765', '+2.30', 'text-d'],
    ['公立医院', '765', '+2.30', 'text-d'],
    ['民营医院', '765', '-2.30', 'text-s'],
  ]

  return (
    <div className="screen-26" ref={rootRef}>
      <div className="wrap">
        <div id="showDate" className="showDate" />
        <div className="title">
          酒机运行状态
          <div className="logo" />
        </div>

        <div className="wrap-top cf">
          <div className="wrap-yibiaopan fl">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="fl yibiaopan">
                <div id={`ychart${i}`} style={{ width: '100%', height: '100%' }} ref={refs[`y${i}`]} />
              </div>
            ))}
          </div>
          <div className="wrap-list fl">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="list-item">
                <div className="item1 item fl">滴液压</div>
                <div className="item2 item fl">32</div>
                <div className="item3 item fl">
                  <div id={`bbchart${i}`} style={{ width: '100%', height: '100%' }} ref={refs[`b${i}`]} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="guchang fl">
          <div className="guzhang-title" />
          <div className="guzhang-huan">
            <div id="hchart1" style={{ width: '100%', height: '100%' }} ref={refs.h1} />
          </div>
          <div className="guzhang-daima">
            <div className="guzhang-daima-title">
              <p>故障代码</p>
              <img src={`${IMG}/textpic.png`} alt="" />
            </div>
            <div id="bchart1" style={{ width: '100%', height: '100%' }} ref={refs.b1} />
          </div>
        </div>
        <div className="tingji fl">
          <div className="guzhang-title">
            <div className="guzhang-text">
              <p>酒机停机趋势</p>
              <img src={`${IMG}/textpic.png`} alt="" />
            </div>
          </div>
          <div id="bchart2" style={{ width: '100%', height: '100%' }} ref={refs.b2} />
        </div>
      </div>

      <div className="wrap-mid cf">
        <div className="date-name fl">BL01 275BU</div>
        <div className="date-con fl" />
      </div>

      <div className="wrap-bottom cf">
        <div className="wrap-bottom-left fl select">
          <div className="guzhang-title">
            <div className="guzhang-text">
              <p>当班TPO状态</p>
              <img src={`${IMG}/textpic.png`} alt="" />
            </div>
          </div>
          <div className="from">
            <div className="line">
              <select name="" id="" className="magr">
                <option value="">瓶型</option>
              </select>
              <select name="" id="">
                <option value="">车间</option>
              </select>
            </div>
          </div>
          <div className="layui-input-inline">
            <input type="text" className="layui-input" id="test1" placeholder="检测日期" />
          </div>
          <div id="bchart3" style={{ width: '100%', height: '100%' }} ref={refs.b3} />
        </div>
        <div className="wrap-bottom-mid fl">
          <div className="from">
            <div className="line">
              <select className="mr" name="" id="">
                <option value="">订单</option>
              </select>
              <select className="ml" name="" id="">
                <option value="">维护</option>
              </select>
            </div>
          </div>
          <div className="guzhang-huan l">
            <div id="hchart2" style={{ width: '100%', height: '100%' }} className="hchart2" ref={refs.h2} />
          </div>
          <div className="guzhang-huan r">
            <div id="hchart3" style={{ width: '100%', height: '100%' }} className="hchart3" ref={refs.h3} />
          </div>
        </div>
        <div className="wrap-bottom-right fl">
          <div className="guzhang-title">
            <div className="guzhang-text">
              <p>酒机费用趋势</p>
              <img src={`${IMG}/textpic.png`} alt="" />
            </div>
          </div>
          <div id="bchart5" style={{ width: '100%', height: '100%' }} ref={refs.b5} />
        </div>
      </div>

      <div className="wrap-bottom2 cf select">
        <div className="wrap-bottom-left fl">
          <div className="guzhang-title">
            <div className="guzhang-text">
              <p>当班液位状态</p>
              <img src={`${IMG}/textpic.png`} alt="" />
            </div>
          </div>
          <div className="from">
            <div className="line">
              <select name="" id="">
                <option value="">平均值项1</option>
              </select>
            </div>
          </div>
          <div id="bchart4" style={{ width: '100%', height: '100%' }} ref={refs.b4} />
        </div>
        <div className="wrap-bottom2-right fl">
          <div className="guzhang-title">
            <div className="guzhang-text">
              <p>工单提醒</p>
              <img src={`${IMG}/tixingbg.png`} alt="" className="pic" />
            </div>
          </div>
          <div className="topbg" />
          <div className="g-scroll" id="g-scroll">
            <div className="gongdan-wrap" id="gongdan-wrap">
              {orderItems.map(([name, val, trend, cls], i) => (
                <div key={i} className="fora">
                  <ol>{name}</ol><span>{val}</span><i className={cls}>{trend}</i><div className="forb" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
