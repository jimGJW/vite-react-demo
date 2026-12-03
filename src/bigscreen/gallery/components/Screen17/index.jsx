/**
 * Screen17 · 大屏 17（车辆综合管控平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/17
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/17/
 *   - 样式见 index.scss（已套 .screen-17 命名空间，合并 main.css+style.css+style2.0.css）
 *   - 4 个 echarts 容器（char4/echarts_1/chart_2/echart4）用全量 echarts 入口，模拟配置
 *   - myscroll 滚动列表（FontScroll）保留定时滚动逻辑
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置未前置，此处均使用模拟数据。
 *
 * 注意：原页 @font-face 引用的字体文件在源目录中缺失，构建时可能出现资源 404，
 * 不影响功能，业务替换时可补全字体。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const PIC = '/data-viz-gallery/17/images'

const pieOption = (title) => ({
  tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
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

export default function Screen17() {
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

    initChart(refs.current.char4, pieOption('车辆总数'))
    initChart(refs.current.echarts1, barOption('车辆类型'))
    initChart(refs.current.chart2, lineOption('车辆状态'))
    initChart(refs.current.echart4, pieOption('收费站收费数量'))

    /* myscroll 滚动：.myscroll ul */
    const scrollEl = root.querySelector('.myscroll ul')
    let sTimer = null
    if (scrollEl) {
      const rowHeight = 38
      let offset = 0
      const scroll = () => {
        offset += rowHeight
        scrollEl.style.transition = 'margin-top 0.5s'
        scrollEl.style.marginTop = `-${offset}px`
        if (offset >= scrollEl.scrollHeight / 2) {
          offset = 0
          setTimeout(() => {
            scrollEl.style.transition = 'none'
            scrollEl.style.marginTop = '0'
          }, 500)
        }
      }
      sTimer = setInterval(scroll, 2000)
    }

    return () => {
      charts.forEach((c) => c.dispose())
      clearInterval(sTimer)
    }
  }, [])

  const scrollItems = [
    ['小型车', '通过检查站 123 辆'],
    ['中型车', '通过检查站 89 辆'],
    ['大型车', '通过检查站 56 辆'],
    ['校车', '通过检查站 34 辆'],
    ['危险品车', '通过检查站 12 辆'],
  ]

  return (
    <div className="screen-17" ref={rootRef}>
      <header id="header">
        <div className="header">
          <h1>车辆综合管控平台</h1>
        </div>
      </header>

      <section id="data_content">
        <div className="data_info">
          <div className="info_1 fl">
            <div className="text_1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="fl">
                  <img src={`${PIC}/info_${i}.png`} alt="" />
                  <div className="fl count">
                    <p>车辆总数(辆)</p>
                    <p className="conuts">46625</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="info_2 fl">
            <div className="text_2">
              {[6, 7].map((i) => (
                <div key={i} className="fl">
                  <img src={`${PIC}/info_${i}.png`} alt="" />
                  <div className="fl count">
                    <p>车辆总数(辆)</p>
                    <p className="conuts">46625</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="info_3 fr">
            <div className="text_2" />
          </div>
        </div>

        <div className="data_content">
          {/* 左边 */}
          <div className="data_left fl">
            <div className="left_top">
              <div className="info public">
                <div className="min-title"><span>车辆总数</span></div>
                <div id="char4" style={{ width: '100%', height: '100%' }} ref={(el) => { refs.current.char4 = el }} />
                <div className="boxfoot" />
              </div>
              <div className="top_bottom public">
                <div className="min-title"><span>车辆类型</span></div>
                <div id="echarts_1" style={{ width: '100%', height: '100%' }} ref={(el) => { refs.current.echarts1 = el }} />
                <div className="boxfoot" />
              </div>
              <div className="left_bottom public">
                <div className="min-title"><span>车辆状态</span></div>
                <div id="chart_2" style={{ width: '100%', height: '100%' }} ref={(el) => { refs.current.chart2 = el }} />
                <div className="boxfoot" />
              </div>
            </div>
          </div>

          {/* 中间 */}
          <div className="data_c fl">
            <div className="data_c_1">
              <div id="contPar" className="contPar">
                <div id="page1" style={{ zIndex: 1 }}>
                  <div className="title0">车辆综合管控平台</div>
                  <div className="title1">旅游、交通、危险品、校车、大数据</div>
                  <div id="drag-container" style={{ zIndex: 1 }}>
                    <div id="spin-container">
                      <img className="infoBtn" src={`${PIC}/picture/page1_0.png`} alt="" />
                      <img src={`${PIC}/picture/page1_1.png`} alt="" />
                      <img src={`${PIC}/picture/page1_2.png`} alt="" />
                      <img src={`${PIC}/picture/page1_1.png`} alt="" />
                      <img src={`${PIC}/picture/page1_2.png`} alt="" />
                    </div>
                    <div id="ground" />
                  </div>
                  <img className="img3 png" src={`${PIC}/newdz.png`} alt="" />
                </div>
              </div>
            </div>
            <div className="data_c_2 public">
              <div id="echart4" style={{ width: '100%', height: '100%', paddingTop: 10 }} ref={(el) => { refs.current.echart4 = el }} />
              <div className="boxfoot" />
            </div>
          </div>

          {/* 右边 */}
          <div className="data_right fr">
            <div className="right_top">
              <div className="right_info public">
                <div className="min-title"><span>收费站收费数量</span></div>
                <div className="echart wenzi">
                  <div className="gun">
                    <span>小型车</span>
                    <span>中型车</span>
                    <span>大型车</span>
                  </div>
                  <div id="FontScroll" className="myscroll">
                    <ul>
                      {scrollItems.map(([type, desc], i) => (
                        <li key={i}>
                          <span>{type}</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
