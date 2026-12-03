/**
 * Screen27 · 大屏 27（双数智慧公卫-传染病督导平台）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/27
 * 原页为 jQuery + echarts 页面（百度地图 CDN），此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/27/
 *   - 样式见 index.scss（已套 .screen-27 命名空间，style.css）
 *   - 8 个 echarts 容器（echart1~8）用全量 echarts 入口，模拟配置
 *   - 原页百度地图需外部服务；此处改用项目内中国 geoJSON 真渲染
 *   - 顶部时钟用 React useEffect 实现
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/js.js/area_echarts.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import { chinaMapOption } from '@/bigscreen/gallery/chinaMapOption.js'
import './index.scss'

const IMG = '/data-viz-gallery/27/images'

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

export default function Screen27() {
  const rootRef = useRef(null)
  const [timeStr, setTimeStr] = useState('')
  const refs = useRef({})

  useEffect(() => {
    /* 时钟 */
    const timer = setInterval(() => {
      const dt = new Date()
      const y = dt.getFullYear()
      const mt = String(dt.getMonth() + 1).padStart(2, '0')
      const day = String(dt.getDate()).padStart(2, '0')
      const h = String(dt.getHours()).padStart(2, '0')
      const m = String(dt.getMinutes()).padStart(2, '0')
      const s = String(dt.getSeconds()).padStart(2, '0')
      setTimeStr(`${y}/${mt}/${day} ${h}:${m}:${s}`)
    }, 1000)

    const charts = []
    const initChart = (ref, option) => {
      const el = ref
      if (!el) return null
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
      return chart
    }

    initChart(refs.current.e1, barOption('就诊人数'))
    initChart(refs.current.e2, lineOption('触发次数'))
    initChart(refs.current.e3, pieOption('触发卡数'))
    initChart(refs.current.e4, barOption('去重卡数'))
    initChart(refs.current.e5, lineOption('报卡时间'))
    initChart(refs.current.e6, pieOption('迟报漏报'))
    initChart(refs.current.e7, barOption('就医动态'))
    initChart(refs.current.e8, pieOption('疾病构成'))
    initChart(refs.current.map, chinaMapOption('区域分布'))

    return () => {
      clearInterval(timer)
      charts.forEach((c) => c.dispose())
    }
  }, [])

  const statItems = [
    ['icona.png', '今日就诊人数', '1358'],
    ['iconb.png', '今日就诊人数', '1983'],
    ['iconc.png', '今日就诊人数', '930'],
    ['icond.png', '今日就诊人数', '371'],
    ['icone.png', '今日就诊人数', '1683'],
    ['iconf.png', '今日就诊人数', '1091'],
  ]

  return (
    <div className="screen-27" ref={rootRef}>
      <div className="head clearfix">
        <h1 className="pulll_left">双数智慧公卫-传染病督导平台</h1>
        <div className="time" id="showTime">{timeStr}</div>
        <div className="name">长沙双数科技有限公司</div>
      </div>

      <div className="mainbox">
        <ul className="clearfix nav1">
          <li style={{ width: '26%' }}>
            <div className="box">
              <div className="tit"><span>当日情况</span><p /></div>
              <div className="boxnav" style={{ height: 320 }}>
                <ul className="drqk clearfix">
                  {statItems.map(([icon, label, val], i) => (
                    <li key={i}>
                      <div className="icon"><img src={`${IMG}/${icon}`} alt="" /></div>
                      <div>
                        <span>{label}</span>
                        <p><em>{val}</em><i>人</i></p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="box">
              <div className="tit"><span>法定传染病监测 </span><p /></div>
              <div className="boxnav" style={{ height: 140 }}>
                <table className="table1" width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tbody>
                    <tr>
                      <th>发病统计</th>
                      <th>甲类</th>
                      <th>乙类</th>
                      <th>丙类</th>
                    </tr>
                    <tr>
                      <td>发病数（万）</td>
                      <td>0.03<span className="text-b">↓0.01%</span></td>
                      <td>163.00<span className="text-d">↑4.01%</span></td>
                      <td>163.00<span className="text-d">↑4.01%</span></td>
                    </tr>
                    <tr>
                      <td>发病率（%）</td>
                      <td>0.3<span className="text-b">↓0.01%</span></td>
                      <td>100%<span className="text-d">↑4.01%</span></td>
                      <td>81.92%<span className="text-d">↑4.01%</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="box">
              <div className="tit"><span>医疗服务</span><p /></div>
              <div className="boxnav" style={{ height: 250 }}>
                <ul className="ylfw">
                  {[
                    ['医师日均报卡量', '12.5', '张', '↑4.01%', 'text-d'],
                    ['平均报卡时间', '1234', '秒', '↓4.01%', 'text-s'],
                    ['医生最高报卡量', '2.3', '小时', '↓4.01%', 'text-s'],
                    ['最低报卡时间', '0012', '秒', '↓4.01%', 'text-s'],
                    ['医生排除比例', '10.00%', '', '↓4.01%', 'text-s'],
                    ['迟报漏报卡数', '0013', '张', '↓4.01%', 'text-s'],
                  ].map(([label, val, unit, trend, cls], i) => (
                    <li key={i} className="ylfwbox fora">
                      <p>{label}</p>
                      <ol><span>{val}</span><em>{unit}</em><i className={cls}>{trend}</i></ol>
                      <div className="forb" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>

          <li style={{ width: '48%' }}>
            <div className="box" style={{ position: 'relative' }}>
              <div className="map">
                <div className="map1"><img src={`${IMG}/lbx.png`} alt="" /></div>
                <div className="map2"><img src={`${IMG}/jt.png`} alt="" /></div>
                <div className="map3"><img src={`${IMG}/map.png`} alt="" /></div>
              </div>
              <div id="map" style={{ height: 557, position: 'relative', zIndex: 100 }} ref={(el) => { refs.current.map = el }} />
            </div>
            <div className="box">
              <div className="tit"><span>监测机构</span><p /></div>
              <div className="boxnav" style={{ height: 250 }}>
                <ul className="jcjg">
                  <li>
                    <h3>医疗机构</h3>
                    <div className="jcnav">
                      <img src={`${IMG}/icon1.png`} alt="" />
                      <div className="jcnavp">
                        <div className="fora"><ol>私人诊所</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>公立医院</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>民营医院</ol><span>765</span><i className="text-s">-2.30</i><div className="forb" /></div>
                      </div>
                    </div>
                  </li>
                  <li>
                    <h3>床位数</h3>
                    <div className="jcnav">
                      <img src={`${IMG}/icon2.png`} alt="" />
                      <div className="jcnavp">
                        <div className="fora"><ol>床位总数</ol><span>765</span><i className="text-s">-2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>空闲床位</ol><span>765</span><i className="text-s">-2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>在用床位</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                      </div>
                    </div>
                  </li>
                  <li>
                    <h3>医护人员</h3>
                    <div className="jcnav jcnav2">
                      <img src={`${IMG}/icon3.png`} alt="" />
                      <div className="jcnavp">
                        <div className="fora"><ol>总人数</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>执业医生</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>普通医生</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                        <div className="fora"><ol>护士</ol><span>765</span><i className="text-d">+2.30</i><div className="forb" /></div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </li>

          <li style={{ width: '26%' }}>
            <div className="box">
              <div className="tit"><span>同期对比</span><p /></div>
              <div className="boxnav" id="" style={{ height: 280 }}>
                <ul className="tqdb">
                  {[
                    ['echart1', '就诊人数'], ['echart2', '触发次数'], ['echart3', '触发卡数'],
                    ['echart4', '去重卡数'], ['echart5', '报卡时间'], ['echart6', '迟报漏报'],
                  ].map(([id, label], i) => (
                    <li key={i}>
                      <div id={id} ref={(el) => { refs.current[`e${i + 1}`] = el }} />
                      <h3>{label}</h3>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="box">
              <div className="tit"><span>就医动态</span><p /></div>
              <div className="boxnav" style={{ height: 180 }} id="echart7" ref={(el) => { refs.current.e7 = el }} />
            </div>
            <div className="box">
              <div className="tit"><span>疾病构成</span><p /></div>
              <div className="boxnav" style={{ height: 250 }}>
                <ul className="jbgc">
                  <li>
                    <div className="jztxt">
                      <div>
                        <h3>1236<i>万元</i></h3>
                        <span>私人诊所</span>
                      </div>
                      <div>
                        <h3>1236<i>万元</i></h3>
                        <span>私人诊所</span>
                      </div>
                      <div>
                        <h3>1236<i>万元</i></h3>
                        <span>私人诊所</span>
                      </div>
                    </div>
                  </li>
                  <li style={{ width: '90%' }} id="echart8" ref={(el) => { refs.current.e8 = el }} />
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}
