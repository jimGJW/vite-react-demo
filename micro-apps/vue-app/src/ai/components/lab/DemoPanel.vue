/**
 * DemoPanel.vue · 对比实验室面板骨架
 * ===============================================================
 * 13 组 demo 共享的 Card 外壳：彩点标题 + 右上角状态徽章 + 内容区。
 * 对应 React 端 AgentLab/components/common/DemoPanel.jsx。
 */
<script setup>
defineProps({
  /** 标题前的彩点颜色（十六进制） */
  color: { type: String, default: '#409eff' },
  /** 面板标题 */
  title: { type: String, default: '' },
  /** 标题后的小字说明 */
  sub: { type: String, default: '' },
})
</script>

<template>
  <el-card shadow="never" class="lab-panel">
    <template #header>
      <div class="lab-panel__head">
        <span class="lab-panel__title">
          <span class="lab-panel__dot" :style="{ background: color }" />
          <span>{{ title }}</span>
          <span v-if="sub" class="lab-panel__sub">{{ sub }}</span>
        </span>
        <slot name="badge" />
      </div>
    </template>
    <div class="lab-panel__body">
      <slot />
    </div>
  </el-card>
</template>

<style scoped>
.lab-panel {
  margin-bottom: 12px;
}
.lab-panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.lab-panel__title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}
.lab-panel__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.lab-panel__sub {
  color: var(--c-text-3, #909399);
  font-size: 11.5px;
  font-weight: 400;
}
.lab-panel__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
