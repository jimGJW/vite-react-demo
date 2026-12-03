<template>
  <!--
    存量工作台的业务域顶部 tabbar。
    与 React 主站 src/components/PageNav/index.jsx 同口径：
    横滑轨道 + 选中项实色高亮 + sticky 吸顶，不用 el-tabs 的左侧竖排。
  -->
  <nav
    class="pg-navbar"
    :class="{ 'is-sticky': sticky }"
    role="tablist"
    :aria-label="label || 'navigation'"
  >
    <span v-if="label" class="pg-navbar__label">{{ label }}</span>
    <div ref="trackRef" class="pg-navbar__track" @wheel="onWheel">
      <button
        v-for="o in options"
        :key="o.value"
        type="button"
        role="tab"
        :data-pg-value="o.value"
        :aria-selected="modelValue === o.value"
        class="pg-navbar__item"
        :class="{ 'is-active': modelValue === o.value }"
        :title="o.label"
        @click="$emit('update:modelValue', o.value)"
      >
        <span>{{ o.label }}</span>
        <em v-if="o.count">{{ o.count }}</em>
      </button>
    </div>
  </nav>
</template>

<script setup>
/**
 * LegacyPageNav · 存量工作台业务域顶部切换器
 * ===============================================================
 * 对齐 React 主站 PageNav 的五条铁律：
 *   1. flex 子项显式 min-width: 0，否则 overflow-x 永不触发，内容被裁；
 *   2. 滚动条可见（细），用户能看出右侧还有域；
 *   3. macOS 纵向滚轮转成横向 scrollLeft，到边界放行不 preventDefault；
 *   4. 选中项变化时只改轨道 scrollLeft 滚进视野，不调 scrollIntoView
 *      （后者会连带滚动整页，尤其是 qiankun 宿主里的唯一滚动容器）；
 *   5. sticky 吸顶，长列表往下滚时仍能换域。
 */
import { nextTick, onMounted, ref, watch } from 'vue'

const props = defineProps({
  label: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  modelValue: { type: [String, Number], default: null },
  sticky: { type: Boolean, default: false },
  wheelScroll: { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])

const trackRef = ref(null)

/** 纵向滚轮横滑；到两端把滚动交还给页面，不困住鼠标。 */
function onWheel(event) {
  if (!props.wheelScroll) return
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
  const el = trackRef.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  if (max <= 0) return
  const next = el.scrollLeft + event.deltaY
  if (next <= 0 || next >= max) return
  event.preventDefault()
  el.scrollLeft = next
}

/** 只滚轨道，不动整页纵向位置。 */
function scrollActiveIntoView() {
  const el = trackRef.value
  if (!el) return
  const key = String(props.modelValue)
  const active = Array.from(el.children).find((node) => node.dataset.pgValue === key)
  if (!active) return
  const trackRect = el.getBoundingClientRect()
  const activeRect = active.getBoundingClientRect()
  const left = activeRect.left - trackRect.left + el.scrollLeft
  const right = left + activeRect.width
  const viewLeft = el.scrollLeft
  const viewRight = viewLeft + el.clientWidth
  if (left < viewLeft) el.scrollLeft = Math.max(0, left - 12)
  else if (right > viewRight) el.scrollLeft = right - el.clientWidth + 12
}

onMounted(() => {
  nextTick(scrollActiveIntoView)
})

watch(
  () => props.modelValue,
  () => nextTick(scrollActiveIntoView),
)
</script>

<style scoped>
.pg-navbar {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 100%;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.4));
  border-radius: 12px;
  background: var(--glass-bg, rgba(255, 255, 255, 0.75));
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  box-shadow: var(--sh-glass, 0 1px 2px rgba(var(--sh-color), 0.04), 0 2px 8px -2px rgba(var(--sh-color), 0.05));
  transition: box-shadow 0.3s ease;
}

.pg-navbar.is-sticky {
  position: sticky;
  top: 0;
  z-index: 5;
}

.pg-navbar__label {
  flex: 0 0 auto;
  padding-right: 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--c-text-3, rgba(0, 0, 0, 0.45));
  white-space: nowrap;
}

.pg-navbar__track {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  /* 关键：默认 auto = 内容宽度 → 不收缩 → overflow-x 不触发 → 内容被裁且无滚动条 */
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  scrollbar-color: var(--c-border, #d9d9d9) transparent;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--c-border, #d9d9d9);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: var(--c-text-3, rgba(0, 0, 0, 0.45));
  }
}

.pg-navbar__item {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  appearance: none;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.4));
  border-radius: 8px;
  padding: 6px 12px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--c-text-2, rgba(0, 0, 0, 0.65));
  background: transparent;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease,
    transform 0.16s ease;
}

.pg-navbar__item:hover {
  color: var(--pg-accent, var(--c-primary, #1677ff));
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
}
.pg-navbar__item:active {
  transform: translateY(0) scale(0.96);
}
.pg-navbar__item.is-active {
  color: #fff;
  background: linear-gradient(135deg, var(--pg-accent, var(--c-primary, #1677ff)) 0%, var(--c-accent, #722ed1) 70%);
  border-color: var(--pg-accent, var(--c-primary, #1677ff));
  box-shadow: 0 4px 14px -4px var(--pg-accent, #1677ff), 0 8px 24px -8px rgba(var(--sh-color), 0.10);
  transform: translateY(-2px);
}
.pg-navbar__item:focus-visible {
  outline: 2px solid var(--c-primary, #409eff);
  outline-offset: 2px;
}

.pg-navbar__item em {
  font-style: normal;
  padding: 0 5px;
  border-radius: 8px;
  font-size: 11px;
  color: inherit;
  background: rgba(255, 255, 255, 0.24);
}
.pg-navbar__item:not(.is-active) em {
  color: var(--c-primary, #409eff);
  background: var(--c-primary-soft, #e6f4ff);
}

@media (max-width: 640px) {
  .pg-navbar {
    padding: 6px 8px;
    gap: 6px;
  }
  .pg-navbar__label {
    display: none;
  }
  .pg-navbar__item {
    padding: 6px 9px;
    font-size: 11px;
  }
}
</style>
