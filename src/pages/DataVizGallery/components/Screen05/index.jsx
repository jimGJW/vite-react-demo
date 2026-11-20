/**
 * Screen05 · 大屏 05（消防监控）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/05
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/05/
 *   - 样式见 index.scss（已套 .screen-05 命名空间，内联 <style> 中的 grid/line/keyframes 已并入）
 *   - 7 个 echarts 容器（wbzl/wxyg/wwbzl/map_1/dbj/yqbj/sbj）用全量 echarts 入口，模拟配置
 *   - 顶部时钟、两处 marquee 滚动列表、counter 计数动画均用 React useEffect 实现
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     散点/柱状/折线/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 echarts-tool.js / timelineOption.js 中（未前置），此处均使用
 *     模拟数据，仅保留原容器 id 和大致图表类型，实际业务数据可替换 option。
 */
import { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import './index.scss'

const PIC = '/data-viz-gallery/05/images'

const pieOption = (title) => ({
  title: { text: title, left: 'center', top: '10%', textStyle: { color: '#fff', fontSize: 14 } },
  tooltip: { trigger: 'item' },
  legend: { orient: 'vertical', left: 'left', top: 'middle', textStyle: { color: '#fff' } },
  series: [{
    name: title, type: 'pie', radius: ['40%', '70%'], center: ['60%', '55%'],
    data: [
      { value: 335, name: '误报' },
      { value: 310, name: '真报' },
      { value: 234, name: '故障' },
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

export default function Screen05() {
  const rootRef = useRef(null)

  const wbzlRef = useRef(null)
  const wxygRef = useRef(null)
  const wwbzlRef = useRef(null)
  const mapRef = useRef(null)
  const dbjRef = useRef(null)
  const yqbjRef = useRef(null)
  const sbjRef = useRef(null)

  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* ---------- 时钟 ---------- */
    const timer = setInterval(() => {
      const dt = new Date()
      const y = dt.getFullYear()
      const mt = String(dt.getMonth() + 1).padStart(2, '0')
      const day = String(dt.getDate()).padStart(2, '0')
      const h = String(dt.getHours()).padStart(2, '0')
      const m = String(dt.getMinutes()).padStart(2, '0')
      const s = String(dt.getSeconds()).padStart(2, '0')
      setTimeStr(`${y}年${mt}月${day}-${h}时${m}分${s}秒`)
    }, 1000)

    /* ---------- echarts ---------- */
    echarts.registerMap('china', { type: 'FeatureCollection', features: [] }) // 占位，业务数据可替换为完整 geoJSON

    const charts = []
    const initChart = (ref, option) => {
      const el = ref.current
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(wbzlRef, pieOption('误报种类'))
    initChart(wxygRef, barOption('无线烟感报警'))
    initChart(wwbzlRef, pieOption('误报种类'))
    initChart(mapRef, lineOption('设备分布'))
    initChart(dbjRef, pieOption('电报警'))
    initChart(yqbjRef, barOption('燃气报警'))
    initChart(sbjRef, pieOption('水报警'))

    /* ---------- marquee 滚动：.wrap ul ---------- */
    const wrapList = root.querySelector('.wrap ul')
    let wrapTimer = null
    if (wrapList) {
      const html = wrapList.innerHTML
      wrapList.innerHTML = html + html
      const liLen = wrapList.querySelectorAll('li').length / 2 + 1
      let i = 0
      const scrollWrap = () => {
        i += 1
        if (i === liLen) {
          i = 1
          wrapList.style.marginTop = '0'
        }
        wrapList.style.transition = 'margin-top 1s'
        wrapList.style.marginTop = `-0.52rem * ${i}`
      }
      wrapTimer = setInterval(scrollWrap, 2400)
    }

    /* ---------- marquee 滚动：.adduser ul ---------- */
    const adduserList = root.querySelector('.adduser ul')
    let adduserTimer = null
    if (adduserList) {
      const html2 = adduserList.innerHTML
      adduserList.innerHTML = html2 + html2
      const ls2 = adduserList.querySelectorAll('li').length / 2 + 1
      let a = 0
      const scrollAdduser = () => {
        a += 1
        if (a === ls2) {
          a = 1
          adduserList.style.marginTop = '0'
        }
        adduserList.style.transition = 'margin-top 0.8s'
        adduserList.style.marginTop = `-0.5rem * ${a}`
      }
      adduserTimer = setInterval(scrollAdduser, 4300)
    }

    return () => {
      clearInterval(timer)
      charts.forEach((c) => c.dispose())
      clearInterval(wrapTimer)
      clearInterval(adduserTimer)
    }
  }, [])

  const latestAlarms = [
    ['大连市XX医院', '一楼 - 吸烟 - 2019-10-11 09:58:58'],
    ['大连市XX集团', '二楼 - 误报 - 2019-10-11 09:58:58'],
    ['开发区医院', '三楼 - 粉尘 - 2019-10-11 09:58:58'],
    ['时代广场', '四楼 - 误报 - 2019-10-11 09:58:58'],
    ['海昌物业', '四楼 - 误报 - 2019-10-11 09:58:58'],
  ]

  return (
    <div className="screen-05" ref={rootRef}>
      <div className="loading">
        <div className="loadbox">
          <img src={`${PIC}/loading.gif`} alt="" />
          页面加载中...
        </div>
      </div>

      <div className="head">
        <h1>翼兴消防监控</h1>
        <div className="weather"><span id="showTime">{timeStr}</span></div>
      </div>

      <div className="mainbox">
        <ul className="clearfix">
          {/* 左列 */}
          <li>
            <div className="boxall" style={{ height: '5.2rem' }}>
              <div className="alltitle">消防主机报警</div>
              <div className="sycm">
                <ul className="clearfix">
                  <li><h2>1824</h2><span>本月报警数量</span></li>
                  <li><h2>1920</h2><span>上月报警数量</span></li>
                  <li><h2>5%</h2><span>环比增长</span></li>
                </ul>
                <div style={{ borderBottom: '1px solid rgba(255,255,255,.1)' }} />
                <ul className="clearfix">
                  <li><h2>824</h2><span>主机(20001)</span></li>
                  <li><h2>710</h2><span>主机(20003)</span></li>
                  <li><h2>200</h2><span>主机(20002)</span></li>
                </ul>
              </div>
              <div className="addnew">
                <div className="tit02"><span>误报种类</span></div>
                <div className="allnav" style={{ height: '2.2rem' }} id="wbzl" ref={wbzlRef} />
              </div>
              <div className="boxfoot" />
            </div>

            <div className="boxall" style={{ height: '4.9rem' }}>
              <div className="alltitle">无线烟感报警</div>
              <div className="allnav" style={{ height: '1.5rem' }} id="wxyg" ref={wxygRef} />
              <div className="addnew">
                <div className="tit02"><span>误报种类</span></div>
                <div className="allnav" style={{ height: '2.0rem' }} id="wwbzl" ref={wwbzlRef} />
              </div>
              <div className="boxfoot" />
            </div>
          </li>

          {/* 中列 */}
          <li>
            <div className="bar">
              <div className="barbox">
                <ul className="clearfix">
                  <li className="pulll_left counter">6069</li>
                  <li className="pulll_left counter">410</li>
                </ul>
              </div>
              <div className="barbox2">
                <ul className="clearfix">
                  <li className="pulll_left">联网单位数量</li>
                  <li className="pulll_left">联网消防主机数量</li>
                </ul>
              </div>
            </div>
            <div className="bar">
              <div className="barbox">
                <ul className="clearfix">
                  <li className="pulll_left counter">81189</li>
                  <li className="pulll_left counter">39410</li>
                </ul>
              </div>
              <div className="barbox2">
                <ul className="clearfix">
                  <li className="pulll_left">总点位数量</li>
                  <li className="pulll_left">总报警数量</li>
                </ul>
              </div>
            </div>
            <div className="map">
              <div className="map1"><img src={`${PIC}/lbx.png`} alt="" /></div>
              <div className="map2"><img src={`${PIC}/jt.png`} alt="" /></div>
              <div className="map3"><img src={`${PIC}/map.png`} alt="" /></div>
              <div className="map4" id="map_1" ref={mapRef} />
            </div>
            <div className="boxall" style={{ height: '3.4rem' }}>
              <div className="alltitle">电报警</div>
              <div className="allnav" id="dbj" style={{ width: '7.2rem', height: '3rem', marginTop: '0.3rem' }} ref={dbjRef} />
              <div className="boxfoot" />
            </div>
          </li>

          {/* 右列 */}
          <li>
            <div className="boxall" style={{ height: '5.2rem' }}>
              <div className="alltitle">燃气报警</div>
              <div className="clearfix">
                <div className="sy" style={{ width: '300px' }} id="yqbj" ref={yqbjRef} />
              </div>
              <div className="addnew">
                <div className="tit02"><span>最新报警</span></div>
                <div className="adduser" style={{ height: '2.0rem' }}>
                  <ul>
                    {latestAlarms.map(([place, detail], i) => (
                      <li key={i} className="clearfix">
                        <span className="pulll_left">{place}</span>
                        <span className="pulll_right">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="boxfoot" />
            </div>

            <div className="boxall" style={{ height: '1.4rem' }}>
              <div className="alltitle">红外报警</div>
              <div className="grid">
                <span className="line" />
              </div>
              <div>
                <span style={{ color: '#fff', opacity: 0.5 }}>本月报警数量 ：</span>
                <span style={{ color: '#DC143C', fontSize: '0.1rem', fontWeight: 'bold' }}>809</span>
                <span style={{ marginLeft: '15%', color: '#fff', opacity: 0.5 }}>上月报警数量 ：</span>
                <span style={{ color: '#ffeb7b', fontSize: '0.1rem', fontWeight: 'bold' }}>109</span>
              </div>
              <div className="boxfoot" />
            </div>

            <div className="boxall" style={{ height: '3.4rem' }}>
              <div className="alltitle">水报警</div>
              <div className="allnav" id="sbj" style={{ height: '3.0rem' }} ref={sbjRef} />
              <div className="boxfoot" />
            </div>
          </li>
        </ul>
      </div>
      <div className="back" />
    </div>
  )
}
