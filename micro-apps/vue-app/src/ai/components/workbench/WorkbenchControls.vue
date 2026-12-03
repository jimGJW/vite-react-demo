<script setup>
/**
 * WorkbenchControls.vue · 工作台头部的显示选项 / 开发者选项
 * 对标 React ChatShell actions：真实产品默认只给结果，技术信息各自可开。
 */
import { Setting, Operation, Right } from '@element-plus/icons-vue'
import { MENU_ENDPOINTS } from '../../data/agentCatalog.js'

const props = defineProps({
  showProcess: { type: Boolean, default: false },
  showExplanations: { type: Boolean, default: false },
  showSurface: { type: Boolean, default: false },
  source: { type: String, default: 'local' },
  traceFrontend: { type: Boolean, default: false },
  traceBackend: { type: Boolean, default: false },
  clientLog: { type: Array, default: () => [] },
  suggestions: { type: Array, default: () => [] },
  busy: { type: Boolean, default: false },
  label: { type: String, default: '' },
})
const emit = defineEmits([
  'update:showProcess', 'update:showExplanations', 'update:showSurface',
  'update:source', 'update:traceFrontend', 'update:traceBackend', 'pick',
])

const endpointLabel = (url) => MENU_ENDPOINTS.find((e) => e.url === url)?.zh || url
</script>

<template>
  <div class="wb-controls">
    <el-tooltip :content="showProcess ? '只看关键结果' : '显示处理过程'" placement="bottom">
      <el-button
        class="wb-controls__toggle"
        :class="{ 'is-on': showProcess }"
        link size="small"
        :aria-label="showProcess ? '只看关键结果' : '显示处理过程'"
        @click="emit('update:showProcess', !showProcess)"
      >
        <el-icon><Operation /></el-icon>
      </el-button>
    </el-tooltip>

    <el-popover trigger="click" placement="bottom-end" :width="220" title="显示选项">
      <template #reference>
        <el-tooltip content="显示选项" placement="bottom">
          <el-button link size="small" aria-label="显示选项"><el-icon><Right /></el-icon></el-button>
        </el-tooltip>
      </template>
      <div class="wb-controls__options">
        <label><el-switch :model-value="showProcess" size="small" @update:model-value="emit('update:showProcess', $event)" /> 处理过程</label>
        <label><el-switch :model-value="showExplanations" size="small" @update:model-value="emit('update:showExplanations', $event)" /> 技术解释</label>
        <label><el-switch :model-value="showSurface" size="small" @update:model-value="emit('update:showSurface', $event)" /> surface 标识</label>
      </div>
    </el-popover>

    <el-popover trigger="click" placement="bottom-end" :width="330" title="开发者选项">
      <template #reference>
        <el-tooltip content="开发者选项" placement="bottom">
          <el-button link size="small" aria-label="开发者选项"><el-icon><Setting /></el-icon></el-button>
        </el-tooltip>
      </template>
      <div class="wb-controls__dev">
        <div class="wb-controls__group">
          <div class="wb-controls__label">回答来源</div>
          <el-radio-group :model-value="source" size="small" @update:model-value="emit('update:source', $event)">
            <el-radio-button value="local">本地规则（离线）</el-radio-button>
            <el-radio-button v-for="e in MENU_ENDPOINTS" :key="e.url" :value="e.url">{{ e.zh }}</el-radio-button>
          </el-radio-group>
          <p class="wb-controls__hint">{{ source === 'local' ? '本地 Agent · 数据来自案例真源' : endpointLabel(source) }}</p>
        </div>
        <div class="wb-controls__group">
          <div class="wb-controls__label">Console 追踪</div>
          <label><el-switch :model-value="traceFrontend" size="small" @update:model-value="emit('update:traceFrontend', $event)" /> 前端</label>
          <label><el-switch :model-value="traceBackend" size="small" @update:model-value="emit('update:traceBackend', $event)" /> 后端</label>
        </div>
        <div v-if="suggestions.length" class="wb-controls__group">
          <div class="wb-controls__label">试试这样问</div>
          <div class="wb-controls__suggests">
            <el-button
              v-for="(item, i) in suggestions.slice(0, 8)"
              :key="i" size="small" :disabled="busy"
              @click="emit('pick', typeof item === 'string' ? item : item.userText)"
            >{{ typeof item === 'string' ? item : item.zh }}</el-button>
          </div>
        </div>
        <div v-if="clientLog.length" class="wb-controls__group">
          <div class="wb-controls__label">客户端动作日志</div>
          <div v-for="item in clientLog" :key="item.id" class="wb-controls__log">
            <el-tag size="small" type="info" effect="plain">{{ item.name }}</el-tag>
            <code>{{ item.path ? `${item.path} = ${JSON.stringify(item.value)}` : JSON.stringify(item.context || {}) }}</code>
          </div>
        </div>
        <p class="wb-controls__hint">调试用的端点切换、追踪开关与预置问题都收在这里，默认收起。</p>
      </div>
    </el-popover>

    <slot />
  </div>
</template>

<style scoped>
.wb-controls { display: inline-flex; align-items: center; gap: 2px; }
.wb-controls :deep(.el-button) { padding: 4px; height: auto; }
.wb-controls__toggle.is-on { color: var(--el-color-primary); }
.wb-controls__options { display: flex; flex-direction: column; gap: 10px; }
.wb-controls__options label, .wb-controls__group label { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--c-text-2, #606266); }
.wb-controls__dev { display: flex; flex-direction: column; gap: 12px; }
.wb-controls__group { display: flex; flex-direction: column; gap: 6px; }
.wb-controls__label { font-size: 12px; font-weight: 600; color: var(--c-text-2, #606266); }
.wb-controls__hint { margin: 2px 0 0; font-size: 11px; color: var(--c-text-3, #909399); line-height: 1.5; }
.wb-controls__suggests { display: flex; flex-wrap: wrap; gap: 4px; }
.wb-controls__suggests :deep(.el-button) { margin: 0; }
.wb-controls__log { display: flex; align-items: flex-start; gap: 6px; font-size: 11px; }
.wb-controls__log code { flex: 1; min-width: 0; word-break: break-all; color: var(--c-text-2, #606266); }
</style>
