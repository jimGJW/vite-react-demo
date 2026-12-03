/**
 * Screen12 · 大屏 12（发稿量统计）
 * ===================================================================
 * 源：public/data-viz-gallery/12/index.html + js/base.js + css/base.css
 * 原页为 Bootstrap + Highcharts（10 个图表配置 chart1~chart10），此处改写为：
 *   - 结构与中文文案照抄原页，栅格用 CSS Grid 重写为 1920×1080 固定布局
 *   - 数据逐项取自 base.js（见 data.js），转为 echarts option
 *   - 10 个图表统一在一个 useEffect 内 init / setOption / resize / dispose
 *   - 原页 月/天 Tab 用 React state 切换，非激活图层用 visibility 隐藏，
 *     保证所有 echarts 实例始终持有真实尺寸并被渲染
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import {
  DISTRIBUTION_DAY_DATA,
  DISTRIBUTION_MONTH_DATA,
  GLOBAL_COLORS,
  HUMAN_DAY_DATA,
  HUMAN_MONTH_DATA,
  JGLX_CATEGORIES,
  JGLX_SERIES,
  RANKING_CATEGORIES,
  RANKING_DATA,
  TREND_DAY_SERIES,
  TREND_MONTH_SERIES,
  TREND_MONTHS,
  ZXLX_CATEGORIES,
  ZXLX_SERIES,
} from './data.js'
import './index.scss'

const TAB_OPTIONS = [
  { value: 'month', label: '月' },
  { value: 'day', label: '天' },
]

const AXIS_LINE = { lineStyle: { color: '#1c2a38' } }
const AXIS_LABEL = { color: '#9ea0ae', fontSize: 11 }
const SPLIT_LINE = { lineStyle: { color: '#1c2a38' } }

const rankingOption = () => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    valueFormatter: (value) => `${value} 百万`,
  },
  grid: { left: 6, right: 44, top: 8, bottom: 6, containLabel: true },
  xAxis: {
    type: 'value',
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: AXIS_LABEL,
    splitLine: SPLIT_LINE,
  },
  yAxis: {
    type: 'category',
    data: RANKING_CATEGORIES,
    inverse: true,
    name: '排行榜（条）',
    nameTextStyle: { color: '#9ea0ae', fontSize: 11 },
    axisLine: AXIS_LINE,
    axisTick: { show: false },
    axisLabel: AXIS_LABEL,
  },
  series: [{
    name: '发稿量',
    type: 'bar',
    data: RANKING_DATA,
    barWidth: '58%',
    itemStyle: { color: '#0084fe' },
    label: { show: true, position: 'right', color: '#fff', fontSize: 11 },
  }],
})

const stackedColumnOption = (categories, series) => ({
  color: GLOBAL_COLORS,
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: {
    bottom: 0,
    itemWidth: 12,
    itemHeight: 8,
    textStyle: { color: '#fff', fontSize: 11 },
  },
  grid: { left: 6, right: 12, top: 10, bottom: 36, containLabel: true },
  xAxis: {
    type: 'category',
    data: categories,
    axisLine: AXIS_LINE,
    axisTick: { show: false },
    axisLabel: { color: '#9ea0ae', fontSize: 10, interval: 0 },
  },
  yAxis: {
    type: 'value',
    min: 0,
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: AXIS_LABEL,
    splitLine: SPLIT_LINE,
  },
  series: series.map((item) => ({
    ...item,
    type: 'bar',
    stack: 'total',
    barWidth: '42%',
    label: { show: true, position: 'inside', color: '#fff', fontSize: 10 },
  })),
})

const trendOption = (series) => ({
  color: GLOBAL_COLORS,
  tooltip: { trigger: 'axis' },
  legend: {
    type: 'scroll',
    bottom: 0,
    itemWidth: 12,
    itemHeight: 8,
    textStyle: { color: '#fff', fontSize: 10 },
    pageTextStyle: { color: '#fff' },
  },
  grid: { left: 6, right: 12, top: 10, bottom: 42, containLabel: true },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: TREND_MONTHS,
    axisLine: AXIS_LINE,
    axisTick: { show: false },
    axisLabel: { color: '#9ea0ae', fontSize: 10 },
  },
  yAxis: {
    type: 'value',
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: AXIS_LABEL,
    splitLine: SPLIT_LINE,
  },
  series: series.map((item) => ({
    ...item,
    type: 'line',
    symbolSize: 5,
  })),
})

const donutOption = (data) => ({
  color: GLOBAL_COLORS,
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: {
    bottom: 0,
    itemWidth: 12,
    itemHeight: 8,
    textStyle: { color: '#fff', fontSize: 11 },
  },
  series: [{
    name: '发稿数量',
    type: 'pie',
    radius: ['40%', '62%'],
    center: ['50%', '46%'],
    label: { color: '#fff', fontSize: 11, formatter: '{b}: {d}%' },
    labelLine: { lineStyle: { color: '#9ea0ae' } },
    data,
  }],
})

const distributionOption = (data) => ({
  color: GLOBAL_COLORS,
  tooltip: { trigger: 'item', formatter: '{b}: {d}%' },
  legend: {
    type: 'scroll',
    bottom: 0,
    itemWidth: 11,
    itemHeight: 8,
    textStyle: { color: '#fff', fontSize: 10 },
    pageTextStyle: { color: '#fff' },
  },
  series: [{
    name: '发稿量占比',
    type: 'pie',
    radius: '62%',
    center: ['50%', '43%'],
    label: { color: '#fff', fontSize: 10, formatter: '{b}\n{d}%' },
    labelLine: { lineStyle: { color: '#9ea0ae' } },
    data,
  }],
})

function TabButtons({ value, onChange }) {
  return (
    <div className="tabs">
      {TAB_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`tab ${value === option.value ? 'is-active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default function Screen12() {
  const rankDayRef = useRef(null)
  const rankMonthRef = useRef(null)
  const jglxRef = useRef(null)
  const trendMonthRef = useRef(null)
  const trendDayRef = useRef(null)
  const humanDayRef = useRef(null)
  const humanMonthRef = useRef(null)
  const distMonthRef = useRef(null)
  const distDayRef = useRef(null)
  const zxlxRef = useRef(null)

  const [rankTab, setRankTab] = useState('day')
  const [trendTab, setTrendTab] = useState('month')
  const [humanTab, setHumanTab] = useState('day')
  const [distTab, setDistTab] = useState('month')

  useEffect(() => {
    const charts = []
    const initChart = (ref, option) => {
      const el = ref.current
      if (!el) return
      const chart = echarts.init(el)
      chart.setOption(option)
      charts.push(chart)
    }

    initChart(rankDayRef, rankingOption())
    initChart(rankMonthRef, rankingOption())
    initChart(jglxRef, stackedColumnOption(JGLX_CATEGORIES, JGLX_SERIES))
    initChart(trendMonthRef, trendOption(TREND_MONTH_SERIES))
    initChart(trendDayRef, trendOption(TREND_DAY_SERIES))
    initChart(humanDayRef, donutOption(HUMAN_DAY_DATA))
    initChart(humanMonthRef, donutOption(HUMAN_MONTH_DATA))
    initChart(distMonthRef, distributionOption(DISTRIBUTION_MONTH_DATA))
    initChart(distDayRef, distributionOption(DISTRIBUTION_DAY_DATA))
    initChart(zxlxRef, stackedColumnOption(ZXLX_CATEGORIES, ZXLX_SERIES))

    const handleResize = () => {
      charts.forEach((chart) => chart.resize())
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      charts.forEach((chart) => chart.dispose())
    }
  }, [])

  return (
    <div className="screen-12">
      <div className="row-top">
        <div className="totalbox summary-box">
          <div className="totaltitle">
            <p>当天实时发稿量</p>
          </div>
          <div className="summary-main">
            <span className="name">总发稿量</span>
            <span className="number">
              <a href="">3</a>
              <a href="">8</a>
              <a href="">9</a>
              <a href="">1</a>
            </span>
            <span className="name">条</span>
          </div>
          <div className="summary-grid">
            <div className="column">
              <p>宏观经济</p>
              <div className="purple"><strong>1292</strong>条</div>
            </div>
            <div className="column">
              <p>资本市场</p>
              <div className="grn"><strong>892</strong>条</div>
            </div>
            <div className="column">
              <p>货币市场</p>
              <div className="bule"><strong>590</strong>条</div>
            </div>
            <div className="column">
              <p>外汇市场</p>
              <div className="yel"><strong>970</strong>条</div>
            </div>
            <div className="column">
              <p>债券市场</p>
              <div className="org"><strong>1002</strong>条</div>
            </div>
            <div className="column">
              <p>大宗商品</p>
              <div className="ybule"><strong>692</strong>条</div>
            </div>
          </div>
        </div>

        <div className="totalbox">
          <div className="totaltitle">
            <p>个人发稿量排行</p>
            <TabButtons value={rankTab} onChange={setRankTab} />
          </div>
          <div className="chart-stack">
            <div className={`chart-layer ${rankTab === 'day' ? 'is-active' : ''}`}>
              <div id="container1" className="chart-fill" ref={rankDayRef} />
            </div>
            <div className={`chart-layer ${rankTab === 'month' ? 'is-active' : ''}`}>
              <div id="container2" className="chart-fill" ref={rankMonthRef} />
            </div>
          </div>
        </div>

        <div className="totalbox">
          <div className="totaltitle">
            <p>建稿类型统计图</p>
            <span className="tab-static">天</span>
          </div>
          <div className="chart-stack">
            <div className="chart-layer is-active">
              <div id="jglxchart" className="chart-fill" ref={jglxRef} />
            </div>
          </div>
        </div>
      </div>

      <div className="row-bottom">
        <div className="totalbox">
          <div className="totaltitle">
            <p>各栏目发稿量趋势图</p>
            <TabButtons value={trendTab} onChange={setTrendTab} />
          </div>
          <div className="chart-stack">
            <div className={`chart-layer ${trendTab === 'month' ? 'is-active' : ''}`}>
              <div id="qst-monthchart" className="chart-fill" ref={trendMonthRef} />
            </div>
            <div className={`chart-layer ${trendTab === 'day' ? 'is-active' : ''}`}>
              <div id="qst-daychart" className="chart-fill" ref={trendDayRef} />
            </div>
          </div>
        </div>

        <div className="totalbox">
          <div className="totaltitle">
            <p>人机发稿量占比</p>
            <TabButtons value={humanTab} onChange={setHumanTab} />
          </div>
          <div className="chart-stack">
            <div className={`chart-layer ${humanTab === 'day' ? 'is-active' : ''}`}>
              <div id="rj-daychart" className="chart-fill" ref={humanDayRef} />
            </div>
            <div className={`chart-layer ${humanTab === 'month' ? 'is-active' : ''}`}>
              <div id="rj-monthchart" className="chart-fill" ref={humanMonthRef} />
            </div>
          </div>
        </div>

        <div className="totalbox">
          <div className="totaltitle">
            <p>各栏目发稿量分布图</p>
            <TabButtons value={distTab} onChange={setDistTab} />
          </div>
          <div className="chart-stack">
            <div className={`chart-layer ${distTab === 'month' ? 'is-active' : ''}`}>
              <div id="fbt-monthchart" className="chart-fill" ref={distMonthRef} />
            </div>
            <div className={`chart-layer ${distTab === 'day' ? 'is-active' : ''}`}>
              <div id="fbt-daychart" className="chart-fill" ref={distDayRef} />
            </div>
          </div>
        </div>

        <div className="totalbox">
          <div className="totaltitle">
            <p>建稿类型统计图</p>
            <span className="tab-static">天</span>
          </div>
          <div className="chart-stack">
            <div className="chart-layer is-active">
              <div id="zxlxchart" className="chart-fill" ref={zxlxRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
