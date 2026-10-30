import { useCallback, useMemo, useRef, useState } from 'react'
import { Button, Space, Tag, Typography } from 'antd'
import { useChart } from './useChart.js'
import { useI18n } from '@i18n/index.js'

const { Text } = Typography

/**
 * AxisBreakBar · 断轴柱状图
 * =====================================================================
 * 移植自存量监控中台里的 `EChartsBarWithAxisBreak`。这是一个少见的能力：
 * 同一组指标里既有「个位数」又有「上万」，普通单轴柱状图会把小值压成一条线。
 * 解决办法是把低值系列挪到次 Y 轴，并在主 Y 轴的中段**折叠掉一段空白区间**
 * （ECharts 6 的 `yAxis.breaks`），让高低值同屏且都可读。
 *
 * 原实现用 `getZr().on('mousedown/mousemove')` + `echarts.graphic.Rect` 手写
 * 框选，代码量大且要自己处理像素↔数据换算。这里改用 ECharts 内置的
 * `brush`（`brushType: 'lineY'`）——同样的「横向拖拽选一条 Y 区间」交互，
 * 但坐标换算交给图表本身，代码量下降一个量级。
 *
 * 用法：
 *   <AxisBreakBar categories={months} values={amounts} unit="万" threshold={100} />
 *
 * 交互：横向拖拽图表 → 把选中的 Y 区间折叠成断轴；点「重置断轴」恢复。
 */

/**
 * 断轴柱状图：高低值分挂双 Y 轴，自动/框选在主轴折叠空白区间，让大小值同屏可读。
 * @param {string[]} categories - x 轴类目
 * @param {number[]} values - 与类目一一对应的数值
 * @param {number} [threshold] - 高低值分界线，缺省取最小/最大值中点
 * @param {number} [height=300] - 图表高度（像素）
 * @param {string} [unit=''] - 数值单位，拼在坐标轴与提示里
 * @param {ReactNode} [title] - 标题
 * @param {boolean} [autoBreak=true] - 是否启用自动断轴
 * @param {number} [maxBreaks=3] - 断轴区间数量上限
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 断轴柱状图节点
 */
export default function AxisBreakBar({
  categories = [],
  values = [],
  threshold,
  height = 300,
  unit = '',
  title,
  autoBreak = true,
  maxBreaks = 3,
  className = '',
}) {
  const { t } = useI18n()
  const elRef = useRef(null)
  const chartRef = useRef(null)
  const [userBreaks, setUserBreaks] = useState([])

  /** 高低值分组 + 自动断轴区间 */
  const { low, high, autoBreaks } = useMemo(() => {
    const nums = values.filter((v) => typeof v === 'number' && Number.isFinite(v))
    if (nums.length === 0) {
      return { low: [], high: [], autoBreaks: [] }
    }
    const min = Math.min(...nums)
    const max = Math.max(...nums)
    const cut = typeof threshold === 'number' ? threshold : (min + max) / 2

    const lowArr = values.map((v) => (typeof v === 'number' && v < cut ? v : '-'))
    const highArr = values.map((v) => (typeof v === 'number' && v >= cut ? v : '-'))

    const lows = nums.filter((v) => v < cut)
    const highs = nums.filter((v) => v >= cut)
    const lowMax = lows.length ? Math.max(...lows) : null
    const highMin = highs.length ? Math.min(...highs) : null

    const auto =
      lowMax != null && highMin != null && highMin > lowMax
        ? [{ start: lowMax, end: highMin, gap: '2%' }]
        : []

    return { low: lowArr, high: highArr, autoBreaks: auto }
  }, [values, threshold])

  // 合并自动断轴与用户框选断轴，并夹取数量上限
  const breaks = useMemo(() => {
    const all = (autoBreak ? autoBreaks : []).concat(userBreaks)
    return all.slice(0, maxBreaks)
  }, [autoBreak, autoBreaks, userBreaks, maxBreaks])

  /** 框选结束 → 追加一条断轴（解析失败时静默忽略，不影响自动断轴） */
  const handleBrushEnd = useCallback((params) => {
    const area = params?.areas?.[0]
    if (!area) return

    let lo
    let hi
    const coord = area.coordRange
    if (Array.isArray(coord) && coord.length === 2) {
      lo = coord[0]?.[1]
      hi = coord[1]?.[1]
    } else if (Array.isArray(area.range) && area.range.length === 2) {
      ;[lo, hi] = area.range
    }
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) return

    const start = Math.min(lo, hi)
    const end = Math.max(lo, hi)
    if (end - start <= 0) return

    setUserBreaks((prev) => prev.concat({ start, end, gap: '2%' }))
    // 清空框选遮罩，避免与断轴视觉重复；放到下一帧避免重入
    setTimeout(() => chartRef.current?.dispatchAction({ type: 'brush', command: 'clear', areas: [] }), 0)
  }, [])

  // 构造 ECharts 配置：双 Y 轴 + 断轴区间 + 高低值两组系列
  const option = useMemo(
    () => ({
      animationDuration: 420,
      grid: { left: 58, right: 62, top: title ? 46 : 22, bottom: 30 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        valueFormatter: (v) => (v === '-' || v == null ? '—' : `${v}${unit}`),
      },
      brush: {
        brushType: 'lineY',
        brushMode: 'single',
        transformable: false,
        throttleType: 'debounce',
        throttleDelay: 240,
      },
      xAxis: { type: 'category', data: categories, axisTick: { alignWithLabel: true } },
      yAxis: [
        {
          type: 'value',
          name: t('studio.comp.highRange'),
          nameTextStyle: { color: '#8c8c8c' },
          breaks,
          axisLabel: { formatter: `{value}${unit}` },
        },
        {
          type: 'value',
          name: t('studio.comp.lowRange'),
          nameTextStyle: { color: '#8c8c8c' },
          splitLine: { show: false },
          axisLabel: { formatter: `{value}${unit}` },
        },
      ],
      series: [
        {
          name: t('studio.comp.lowValue'),
          type: 'bar',
          yAxisIndex: 1,
          barMaxWidth: 26,
          barGap: '-100%',
          itemStyle: { color: '#8b9dc3', borderRadius: [3, 3, 0, 0] },
          data: low,
        },
        {
          name: t('studio.comp.highValue'),
          type: 'bar',
          yAxisIndex: 0,
          barMaxWidth: 26,
          itemStyle: { color: '#1677ff', borderRadius: [3, 3, 0, 0] },
          data: high,
        },
      ],
    }),
    [categories, low, high, breaks, unit, title, t],
  )

  useChart(elRef, option, {
    onEvents: useMemo(() => ({ brushEnd: handleBrushEnd }), [handleBrushEnd]),
    onReady: useCallback((chart) => {
      chartRef.current = chart
    }, []),
  })

  // 重置：清空用户框选断轴并清除图表框选遮罩
  const reset = () => {
    setUserBreaks([])
    chartRef.current?.dispatchAction({ type: 'brush', command: 'clear', areas: [] })
  }

  return (
    <div className={`st-axisbreak ${className}`}>
      {(title || breaks.length > 0) && (
        <div className="st-axisbreak__bar">
          {title != null && <Text strong>{title}</Text>}
          <Space size={6}>
            <Tag color={breaks.length ? 'processing' : 'default'}>{t('studio.comp.breaks', { count: breaks.length })}</Tag>
            <Button size="small" onClick={reset} disabled={userBreaks.length === 0}>
              {t('studio.comp.resetBreaks')}
            </Button>
          </Space>
        </div>
      )}
      <div ref={elRef} className="st-axisbreak__canvas" style={{ height }} />
      <div className="st-axisbreak__hint">{t('studio.comp.axisHint')}</div>
    </div>
  )
}
