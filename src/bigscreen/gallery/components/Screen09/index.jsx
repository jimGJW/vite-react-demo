/**
 * Screen09 · 大屏 09（交通大数据分析平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/09
 * 原页为 jQuery + echarts + swiper 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/09/
 *   - 样式见 index.scss（已套 .screen-09 命名空间）
 *   - 9 个 echarts 容器（main1~main9）用全量 echarts 入口，模拟配置
 *   - swiper 轮播容器（visual_swiper1/2）简化为静态显示首屏（main3/main4）
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     散点/柱状/折线/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 option1~option9 在 visual.js / chartMap.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const PIC = '/data-viz-gallery/09/images'

const pieOption = (title) => ({
  title: { text: title, left: 'center', top: '10%', textStyle: { color: '#fff', fontSize: 14 } },
  tooltip: { trigger: 'item' },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['50%', '55%'],
    data: [
      { value: 335, name: '小型车' },
      { value: 310, name: '中型车' },
      { value: 234, name: '大型车' },
    ],
  }],
})

const barOption = (title) => ({
  title: { text: title, left: 'center', top: '8%', textStyle: { color: '#fff', fontSize: 14 } },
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
  title: { text: title, left: 'center', top: '8%', textStyle: { color: '#fff', fontSize: 14 } },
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

export default function Screen09() {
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

    initChart(refs.current.main1, barOption('交通流量'))
    initChart(refs.current.main2, lineOption('交通工具流量'))
    initChart(refs.current.main3, pieOption('本月发生事件'))
    initChart(refs.current.main31, pieOption('本月发生事件'))
    initChart(refs.current.main4, barOption('收费站收费排行'))
    initChart(refs.current.main41, barOption('收费站收费排行'))
    initChart(refs.current.main5, barOption('今日实时收费'))
    initChart(refs.current.main6, lineOption('今日实时收费'))
    initChart(refs.current.main7, pieOption('今日实时收费'))
    initChart(refs.current.main8, barOption('中间地图'))
    initChart(refs.current.main9, pieOption('收费站收费量'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-09" ref={rootRef}>
      <div id="load">
        <div className="load_img">
          <img className="jzxz1" src={`${PIC}/jzxz1.png`} alt="" />
          <img className="jzxz2" src={`${PIC}/jzxz2.png`} alt="" />
        </div>
      </div>

      <div className="head_top">
        <img className="img-responsive" src={`${PIC}/jcdsj_logo.png`} alt="" />
      </div>

      <div className="visual">
        <div className="visual_left">
          <div className="visual_box">
            <div className="visual_title">
              <span>交通流量</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="visual_chart" id="main1" ref={(el) => { refs.current.main1 = el }} />
          </div>
          <div className="visual_box">
            <div className="visual_title">
              <span>交通工具流量</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="visual_chart" id="main2" ref={(el) => { refs.current.main2 = el }} />
          </div>
          <div className="visual_box">
            <div className="visual_title">
              <span>收费站车流量</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="visual_chart sfzcll" id="sfzcll">
              <a>运输方式</a>
              <a>客运量</a>
              <a>货运量</a>
              <div className="sfzcll_pos_box">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="sfzcll_box">
                    {[1, 2, 3, 4].map((j) => (
                      <img key={j} className="sfzcll_bkJk" src={`${PIC}/ksh34.png`} alt="" />
                    ))}
                    <label><img src={`${PIC}/ksh35.png`} alt="" />公路运输</label>
                    <div className="sfzcll_smallBk">
                      <div className="ygl"><span>4347.2万</span>人</div>
                    </div>
                    <div className="sfzcll_smallBk">
                      <div className="ygh"><span>4347.2万</span>人</div>
                    </div>
                    <div className="clear" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="visual_con">
          <div className="visual_conTop">
            {[
              ['当前警情数(起)', '67', '+3%', '-2%'],
              ['区域拥堵指数', '1.4', '缓行', '平均车速 120 KM/H'],
              ['当前警情数(起)', '99', '+3%', '-2%'],
              ['当前警情数(起)', '7421', 'null', '月环比 -2%'],
            ].map(([title, val, item1, item2], i) => (
              <div key={i} className={`visual_conTop_box visual_conTop${i % 2 + 1}`}>
                <div>
                  <h3>{title}</h3>
                  <p>{val}</p>
                  <div className="conTop_smil">
                    <a className="sz">日环比:<span>{item1}</span><i className="fa fa-long-arrow-up" /></a>
                    <a className="xd">周环比:<span>{item2}</span><i className="fa fa-long-arrow-down" /></a>
                  </div>
                </div>
              </div>
            ))}
            <div className="clear" />
          </div>

          <div className="visual_conBot">
            <img className="visual_conBot_l" src={`${PIC}/ksh42.png`} alt="" />
            <img className="visual_conBot_2" src={`${PIC}/ksh43.png`} alt="" />
            <img className="visual_conBot_3" src={`${PIC}/ksh44.png`} alt="" />
            <img className="visual_conBot_4" src={`${PIC}/ksh45.png`} alt="" />
            <div className="visual_chart_text">
              <h1>出行服务+大数据</h1>
              <h2>交通大数据分析平台</h2>
            </div>
            <div className="visual_chart" id="main8" ref={(el) => { refs.current.main8 = el }} />
            <div className="visual_conBot_bot">
              <div className="visualSssf_left">
                <h3>今日实时收费</h3>
                {['全省数据', '大同北', '大同南', '朔州', '吕梁北', '吕梁南', '太原', '晋中', '太旧', '长治'].map((name, i) => (
                  <a key={i} className={i === 7 ? 'active' : ''} style={{ display: 'block' }}>
                    {name}
                  </a>
                ))}
              </div>
              <div className="visualSssf_right">
                {['main5', 'main6', 'main7'].map((id, i) => (
                  <div key={i} className="visualSssf_right_box" id={id} ref={(el) => { refs.current[id] = el }} />
                ))}
              </div>
              <div className="clear" />
            </div>
          </div>
        </div>

        <div className="visual_right">
          <div className="visual_box">
            <div className="visual_title">
              <span>本月发生事件</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="swiper-container visual_swiper1 visual_chart">
              <div className="swiper-wrapper">
                <div className="swiper-slide" id="main3" ref={(el) => { refs.current.main3 = el }} />
                <div className="swiper-slide" id="main31" ref={(el) => { refs.current.main31 = el }} />
              </div>
            </div>
          </div>
          <div className="visual_box visualSfzsfl">
            <div className="visual_title">
              <span>收费站收费量</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="visual_chart" id="main9" ref={(el) => { refs.current.main9 = el }} />
            <div className="visual_table">
              <table>
                <thead>
                  <tr>
                    <td>小型车</td>
                    <td>中型车</td>
                    <td>大型车</td>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4].map((i) => (
                    <tr key={i}>
                      <td>2486万</td>
                      <td>2486万</td>
                      <td>2486万</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="visual_box">
            <div className="visual_title">
              <span>收费站收费排行</span>
              <img src={`${PIC}/ksh33.png`} alt="" />
            </div>
            <div className="swiper-container visual_swiper2 visual_chart">
              <div className="swiper-wrapper">
                <div className="swiper-slide" id="main4" ref={(el) => { refs.current.main4 = el }} />
                <div className="swiper-slide" id="main41" ref={(el) => { refs.current.main41 = el }} />
              </div>
            </div>
          </div>
        </div>
        <div className="clear" />
      </div>
    </div>
  )
}
