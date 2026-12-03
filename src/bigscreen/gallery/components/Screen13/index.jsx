/**
 * Screen13 · 大屏 13（可视化-数据中心）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/13
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/13/
 *   - 样式见 index.scss（已套 .screen-13 命名空间，comon0.css）
 *   - 9 个 echarts 容器（baseId/threeTasksId/publicityId/questionId/departmentId/coverageId/contentId/publicNumId/yearsNumId）用全量 echarts 入口，模拟配置
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     柱状/折线/饼图/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/app.js 等文件中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const PIC = '/data-viz-gallery/13/images'

const pieOption = (title) => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
  series: [{
    name: title, type: 'pie', radius: ['70%', '80%'], center: ['50%', '55%'],
    label: { normal: { position: 'center' } },
    data: [
      { value: 298, name: '男消费', label: { normal: { formatter: '{c}', textStyle: { fontSize: 20, color: '#fff' } } } },
      { value: 523, name: '女消费', label: { normal: { formatter: '占比64%', textStyle: { color: '#aaa', fontSize: 12 } } }, itemStyle: { normal: { color: 'rgba(255,255,255,.2)' } } },
    ],
  }],
})

const barOption = () => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '0%', top: '0%', right: '0%', bottom: '15%', containLabel: true },
  xAxis: [{
    type: 'category',
    data: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11',
      '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'],
    axisLine: { show: true, lineStyle: { color: 'rgba(255,255,255,.1)', width: 1 } },
    axisTick: { show: false },
    axisLabel: { interval: 0, color: '#fff' },
  }],
  yAxis: [{ type: 'value', axisLine: { show: false }, axisTick: { show: false }, axisLabel: { show: false } }],
  series: [{
    type: 'bar', data: Array.from({ length: 24 }, (_, i) => 20 + ((i * 37) % 70)),
    itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#00d891' },
      { offset: 1, color: '#00579a' },
    ]) },
  }],
})


export default function Screen13() {
  const refs = useRef({})

  useEffect(() => {
    const charts = []
    const initChart = (ref, option) => {
      const el = ref
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.current.base, pieOption('公开数据展示'))
    initChart(refs.current.threeTasks, pieOption('公开数量占比'))
    initChart(refs.current.publicity, pieOption('公开数量占比'))
    initChart(refs.current.question, barOption('数量类型占比'))
    initChart(refs.current.department, barOption('公开占比'))
    initChart(refs.current.coverage, pieOption('关注事项占比'))
    initChart(refs.current.content, pieOption('关注事项占比'))
    initChart(refs.current.publicNum, barOption('发布量'))
    initChart(refs.current.yearsNum, barOption('公开数量'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])


  return (
    <div className="screen-13">
      <div id="particles-js" className="main">
        <div className="main_con">
          <div className="main_top">
            <div className="main_top_left">
              <div className="main_top_left_top">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">公开数据展示</div>
                <div className="main_top_left_top_con">
                  <div className="main_top_left_top_con_list">
                    <span className="main_top_left_c_l_n main_top_left_c_l_n1">0</span>
                    <p>党务公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="main_top_left_c_l_n main_top_left_c_l_n2">0</span>
                    <p>政务公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="main_top_left_c_l_n main_top_left_c_l_n3">0</span>
                    <p>财务公开</p>
                  </div>
                  <div className="main_top_left_top_con_left">
                    <div className="main_top_left_t_c_l_left">
                      <span className="main_top_left_c_l_n main_top_left_c_l_n4">0</span>
                      <p>村务公开</p>
                    </div>
                    <div className="main_top_left_t_c_l_right">
                      <span className="main_top_left_c_l_n main_top_left_c_l_n5">0</span>
                      <p>居务公开</p>
                    </div>
                  </div>
                  <div className="main_top_left_top_con_right main_top_left_top_con_right2">
                    <div className="main_top_left_t_c_r_left">
                      <span className="main_top_left_c_l_n">0</span>
                      <p>公开事项</p>
                    </div>
                    <div className="main_top_left_t_c_r_right">
                      <span className="main_top_left_c_l_n">0</span>
                      <p>公开事项</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="main_top_left_top main_top_left_bottom">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">信息员数据展示</div>
                <div id="baseId" className="main_top_left_top_con" ref={(el) => { refs.current.base = el }} />
              </div>
            </div>

            <div className="main_top_middle">
              <div className="main_top_middle_top_title">
                <img className="title_bg" src={`${PIC}/title_bg.png`} alt="" />
                服务大数据可视化监管平台
              </div>
              <div className="main_top_middle_num_title">公开数量</div>
              <div className="main_top_middle_num">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="main_top_middle_num_list">
                    <img src={`${PIC}/center_num.png`} alt="" />
                    <p className={`main_top_middle_num_list${i}`}>0</p>
                  </div>
                ))}
              </div>
              <div className="main_top_middle_bottom">
                <div className="main_top_middle_bottom_echarts">
                  <img src={`${PIC}/main_top_bottom.png`} alt="" />
                  <div className="main_top_echarts_con">
                    <div className="main_top_echarts_con_title">公开数量占比</div>
                    <div id="threeTasksId" className="main_top_echarts_pie" ref={(el) => { refs.current.threeTasks = el }} />
                  </div>
                </div>
                <div className="main_top_middle_bottom_echarts main_top_middle_bottom_echarts_right">
                  <img src={`${PIC}/main_top_bottom.png`} alt="" />
                  <div className="main_top_echarts_con">
                    <div className="main_top_echarts_con_title">公开数量占比</div>
                    <div id="publicityId" className="main_top_echarts_pie" ref={(el) => { refs.current.publicity = el }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="main_top_left main_top_right">
              <div className="main_top_left_top">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">业务数据展示</div>
                <div className="main_top_left_top_con">
                  <div className="main_top_left_top_con_left">
                    <span className="daysData">0</span>
                    <p>今日公开</p>
                  </div>
                  <div className="main_top_left_top_con_right">
                    <span className="weekData">0</span>
                    <p>本周公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="monthData">0</span>
                    <p>本月公开</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="someThing">0</span>
                    <p>办事指南</p>
                  </div>
                  <div className="main_top_left_top_con_list">
                    <span className="policyData">0</span>
                    <p>政策解读</p>
                  </div>
                </div>
              </div>
              <div className="main_top_left_top main_top_left_bottom">
                <img src={`${PIC}/main_top_left.png`} alt="" />
                <div className="main_top_left_top_title">数据分类占比</div>
                <div id="questionId" className="main_top_left_top_con" ref={(el) => { refs.current.question = el }} />
              </div>
            </div>
          </div>

          <div className="main_middle">
            <div className="main_middle_list">
              <img src={`${PIC}/main_middle.png`} alt="" />
              <div className="main_list_title main_list_title1">示例区域一</div>
              <span className="main_list_title_num main_list_title_num1">0</span>
            </div>
            <div className="main_middle_list">
              <img src={`${PIC}/main_middle.png`} alt="" />
              <div className="main_list_title main_list_title2">示例区域二</div>
              <span className="main_list_title_num main_list_title_num2">0</span>
            </div>
            <div className="main_middle_list">
              <img src={`${PIC}/main_middle.png`} alt="" />
              <div className="main_list_title main_list_title3">示例区域三</div>
              <span className="main_list_title_num main_list_title_num3">0</span>
            </div>
            <div className="main_middle_list">
              <img src={`${PIC}/main_middle.png`} alt="" />
              <div className="main_list_title main_list_title4">示例区域四</div>
              <span className="main_list_title_num main_list_title_num4">0</span>
            </div>
            <div className="main_middle_list">
              <img src={`${PIC}/main_middle.png`} alt="" />
              <div className="main_list_title main_list_title5">示例区域五</div>
              <span className="main_list_title_num main_list_title_num5">0</span>
            </div>
          </div>

          <div className="main_bottom">
            <div className="main_bottom_top">
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top1.png`} alt="" />
                <div className="main_bottom_t_l_title">办事指南</div>
                <div className="main_bottom_t_l_con">
                  <div className="main_bottom_t_l_main">
                    <ul>
                      {[1, 2, 3, 4].map((i) => (
                        <li key={i}>
                          <div className="main_bottom_t_l_main_list">
                            <div className={`main_bottom_t_list_title main_bottom_t_list_title${i}`}>
                              精品可视化模板店里更多哦
                            </div>
                            <div className={`main_bottom_t_list_time main_bottom_t_list_time${i}`}>
                              2020/05/20
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top2.png`} alt="" />
                <div className="main_bottom_t_l_title">信息公开占比</div>
                <div id="departmentId" className="main_bottom_t_l_chart" ref={(el) => { refs.current.department = el }} />
              </div>
              <div className="main_bottom_top_list">
                <img src={`${PIC}/main_bottopm_top1.png`} alt="" />
                <div className="main_bottom_t_l_title">政策速递</div>
                <div className="main_bottom_t_l_con">
                  <div className="main_bottom_t_l_main2">
                    <ul>
                      {[1, 2, 3, 4].map((i) => (
                        <li key={i}>
                          <div className="main_bottom_t_l_main_list">
                            <div className={`main_bottom_t_list_title main_bottom_polity_title${i}`}>
                              精品可视化模板店里更多哦
                            </div>
                            <div className={`main_bottom_t_list_time main_bottom_polity_time1`}>
                              2020/05/20
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="main_bottom_bottom">
              <div className="main_bottom_b_left">
                <img src={`${PIC}/main_bottom_bottom.png`} alt="" />
                <div className="main_bottom_b_title">主要关注事项占比</div>
                <div id="coverageId" className="main_bottom_b_con" ref={(el) => { refs.current.coverage = el }} />
              </div>
              <div className="main_bottom_b_middle1">
                <img src={`${PIC}/main_bootm_middle.png`} alt="" />
                <div className="main_bottom_b_title">关注事项占比</div>
                <div id="contentId" className="main_bottom_b_con main_bottom_b_con2" ref={(el) => { refs.current.content = el }} />
              </div>
              <div className="main_bottom_b_middle2">
                <img src={`${PIC}/main_bootm_middle.png`} alt="" />
                <div className="main_bottom_b_title">信息发布量</div>
                <div id="publicNumId" className="main_bottom_b_con main_bottom_b_con2" ref={(el) => { refs.current.publicNum = el }} />
              </div>
              <div className="main_bottom_b_right">
                <img src={`${PIC}/main_bottom_bottom.png`} alt="" />
                <div className="main_bottom_b_title">X公开数量</div>
                <div id="yearsNumId" className="main_bottom_b_con" ref={(el) => { refs.current.yearsNum = el }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
