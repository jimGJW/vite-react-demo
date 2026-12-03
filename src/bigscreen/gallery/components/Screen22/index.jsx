/**
 * Screen22 · 大屏 22（某公司大数据展示模版）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/22
 * 原页为 jQuery + echarts 页面（中国地图），此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/22/
 *   - 样式见 index.scss（已套 .screen-22 命名空间，style.css 95 行）
 *   - 5 个 echarts 容器（echart2~6）+ 地图（map）用全量 echarts 入口，模拟配置
 *   - 地图复用 Screen04 的 chinaMap（42KB 压缩 geoJSON）+ mapConfig 的 mapOption
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     柱状/折线/饼图/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/js.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { chinaMap } from '@/bigscreen/gallery/components/Screen04/mapData.js'
import { mapOption } from '@/bigscreen/gallery/components/Screen04/mapConfig.js'
import './index.scss'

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

export default function Screen22() {
  const rootRef = useRef(null)
  const refs = useRef({})

  useEffect(() => {
    echarts.registerMap('china', chinaMap)

    const charts = []
    const initChart = (ref, option) => {
      const el = ref
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.current.e2, pieOption('echart2'))
    initChart(refs.current.e3, barOption('echart3'))
    initChart(refs.current.e4, pieOption('echart4'))
    initChart(refs.current.e5, barOption('echart5'))
    initChart(refs.current.e6, pieOption('echart6'))
    initChart(refs.current.map, mapOption())

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-22" ref={rootRef}>
      <div className="head clearfix">
        <h1 className="pulll_left">某公司大数据展示模版标题</h1>
        <div className="menu menu2 pulll_left">
          <ul>
            {['导航标题', '导航标题样式', '导航标题', '导航标题', '导航标题', '导航标题'].map((t, i) => (
              <li key={i}><a href="#">{t}</a></li>
            ))}
          </ul>
        </div>
        <div className="time" id="showTime">2018/6/12 17:00:12</div>
      </div>

      <div className="mainbox">
        <ul className="clearfix nav1">
          <li style={{ width: '22%' }}>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" style={{ height: 330 }}>
                <div className="yqlist">
                  <ul className="clearfix">
                    {[['销售总数(1)', 2634], ['数据展示(2)', 567], ['数据展示(3)', 56345], ['数据展示(4)', 721]].map(([label, val], i) => (
                      <li key={i} className="clearfix">
                        <div className="yq" id="yq">{val}</div>
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" style={{ height: 'auto' }}>
                <div id="echart2" style={{ height: 406 }} ref={(el) => { refs.current.e2 = el }} />
              </div>
            </div>
          </li>
          <li style={{ width: '56%' }}>
            <div className="box">
              <div className="boxnav mapc" style={{ height: 550, position: 'relative' }}>
                <div className="map" id="map" ref={(el) => { refs.current.map = el }} />
              </div>
            </div>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" style={{ height: 250 }} id="echart3" ref={(el) => { refs.current.e3 = el }} />
            </div>
          </li>
          <li style={{ width: '22%' }}>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" id="echart4" style={{ height: 200 }} ref={(el) => { refs.current.e4 = el }} />
            </div>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" id="echart5" style={{ height: 200 }} ref={(el) => { refs.current.e5 = el }} />
            </div>
            <div className="box">
              <div className="tit">模块标题</div>
              <div className="boxnav" id="echart6" style={{ height: 200 }} ref={(el) => { refs.current.e6 = el }} />
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}
