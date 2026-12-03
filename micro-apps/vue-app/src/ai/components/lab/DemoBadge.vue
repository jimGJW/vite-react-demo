/**
 * DemoBadge.vue · 状态徽章
 * ===============================================================
 * demo 面板右上角与行内状态的小胶囊。
 * tone：'wait'（进行中，蓝）/ 'fail'（失败或中断，红）/ 'ok'（成功，绿）/ 省略（中性灰）。
 * 对应 React 端 AgentLab/components/common/DemoBadge.jsx。
 */
<script setup>
defineProps({
  /** 徽章色调 */
  tone: { type: String, default: '' },
})
</script>

<template>
  <span class="lab-badge" :class="tone ? `lab-badge--${tone}` : ''">
    <slot />
  </span>
</template>

<style scoped>
.lab-badge {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 10px;
  background: var(--c-bg-soft, #fafafa);
  border: 1px solid var(--c-border-soft, #f0f0f0);
  color: var(--c-text-3, #909399);
  font-size: 11px;
  line-height: 18px;
  white-space: nowrap;
}
.lab-badge--wait {
  background: #e6f4ff;
  border-color: #91caff;
  color: #409eff;
}
.lab-badge--fail {
  background: #fff1f0;
  border-color: #ffa39e;
  color: #cf1322;
}
.lab-badge--ok {
  background: #f6ffed;
  border-color: #b7eb8f;
  color: #389e0d;
}
</style>
