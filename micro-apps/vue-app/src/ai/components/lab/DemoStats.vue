/**
 * DemoStats.vue · 统计条
 * ===============================================================
 * 防抖节流 / 缓存 demo 的「请求数 / 浪费 / 命中」汇总行。
 * items：{ label, value, tone }，tone：'bad'（红）/ 'good'（绿）/ 省略（中性）。
 * 对应 React 端 AgentLab/components/common/DemoStats.jsx。
 */
<script setup>
defineProps({
  /** 统计条目 [{ label, value, tone }] */
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="lab-stats">
    <span v-for="it in items" :key="it.label" :class="it.tone ? `is-${it.tone}` : ''">
      {{ it.label }} <b>{{ it.value }}</b>
    </span>
  </div>
</template>

<style scoped>
.lab-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  color: var(--c-text-2, #606266);
}
.lab-stats b {
  font-size: 14px;
  color: var(--c-text-1, #303133);
  font-variant-numeric: tabular-nums;
}
.lab-stats .is-bad b {
  color: #cf1322;
}
.lab-stats .is-good b {
  color: #389e0d;
}
</style>
