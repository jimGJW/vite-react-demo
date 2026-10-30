import { useMemo, useRef } from 'react'
import { useEcharts } from './useEcharts.js'
import { AXIS_LINE, SPLIT_LINE, tooltipBase } from './chartBase.js'
import { useI18n } from '@i18n'

/**
 * TimelineChart · 双折线时间趋势（带时间轴缩放滑块）
 * =====================================================================
 * 移植自 旧平板端项目 `components/Charts/TimelineChart`（原实现基于 G2 +
 * `g2-plugin-slider`）。迁移到 ECharts 反而是**升级**：
 *   - G2 需要额外引一个 slider 插件、手写 domId，且 domId 用 Math.random()
 *     生成（React 19 严格模式下双调用会不一致）→ ECharts 的 `dataZoom`
 *     是内置能力，slider + inside 一次配好
 *   - 原实现用 timeCat 轴 + mask 'HH:MM' 格式化，ECharts 用 category 轴
 *     直接给标签即可
 *
 * 用法：
 *   <TimelineChart
 *     data={[{ x: '09:00', y1: 12, y2: 8 }, ...]}
 *     seriesNames={['入库', '出库']}
 *   />
 */

const LEGEND_COLOR = '#94a3b8'

/**
 * 双折线时间趋势图：两条 series 分别读数据的 y1/y2 字段，内置图例与时间轴缩放滑块。
 * @param {Array<{x:string, y1:number, y2:number}>} data - 按时间排好的数据点
 * @param {number} [height=260] - 图表高度（像素）
 * @param {string[]} [seriesNames] - 两条线的名称，缺省走 i18n
 * @param {string[]} [colors] - 两条线的颜色
 * @param {boolean} [smooth=true] - 是否平滑曲线
 * @param {boolean} [showZoom=true] - 是否显示 dataZoom 缩放滑块
 * @param {boolean} [showLegend=true] - 是否显示图例
 * @param {string} [className=''] - 追加到容器的类名
 * @returns {JSX.Element} 图表容器节点
 */
export default function TimelineChart({
  data = [],
  height = 260,
  seriesNames,
  colors = ['#4f46e5', '#22d3ee'],
  smooth = true,
  showZoom = true,
  showLegend = true,
  className = '',
}) {
  const { t } = useI18n()
  // 两条线的名称：优先用外部传入，缺省回退到 i18n 文案
  const names = useMemo(
    () => seriesNames ?? [t('kit.timeline.seriesA'), t('kit.timeline.seriesB')],
    [seriesNames, t],
  )
  const elRef = useRef(null)

  // ECharts 配置对象：data / 名称 / 颜色等变化时重新构建
  const option = useMemo(() => {
    // 生成单条折线的 series 配置
    const build = (index, key) => ({
      name: names[index] || t('kit.timeline.seriesFallback', { index: index + 1 }),
      type: 'line',
      smooth,
      symbol: 'none',
      data: data.map((item) => item[key]),
      lineStyle: { width: 2, color: colors[index] },
      itemStyle: { color: colors[index] },
      areaStyle: { opacity: 0.08, color: colors[index] },
    })

    return {
      animationDuration: 700,
      grid: {
        left: 46,
        right: 18,
        top: showLegend ? 36 : 14,
        bottom: showZoom ? 56 : 26,
      },
      legend: showLegend
        ? {
            top: 0,
            itemWidth: 10,
            itemHeight: 10,
            textStyle: { fontSize: 11, color: LEGEND_COLOR },
          }
        : { show: false },
      tooltip: tooltipBase(),
      xAxis: {
        type: 'category',
        data: data.map((item) => item.x),
        boundaryGap: false,
        axisLine: AXIS_LINE,
        axisTick: { show: false },
        axisLabel: { fontSize: 10, color: LEGEND_COLOR },
      },
      yAxis: {
        type: 'value',
        splitLine: SPLIT_LINE,
        axisLabel: { fontSize: 10, color: LEGEND_COLOR },
      },
      ...(showZoom
        ? {
            dataZoom: [
              { type: 'inside' },
              { type: 'slider', height: 16, bottom: 8, borderColor: 'transparent' },
            ],
          }
        : {}),
      series: [build(0, 'y1'), build(1, 'y2')],
    }
  }, [data, names, colors, smooth, showZoom, showLegend, t])

  useEcharts(elRef, option)

  return <div ref={elRef} className={`kit-chart ${className}`} style={{ height }} />
}
