/**
 * AguiArtifactView.vue · 富内容产物渲染器（图表 / 表格 / 图片 / 文案）
 * ===============================================================
 * AG-UI 的事件流本身不带「界面组件」概念，它能带的是**产物描述**：
 *
 *   { type: 'CUSTOM', name: 'artifact.render',
 *     value: { kind: 'chart', title: '退款趋势', categories: [...], series: [...] } }
 *
 * 前端拿到 value 后交给本组件按 kind 分发 —— 这条路和 A2UI 的
 * `Chart / DataTable / Markdown` 组件共用同一套渲染器，只是入口不同：
 *   A2UI：声明式消息里有组件节点，渲染器递归渲染；
 *   AG-UI：事件里只有数据描述，页面自己决定放在哪块区域。
 *
 * 安全性：图片同样过 isSafeUrl；未知 kind 一律降级占位，不做动态 import。
 *
 * 对应 React 端 frontend/views/ArtifactView.jsx。
 */
<script setup>
import { computed } from 'vue'
import { WarningFilled } from '@element-plus/icons-vue'
import A2uiDataTable from './A2uiDataTable.vue'
import A2uiDataView from './A2uiDataView.vue'
import A2uiMarkdown from './A2uiMarkdown.vue'
import { isSafeUrl } from '../protocol/a2uiCatalog.js'

const props = defineProps({
  /** 产物描述 { kind, title, ... } */
  artifact: { type: Object, default: () => ({}) },
  /** 图表 / 表格高度 px */
  height: { type: Number, default: 200 },
})

const kind = computed(() => props.artifact?.kind || '')
/** 图片地址要过协议白名单：data:image / http(s) / 站内相对路径才放行 */
const urlSafe = computed(() => isSafeUrl(props.artifact?.url))
</script>

<template>
  <div class="agui-artifact">
    <!-- 图表：带视图切换（图表 ⇄ 表格），切换是纯前端行为 -->
    <A2uiDataView
      v-if="kind === 'chart'"
      :spec="artifact"
      :views="artifact.views"
      :height="height"
      :filename="artifact.filename"
    />

    <!-- 表格：后端直接给列与行 -->
    <A2uiDataTable
      v-else-if="kind === 'table'"
      :columns="Array.isArray(artifact.columns) ? artifact.columns : []"
      :rows="Array.isArray(artifact.rows) ? artifact.rows : []"
      :height="height"
      :filename="artifact.filename || 'dataset.csv'"
    />

    <!-- Markdown 文案 -->
    <A2uiMarkdown
      v-else-if="kind === 'markdown'"
      :text="artifact.text"
      :max-height="artifact.maxHeight || 0"
    />

    <!-- 图片：协议不合法就不加载 -->
    <div v-else-if="kind === 'image' && !urlSafe" class="agui-artifact__unknown">
      <el-icon><WarningFilled /></el-icon>
      <span>图片地址协议不合法，已阻止加载</span>
    </div>
    <img
      v-else-if="kind === 'image'"
      class="agui-artifact__image"
      :src="artifact.url"
      :alt="artifact.alt || 'artifact'"
    />

    <!-- 未知类型：降级占位，不抛错、不动态 import -->
    <div v-else class="agui-artifact__unknown">
      <el-icon><WarningFilled /></el-icon>
      <span>{{ `未支持的产物类型「${kind || 'unknown'}」已跳过渲染` }}</span>
    </div>
  </div>
</template>

<style scoped>
.agui-artifact {
  width: 100%;
}
.agui-artifact__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
  border: 1px solid var(--c-border-soft, #f0f0f0);
}
.agui-artifact__unknown {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  border: 1px dashed var(--c-warning, #faad14);
  border-radius: 6px;
  background: rgba(250, 173, 20, 0.06);
  font-size: 12px;
  color: var(--c-text-2, #606266);
}
</style>
