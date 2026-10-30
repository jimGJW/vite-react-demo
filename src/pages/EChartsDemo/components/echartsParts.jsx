/**
 * EChartsDemo echartsParts · 五张示例图表卡片与挂载 Hook
 * ===============================================================
 * 做什么：柱/折线/饼/雷达/散点五张 Card + useChart（实例生命周期与自适应）。
 * 关键约定：echarts 按需注册（echarts.use 只列本页用到的模块，包体更小）；
 * option 一律 useMemo 包裹，避免每次渲染触发 setOption 全量重绘。
 * 依赖/插件：echarts/core 按需引入（图表/组件/渲染器分别 import）；
 * antd（Card/Segmented；React 19 需 v5-patch-for-react-19 补丁）。
 */

import { useEffect, useRef, useState, useMemo } from 'react'
import * as echarts from 'echarts/core'
import { BarChart, LineChart, PieChart, RadarChart, ScatterChart } from 'echarts/charts'
import {
  TitleComponent, TooltipComponent, GridComponent, LegendComponent,
  RadarComponent, DataZoomComponent, ToolboxComponent, MarkLineComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { Card, Segmented } from 'antd'
import { useI18n } from '@i18n/index.js'

// 按需注册：本文件五张图用到的图表类型、组件与渲染器（缺一项对应能力就静默不显示）
echarts.use([
  BarChart, LineChart, PieChart, RadarChart, ScatterChart,
  TitleComponent, TooltipComponent, GridComponent, LegendComponent,
  RadarComponent, DataZoomComponent, ToolboxComponent, MarkLineComponent,
  CanvasRenderer,
])

/** 散点图演示数据（50 个 [x, y, size]）：模块级生成一次，随页面刷新而变。 */
export const SCATTER_DATA = (() => {
  const d = []
  for (let i = 0; i < 50; i++) {
    d.push([
      +(Math.random() * 100).toFixed(2),
      +(Math.random() * 100).toFixed(2),
      +(Math.random() * 1000).toFixed(0),
    ])
  }
  return d
})()

/* —— 通用 Hook：挂载 echarts 实例，resize 自适应 —— */
/**
 * 创建 echarts 实例并绑定容器，监听 window resize 与容器尺寸变化，卸载时 dispose。
 * @param {object} option - echarts 配置项；引用变化即 setOption(notMerge: true) 全量替换
 * @returns {React.RefObject<HTMLDivElement>} 挂到图表容器 div 上的 ref
 */
export function useChart(option) {
  const ref = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    chartRef.current = echarts.init(ref.current)
    // 容器尺寸变化时让 echarts 重算画布尺寸
    const onResize = () => chartRef.current?.resize()
    window.addEventListener('resize', onResize)
    // 仅监听 window.resize 不够：侧边栏折叠 / 容器尺寸变化不会触发 window resize，
    // canvas 会保留旧尺寸被裁切。用 ResizeObserver 跟随容器实际尺寸。
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null
    ro?.observe(ref.current)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', onResize)
      chartRef.current?.dispose()
      chartRef.current = null
    }
  }, [])

  useEffect(() => {
    chartRef.current?.setOption(option, { notMerge: true })
  }, [option])

  return ref
}

/* —— 1. 柱状图 —— */
/** 柱状图卡片：三产品四季销量，Segmented 切换分组/堆叠（stack: 'total'）。 */
export function BarChartCard() {
  const { t } = useI18n()
  const [stack, setStack] = useState(false)
  const option = useMemo(() => ({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['产品A', '产品B', '产品C'], top: 0 },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: ['Q1', 'Q2', 'Q3', 'Q4'] },
    yAxis: { type: 'value' },
    series: [
      { name: '产品A', type: 'bar', data: [320, 332, 301, 334], itemStyle: { borderRadius: [4, 4, 0, 0] } },
      { name: '产品B', type: 'bar', data: [220, 182, 191, 234], itemStyle: { borderRadius: [4, 4, 0, 0] } },
      { name: '产品C', type: 'bar', data: [150, 232, 201, 154], itemStyle: { borderRadius: [4, 4, 0, 0] } },
    ].map(s => ({ ...s, stack: stack ? 'total' : undefined })),
  }), [stack])

  const ref = useChart(option)
  return (
    <Card
      title={t('echarts.barTitle')}
      extra={<Segmented options={[{ label: t('echarts.barSegGroup'), value: false }, { label: t('echarts.barSegStack'), value: true }]} value={stack} onChange={setStack} />}
    >
      <div ref={ref} className="echart-box" />
    </Card>
  )
}

/* —— 2. 折线图 —— */
/** 折线图卡片：实际 vs 预测双系列，Segmented 切换平滑/折直（smooth）。 */
export function LineChartCard() {
  const { t } = useI18n()
  const [smooth, setSmooth] = useState(true)
  const option = useMemo(() => ({
    tooltip: { trigger: 'axis' },
    legend: { data: ['实际', '预测'], top: 0 },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: ['周一','周二','周三','周四','周五','周六','周日'] },
    yAxis: { type: 'value' },
    series: [
      { name: '实际', type: 'line', data: [820, 932, 901, 934, 1290, 1330, 1320], smooth, areaStyle: { opacity: 0.15 } },
      { name: '预测', type: 'line', data: [620, 732, 701, 734, 1090, 1130, 1120], smooth, lineStyle: { type: 'dashed' } },
    ],
  }), [smooth])

  const ref = useChart(option)
  return (
    <Card
      title={t('echarts.lineTitle')}
      extra={<Segmented options={[{ label: t('echarts.lineSegSmooth'), value: true }, { label: t('echarts.lineSegLine'), value: false }]} value={smooth} onChange={setSmooth} />}
    >
      <div ref={ref} className="echart-box" />
    </Card>
  )
}

/* —— 3. 饼图 —— */
/** 饼图卡片：访问来源占比，Segmented 切换环形/实心（radius 数组 vs 单值）。 */
export function PieChartCard() {
  const { t } = useI18n()
  const [ring, setRing] = useState(true)
  const option = useMemo(() => ({
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
    legend: { orient: 'vertical', left: 'left', top: 'middle' },
    series: [{
      name: '访问来源',
      type: 'pie',
      radius: ring ? ['40%', '70%'] : '70%',
      data: [
        { value: 1048, name: '搜索引擎' },
        { value: 735, name: '直接访问' },
        { value: 580, name: '邮件营销' },
        { value: 484, name: '联盟广告' },
        { value: 300, name: '视频广告' },
      ],
      emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } },
    }],
  }), [ring])

  const ref = useChart(option)
  return (
    <Card
      title={t('echarts.pieTitle')}
      extra={<Segmented options={[{ label: t('echarts.pieSegRing'), value: true }, { label: t('echarts.pieSegPie'), value: false }]} value={ring} onChange={setRing} />}
    >
      <div ref={ref} className="echart-box" />
    </Card>
  )
}

/* —— 4. 雷达图 —— */
/** 雷达图卡片：六维预算 vs 实际开销，静态 option（useMemo 依赖为空数组）。 */
export function RadarChartCard() {
  const { t } = useI18n()
  const option = useMemo(() => ({
    tooltip: {},
    legend: { data: ['预算分配', '实际开销'], top: 0 },
    radar: {
      indicator: [
        { name: '销售', max: 6500 },
        { name: '管理', max: 16000 },
        { name: '技术', max: 30000 },
        { name: '客服', max: 38000 },
        { name: '研发', max: 52000 },
        { name: '市场', max: 25000 },
      ],
    },
    series: [{
      type: 'radar',
      data: [
        { value: [4200, 8000, 20000, 35000, 50000, 18000], name: '预算分配' },
        { value: [5000, 14000, 28000, 31000, 42000, 21000], name: '实际开销' },
      ],
    }],
  }), [])

  const ref = useChart(option)
  return (
    <Card title={t('echarts.radarTitle')}>
      <div ref={ref} className="echart-box" />
    </Card>
  )
}

/* —— 5. 散点图 —— */
/** 散点图卡片：三值数据 [x, y, size]，气泡大小由第三维 symbolSize 函数映射。 */
export function ScatterChartCard() {
  const { t } = useI18n()
  const data = SCATTER_DATA

  const option = useMemo(() => ({
    tooltip: { formatter: (p) => `X: ${p.value[0]}<br/>Y: ${p.value[1]}<br/>值: ${p.value[2]}` },
    xAxis: { type: 'value', scale: true },
    yAxis: { type: 'value', scale: true },
    series: [{ type: 'scatter', data, symbolSize: (val) => val[2] / 12 + 8 }],
  }), [data])

  const ref = useChart(option)
  return (
    <Card title={t('echarts.scatterTitle')}>
      <div ref={ref} className="echart-box" />
    </Card>
  )
}

/* —— 主页面 —— */
