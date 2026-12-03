/**
 * Screen15 · 大屏 15（大数据可视化用户案例）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/15
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/15/
 *   - 样式见 index.scss（已套 .screen-15 命名空间，comon0.css）
 *   - 3 个 echarts 容器（echarts1~3）用全量 echarts 入口，模拟配置
 *   - 顶部时钟、滚动表格、进度条照抄原结构
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     柱状/折线/饼图均需 cartesian2d 坐标系，故用全量 `echarts` 入口。
 *   - 原页 echarts 配置在 js/js.js 中（未前置），此处均使用模拟数据。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/15/images'

const lineOption = () => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: {
    data: ['昨日', '今日'],
    align: 'right', right: '40%', bottom: '3%',
    textStyle: { color: '#fff' },
    itemWidth: 10, itemHeight: 10, itemGap: 35,
  },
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
    name: '昨日', type: 'bar', data: Array(24).fill(0).map(() => Math.floor(Math.random() * 100)),
    itemStyle: { color: '#5470C6' },
  }, {
    name: '今日', type: 'bar', data: Array(24).fill(0).map(() => Math.floor(Math.random() * 100)),
    itemStyle: { color: '#91CC75' },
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

export default function Screen15() {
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
      setTimeStr(`${y}-${mt}-${day} ${h}:${m}:${s}`)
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

    initChart(refs.current.e1, lineOption('echarts1'))
    initChart(refs.current.e2, pieOption('echarts2'))
    initChart(refs.current.e3, barOption('echarts3'))

    return () => {
      clearInterval(timer)
      charts.forEach((c) => c.dispose())
    }
  }, [])


  const rankItems = [
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
    ['多伦多', '199.8', '2017-08-01 15:23:12'],
  ]

  return (
    <div className="screen-15" ref={rootRef} style={{ fontSize: '96px' }}>
      <div className="loading">
        <div className="loadbox">
          <img src={`${IMG}/loading.gif`} alt="" />
          页面加载中...
        </div>
      </div>

      <div className="mainbox">
        <ul className="clearfix">
          <li>
            <div className="logo1">
              <img src={`${IMG}/logo1.png`} alt="" />
              <span>可视化大数据用户案例</span>
            </div>
            <div className="boxall" style={{ height: '2.2rem' }}>
              <div className="alltitle">今日实时充值总额<span>real-time</span></div>
              <div className="boxnav">
                <p>
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                  <span>6</span><span>7</span><span>8</span><span>9</span><span>0</span><i>元</i>
                </p>
              </div>
              <div className="boxfoot" />
            </div>
            <div className="boxall" style={{ height: '3.3rem' }}>
              <div className="alltitle">当日收入<span>income</span></div>
              <div id="echarts1" className="chartbox" ref={(el) => { refs.current.e1 = el }} />
              <div className="boxfoot" />
            </div>
            <div className="boxall" style={{ height: '3.4rem' }}>
              <p className="pth">
                <span>序号</span><span>地区</span><span>充值金额</span><span>时间</span>
              </p>
              <div className="wrap">
                <ul>
                  {rankItems.map(([region, amount, time], i) => (
                    <li key={i}>
                      <p>
                        <span><i>{i + 1}</i></span><span>{region}</span><span>{amount}</span><span>{time}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="boxfoot" />
            </div>
          </li>
          <li>
            <div className="logo2"><img src={`${IMG}/logo.png`} alt="" /></div>
            <div className="logo3">
              <div className="time pulll_left">
                <img src={`${IMG}/clock.png`} alt="" />
                <span>{timeStr}</span>
              </div>
            </div>
            <div className="boxall" style={{ height: '2.2rem' }}>
              <div className="alltitle">转化率<span>real-time</span></div>
              <div className="zhl clearfix">
                <div className="zhlbg" style={{ width: '65%' }} />
                <div className="zhltip">65%</div>
              </div>
              <div className="boxfoot" />
            </div>
            <div className="boxall" style={{ height: '3.3rem' }}>
              <div className="alltitle">实时在线<span>real-time</span></div>
              <div className="chartbox" id="echarts3" ref={(el) => { refs.current.e3 = el }} />
              <div className="boxfoot" />
            </div>
            <div className="boxall" style={{ height: '3.4rem' }}>
              <div className="alltitle">新增用户<span>new user</span></div>
              <div className="boxfoot" />
              <div className="chartbox" id="echarts2" ref={(el) => { refs.current.e2 = el }} />
            </div>
          </li>
        </ul>
        <div className="copyright">版权所有：xxxx网络科技有限公司 粤ICP备15039551-4</div>
      </div>
      <div className="back" />
    </div>
  )
}
