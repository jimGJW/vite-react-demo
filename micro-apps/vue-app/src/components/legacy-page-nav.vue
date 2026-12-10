<template>
  <!--
    存量工作台的业务域顶部 tabbar。
    与 React 主站 src/components/PageNav/index.jsx 同口径：
    横滑轨道 + 选中项实色高亮 + sticky 吸顶 + 一键展开全部项，不用 el-tabs 的左侧竖排。
  -->
  <nav
    ref="rootRef"
    class="pg-navbar"
    :class="{ 'is-sticky': sticky, 'is-expanded': expanded }"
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

    <button
      v-if="expandable && options.length"
      type="button"
      class="pg-navbar__expand"
      :class="{ 'is-open': expanded }"
      aria-label="展开全部导航项"
      :aria-expanded="expanded"
      @click="toggleExpanded"
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

  </nav>

  <!-- 面板 teleport 到 body：避开祖先层叠上下文与 overflow 裁切，否则正文会盖住面板 -->
  <Teleport to="body">
    <div v-if="expanded" ref="panelRef" class="pg-navbar__panel" role="group" aria-label="全部导航项">
      <button
        v-for="o in options"
        :key="o.value"
        type="button"
        role="tab"
        :aria-selected="modelValue === o.value"
        class="pg-navbar__panel-item"
        :class="{ 'is-active': modelValue === o.value }"
        @click="selectFromPanel(o.value)"
      >
        <span>{{ o.label }}</span>
        <em v-if="o.count">{{ o.count }}</em>
      </button>
    </div>
  </Teleport>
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
 *
 * 一键展开是第 6 项便捷入口：滑动逻辑一字不动，面板选完自动收起。
 */
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  label: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  modelValue: { type: [String, Number], default: null },
  sticky: { type: Boolean, default: false },
  wheelScroll: { type: Boolean, default: false },
  expandable: { type: Boolean, default: true },
})
const emit = defineEmits(['update:modelValue'])

const trackRef = ref(null)
const rootRef = ref(null)
const panelRef = ref(null)
const expanded = ref(false)

/* 面板 teleport 到 body 后同步坐标与强调色：
   祖先的 transform / opacity / will-change 会创建层叠上下文，
   留在原 DOM 树里 z-index 再高也会被后面绘制的正文盖住。
   scroll 用 capture 捕获（scroll 事件本身不冒泡）。 */
function syncPanelPosition() {
  const root = rootRef.value
  const panel = panelRef.value
  if (!root || !panel) return
  const rect = root.getBoundingClientRect()
  panel.style.top = `${Math.round(rect.bottom + 8)}px`
  panel.style.left = `${Math.round(rect.left)}px`
  panel.style.width = `${Math.round(rect.width)}px`
  const accent = getComputedStyle(root).getPropertyValue('--pg-accent').trim()
  if (accent) panel.style.setProperty('--pg-accent', accent)
  panel.style.visibility = 'visible'
}

function toggleExpanded() {
  expanded.value = !expanded.value
  if (expanded.value) nextTick(syncPanelPosition)
}

function selectFromPanel(value) {
  emit('update:modelValue', value)
  expanded.value = false
}

function onPointerDown(event) {
  if (!expanded.value) return
  /* 面板已 teleport 到 body，点它不算外部 */
  const inRoot = rootRef.value?.contains(event.target)
  const inPanel = panelRef.value?.contains(event.target)
  if (!inRoot && !inPanel) expanded.value = false
}

function onKeyDown(event) {
  if (event.key === 'Escape') expanded.value = false
}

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
  document.addEventListener('mousedown', onPointerDown)
  document.addEventListener('keydown', onKeyDown)
  document.addEventListener('scroll', syncPanelPosition, true)
  window.addEventListener('resize', syncPanelPosition)
  nextTick(scrollActiveIntoView)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('scroll', syncPanelPosition, true)
  window.removeEventListener('resize', syncPanelPosition)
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
  /* 浮层定位上下文。面板走 absolute，不占 flex 空间，展开前后原布局不变 */
  position: relative;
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

/* 展开态取消吸顶并抬高层级：面板能盖住下方内容，又不会固定在视口挡住下方项 */
.pg-navbar.is-expanded {
  position: relative;
  top: auto;
  z-index: 50;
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
  /* 右侧给悬浮展开按钮留位，避免盖住最后一项 */
  padding-right: 34px;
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

/* 一键展开：滑动照旧，这里是「懒得滑」时的快捷入口 */
.pg-navbar__expand {
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.4));
  border-radius: 8px;
  color: var(--c-text-2, rgba(0, 0, 0, 0.65));
  background: var(--c-bg-soft, #f6f7f9);
  cursor: pointer;
  transition: color 0.16s ease, background 0.16s ease;
}
.pg-navbar__expand svg {
  transition: transform 0.16s ease;
}
.pg-navbar__expand.is-open svg {
  transform: rotate(180deg);
}
.pg-navbar__expand:hover {
  color: var(--pg-accent, var(--c-primary, #1677ff));
  background: color-mix(in srgb, var(--pg-accent, #1677ff) 8%, transparent);
}
.pg-navbar__expand:focus-visible {
  outline: 2px solid var(--pg-accent, var(--c-primary, #1677ff));
  outline-offset: 2px;
}

/* 面板 teleport 到 body：fixed + JS 同步坐标，避开祖先层叠上下文，
   否则后面绘制的正文会盖住面板，z-index 抬多高都出不去。 */
.pg-navbar__panel {
  position: fixed;
  visibility: hidden;
  z-index: 120;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 6px;
  padding: 12px;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.4));
  border-radius: 12px;
  background: var(--c-card, #fff);
  /* 不设内层 overflow：滚动链交还给唯一滚动容器 */
  box-shadow: 0 12px 32px -12px rgba(var(--sh-color), 0.3);
}

.pg-navbar__panel-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  appearance: none;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 8px 10px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  color: var(--c-text-2, rgba(0, 0, 0, 0.65));
  background: var(--c-bg-soft, #f6f7f9);
  cursor: pointer;
  transition: color 0.16s ease, background 0.16s ease;
}
.pg-navbar__panel-item:hover {
  color: var(--pg-accent, var(--c-primary, #1677ff));
  background: color-mix(in srgb, var(--pg-accent, #1677ff) 8%, transparent);
}
.pg-navbar__panel-item.is-active {
  color: #fff;
  background: var(--pg-accent, var(--c-primary, #1677ff));
  border-color: var(--pg-accent, var(--c-primary, #1677ff));
}
.pg-navbar__panel-item:focus-visible {
  outline: 2px solid var(--pg-accent, var(--c-primary, #1677ff));
  outline-offset: 2px;
}
.pg-navbar__panel-item em {
  font-style: normal;
  padding: 0 5px;
  border-radius: 8px;
  font-size: 11px;
  color: inherit;
  background: rgba(255, 255, 255, 0.24);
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
