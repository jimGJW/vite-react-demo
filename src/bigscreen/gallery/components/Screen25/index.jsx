/**
 * Screen25 · 大屏 25（运营商监控）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/25
 * 原页为 jQuery + echarts 页面（气象监控），此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片/字体指向 public/data-viz-gallery/25/
 *   - 样式见 index.scss（已套 .screen-25 命名空间，index.css 455 行）
 *   - 5 个 echarts 容器（temChart/humChart/tempKChart/dityKChart/windChart）用全量 echarts 入口，模拟配置
 *   - 中间地图（#map）用项目内中国 geoJSON 真渲染（复用 Screen04 抽取的数据）
 *   - 右侧统计卡片照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis）和 geo，
 *     柱状/折线/饼图/地图均需 cartesian2d/geo 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置未前置，此处均使用模拟数据。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { chinaMapOption } from '@/bigscreen/gallery/chinaMapOption.js'
import './index.scss'

const IMG = '/data-viz-gallery/25/img'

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

export default function Screen25() {
  const rootRef = useRef(null)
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

    initChart(refs.current.tem, lineOption('THE TEMPERATURE'))
    initChart(refs.current.hum, lineOption('HUMIDITY'))
    initChart(refs.current.tempK, barOption('TEMPERATURE CHART'))
    initChart(refs.current.dityK, barOption('HUMIDITY CHART'))
    initChart(refs.current.wind, pieOption('THE WIND INDEX'))
    initChart(refs.current.map, chinaMapOption('站点分布'))

    return () => { charts.forEach((c) => c.dispose()) }
  }, [])

  return (
    <div className="screen-25" ref={rootRef}>
      <div className="content">
        <div className="left">
          <div className="air">
            <div className="air-title title numfont">AIR PRESSURE</div>
            <div className="air-relative">
              <div className="air-val">
                <span className="air-icon" />
                <div className="numfont">
                  <p className="hpa-rel" />
                  <p className="hpa-nam">Relative pressure</p>
                </div>
              </div>
              <div className="gray" />
              <div className="light" />
              <div className="unit">HPA</div>
            </div>
            <div className="air-absolutely">
              <div className="air-val">
                <span className="air-icon" />
                <div className="numfont">
                  <p className="hpa-abs" />
                  <p className="hpa-nam">Absolute pressure</p>
                </div>
              </div>
              <div className="gray" />
              <div className="light" />
              <div className="unit">HPA</div>
            </div>
          </div>
          <div className="tem-hum">
            <div className="temperature">
              <div className="tem-hum-title numfont">THE TEMPERATURE</div>
              <div className="tem-hum-chart" id="temChart" ref={(el) => { refs.current.tem = el }} />
              <div className="tem-val">
                <span className="indoor">22℃</span>
                <span className="outdoor">33℃</span>
              </div>
            </div>
            <div className="humidity">
              <div className="tem-hum-title numfont">HUMIDITY</div>
              <div className="tem-hum-chart" id="humChart" ref={(el) => { refs.current.hum = el }} />
              <div className="hum-val">
                <span className="indoor">22%</span>
                <span className="outdoor">33%</span>
              </div>
            </div>
          </div>
          <div className="temp-k">
            <div className="title numfont">TEMPERATURE CHART</div>
            <div id="tempKChart" ref={(el) => { refs.current.tempK = el }} />
          </div>
          <div className="dity-k">
            <div className="title numfont">HUMIDITY CHART</div>
            <div id="dityKChart" ref={(el) => { refs.current.dityK = el }} />
          </div>
        </div>

        <div className="middle">
          <div className="headTitle">WEATHER  STATION</div>
          <div className="chinaMap" style={{ color: '#fff' }}>
            <div className="circle0" />
            <div id="btn" style={{ display: 'none' }}>
              <div style={{ position: 'relative' }}>
                <div className="btn0" />
                <div className="btn1" />
                <div className="btn2" />
              </div>
            </div>
            <div className="mapBox">
              <div id="map" ref={(el) => { refs.current.map = el }} />
            </div>
            <div className="circle1" />
          </div>
          <div className="lineRun" />
        </div>

        <div className="right">
          <div className="information">
            <div className="baseInfo">
              <p className="infoTitle">TEST SITE</p>
              <p className="area">LP-COUNTY</p>
              <p className="infoTitle">
                TEST DATE
                <span className="date">2017-08-06</span>
              </p>
              <p className="infoTitle">
                SITE ID
                <span className="idNum">1921210001</span>
              </p>
              <p className="infoTitle">
                <span className="infoTitle" style={{ display: 'inline-block', marginRight: 40 }}>TESTING<br />TIME</span>
                <span className="days">70</span>
                <span className="infoTitle">DAY</span>
              </p>
            </div>
            <div className="temData">
              <p className="infoTitle" style={{ marginBottom: 0, fontSize: 12 }}>INDOOR MAXIMUM</p>
              <p className="temTitle">TEMPERATURE</p>
              <p className="indoorTem"><span className="temperatureN">70</span>℃</p>
              <p className="infoTitle point">
                DEW POINT
                <span className="dewpoint">21℃</span>
              </p>
              <p className="infoTitle point">
                WIND CHILL
                <span className="windchill">21℃</span>
              </p>
              <p className="infoTitle point">
                HEAT NUMBER
                <span className="heatnumber">21℃</span>
              </p>
            </div>
          </div>
          <div className="wind">
            <div className="air-title title numfont">THE WIND INDEX</div>
            <div id="windChart" ref={(el) => { refs.current.wind = el }} />
            <div className="windData">
              <div className="windSpeed">
                <div className="windTitle numfont">THE WIND SPEED</div>
                <div className="windBox">
                  <div style={{ width: '33%', marginLeft: '4%' }}>
                    <p>CURRENT WIND SPEED</p>
                    <p><span className="currentSpeed" id="nowWind">23</span>M/S</p>
                  </div>
                  <div style={{ width: '33%' }}>
                    <p>CURRENT WIND SPEED</p>
                    <p><span className="highestSpeed" id="highWind">46</span>M/S</p>
                  </div>
                  <div style={{ width: '30%' }}>
                    <div className="windWrap">
                      <img src={`${IMG}/wind1.png`} className="windFan" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="gust">
                <div className="windTitle numfont">GUST</div>
                <div className="windBox">
                  <div style={{ width: '33%', marginLeft: '4%' }}>
                    <p>CURRENT WIND SPEED</p>
                    <p><span className="currentSpeed" id="nowGust">28</span>M/S</p>
                  </div>
                  <div style={{ width: '33%' }}>
                    <p>CURRENT WIND SPEED</p>
                    <p><span className="highestSpeed" id="highGust">43</span>M/S</p>
                  </div>
                  <div style={{ width: '30%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
