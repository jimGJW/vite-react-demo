/**
 * Screen19 · 大屏 19（政务大数据共享交换平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/19
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片/字体指向 public/data-viz-gallery/19/
 *   - 样式见 index.scss（已套 .screen-19 命名空间，按 1920px 稿件）
 *   - 7 个 echarts 容器（main1~main7）用全量 echarts 入口，模拟配置
 *   - maquee 滚动列表保留定时滚动逻辑
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 test-1920.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const pieOption = (title) => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['50%', '55%'],
    data: [
      { value: 335, name: '类别A' },
      { value: 310, name: '类别B' },
      { value: 234, name: '类别C' },
      { value: 135, name: '类别D' },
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

export default function Screen19() {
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

    initChart(refs.current.main1, pieOption('资源总量构成'))
    initChart(refs.current.main2, barOption('资源总量统计'))
    initChart(refs.current.main3, pieOption('基础库统计'))
    initChart(refs.current.main5, lineOption('数据共享次数'))
    initChart(refs.current.main6, barOption('主题库统计'))
    initChart(refs.current.main7, pieOption('主题库共享次数'))

    /* marquee 滚动：.maquee ul */
    const maquee = root.querySelector('.maquee ul')
    let mTimer = null
    if (maquee) {
      const scroll = () => {
        maquee.style.transition = 'margin-top 0.5s'
        maquee.style.marginTop = '-39px'
        setTimeout(() => {
          maquee.style.transition = 'none'
          maquee.style.marginTop = '0'
          maquee.appendChild(maquee.querySelector('li:first-child'))
        }, 500)
      }
      mTimer = setInterval(scroll, 2000)
    }

    return () => {
      charts.forEach((c) => c.dispose())
      clearInterval(mTimer)
    }
  }, [])

  const shareList = [
    ['审计局主要职责', '审计局', '08:20:26'],
    ['残联主要职责', '残联', '08:20:36'],
    ['委老干部局主要职责', '老干部局', '08:20:46'],
    ['公安局主要职责', '公安局', '08:20:56'],
    ['民政局主要职责', '民政局', '08:21:04'],
    ['交通运输局主要职责', '交通运输局', '08:21:07'],
  ]

  return (
    <div className="screen-19" ref={rootRef}>
      <div className="container-header">
        <ul className="nowTime">
          <li />
          <li />
        </ul>
        <div className="location">
          <i className="icon iconfont icon-buoumaotubiao23" />
          <span className="areaName" />
        </div>
        <h3>政务大数据共享交换平台</h3>
      </div>

      <div className="container-content">
        <div className="top">
          <div className="count-base">
            <div className="com-count-title">资源总量构成</div>
            <div className="com-screen-content">
              <div id="main1" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.main1 = el }} />
            </div>
            <span className="left-top" />
            <span className="right-top" />
            <span className="left-bottom" />
            <span className="right-bottom" />
          </div>
          <div className="count-resource q1">
            <div className="com-count-title">资源总量统计</div>
            <div className="com-screen-content2">
              <ul className="use-data">
                <li><p className="data-count">15681</p><span className="data-name">数据总量</span></li>
                <li><p className="data-count">1731</p><span className="data-name">更新量</span></li>
                <li><p className="data-count">11753</p><span className="data-name">共享次数</span></li>
              </ul>
              <div className="com-screen-content">
                <div id="main2" style={{ marginTop: 10, width: '100%', height: '240px' }} ref={(el) => { refs.current.main2 = el }} />
              </div>
            </div>
            <span className="left-top" />
            <span className="right-top" />
            <span className="left-bottom" />
            <span className="right-bottom" />
          </div>
          <div className="count-resource q2">
            <div className="com-count-title">基础库统计</div>
            <div className="com-screen-content">
              <ul className="data-label">
                <li className="active" data-type="1">法人库</li>
                <li data-type="2">人口库</li>
                <li data-type="3">电子证照库</li>
              </ul>
              <ul className="use-data" />
              <div id="main3" style={{ marginTop: 10, width: '100%', height: '240px' }} ref={(el) => { refs.current.main3 = el }} />
            </div>
            <span className="left-top" />
            <span className="right-top" />
            <span className="left-bottom" />
            <span className="right-bottom" />
          </div>
        </div>

        <div className="mid">
          <div className="count-share w1">
            <div className="com-count-title">数据共享次数</div>
            <div className="com-screen-content">
              <div className="topRec_List">
                <dl>
                  <dd>资源名称</dd>
                  <dd>调用方</dd>
                  <dd>调用时间</dd>
                </dl>
                <div className="maquee">
                  <ul>
                    {shareList.map(([name, dept, time], i) => (
                      <li key={i}>
                        <div>{name}</div>
                        <div>{dept}</div>
                        <div>{time}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <span className="left-top" />
            <span className="right-top" />
            <span className="left-bottom" />
            <span className="right-bottom" />
          </div>
          <div className="count-share w2">
            <div className="com-count-title">数据共享次数</div>
            <div className="com-screen-content">
              <div id="main5" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.main5 = el }} />
            </div>
            <span className="left-top" />
            <span className="right-top" />
            <span className="left-bottom" />
            <span className="right-bottom" />
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="count-topic e1">
          <div className="com-count-title">主题库统计</div>
          <div className="com-screen-content">
            <div id="main6" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.main6 = el }} />
          </div>
          <span className="left-top" />
          <span className="right-top" />
          <span className="left-bottom" />
          <span className="right-bottom" />
        </div>
        <div className="count-topic e2">
          <div className="com-count-title">主题库共享次数</div>
          <div className="com-screen-content">
            <div id="main7" style={{ width: '100%', height: '300px' }} ref={(el) => { refs.current.main7 = el }} />
          </div>
          <span className="left-top" />
          <span className="right-top" />
          <span className="left-bottom" />
          <span className="right-bottom" />
        </div>
      </div>
      <div className="clearfix" />
    </div>
  )
}
