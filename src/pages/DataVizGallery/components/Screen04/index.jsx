/**
 * Screen04 · 大屏 04（地图数据可视化）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/04
 * 原页为 jQuery + echarts 页面（中国地图），此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/04/
 *   - 样式见 index.scss（已套 .screen-04 命名空间）
 *   - 地图使用 chinaMap（42KB 压缩 geoJSON，来自 china.js）+ mapConfig（城市坐标/航线/option）
 *   - 其余图表（pie/bar/line）用全量 echarts 入口，模拟配置
 *   - 交互：monitor tab 切换、marquee 滚动、order 筛选切换、sales caption 切换
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     散点/柱状/折线/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - vendor-echarts 已在打包中，复用无额外体积增量。
 */
import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import { chinaMap } from './mapData.js'
import { geoCoordMap, mapLines, mapOption } from './mapConfig.js'
import './index.scss'

const PIC = '/data-viz-gallery/04/images'

export default function Screen04() {
  const rootRef = useRef(null)

  /* echarts 容器 refs */
  const pieRef = useRef(null)
  const geoRef = useRef(null)
  const barRef = useRef(null)
  const lineRef = useRef(null)

  /* 状态 */
  const [monitorTab, setMonitorTab] = useState(0)
  const [orderKey, setOrderKey] = useState('day365')
  const [salesType, setSalesType] = useState('year')

  const orderData = {
    day365: { orders: '20,301,987', amount: '99834' },
    day90: { orders: '301,987', amount: '9834' },
    day30: { orders: '1,987', amount: '3834' },
    day1: { orders: '987', amount: '834' },
  }

  const monitorRows = [
    ['20180701', '北京市昌平西路金燕龙写字楼', '1000001'],
    ['20190601', '北京市昌平区城西路金燕龙写字楼', '1000002'],
    ['20190704', '北京市昌平区建材城西路金燕龙写字楼', '1000003'],
    ['20180701', '北京市昌平区建路金燕龙写字楼', '1000004'],
    ['20190701', '北京市昌平区建材城西路金燕龙写字楼', '1000005'],
    ['20190701', '北京市昌平区建材城西路金燕龙写字楼', '1000006'],
    ['20190701', '北京市昌平区建西路金燕龙写字楼', '1000007'],
    ['20190701', '北京市昌平区建材城西路金燕龙写字楼', '1000008'],
    ['20190701', '北京市昌平区建材城西路金燕龙写字楼', '1000009'],
    ['20190710', '北京市昌平区建材城西路金燕龙写字楼', '1000010'],
  ]

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* 注册中国地图 */
    echarts.registerMap('china', chinaMap)

    const charts = []
    const initChart = (ref, option) => {
      const el = ref.current
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    /* pie：点位分布统计（南丁格尔玫瑰图） */
    initChart(pieRef, {
      tooltip: { trigger: 'item', formatter: '{a} <br/>{b} : {c} ({d}%)' },
      series: [{
        name: '地区', type: 'pie', radius: ['10%', '70%'], center: ['50%', '50%'],
        roseType: 'radius',
        data: [
          { value: 20, name: '云南' }, { value: 5, name: '北京' }, { value: 15, name: '山东' },
          { value: 25, name: '河北' }, { value: 20, name: '江苏' }, { value: 35, name: '浙江' },
          { value: 30, name: '四川' }, { value: 40, name: '湖北' },
        ],
        label: { fontSize: 10 },
        labelLine: { length: 8, length2: 10 },
      }],
      color: ['#006cff', '#60cda0', '#ed8884', '#ff9f7f', '#0096ff', '#9fe6b8', '#32c5e9', '#1d9dff'],
    })

    /* geo：设备数据统计（中国地图 + 航线） */
    initChart(geoRef, mapOption())

    /* bar：全国用户总量统计 */
    initChart(barRef, {
      tooltip: { trigger: 'item', axisPointer: { type: 'shadow' } },
      grid: { left: '0', right: '3%', bottom: '3%', top: '5%', containLabel: true, show: true, borderColor: 'rgba(0, 240, 255, 0.3)' },
      xAxis: [{
        type: 'category',
        data: ['上海', '广州', '北京', '深圳', '合肥', '', '......', '', '杭州', '厦门', '济南', '成都', '重庆'],
        axisTick: { alignWithLabel: false, show: false },
        axisLabel: { color: '#4c9bfd' },
      }],
      yAxis: [{
        type: 'value', axisTick: { alignWithLabel: false, show: false },
        axisLabel: { color: '#4c9bfd' },
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
      }],
      series: [{
        name: '用户统计', type: 'bar', barWidth: '60%',
        itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#00fffb' },
          { offset: 1, color: '#0061ce' },
        ]) },
        data: [2100, 1900, 1700, 1560, 1400, { name: '', value: 1200 }, { name: '', value: 1200 }, { name: '', value: 1200 }, 900, 750, 600, 480, 240],
      }],
    })

    /* line：销售额统计 */
    initChart(lineRef, {
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        axisLabel: { color: '#4c9bfd' },
        axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
      },
      yAxis: {
        type: 'value', axisLabel: { color: '#4c9bfd' },
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
      },
      series: [{
        name: '销售额', type: 'line', smooth: true,
        data: [120, 132, 101, 134, 90, 230, 210, 180, 150, 210, 180, 240],
        itemStyle: { color: '#00d891' },
        lineStyle: { width: 2 },
        areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 216, 145, 0.5)' },
          { offset: 1, color: 'rgba(0, 216, 145, 0.1)' },
        ]) },
      }],
    })

    /* marquee 滚动：复制子元素，向上循环滚动 */
    const marquees = root.querySelectorAll('.monitor .marquee')
    const timers = []
    marquees.forEach((marquee) => {
      const rows = marquee.querySelectorAll('.row')
      rows.forEach((row) => marquee.appendChild(row.cloneNode(true)))
      let offset = 0
      const step = () => {
        offset += 0.5
        marquee.style.transform = `translateY(-${offset}px)`
        if (offset >= marquee.scrollHeight / 2) offset = 0
      }
      const id = setInterval(step, 30)
      timers.push(id)
    })

    return () => {
      charts.forEach((c) => c.dispose())
      timers.forEach((t) => clearInterval(t))
    }
  }, [])

  const tabTitles = ['故障设备监控', '异常设备监控']
  const filterItems = [
    { key: 'day365', label: '365天' },
    { key: 'day90', label: '90天' },
    { key: 'day30', label: '30天' },
    { key: 'day1', label: '24小时' },
  ]
  const salesTypes = [
    { key: 'year', label: '年' },
    { key: 'quarter', label: '季' },
    { key: 'month', label: '月' },
    { key: 'week', label: '周' },
  ]

  const currentOrder = orderData[orderKey]

  return (
    <div className="screen-04" ref={rootRef}>
      <div className="viewport">
        {/* 左列 */}
        <div className="column">
          {/* 概览 */}
          <div className="overview panel">
            <div className="inner">
              {[
                ['2,190', '#006cff', '设备总数'],
                ['190', '#6acca3', '季度新增'],
                ['3,001', '#6acca3', '运营设备'],
                ['108', '#ed3f35', '异常设备'],
              ].map(([val, color, label], i) => (
                <div key={i} className="item">
                  <h4>{val}</h4>
                  <span><i className="icon-dot" style={{ color }} />{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 监控 */}
          <div className="monitor panel">
            <div className="inner">
              <div className="tabs">
                {tabTitles.map((title, i) => (
                  <a
                    key={i}
                    href="javascript:;"
                    data-index={i}
                    className={monitorTab === i ? 'active' : ''}
                    onClick={() => setMonitorTab(i)}
                  >
                    {title}
                  </a>
                ))}
              </div>
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="content"
                  style={{ display: monitorTab === i ? 'block' : 'none' }}
                >
                  <div className="head">
                    <span className="col">{i === 0 ? '故障时间' : '异常时间'}</span>
                    <span className="col">设备地址</span>
                    <span className="col">异常代码</span>
                  </div>
                  <div className="marquee-view">
                    <div className="marquee">
                      {monitorRows.map((row, i) => (
                        <div key={i} className="row">
                          <span className="col">{row[0]}</span>
                          <span className="col">{row[1]}</span>
                          <span className="col">{row[2]}</span>
                          <span className="icon-dot" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 点位 */}
          <div className="point panel">
            <div className="inner">
              <h3>点位分布统计</h3>
              <div className="chart">
                <div className="pie" ref={pieRef} />
                <div className="data">
                  <div className="item">
                    <h4>320,11</h4>
                    <span><i className="icon-dot" style={{ color: '#ed3f35' }} />点位总数</span>
                  </div>
                  <div className="item">
                    <h4>418</h4>
                    <span><i className="icon-dot" style={{ color: '#eacf19' }} />本月新增</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 中列 */}
        <div className="column">
          {/* 地图 */}
          <div className="map">
            <h3><span className="icon-cube" />设备数据统计</h3>
            <div className="chart">
              <div className="geo" ref={geoRef} />
            </div>
          </div>

          {/* 用户 */}
          <div className="users panel">
            <div className="inner">
              <h3>全国用户总量统计</h3>
              <div className="chart">
                <div className="bar" ref={barRef} />
                <div className="data">
                  <div className="item">
                    <h4>120,899</h4>
                    <span><i className="icon-dot" style={{ color: '#ed3f35' }} />用户总量</span>
                  </div>
                  <div className="item">
                    <h4>248</h4>
                    <span><i className="icon-dot" style={{ color: '#eacf19' }} />本月新增</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右列 */}
        <div className="column">
          {/* 订单 */}
          <div className="order panel">
            <div className="inner">
              <div className="filter">
                {filterItems.map((item) => (
                  <a
                    key={item.key}
                    href="javascript:;"
                    data-key={item.key}
                    className={orderKey === item.key ? 'active' : ''}
                    onClick={() => setOrderKey(item.key)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="data">
                <div className="item">
                  <h4>{currentOrder.orders}</h4>
                  <span><i className="icon-dot" style={{ color: '#ed3f35' }} />订单量</span>
                </div>
                <div className="item">
                  <h4>{currentOrder.amount}</h4>
                  <span><i className="icon-dot" style={{ color: '#eacf19' }} />销售额(万元)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 销售额 */}
          <div className="sales panel">
            <div className="inner">
              <div className="caption">
                <h3>销售额统计</h3>
                {salesTypes.map((t) => (
                  <a
                    key={t.key}
                    href="javascript:;"
                    data-type={t.key}
                    className={salesType === t.key ? 'active' : ''}
                    onClick={() => setSalesType(t.key)}
                  >
                    {t.label}
                  </a>
                ))}
              </div>
              <div className="chart">
                <div className="label">单位:万</div>
                <div className="line" ref={lineRef} />
              </div>
            </div>
          </div>

          {/* 渠道 */}
          <div className="wrap">
            <div className="channel panel">
              <div className="inner">
                <h3>渠道分布</h3>
                <div className="data">
                  {[
                    ['39', '%', 'icon-plane', '机场'],
                    ['28', '%', 'icon-bag', '商场'],
                    ['20', '%', 'icon-train', '地铁'],
                    ['13', '%', 'icon-ship', '码头'],
                  ].map(([val, unit, icon, label], i) => (
                    <div key={i} className="data item">
                      <h4>{val}<small>{unit}</small></h4>
                      <span><i className={icon} />{label}</span>
                    </div>
                  ))}
                </div>
                <div className="data">
                  {[
                    ['22', '%', 'icon-bus', '公交'],
                    ['18', '%', 'icon-taxi', '出租车'],
                  ].map(([val, unit, icon, label], i) => (
                    <div key={i} className="data item">
                      <h4>{val}<small>{unit}</small></h4>
                      <span><i className={icon} />{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
