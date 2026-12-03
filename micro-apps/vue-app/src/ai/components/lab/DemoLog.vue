/**
 * DemoLog.vue · 演示日志列表
 * ===============================================================
 * retry-log 样式的只读事件流（多组 demo 共用）。
 * items：{ text, tone }，tone 同 DemoBadge：'ok' | 'fail' | 'payload' | 'idle'。
 * 对应 React 端 AgentLab/components/common/DemoLog.jsx。
 */
<script setup>
defineProps({
  /** 日志条目数组 [{ text, tone }] */
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <ul class="lab-log">
    <li v-for="(it, i) in items" :key="i" :class="it.tone ? `is-${it.tone}` : ''">{{ it.text }}</li>
    <li v-if="!items || items.length === 0" class="is-idle">—</li>
  </ul>
</template>

<style scoped>
.lab-log {
  margin: 0;
  padding: 8px 10px;
  list-style: none;
  border-radius: 8px;
  background: var(--c-bg-soft, #fafafa);
  border: 1px solid var(--c-border-soft, #f0f0f0);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  line-height: 1.8;
  max-height: 150px;
  overflow: auto;
}
.lab-log li {
  color: var(--c-text-2, #606266);
  word-break: break-all;
}
.lab-log li.is-ok {
  color: #389e0d;
}
.lab-log li.is-fail {
  color: #cf1322;
}
.lab-log li.is-payload {
  color: #722ed1;
}
.lab-log li.is-idle {
  color: var(--c-text-3, #909399);
}
</style>
