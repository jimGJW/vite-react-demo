<script setup>
import { computed } from 'vue'

/**
 * SkillPicker.vue · 前端技能勾选条
 * ===============================================================
 * 默认全选（由父组件初始 value 决定）：
 *   勾住 = 展示该技能面板；取消 = 从演示中整块移除（卸载即停内部定时器）。
 * 纯受控组件：选项与状态都由调用方持有，本组件不感知演示细节。
 * 对应 React 端 AgentLab/components/demos/SkillPicker.jsx。
 */
const props = defineProps({
  /** 选项数组 [{ label, value }] */
  options: { type: Array, default: () => [] },
  /** 当前选中的 value 数组 */
  value: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:value'])

const checkedAll = computed(() => props.value.length === props.options.length)
const indeterminate = computed(() => props.value.length > 0 && props.value.length < props.options.length)

/** 全选 / 全不选 */
function onAll(checked) {
  emit('update:value', checked ? props.options.map((o) => o.value) : [])
}

/** 分组勾选变化：直接把选中值透传给父组件 */
function onGroup(vals) {
  emit('update:value', vals)
}
</script>

<template>
  <div class="lab-pick">
    <span class="lab-pick__label">演示技能</span>
    <el-checkbox :model-value="checkedAll" :indeterminate="indeterminate" @change="onAll">全选</el-checkbox>
    <el-checkbox-group :model-value="value" @update:model-value="onGroup">
      <el-checkbox v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</el-checkbox>
    </el-checkbox-group>
  </div>
</template>

<style scoped>
.lab-pick {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
}
.lab-pick__label {
  color: var(--c-text-3, #909399);
}
</style>
