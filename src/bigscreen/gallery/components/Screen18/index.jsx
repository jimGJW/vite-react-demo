/**
 * Screen18 · 大屏 18（保税区仓储物流）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/18
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/18/
 *   - 样式见 index.scss（已套 .screen-18 命名空间，合并 reset.css+style.css）
 *   - 2 个 echarts 容器（imple/ship_order）+ home_today 用全量 echarts 入口，模拟配置
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线图需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/index.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const barOption = (title) => ({
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  },
  yAxis: { type: 'value', axisLabel: { color: '#fff' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } } },
  series: [{
    name: title, type: 'bar', data: [120, 200, 150, 80, 70, 110],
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

const pieOption = (title) => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['50%', '55%'],
    data: [
      { value: 335, name: '已出库' },
      { value: 310, name: '待出库' },
      { value: 234, name: '异常' },
    ],
  }],
})

export default function Screen18() {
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

    initChart(refs.current.homeToday, barOption('今天作业趋势图'))
    initChart(refs.current.imple, lineOption('订单执行情况'))
    initChart(refs.current.shipOrder, pieOption('货主订单执行情况'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-18" ref={rootRef}>
      <div id="container">
        <div className="page_top">
          <div className="top_left">
            <div className="logo">
              <img src="/data-viz-gallery/18/images/logo.jpg" alt="" />
            </div>
            <h2 className="wms_name"><span>保税区A仓</span><em>单仓</em></h2>
            <div className="depot">
              <input type="text" placeholder="选择仓库..." readOnly />
              <div className="depo_down">
                <ul>
                  <li>A仓库</li>
                  <li>B仓库</li>
                  <li>C仓库</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="top_time">
            <input type="text" className="time_star" id="time_star" defaultValue="2018-11-11 00:00:00" readOnly />
            <span>至</span>
            <input type="text" className="time_end" id="time_end" defaultValue="2018-12-11 00:00:00" readOnly />
          </div>
        </div>

        <div className="order_list">
          <div className="order"><div className="order_name">总单量</div><h2 className="order_num">204398</h2></div>
          <div className="order"><div className="order_name">总出库量</div><h2 className="order_num">197672</h2></div>
          <div className="order"><div className="order_name">未出库单量</div><h2 className="order_num">1350</h2></div>
          <div className="order"><div className="order_name">今天出库量</div><h2 className="order_num">5414</h2></div>
          <div className="order"><div className="order_name">未开始单量</div><h2 className="order_num">734</h2></div>
        </div>

        <div className="main">
          <div className="main_left fl">
            <div className="home_today">
              <div className="home_tit">今天作业趋势图</div>
              <div className="home_list">
                <div className="home_order">
                  <div className="home_name">新增单量</div>
                  <div className="home_num new_num">86</div>
                </div>
                <div className="home_order">
                  <div className="home_name">拣选单量</div>
                  <div className="home_num jian_num">0</div>
                </div>
                <div className="home_order">
                  <div className="home_name">质检单量</div>
                  <div className="home_num zhi_num">2</div>
                </div>
                <div className="home_order">
                  <div className="home_name">出库单量</div>
                  <div className="home_num chu_num">5</div>
                </div>
              </div>
              <div id="home_today" ref={(el) => { refs.current.homeToday = el }} />
            </div>
            <div id="ship_order" className="ship_order" ref={(el) => { refs.current.shipOrder = el }} />
          </div>

          <div className="main_midd">
            <div id="imple" className="imple" ref={(el) => { refs.current.imple = el }} />
            <div className="order_wait">
              <div className="commis">
                <div className="comm_tit">订单代办事项</div>
                <div className="comm_list">
                  {[
                    ['收货等待', '228'], ['上架等待', '9'], ['分配等待', '0'],
                    ['拣货等待', '0'], ['复核等待', '6'], ['发货等待', '0'], ['异常等待', '0'],
                  ].map(([name, num], i) => (
                    <div key={i} className="comm_list">
                      <div className="comm_cont">
                        <span className="com_name">{name}</span><span className="com_num">{num}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="abort">
                <div className="abot_tit">截止时间出库率</div>
                <div className="abort_box">
                  {['货主1', '货主2', '货主3', '货主4', '货主5', '货主6', '货主7'].map((name, i) => (
                    <div key={i} className="abort_cont">
                      <div className="abort_name">{name}</div>
                      <div className="abort_num">90%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="main_rig">
          <div className="situ_tit">上一小时作业情况</div>
          <div className="situ_use">
            {['货主1', '货主2', '货主3'].map((name, i) => (
              <div key={i} className="situ_list">
                <ul>
                  <li>
                    <div className="situ_top">
                      <span className="situ_name">{name}</span><span className="situ_time">(8点)</span>
                    </div>
                    <div className="lssl">
                      <div className="lsl_name">出库量</div>
                      <div className="lal_num">{[138, 57, 92][i]}</div>
                    </div>
                    <div className="lal_all" />
                    <div className="quan">
                      <div className="quan_name">接单量</div>
                      <div className="quan_num">{[99, 88, 77][i]}</div>
                    </div>
                    <div className="quan_all"><div className="tity" /></div>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
