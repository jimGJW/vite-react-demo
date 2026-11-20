/**
 * Screen11 · 大屏 11（Echart图例使用）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/11
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/11/
 *   - 样式见 index.scss（已套 .screen-11 命名空间，assets/css/index.css）
 *   - 10 个 echarts 容器（radar/graduateyear/sexrate/householdrate/mapadd/courserate/professionrate/changedetail/juniorservice/edubalance）用全量 echarts 入口，模拟配置
 *   - 地图（mapadd，原页用 shandong.js）保留占位
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     雷达/柱状/饼图/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 assets/js/index.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import './index.scss'

const radarOption = () => ({
  tooltip: { trigger: 'item' },
  radar: {
    indicator: [
      { name: '指标1', max: 100 }, { name: '指标2', max: 100 }, { name: '指标3', max: 100 },
      { name: '指标4', max: 100 }, { name: '指标5', max: 100 },
    ],
  },
  series: [{
    name: '', type: 'radar', data: [{ value: [65, 55, 75, 85, 60], name: '预算分配' }],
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

export default function Screen11() {
  const rootRef = useRef(null)
  const refs = {
    radar: useRef(null), graduateyear: useRef(null), sexrate: useRef(null), householdrate: useRef(null),
    mapadd: useRef(null), courserate: useRef(null), professionrate: useRef(null), changedetail: useRef(null),
    juniorservice: useRef(null), edubalance: useRef(null),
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

    initChart(refs.radar, radarOption())
    initChart(refs.graduateyear, barOption('graduateyear'))
    initChart(refs.sexrate, pieOption('sexrate'))
    initChart(refs.householdrate, pieOption('householdrate'))
    initChart(refs.mapadd, barOption('mapadd'))
    initChart(refs.courserate, pieOption('courserate'))
    initChart(refs.professionrate, pieOption('professionrate'))
    initChart(refs.changedetail, barOption('changedetail'))
    initChart(refs.juniorservice, barOption('juniorservice'))
    initChart(refs.edubalance, pieOption('edubalance'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-11" ref={rootRef}>
      <div className="header">
        Echart图例使用
        <a href="javascript:;" className="a-access">
          <button className="button type1">返回</button>
        </a>
      </div>

      <div className="main clearfix">
        <div className="main-left">
          <div className="border-container">
            <div className="name-title">==</div>
            <div id="radar" ref={refs.radar} />
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
          <div className="border-container">
            <div className="name-title">===</div>
            <div id="graduateyear" ref={refs.graduateyear} />
            <ul className="three-pie clearfix">
              <li>
                <div id="sexrate" ref={refs.sexrate} />
              </li>
              <li>
                <div id="householdrate" ref={refs.householdrate} />
              </li>
            </ul>
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
        </div>

        <div className="main-middle">
          <div className="border-container">
            <div id="mapadd" ref={refs.mapadd} />
            <div className="number-show">
              <ul>
                <li><span className="span-name">第一标准</span></li>
                <li><span className="span-number-show">653</span></li>
                <li><span className="span-name">第二标准</span></li>
                <li><span className="span-number-show">836252</span></li>
                <li><span className="span-name">第三标准</span></li>
                <li><span className="span-number-show">32162</span></li>
              </ul>
            </div>
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
          <div className="border-container">
            <ul className="teacher-pie clearfix">
              <li>
                <div className="name-title">=======</div>
                <div id="courserate" ref={refs.courserate} />
              </li>
              <li>
                <div className="name-title">=======</div>
                <div id="professionrate" ref={refs.professionrate} />
              </li>
            </ul>

            <div className="name-title">===</div>
            <div id="changedetail" ref={refs.changedetail} />
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
        </div>

        <div className="main-right">
          <div className="border-container">
            <div className="name-title">===</div>
            <table className="table table-kingdargen">
              <thead>
                <tr>
                  <th>test1</th>
                  <th>test2</th>
                  <th>test3</th>
                  <th>test4</th>
                  <th>test5</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <tr key={i}>
                    <td>{String.fromCharCode(97 + i)}</td>
                    <td>268</td>
                    <td>212</td>
                    <td>342</td>
                    <td>256</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
          <div className="border-container">
            <div className="name-title">===</div>
            <div id="juniorservice" ref={refs.juniorservice} />
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
          <div className="border-container">
            <div className="name-title">===</div>
            <div id="edubalance" ref={refs.edubalance} />
            <span className="top-left border-span" />
            <span className="top-right border-span" />
            <span className="bottom-left border-span" />
            <span className="bottom-right border-span" />
          </div>
        </div>
      </div>
    </div>
  )
}
