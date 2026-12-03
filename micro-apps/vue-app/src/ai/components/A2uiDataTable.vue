/**
 * A2uiDataTable.vue · 数据表（Vue 3 版 · 可导出 CSV）
 * ===============================================================
 * 列定义与行数据都来自 Agent 下发的规格，渲染层不加工业务含义。
 * 导出走纯前端 CSV（带 BOM，Excel 直接打开不乱码），不发请求。
 */
<script setup>
import { computed } from 'vue'
import { ElButton, ElTable, ElTableColumn } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import { downloadText, toCsv } from '../../utils/index.js'

const props = defineProps({
  /** 列定义 [{ key, title, width? }] */
  columns: { type: Array, default: () => [] },
  /** 行数据（对象数组，key 对应列 key） */
  rows: { type: Array, default: () => [] },
  /** 导出文件名 */
  filename: { type: String, default: 'dataset.csv' },
  /** 滚动区高度 px */
  height: { type: Number, default: 220 },
  /** 是否显示导出按钮 */
  showExport: { type: Boolean, default: true },
  /** 导出按钮文案 */
  exportLabel: { type: String, default: '导出 CSV' },
})

const colDefs = computed(() => (props.columns || []).filter((c) => c && c.key))

/** 导出：列标题做表头，行按列取值 */
function exportCsv() {
  const headers = colDefs.value.map((c) => c.title || c.key)
  const keys = colDefs.value.map((c) => c.key)
  const data = (props.rows || []).map((r) => {
    const o = {}
    keys.forEach((k, i) => { o[headers[i]] = r[k] })
    return o
  })
  downloadText(props.filename, toCsv(data, headers), 'text/csv;charset=utf-8')
}
</script>

<template>
  <div class="a2ui-table">
    <div v-if="showExport" class="a2ui-table__bar">
      <el-button size="small" text :icon="Download" @click="exportCsv">{{ exportLabel }}</el-button>
    </div>
    <el-table
      :data="rows"
      size="small"
      border
      stripe
      height="auto"
      :max-height="height"
      empty-text="暂无可展示的数据"
    >
      <el-table-column
        v-for="col in colDefs"
        :key="col.key"
        :prop="col.key"
        :label="col.title || col.key"
        :width="col.width"
        show-overflow-tooltip
      />
    </el-table>
  </div>
</template>
