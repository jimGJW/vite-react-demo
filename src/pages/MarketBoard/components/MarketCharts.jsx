/**
 * 全球市场 ECharts 图表：今日行情 + 历史一周。
 * ===============================================================
 * 两个纯展示组件，数据全部由页面 props 传入（页面从 /api/market/* 取真实行情）。
 * 图表容器恒常挂载并给确定高度——这是 useEcharts 的硬性约定，
 * 否则首帧无数据时 init 被跳过，后续拿到数据也不会画出来。
 *
 * 配色铁律：涨=红 #d4380d / 跌=绿 #389e0d（中国习惯，勿改美股配色）。
 * option 一律 useMemo 包裹，交给 Kit 的 useEcharts 托管生命周期。
 */
import { useMemo, useRef } from 'react'
import { useEcharts } from '@/components/Kit/display/charts/useEcharts.js'

const UP = '#d4380d' // 涨·红
const DOWN = '#389e0d' // 跌·绿
const FLAT = '#8c8c8c'

/** 数字安全格式化：null 或非法值显示占位，不把 NaN 画进图 */
function fmtPrice(v) {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—'
  return v >= 1000 ? v.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : String(v)
}

/**
 * 今日行情状况图：各板块涨跌幅横向柱状 + 现价标注。
 * 一眼看清「哪个板块领涨/领跌」，红涨绿跌。
 * @param {{boards:Array,quotes:object,currency:string}} props 板块清单 / 行情映射 / 货币
 */
export function TodayChart({ boards, quotes, currency }) {
  const elRef = useRef(null)
  const option = useMemo(() => {
    // 涨幅为负的排前面（跌得最多在顶），正涨幅在后，便于一眼定位极端值
    const rows = boards.map((b) => {
      const q = quotes[b.secid]
      return { name: b.short, pct: q?.changePct ?? null, price: q?.price ?? null }
    })
    const sorted = [...rows].sort((a, b) => (a.pct ?? 0) - (b.pct ?? 0))
    return {
      animationDuration: 600,
      grid: { left: 84, right: 76, top: 16, bottom: 24 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params) => {
          const p = params[0]
          const row = sorted[p.dataIndex]
          return `${row.name}<br/>涨跌幅：${row.pct === null ? '—' : `${row.pct > 0 ? '+' : ''}${row.pct}%`}<br/>现价：${fmtPrice(row.price)} ${currency}`
        },
      },
      xAxis: {
        type: 'value',
        axisLabel: { formatter: '{value}%', color: '#8c8c8c', fontSize: 11 },
        splitLine: { lineStyle: { color: 'rgba(127,127,127,0.12)' } },
      },
      yAxis: {
        type: 'category',
        data: sorted.map((r) => r.name),
        axisLabel: { color: '#595959', fontSize: 12 },
        axisTick: { show: false },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((r) => ({
            value: r.pct,
            itemStyle: { color: r.pct === null ? FLAT : r.pct >= 0 ? UP : DOWN, borderRadius: [0, 4, 4, 0] },
          })),
          barWidth: '52%',
          label: {
            show: true,
            position: 'right',
            formatter: (p) => {
              const row = sorted[p.dataIndex]
              return `${row.pct > 0 ? '+' : ''}${row.pct ?? '—'}%`
            },
            color: '#595959',
            fontSize: 11,
          },
        },
      ],
    }
  }, [boards, quotes, currency])
  useEcharts(elRef, option)
  return <div className="mk-chart" ref={elRef} role="img" aria-label="今日各板块涨跌幅柱状图" />
}

/**
 * 历史一周分析图：单板块日 K 收盘价折线 + 成交量柱（双轴）。
 * 数据来自东财日 K（近 8 个交易日），价格与成交量量级不同，必须双轴。
 * @param {{bars:Array,name:string,currency:string}} props K线数组 / 板块名 / 货币
 */
export function WeekChart({ bars, name, currency }) {
  const elRef = useRef(null)
  const option = useMemo(() => {
    const list = Array.isArray(bars) ? bars : []
    const dates = list.map((b) => b.date?.slice(5) || '')
    const closes = list.map((b) => b.close)
    const volumes = list.map((b, i) => {
      const prev = i > 0 ? list[i - 1].close : null
      const up = prev === null ? true : b.close >= prev
      return { value: b.volume, itemStyle: { color: up ? 'rgba(212,56,13,0.35)' : 'rgba(56,158,13,0.35)' } }
    })
    return {
      animationDuration: 600,
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        formatter: (params) => {
          const i = params[0]?.dataIndex ?? 0
          const b = list[i]
          if (!b) return ''
          const pct = b.pct === null ? '' : `<br/>涨跌幅：${b.pct > 0 ? '+' : ''}${b.pct}%`
          return `${b.date}<br/>收盘：${fmtPrice(b.close)} ${currency}<br/>最高：${fmtPrice(b.high)} / 最低：${fmtPrice(b.low)}${pct}`
        },
      },
      grid: { left: 60, right: 60, top: 28, bottom: 28 },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLabel: { color: '#8c8c8c', fontSize: 11 },
      },
      yAxis: [
        {
          type: 'value',
          scale: true,
          name: currency,
          axisLabel: { color: '#8c8c8c', fontSize: 11, formatter: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v) },
          splitLine: { lineStyle: { color: 'rgba(127,127,127,0.12)' } },
        },
        {
          type: 'value',
          name: '成交量',
          axisLabel: { show: false },
          splitLine: { show: false },
        },
      ],
      series: [
        {
          name: '收盘价',
          type: 'line',
          yAxisIndex: 0,
          data: closes,
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { width: 2.5, color: '#1677ff' },
          itemStyle: { color: '#1677ff' },
          areaStyle: { color: 'rgba(22,119,255,0.10)' },
        },
        {
          name: '成交量',
          type: 'bar',
          yAxisIndex: 1,
          data: volumes,
          barWidth: '36%',
        },
      ],
    }
  }, [bars, currency])
  useEcharts(elRef, option)
  return <div className="mk-chart mk-chart--week" ref={elRef} role="img" aria-label={`${name}近一周收盘价与成交量走势图`} />
}
