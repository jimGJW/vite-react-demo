<script setup>
/**
 * ThinkingStrip.vue · 「已完成思考 · 用时 X 秒」元信息 + 可展开的步骤流
 * ===============================================================
 * 只有 >1 步才给折叠箭头（生成腿没有结构化步骤时不画箭头，避免「点开没东西」）。
 * 文案前缀/单位由调用方传入，组件本身不写死任何语言；
 * 颜色全部走 --c-* 主题变量，亮/暗主题自动跟随。
 *
 * 对应 React 端 components/ChatBot/ThinkingStrip.jsx。
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** 端到端毫秒数（null 表示没有思考元信息） */
  elapsedMs: { type: Number, default: null },
  /** 步骤流 [{ label, ms }]，>1 步才可展开 */
  steps: { type: Array, default: () => [] },
  /** 多步时的前缀 */
  prefixDone: { type: String, default: '已完成思考 · 用时 ' },
  /** 单步 / 无步时的前缀 */
  prefixPlain: { type: String, default: '用时 ' },
  /** 时间单位 */
  unit: { type: String, default: '秒' },
})

const open = ref(false)

/** 毫秒转保留 1 位小数的秒数字符串 */
const sec = (ms) => (Math.max(0, ms || 0) / 1000).toFixed(1)

const expandable = computed(() => (props.steps || []).length > 1)
const prefix = computed(() => (expandable.value ? props.prefixDone : props.prefixPlain))
const visible = computed(() => props.elapsedMs !== null && props.elapsedMs !== undefined)

function toggle() {
  if (expandable.value) open.value = !open.value
}
</script>

<template>
  <div v-if="visible" class="cb-thinking">
    <span
      class="cb-thinking__head"
      :class="{ 'is-clickable': expandable }"
      :role="expandable ? 'button' : undefined"
      :tabindex="expandable ? 0 : undefined"
      :aria-expanded="expandable ? open : undefined"
      @click="toggle"
      @keydown.enter.prevent="toggle"
      @keydown.space.prevent="toggle"
    >
      <span>{{ `${prefix}${sec(elapsedMs)} ${unit}` }}</span>
      <svg
        v-if="expandable"
        class="cb-thinking__caret"
        :class="{ 'is-open': open }"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M9 5 L16 12 L9 19" />
      </svg>
    </span>
    <ul v-if="open && expandable" class="cb-thinking__steps">
      <li v-for="(s, i) in steps" :key="`${s.label}-${i}`">
        <span class="cb-thinking__step-label">{{ s.label }}</span>
        <em class="cb-thinking__step-ms">{{ `${sec(s.ms)} ${unit}` }}</em>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.cb-thinking {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: var(--c-text-3, #909399);
}
.cb-thinking__head {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.cb-thinking__head.is-clickable {
  cursor: pointer;
}
.cb-thinking__head.is-clickable:hover {
  color: var(--c-text-2, #606266);
}
.cb-thinking__caret {
  width: 12px;
  height: 12px;
  transition: transform 0.18s ease;
}
.cb-thinking__caret.is-open {
  transform: rotate(90deg);
}
.cb-thinking__steps {
  margin: 2px 0 0;
  padding-left: 14px;
  list-style: none;
}
.cb-thinking__steps li {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.7;
}
.cb-thinking__step-label {
  color: var(--c-text-2, #606266);
}
.cb-thinking__step-ms {
  font-style: normal;
  font-variant-numeric: tabular-nums;
}
</style>
