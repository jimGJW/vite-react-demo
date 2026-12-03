/**
 * A2uiChart.vue · 图表渲染（Vue 3 版 · 纯 SVG · 零依赖）
 * ===============================================================
 * React 端走 ECharts，Vue 子应用不引 echarts（保持零依赖、构建产物小），
 * 改用纯 SVG 画 bar / line / pie —— 图形语义与口径完全一致：
 *   - 同一份 spec（categories + series + unit）；
 *   - 多系列用固定调色板区分；
 *   - 分类与系列数量同样有上限。
 *
 * 边界：只读 props.spec；规格归一化来自同层 protocol/chartSpec 的纯函数。
 */
<script setup>
import { computed } from 'vue'
import { CHART_PALETTE, normalizeChartSpec } from '../protocol/chartSpec.js'

const props = defineProps({
  /** 图表规格（chartType / title / categories / series / unit） */
  spec: { type: Object, default: () => ({}) },
  /** 高度 px */
  height: { type: Number, default: 220 },
})

const W = 640
const PAD = { top: 16, right: 16, bottom: 34, left: 44 }

const s = computed(() => normalizeChartSpec(props.spec))
const isPie = computed(() => s.value.chartType === 'pie')
const multiSeries = computed(() => s.value.series.length > 1)

/** Y 轴最大值（留 12% 余量，避免顶格） */
const maxVal = computed(() => {
  const all = s.value.series.flatMap((x) => x.data)
  const m = Math.max(0, ...all)
  return m === 0 ? 1 : m * 1.12
})

const plotW = computed(() => W - PAD.left - PAD.right)
const plotH = computed(() => props.height - PAD.top - PAD.bottom)

/** Y 轴刻度：4 等分 */
const yTicks = computed(() => {
  const out = []
  for (let i = 0; i <= 4; i += 1) {
    const v = (maxVal.value / 4) * i
    out.push({ v, y: PAD.top + plotH.value - (plotH.value / 4) * i })
  }
  return out
})

/** 柱状：每组分类下并排画各系列 */
const bars = computed(() => {
  const cats = s.value.categories
  if (!cats.length) return []
  const groupW = plotW.value / cats.length
  const seriesCount = Math.max(1, s.value.series.length)
  const barW = Math.min(26, (groupW * 0.7) / seriesCount)
  const out = []
  cats.forEach((name, ci) => {
    s.value.series.forEach((ser, si) => {
      const v = ser.data[ci] || 0
      const h = (v / maxVal.value) * plotH.value
      const groupStart = PAD.left + groupW * ci + (groupW - barW * seriesCount) / 2
      out.push({
        x: groupStart + barW * si,
        y: PAD.top + plotH.value - h,
        w: barW,
        h,
        value: v,
        color: CHART_PALETTE[si % CHART_PALETTE.length],
        label: name,
        series: ser.name,
      })
    })
  })
  return out
})

/** 折线：每个系列一条折线 + 采样点 */
const lines = computed(() => {
  const cats = s.value.categories
  if (!cats.length) return []
  const step = cats.length > 1 ? plotW.value / (cats.length - 1) : 0
  return s.value.series.map((ser, si) => {
    const points = ser.data.map((v, i) => ({
      x: PAD.left + step * i,
      y: PAD.top + plotH.value - (v / maxVal.value) * plotH.value,
      v,
    }))
    const path = points.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')
    return { name: ser.name, points, path, color: CHART_PALETTE[si % CHART_PALETTE.length] }
  })
})

/** 饼图：按第一系列切扇形 */
const pieSlices = computed(() => {
  const first = s.value.series[0] || { name: '', data: [] }
  const total = first.data.reduce((a, b) => a + b, 0)
  if (!total) return []
  const cx = W / 2
  const cy = props.height / 2
  const r = Math.min(plotH.value, plotW.value) / 2 - 8
  const inner = r * 0.55
  let angle = -Math.PI / 2
  return first.data.map((v, i) => {
    const frac = v / total
    const a0 = angle
    const a1 = angle + frac * Math.PI * 2
    angle = a1
    const large = frac > 0.5 ? 1 : 0
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
    const d = `M${p(r, a0)} A${r},${r} 0 ${large} 1 ${p(r, a1)} L${p(inner, a1)} A${inner},${inner} 0 ${large} 0 ${p(inner, a0)} Z`
    return {
      d,
      color: CHART_PALETTE[i % CHART_PALETTE.length],
      label: s.value.categories[i],
      value: v,
      pct: Math.round(frac * 100),
    }
  })
})

/** X 轴分类标签 */
const xLabels = computed(() => {
  const cats = s.value.categories
  if (!cats.length) return []
  const step = plotW.value / cats.length
  return cats.map((name, i) => ({
    name,
    x: PAD.left + step * i + step / 2,
    y: PAD.top + plotH.value + 18,
  }))
})

/** 数值格式化：带单位 */
const fmt = (v) => (s.value.unit ? `${v}${s.value.unit}` : `${v}`)

/** 图例（多系列才显示） */
const legend = computed(() => s.value.series.map((x, i) => ({
  name: x.name,
  color: CHART_PALETTE[i % CHART_PALETTE.length],
})))
</script>

<template>
  <div class="a2ui-chart" :style="{ height: `${height}px` }">
    <!-- 饼图 -->
    <svg v-if="isPie" :viewBox="`0 0 ${W} ${height}`" class="a2ui-chart__svg">
      <g v-for="(sl, i) in pieSlices" :key="i">
        <path :d="sl.d" :fill="sl.color" stroke="#fff" stroke-width="2">
          <title>{{ sl.label }} · {{ sl.value }}（{{ sl.pct }}%）</title>
        </path>
      </g>
      <g v-for="(sl, i) in pieSlices" :key="`lb-${i}`">
        <text :x="16" :y="16 + i * 16" font-size="11" fill="#606266">{{ sl.label }} · {{ sl.pct }}%</text>
        <rect x="4" :y="7 + i * 16" width="8" height="8" :fill="sl.color" rx="2" />
      </g>
    </svg>

    <!-- 柱状 / 折线 -->
    <svg v-else :viewBox="`0 0 ${W} ${height}`" class="a2ui-chart__svg">
      <!-- 网格 -->
      <g class="a2ui-chart__grid">
        <line
          v-for="t in yTicks"
          :key="`g-${t.y}`"
          :x1="PAD.left"
          :x2="W - PAD.right"
          :y1="t.y"
          :y2="t.y"
        />
      </g>
      <!-- Y 轴刻度 -->
      <g class="a2ui-chart__axis">
        <text
          v-for="t in yTicks"
          :key="`t-${t.y}`"
          :x="PAD.left - 6"
          :y="t.y + 3"
          text-anchor="end"
          font-size="10"
        >
          {{ Math.round(t.v * 10) / 10 }}
        </text>
      </g>
      <!-- 柱 -->
      <rect
        v-for="(b, i) in bars"
        :key="`b-${i}`"
        :x="b.x"
        :y="b.y"
        :width="b.w"
        :height="Math.max(0, b.h)"
        :fill="b.color"
        rx="3"
      >
        <title>{{ b.label }} · {{ b.series }} · {{ fmt(b.value) }}</title>
      </rect>
      <!-- 折线 -->
      <g v-if="s.chartType === 'line'">
        <path
          v-for="(l, i) in lines"
          :key="`p-${i}`"
          :d="l.path"
          fill="none"
          :stroke="l.color"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
        <template v-for="(l, i) in lines" :key="`c-${i}`">
          <circle
            v-for="pt in l.points"
            :key="`pt-${i}-${pt.x}`"
            :cx="pt.x"
            :cy="pt.y"
            r="3"
            :fill="l.color"
          >
            <title>{{ l.name }} · {{ fmt(pt.v) }}</title>
          </circle>
        </template>
      </g>
      <!-- X 轴标签 -->
      <g class="a2ui-chart__axis">
        <text
          v-for="xl in xLabels"
          :key="xl.name"
          :x="xl.x"
          :y="xl.y"
          text-anchor="middle"
          font-size="10"
        >
          {{ xl.name }}
        </text>
      </g>
    </svg>

    <!-- 图例 -->
    <div v-if="multiSeries && !isPie" class="a2ui-chart__legend">
      <span v-for="lg in legend" :key="lg.name">
        <i :style="{ background: lg.color }" />{{ lg.name }}
      </span>
    </div>
  </div>
</template>
