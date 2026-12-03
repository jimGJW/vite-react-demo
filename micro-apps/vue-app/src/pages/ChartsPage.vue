<template>
  <div class="chart-page">
    <header class="page-header-vue">
      <h1>图表中心 · Charts</h1>
      <p>不引 ECharts 也能覆盖的常见图表：手写 SVG 的折线 / 面积 / 柱状 / 环形 / 迷你走势 + 数据下钻联动</p>
    </header>

    <el-card class="chart-card" shadow="never">
      <template #header>
        <span class="chart-card__title">选择数据维度（点击切换，联动下方所有图表）</span>
      </template>
      <div class="chart-row">
        <el-radio-group v-model="metric" size="small" class="chart-metrics">
          <el-radio-button v-for="m in metrics" :key="m.key" :value="m.key">
            <span class="chart-metric__dot" :style="{ background: m.color }" />
            {{ m.label }}
            <b>{{ m.unit }}</b>
          </el-radio-button>
        </el-radio-group>
        <el-button size="small" type="primary" plain @click="shuffle">随机造一批数据</el-button>
      </div>
    </el-card>

    <el-card class="chart-card" shadow="never">
      <template #header>
        <span class="chart-card__title">趋势（{{ currentMetric.label }}）</span>
      </template>
      <MChart :type="areaMode ? 'area' : 'line'" :data="liveData" :labels="days" :height="180" :color="currentMetric.color" />
      <div class="chart-row" style="margin-top: 10px">
        <el-switch v-model="areaMode" size="small" active-text="面积模式" inactive-text="折线模式" />
        <span class="m-chip m-chip--info">合计 {{ formatNumber(total, 0) }}{{ currentMetric.unit }}</span>
        <span class="m-chip" :class="trend >= 0 ? 'm-chip--danger' : 'm-chip--ok'">
          {{ trend >= 0 ? '▲' : '▼' }} {{ Math.abs(trend).toFixed(1) }}% 环比
        </span>
        <span class="m-chip">峰值 {{ formatNumber(Math.max(...liveData), 0) }}{{ currentMetric.unit }}</span>
      </div>
    </el-card>

    <el-card class="chart-card" shadow="never">
      <template #header>
        <span class="chart-card__title">分布（环形）</span>
      </template>
      <div class="chart-grid2">
        <MChart type="donut" :data="donutData" center-text="100%" center-sub="占比合计" />
        <el-table :data="donutData" size="small" border stripe class="chart-table">
          <el-table-column label="渠道" min-width="90">
            <template #default="{ row }">
              <i class="chart-dot" :style="{ background: row.color }" />{{ row.label }}
            </template>
          </el-table-column>
          <el-table-column prop="value" label="数值" min-width="70" />
          <el-table-column label="占比" min-width="70">
            <template #default="{ row }">{{ ((row.value / donutTotal) * 100).toFixed(1) }}%</template>
          </el-table-column>
          <el-table-column label="进度" width="76">
            <template #default="{ row }">
              <ProgressRing :percent="(row.value / donutTotal) * 100" :size="40" :stroke="5" />
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>

    <el-card class="chart-card" shadow="never">
      <template #header>
        <span class="chart-card__title">分组柱状 + 排行</span>
      </template>
      <div class="chart-grid2">
        <MChart type="bar" :data="groupData" :labels="groupLabels" :height="170" :color="C.bar" />
        <ol class="chart-rank">
          <li v-for="(g, i) in groupRanked" :key="g.label">
            <span class="chart-rank__no" :class="`is-top${i + 1}`">{{ i + 1 }}</span>
            <span class="chart-rank__label">{{ g.label }}</span>
            <span class="chart-rank__bar"><i :style="{ width: `${(g.value / groupMax) * 100}%` }" /></span>
            <span class="chart-num">{{ g.value }}</span>
          </li>
        </ol>
      </div>
    </el-card>

    <el-card class="chart-card" shadow="never">
      <template #header>
        <span class="chart-card__title">迷你走势（sparkline）</span>
      </template>
      <div class="chart-grid3">
        <MStatCard
          v-for="s in sparkCards" :key="s.title"
          :title="s.title" :value="s.value" :unit="s.unit"
          :trend="s.trend" :tone="s.tone" :spark="s.spark"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { MChart, MStatCard, ProgressRing } from '../components'
import { formatNumber } from '../utils'

/**
 * 图表颜色走 SVG 的 stroke/fill 属性，var() 在属性里不生效，
 * 因此运行时从 Element 令牌读取真实色值；读不到时用 EP 默认色兜底。
 */
const elColor = (name, fallback) => {
  if (typeof window === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}
const C = {
  primary: elColor('--el-color-primary', '#409eff'),
  success: elColor('--el-color-success', '#67c23a'),
  warning: elColor('--el-color-warning', '#e6a23c'),
  danger: elColor('--el-color-danger', '#f56c6c'),
  info: elColor('--el-color-info', '#909399'),
  bar: elColor('--el-color-primary-dark-2', '#337ecc'),
}

const days = ['08-24', '08-25', '08-26', '08-27', '08-28', '08-29', '08-30']
const metrics = [
  { key: 'pv', label: '页面浏览', unit: '次', color: C.primary },
  { key: 'uv', label: '独立访客', unit: '人', color: C.success },
  { key: 'api', label: '接口调用', unit: '次', color: C.warning },
  { key: 'err', label: '错误数', unit: '次', color: C.danger },
]
const metric = ref('pv')
const areaMode = ref(true)

const SERIES = {
  pv: [3200, 4520, 3800, 5100, 6100, 7200, 6880],
  uv: [1200, 1450, 1380, 1610, 1820, 2010, 1980],
  api: [8400, 9200, 8800, 10300, 12400, 13800, 12900],
  err: [42, 31, 55, 28, 19, 24, 12],
}
const seed = ref(0)
const jitter = (i) => {
  if (!seed.value) return 0
  return Math.round(((i * 37 + seed.value * 13) % 17 - 8) * (seed.value / 4))
}
const currentMetric = computed(() => metrics.find((m) => m.key === metric.value))
const liveData = computed(() => SERIES[metric.value].map((v, i) => Math.max(0, v + jitter(i))))
const total = computed(() => liveData.value.reduce((a, b) => a + b, 0))
const trend = computed(() => {
  const d = liveData.value
  const first = d[0] || 1
  return ((d[d.length - 1] - first) / first) * 100
})
const shuffle = () => { seed.value = (seed.value + 1) % 7 }

const donutData = [
  { label: '自然搜索', value: 46, color: C.primary },
  { label: '直接访问', value: 28, color: C.success },
  { label: '外部链接', value: 18, color: C.warning },
  { label: '社交分享', value: 8, color: C.danger },
]
const donutTotal = donutData.reduce((a, b) => a + b.value, 0)

const groupLabels = ['周一', '周二', '周三', '周四', '周五']
const groupData = [86, 124, 98, 152, 118]
const groupRanked = computed(() => groupLabels
  .map((label, i) => ({ label, value: groupData[i] }))
  .sort((a, b) => b.value - a.value))
const groupMax = Math.max(...groupData)

const sparkCards = [
  { title: '签到率', value: 92, unit: '%', trend: 2.4, tone: 'ok', spark: [80, 84, 83, 88, 90, 91, 92] },
  { title: '平均停留', value: 186, unit: 's', trend: -6.1, tone: 'warn', spark: [220, 210, 205, 198, 192, 189, 186] },
  { title: '构建耗时', value: 33, unit: 's', trend: -18.9, tone: 'ok', spark: [52, 48, 44, 40, 36, 34, 33] },
  { title: '错误率', value: 0.6, unit: '%', trend: 0.2, tone: 'danger', spark: [0.2, 0.3, 0.35, 0.4, 0.5, 0.55, 0.6] },
]
</script>

<style scoped>
.chart-page { padding: 20px 24px 44px; }
.chart-card { margin-bottom: 14px; }
.chart-card :deep(.el-card__header) {
  padding: 12px 18px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}
.chart-card :deep(.el-card__body) { padding: 16px 18px; }
.chart-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}
.chart-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.chart-metrics { min-width: 0; flex-wrap: wrap; }
.chart-metric__dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 5px;
  border-radius: 50%;
  vertical-align: middle;
}
.chart-metrics b { font-weight: 400; color: var(--el-text-color-placeholder); }
.chart-grid2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 14px;
}
.chart-grid2 > * { min-width: 0; }
.chart-grid3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}
.chart-grid3 > * { min-width: 0; }

.chart-table { width: 100%; }
.chart-num { font-variant-numeric: tabular-nums; color: var(--el-text-color-primary); }
.chart-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  margin-right: 6px;
}

.chart-rank { list-style: none; margin: 0; padding: 0; min-width: 0; }
.chart-rank li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  font-size: 12.5px;
  color: var(--el-text-color-regular);
}
.chart-rank__no {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: var(--el-fill-color);
  color: var(--el-text-color-secondary);
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.chart-rank__no.is-top1 { background: var(--el-color-danger); color: #fff; }
.chart-rank__no.is-top2 { background: var(--el-color-warning); color: #fff; }
.chart-rank__no.is-top3 { background: var(--el-color-primary); color: #fff; }
.chart-rank__label { width: 48px; flex: 0 0 48px; }
.chart-rank__bar {
  flex: 1;
  min-width: 0;
  height: 8px;
  border-radius: 4px;
  background: var(--el-fill-color);
  overflow: hidden;
}
.chart-rank__bar i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--el-color-primary), var(--el-color-primary-light-3));
  transition: width 0.3s;
}

@media (max-width: 720px) {
  .chart-page { padding: 12px 12px 32px; }
  .chart-card :deep(.el-card__body) { padding: 12px; }
}
</style>
