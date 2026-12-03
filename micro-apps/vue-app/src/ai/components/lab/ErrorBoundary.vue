<script setup>
/**
 * ErrorBoundary.vue · 错误边界（渲染错误降级兜底）
 * ===============================================================
 * Vue 3 没有 React 那种 class ErrorBoundary，这里用 onErrorCaptured 实现：
 *   - 捕获子树的渲染错误 → 渲染降级 UI，避免整页白屏；
 *   - 返回 false 阻断错误继续向上冒泡（对应 React 不再向上抛）。
 *
 * 用法：
 *   <ErrorBoundary>
 *     <RiskyWidget />
 *   </ErrorBoundary>
 *
 * 抓不到的三类错误（框架边界，不是本组件的缺陷）：
 *   1. 事件回调里的错误（setup 内注册的回调）
 *   2. 异步代码里的错误（setTimeout / Promise）
 *   3. 服务端渲染的错误
 */
import { onErrorCaptured, ref, watch } from 'vue'

const props = defineProps({
  /** 依赖变化时自动复位（对应 React 的 resetKeys） */
  resetKeys: { type: Array, default: () => [] },
})

const emit = defineEmits(['error', 'reset'])

const error = ref(null)

/** 复位错误态（清空 error），让子树重新渲染 */
function reset() {
  error.value = null
  emit('reset')
}

onErrorCaptured((err) => {
  error.value = err
  emit('error', err)
  /* 返回 false：不再向上冒泡，父级边界不会重复处理 */
  return false
})

/* 依赖变化且处于错误态时自动复位 */
watch(
  () => props.resetKeys,
  (keys, prev) => {
    if (!error.value) return
    if (!Array.isArray(keys) || !Array.isArray(prev)) return
    const changed = keys.length !== prev.length || keys.some((k, i) => k !== prev[i])
    if (changed) reset()
  },
  { deep: true },
)
</script>

<template>
  <slot v-if="!error" />
  <div v-else class="lab-errorboundary">
    <el-alert type="error" :closable="false" show-icon title="子组件渲染出错，已隔离在本区域内">
      <template #default>
        <div class="lab-errorboundary__msg">{{ error?.message || String(error) }}</div>
        <el-button size="small" @click="reset">重试</el-button>
      </template>
    </el-alert>
  </div>
</template>

<style scoped>
.lab-errorboundary {
  padding: 4px 0;
}
.lab-errorboundary__msg {
  margin-bottom: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  word-break: break-all;
}
</style>
