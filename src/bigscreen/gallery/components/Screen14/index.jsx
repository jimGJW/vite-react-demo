/**
 * Screen14 · 大屏 14（设备状态监控）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/14
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className
 *   - 样式见 index.scss（已套 .screen-14 命名空间）
 *   - 7 个 echarts 容器（pie-chart/bar-chart/mapadd/line-chart/bars-chart/progress1-chart/radar-chart）
 *     用全量 echarts 入口，模拟配置
 *   - 地图 (maps.js) 配置未前置，mapadd 用模拟 geo + scatter 配置
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     柱状/折线/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 new_file.js / maps.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const pieOption = () => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
  series: [{
    name: '访问来源', type: 'pie', selectedMode: 'single', radius: [0, '60%'], center: ['50%', '42%'],
    label: { position: 'outside', formatter: '{b}:{d}%' },
    data: [
      { value: 556, name: '正常' },
      { value: 100, name: '告警', selected: true },
      { value: 30, name: '离线' },
    ],
  }],
  color: ['#4f8bf9', '#fea31e', '#959595'],
})

const barOption = (data = [20, 60, 82, 60]) => ({
  tooltip: { formatter: '{b}:{c}' },
  grid: { left: '15%', right: '15%', bottom: '20%', top: '20%', containLabel: true, z: 22 },
  xAxis: {
    data: ['NHN', 'TP', 'NP', 'COD'],
    axisLabel: { textStyle: { color: '#fff', fontSize: 12 } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' } },
  series: [{
    name: '', type: 'bar', data,
    itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#00d891' },
      { offset: 1, color: '#00579a' },
    ]) },
  }],
})

const lineOption = () => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    axisLabel: { color: '#fff' },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' } },
  series: [{
    name: '', type: 'line', smooth: true,
    data: [120, 132, 101, 134, 90, 230],
    itemStyle: { color: '#00d891' },
    lineStyle: { width: 2 },
  }],
})

const barsOption = () => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['类别1', '类别2', '类别3', '类别4'],
    axisLabel: { color: '#fff' },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' } },
  series: [{
    name: '', type: 'bar', data: [200, 300, 150, 400],
    itemStyle: { color: '#4f8bf9' },
  }],
})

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

const progress1Option = () => ({
  tooltip: { trigger: 'item' },
  series: [{
    name: '', type: 'gauge', detail: { formatter: '{value}%' },
    data: [{ value: 65.5, name: '在线' }],
  }],
})

const progress2Option = () => ({
  tooltip: { trigger: 'item' },
  series: [{
    name: '', type: 'gauge', detail: { formatter: '{value}%' },
    data: [{ value: 10.5, name: '离线' }],
  }],
})

const mapOption = () => ({
  tooltip: { trigger: 'item' },
  geo: {
    map: 'china',
    roam: true,
    label: { emphasis: { show: false } },
    itemStyle: { areaColor: '#040f3c', borderColor: '#24214e' },
    emphasis: { itemStyle: { areaColor: '#2a93f5' } },
  },
  series: [{
    name: '设备分布', type: 'scatter', coordinateSystem: 'geo',
    data: [
      { name: '北京', value: 100 }, { name: '上海', value: 80 }, { name: '广州', value: 60 },
      { name: '深圳', value: 50 }, { name: '成都', value: 40 },
    ],
    symbolSize: 10,
    itemStyle: { color: '#3ae034' },
  }],
})

export default function Screen14() {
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

    initChart(refs.current.pie, pieOption())
    initChart(refs.current.bar, barOption())
    initChart(refs.current.line, lineOption())
    initChart(refs.current.bars, barsOption())
    initChart(refs.current.radar, radarOption())
    initChart(refs.current.progress1, progress1Option())
    initChart(refs.current.progress2, progress2Option())
    initChart(refs.current.map, mapOption())

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-14" ref={rootRef}>
      <div className="main clearfix">
        {/* 左列 */}
        <div className="main-left">
          <div className="border-container containertop">
            <h5 className="name-title tile-size-color">设备状态</h5>
            <div id="radar" className="radar-wrap">
              <div className="radarkong">
                <p className="tile-size-color">
                  设备总数 :<span className="Totalequipment"> 660个</span> 统计时间 :<span> 2019.03.26 15:28</span>
                </p>
              </div>
              <div className="pie-chart" id="pie-chart" ref={(el) => { refs.current.pie = el }} />
              <ul className="SiteStatusList">
                <li><i className="Statusnormal Statussame" />正常：<span>556</span></li>
                <li><i className="Statusemergency Statussame" />告警：<span>40</span></li>
                <li><i className="StatusOffline Statussame" />离线：<span>30</span></li>
              </ul>
            </div>
          </div>

          <div className="border-container containerbottom">
            <div className="name-title tile-size-color">设备类型分布</div>
            <div className="graduateyear">
              <div className="bar-chart" id="bar-chart" ref={(el) => { refs.current.bar = el }} />
              <ul className="SiteStatusList">
                <li>本周数据</li>
                <li className="DataSwitch">
                  <i className="ThisweekData Datasame" /> <i className="ThisweekData" />
                </li>
                <li className="Defaultgray">本月数据</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 中列 */}
        <div className="main-middle">
          <div className="border-container containertop">
            <div className="name-title tile-size-color">故障设备区域分布情况</div>
            <div id="mapadd" ref={(el) => { refs.current.map = el }}>
              <div className="mapleft">
                <div className="progress2-chart" id="progress2-chart" ref={(el) => { refs.current.progress2 = el }} />
                <a href="###" className="progressMore">更多&gt;</a>
              </div>
              <div className="map-chart" id="map-chart" />
              <ul className="Devicestatus-List">
                <li className="Online2">65.5%<span className="DevicestatusName">在线</span></li>
                <li className="Online2">10.5%<span className="DevicestatusName">离线</span></li>
                <li className="Online2">10.5%<span className="DevicestatusName">维护</span></li>
                <li className="Online2">9.5%<span className="DevicestatusName">故障</span></li>
              </ul>
            </div>
          </div>
          <div className="border-container containerbottom borderno-container">
            <ul className="teacher-pie clearfix">
              <li className="teacherList">
                <div className="name-title tile-size-color">故障时段分布</div>
                <div id="courserate">
                  <div className="line-chart" id="line-chart" ref={(el) => { refs.current.line = el }} />
                  <ul className="SiteStatusList">
                    <li><i className="Statusnormal Statussame" />合计故障次数 <span>556</span></li>
                  </ul>
                </div>
              </li>
              <li className="teacherList">
                <div className="name-title tile-size-color">故障类型分布</div>
                <div className="bars-chart" id="bars-chart" ref={(el) => { refs.current.bars = el }} />
              </li>
            </ul>
          </div>
        </div>

        {/* 右列 */}
        <div className="main-right">
          <div className="border-container containertop">
            <div className="name-title tile-size-color">优秀区域排名</div>
            <div className="progress1-chart" id="progress1-chart" ref={(el) => { refs.current.progress1 = el }} />
          </div>
          <div className="border-container containerbottom">
            <div className="name-title tile-size-color">故障类型分布</div>
            <div id="radar-chart" className="radar-chart" ref={(el) => { refs.current.radar = el }} />
          </div>
        </div>
      </div>
    </div>
  )
}
