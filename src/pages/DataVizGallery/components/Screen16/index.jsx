/**
 * Screen16 · 大屏 16（厅店营业效能分析）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/16
 * 原页为 jQuery + bootstrap + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/16/
 *   - 样式见 index.scss（已套 .screen-16 命名空间，合并 style.css+office_efficiency_index.css）
 *   - 1 个 echarts 容器（integral_echart）用全量 echarts 入口，模拟配置
 *   - 其余为静态表格和筛选条件，照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状图需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置未前置，此处使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import './index.scss'

const IMG = '/data-viz-gallery/16/static/images'

const barOption = () => ({
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: [{
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    axisLabel: { color: '#fff' },
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
  }],
  yAxis: [{ type: 'value', axisLabel: { color: '#fff' } }],
  series: [{
    name: '营业效能', type: 'bar', barWidth: '60%',
    data: [120, 200, 150, 80, 70, 110, 130],
    itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#00d891' },
      { offset: 1, color: '#00579a' },
    ]) },
  }],
})

export default function Screen16() {
  const rootRef = useRef(null)
  const echartRef = useRef(null)

  useEffect(() => {
    const charts = []
    const chart = echarts.init(echartRef.current)
    chart.setOption(barOption())
    charts.push(chart)
    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-16" ref={rootRef}>
      <div className="container-fluid container-bg office-efficiency-index">
        <div className="row office-header">
          <div className="col-sm-12 col-md-12 pd title-info">厅店营业效能分析</div>
          <div className="col-sm-5 col-md-5 pd analysis-info">XXXX-XXXX</div>
          <div className="col-sm-7 col-md-7 pd analysis-filter">
            <table style={{ width: '100%', height: 48 }}>
              <tr>
                <td style={{ width: '70%', textAlign: 'right' }} />
                <td style={{ width: '15%', textAlign: 'right', paddingLeft: 10, color: '#fff', fontSize: 14, fontWeight: 'bold' }} id="td-data-date" />
                <td style={{ width: '15%' }}>
                  <div className="cust-type-default right" type="2">政企</div>
                  <div className="cust-type-default left active" type="1">公众</div>
                </td>
              </tr>
            </table>
          </div>
          <div id="select-group-channel-tablebar" className="select-group-channel-tablebar">
            <div className="row">
              <div className="col-sm-2 col-md-2 pd" style={{ color: '#fff', height: 40, lineHeight: 35, marginTop: 15, textAlign: 'right', width: 110, fontSize: 15 }}>地域选择：</div>
              <div className="col-sm-4 col-md-4 pd" style={{ height: 40, marginTop: 15 }}>
                <input type="text" id="selectCity" name="cityCode" className="form-control" style={{ width: 150 }} />
              </div>
              <div className="col-sm-2 col-md-2 pd" style={{ color: '#fff', height: 40, lineHeight: 35, marginTop: 15, textAlign: 'right', width: 110, fontSize: 15 }}>区域选择：</div>
              <div className="col-sm-4 col-md-4 pd" style={{ height: 40, marginTop: 15 }}>
                <input type="text" id="selectCounty" name="countyCode" className="form-control" style={{ width: 150 }} />
              </div>
            </div>
            <div className="row">
              <div className="col-sm-2 col-md-2 pd" style={{ color: '#fff', height: 40, lineHeight: 35, marginTop: 15, textAlign: 'right', width: 110, fontSize: 15 }}>渠道名称：</div>
              <div className="col-sm-6 col-md-6 pd" style={{ height: 40, marginTop: 15 }}>
                <input type="text" id="channel_name" name="channelName" className="form-control" style={{ width: 330 }} placeHolder="" />
              </div>
              <div className="col-sm-4 col-md-4 pd" style={{ height: 40, marginTop: 15, textAlign: 'center' }}>
                <button type="button" className="btn btn-info btn-sm" style={{ height: 35, width: 70, marginLeft: 10, background: '#181C41' }}>查询</button>
                <button type="button" className="btn btn-info btn-sm" style={{ height: 35, width: 70, background: '#282C55' }}>重置</button>
              </div>
            </div>
          </div>
        </div>

        <div className="row office-header-content">
          <div className="col-sm-3 col-md-3 pd">
            <div className="col-info">
              <div className="title">门店基本信息</div>
              <div className="content base-info" id="base-info">
                <table>
                  <tr>
                    <td colSpan="4"><div className="channel-name">XXXX</div></td>
                  </tr>
                  <tr>
                    <td>门店名称</td>
                    <td>XXXX门店</td>
                    <td>所属区域</td>
                    <td>华东区</td>
                  </tr>
                  <tr>
                    <td>门店类型</td>
                    <td>旗舰店</td>
                    <td>开业时间</td>
                    <td>2018-01-01</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
          <div className="col-sm-3 col-md-3 pd">
            <div className="col-info">
              <div className="title">人员信息</div>
              <div className="content" id="staff-info">
                <table>
                  <tr>
                    <td>店长</td>
                    <td>张三</td>
                    <td>联系电话</td>
                    <td>13800000000</td>
                  </tr>
                  <tr>
                    <td>员工人数</td>
                    <td>15</td>
                    <td>在岗人数</td>
                    <td>14</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
          <div className="col-sm-3 col-md-3 pd">
            <div className="col-info">
              <div className="title">设备信息</div>
              <div className="content" id="device-info">
                <table>
                  <tr>
                    <td>POS机数量</td>
                    <td>3</td>
                    <td>打印机数量</td>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>扫码枪数量</td>
                    <td>3</td>
                    <td>服务器数量</td>
                    <td>1</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
          <div className="col-sm-3 col-md-3 pd">
            <div className="col-info">
              <div className="title">综合指标</div>
              <div id="integral_echart" className="echart" ref={echartRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
