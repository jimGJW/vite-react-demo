/**
 * Screen10 · 大屏 10（无线网络大数据平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/10
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/10/img/
 *   - 样式见 index.scss（已套 .screen-10 命名空间，合并 index.css+style.css）
 *   - 多个 echarts 容器（chart_1~chart_58 等）用全量 echarts 入口，模拟配置
 *   - 地图（chart_map）原页被注释，此处不实现
 *   - 表格（GSM/WCDMA/FDD-LTE/TDD-LTE/WLAN/NB-LOT/LORA）照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/index.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/10/img'

/* 图表容器 id 清单（模块级常量：稳定引用，不触发 effect 重跑） */
const CHART_IDS = ['chart_1', 'chart_2', 'chart_22', 'chart_3', 'chart_33', 'chart_7', 'chart_24', 'chart_15',
  'chart_5', 'chart_52', 'chart_53', 'chart_54', 'chart_55', 'chart_56', 'chart_57', 'chart_58']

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

export default function Screen10() {
  const rootRef = useRef(null)
  const refs = useRef({})
  /* ref 由下方回调在挂载时填充，effect 只按模块级清单初始化 */

  useEffect(() => {
    const charts = []
    const initChart = (id, option) => {
      const el = refs.current[id]
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    CHART_IDS.forEach((id) => {
      initChart(id, id.startsWith('chart_5') ? pieOption(id) : barOption(id))
    })

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])


  return (
    <div className="screen-10" ref={rootRef}>
      <div className="header">
        <div className="bg_header">
          <div className="header_nav fl t_title">
            无线网络大数据平台
          </div>
        </div>
      </div>

      <div className="data_content">
        <div className="data_main">
          <div className="main_left fl">
            <div className="left_1 t_btn6" style={{ cursor: 'pointer' }}>
              <div className="t_line_box"><i className="t_l_line" /><i className="l_t_line" /></div>
              <div className="t_line_box"><i className="t_r_line" /><i className="r_t_line" /></div>
              <div className="t_line_box"><i className="l_b_line" /><i className="b_l_line" /></div>
              <div className="t_line_box"><i className="r_b_line" /><i className="b_r_line" /></div>
              <div className="main_title">
                <img src={`${IMG}/t_1.png`} alt="" />
                网络规划
              </div>
              <div id="chart_1" className="chart" style={{ width: '100%', height: '230px' }} ref={(el) => { refs.current.chart_1 = el }} />
            </div>
            <div className="left_2" style={{ cursor: 'pointer', width: '100%', height: '100%', boxSizing: 'border-box', border: '1px solid #2C58A6', position: 'relative', boxShadow: '0 0 10px #2C58A6' }}>
              <div className="t_line_box"><i className="t_l_line" /><i className="l_t_line" /></div>
              <div className="t_line_box"><i className="t_r_line" /><i className="r_t_line" /></div>
              <div className="t_line_box"><i className="l_b_line" /><i className="b_l_line" /></div>
              <div className="t_line_box"><i className="r_b_line" /><i className="b_r_line" /></div>
              <div className="main_title">
                <img src={`${IMG}/t_1.png`} alt="" />
                网络设计
              </div>
              <div className="">
                <div id="chart_2" className="left-y chart t_btn9" style={{ width: '49%', height: '220px', display: 'inline', float: 'left' }} ref={(el) => { refs.current.chart_2 = el }} />
                <div id="chart_22" className="right-y chart t_btn9" style={{ width: '49%', height: '220px', display: 'inline', float: 'left' }} ref={(el) => { refs.current.chart_22 = el }} />
                <div className="clear" />
              </div>
              <div className="wlsj-down">
                <div id="chart_3" className="echart t_btn7" style={{ width: '100%', height: '230px', zIndex: 9999 }} ref={(el) => { refs.current.chart_3 = el }} />
              </div>
              <div className="wlsj-down2">
                <div id="chart_33" className="echart t_btn7" style={{ width: '100%', height: '197px', zIndex: 9999, marginBottom: 10 }} ref={(el) => { refs.current.chart_33 = el }} />
              </div>
            </div>
          </div>

          <div className="main_center fl">
            <div className="center_text">
              <div className="t_line_box"><i className="t_l_line" /><i className="l_t_line" /></div>
              <div className="t_line_box"><i className="t_r_line" /><i className="r_t_line" /></div>
              <div className="t_line_box"><i className="l_b_line" /><i className="b_l_line" /></div>
              <div className="t_line_box"><i className="r_b_line" /><i className="b_r_line" /></div>
              <div className="main_title">
                <img src={`${IMG}/t_3.png`} alt="" />
                无线网络大数据采集终端/模块--监控点
              </div>
              <div className="bottom_center fl">
                <div className="main_table t_btn8" style={{ width: '100%', marginTop: 20, borderBottom: '1px solid #3d5569' }}>
                  <table className="centertable">
                    <thead>
                      <tr>
                        <th className="centerdata-th" colSpan="2">GSM</th>
                        <th className="centerdata-th" colSpan="2">WCDMA</th>
                        <th className="centerdata-th" colSpan="2">FDD-LTE</th>
                        <th className="centerdata-th" colSpan="2">TDD-LTE</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="centertable-td" style={{ backgroundColor: '#072951', boxShadow: '-10px 0px 15px #2C58A6 inset,10px 0px 15px #2C58A6 inset' }}>
                        <td>基站</td>
                        <td name="id" id="id">88888</td>
                        <td>基站</td>
                        <td name="id" id="id">111111</td>
                        <td>AP</td>
                        <td name="id" id="id">333333</td>
                        <td>基站</td>
                        <td name="id" id="id">999999</td>
                      </tr>
                      <tr className="centertable-td" style={{ backgroundColor: '#072951', boxShadow: '-10px 0px 15px #2C58A6 inset,10px 0px 15px #2C58A6 inset' }}>
                        <td>DAS</td>
                        <td name="id" id="id">18888</td>
                        <td>DAS</td>
                        <td name="id" id="id">18888</td>
                        <td>AC</td>
                        <td name="id" id="id">18888</td>
                        <td>DAS</td>
                        <td name="id" id="id">18888</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="main_table t_btn8" style={{ width: '100%', marginTop: 10, borderBottom: '1px solid #3d5569' }}>
                  <table className="centertable">
                    <thead>
                      <tr>
                        <th className="centerdata-th" colSpan="2">WLAN</th>
                        <th className="centerdata-th" colSpan="2">NB-LOT</th>
                        <th className="centerdata-th" colSpan="2">LORA</th>
                        <th className="centerdata-th" colSpan="4">三维通信物联网</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="centertable-td2" style={{ backgroundColor: '#072951', boxShadow: '-10px 0px 15px #2C58A6 inset,10px 0px 15px #2C58A6 inset' }}>
                        <td>基站</td>
                        <td name="id" id="id">8888</td>
                        <td>基站</td>
                        <td name="id" id="id">1111</td>
                        <td>基站</td>
                        <td name="id" id="id">999</td>
                        <td>智慧天线</td>
                        <td name="id" id="id">7735</td>
                        <td>智慧井盖</td>
                        <td name="id" id="id">832</td>
                      </tr>
                      <tr className="centertable-td2" style={{ backgroundColor: '#072951', boxShadow: '-10px 0px 15px #2C58A6 inset,10px 0px 15px #2C58A6 inset' }}>
                        <td>DAS</td>
                        <td name="id" id="id">1888</td>
                        <td>基站</td>
                        <td name="id" id="id">188</td>
                        <td>基站</td>
                        <td name="id" id="id">188</td>
                        <td>智慧灯杆</td>
                        <td name="id" id="id">938</td>
                        <td>智慧眼镜</td>
                        <td name="id" id="id">139</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="" style={{ position: 'relative', overflow: 'hidden', width: 730, height: 560, padding: 0, margin: 0 }}>
                  <div id="chart_7" className="chart t_btn9" style={{ width: '100%', height: '560px' }} ref={(el) => { refs.current.chart_7 = el }} />
                </div>
                <div className="">
                  <div id="chart_24" className="left-y chart t_btn9" style={{ width: '35%', height: '160px', display: 'inline', float: 'left', marginBottom: 2 }} ref={(el) => { refs.current.chart_24 = el }} />
                  <div id="chart_15" className="right-y chart t_btn9" style={{ width: '65%', height: '160px', display: 'inline', float: 'left', marginBottom: 2 }} ref={(el) => { refs.current.chart_15 = el }} />
                  <div className="clear" />
                </div>
              </div>
            </div>
          </div>

          <div className="main_right fr">
            <div className="right_2" style={{ marginBottom: 30 }}>
              <div className="t_line_box"><i className="t_l_line" /><i className="l_t_line" /></div>
              <div className="t_line_box"><i className="t_r_line" /><i className="r_t_line" /></div>
              <div className="t_line_box"><i className="l_b_line" /><i className="b_l_line" /></div>
              <div className="t_line_box"><i className="r_b_line" /><i className="b_r_line" /></div>
              <div className="main_title">
                <img src={`${IMG}/t_5.png`} alt="" />
                网络维护
              </div>
              <div>
                {['chart_5', 'chart_52', 'chart_53', 'chart_54'].map((id) => (
                  <div key={id} id={id} className="echart fl t_btn4" style={{ width: '25%', height: '100px', cursor: 'pointer' }} ref={(el) => { refs.current[id] = el }} />
                ))}
              </div>
              <div>
                {['chart_55', 'chart_56', 'chart_57', 'chart_58'].map((id) => (
                  <div key={id} id={id} className="echart fl t_btn4" style={{ width: '25%', height: '100px', cursor: 'pointer' }} ref={(el) => { refs.current[id] = el }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
