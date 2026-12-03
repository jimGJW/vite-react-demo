<template>
  <!--
    本地彩色图标（iconfont 风格双色渐变 + 微发光），与 React 主站 ColorIcon 同构。
    数据 color-icon-data.js 由 scripts/color-icons-gen.mjs 生成，两端字节一致。
    渐变 id 用 getCurrentInstance().uid 派生，SSR / CSR 一致且多实例不冲突。
  -->
  <svg
    class="color-icon"
    :style="{ width: size + 'px', height: size + 'px' }"
    :viewBox="icon.viewBox"
    xmlns="http://www.w3.org/2000/svg"
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    focusable="false"
  >
    <title v-if="title">{{ title }}</title>
    <defs>
      <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" :stop-color="from" />
        <stop offset="100%" :stop-color="to" />
      </linearGradient>
    </defs>
    <g :fill="`url(#${gradientId})`">
      <path v-for="d in icon.paths" :key="d" :d="d" />
    </g>
  </svg>
</template>

<script setup>
import { computed, getCurrentInstance } from 'vue'
import { COLOR_ICONS, ICON_PALETTES } from './color-icon-data.js'

const props = defineProps({
  name: { type: String, default: 'Appstore' },
  size: { type: Number, default: 16 },
  title: { type: String, default: '' },
})

const uid = getCurrentInstance()?.uid ?? 0
const gradientId = computed(() => `ci-grad-v-${uid}`)
const icon = computed(() => COLOR_ICONS[props.name] || COLOR_ICONS.Appstore)
const palette = computed(() => ICON_PALETTES[props.name] || ICON_PALETTES.Appstore || ['#409eff', '#722ed1'])
const from = computed(() => palette.value[0])
const to = computed(() => palette.value[1])
</script>

<style scoped>
.color-icon {
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: -0.125em;
  line-height: 1;
  overflow: visible;
  filter: drop-shadow(0 1px 2px rgba(22, 119, 255, 0.18));
  transition: filter 0.2s ease;
}
.color-icon:hover { filter: drop-shadow(0 2px 5px rgba(22, 119, 255, 0.35)); }
</style>
