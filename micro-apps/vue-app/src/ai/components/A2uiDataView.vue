/**
 * A2uiDataView.vue · 一份数据、两个视图（图表 ⇄ 表格 / Excel）
 * ===============================================================
 * 这是「Agent 给数据、用户选看法」的标准答案：
 *
 *   Agent 只下发 **一份数据规格**（categories + series）；
 *   客户端提供两种渲染器：图表 / 表格（可导出 CSV）。
 *   切换视图是**纯前端行为**，不发消息、不重新请求、不改数据模型。
 *
 * 为什么切换不该回传后端：视图偏好属于端侧状态（同一份结果在手机上看表、
 * 在大屏上看图很常见）。如果每次都回传，Agent 会误以为数据变了，反而多跑一轮。
 */
<script setup>
import { computed, ref } from 'vue'
import { ElButton, ElRadioButton, ElRadioGroup } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import A2uiChart from './A2uiChart.vue'
import A2uiDataTable from './A2uiDataTable.vue'
import { isEmptyChart, toTableModel } from '../protocol/chartSpec.js'
import { downloadText, toCsv } from '../../utils/index.js'

const props = defineProps({
  /** 数据规格（chartType / title / categories / series / unit） */
  spec: { type: Object, default: () => ({}) },
  /** 允许的视图，默认 ['chart', 'table'] */
  views: { type: Array, default: () => ['chart', 'table'] },
  /** 高度 px */
  height: { type: Number, default: 220 },
  /** 导出文件名 */
  filename: { type: String, default: '' },
  /** 文案覆盖 { chart, table, export, empty } */
  labels: { type: Object, default: () => ({}) },
})

const DEFAULT_LABELS = { chart: '图表', table: '表格', export: '导出 CSV', empty: '暂无可视化数据' }
const L = computed(() => ({ ...DEFAULT_LABELS, ...(props.labels || {}) }))

/** 只接受受支持的视图名，其余忽略 */
const list = computed(() => {
  const arr = (Array.isArray(props.views) ? props.views : []).filter((v) => v === 'chart' || v === 'table')
  return arr.length > 0 ? arr : ['chart', 'table']
})

const picked = ref('chart')
/* 不用 watch 纠正：views 变了就直接算「当前该用哪个」，避免多余的二次渲染 */
const active = computed(() => (list.value.includes(picked.value) ? picked.value : list.value[0]))

const model = computed(() => toTableModel(props.spec, props.filename))
const empty = computed(() => isEmptyChart(props.spec))

function exportCsv() {
  const headers = model.value.columns.map((c) => c.title || c.key)
  const keys = model.value.columns.map((c) => c.key)
  const data = model.value.rows.map((r) => {
    const o = {}
    keys.forEach((k, i) => { o[headers[i]] = r[k] })
    return o
  })
  downloadText(model.value.filename, toCsv(data, headers), 'text/csv;charset=utf-8')
}
</script>

<template>
  <div class="a2ui-dataview">
    <div class="a2ui-dataview__bar">
      <span class="a2ui-dataview__title">{{ spec?.title || '' }}</span>
      <span class="a2ui-dataview__tools">
        <el-radio-group v-if="list.length > 1" v-model="picked" size="small">
          <el-radio-button value="chart">{{ L.chart }}</el-radio-button>
          <el-radio-button value="table">{{ L.table }}</el-radio-button>
        </el-radio-group>
        <el-button size="small" text :icon="Download" :disabled="empty" @click="exportCsv">
          {{ L.export }}
        </el-button>
      </span>
    </div>
    <div v-if="empty" class="a2ui-empty">{{ L.empty }}</div>
    <A2uiChart v-else-if="active === 'chart'" :spec="spec" :height="height" />
    <A2uiDataTable
      v-else
      :columns="model.columns"
      :rows="model.rows"
      :filename="model.filename"
      :height="height"
      :show-export="false"
      :export-label="L.export"
    />
  </div>
</template>
