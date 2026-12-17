<template>
  <!--
    本地彩色图标（iconfont 云图标风格：三色渐变 + 多 path 分层 + 主题辉光），与 React 主站 ColorIcon 同构。
    数据 color-icon-data.js 由 scripts/color-icons-gen.mjs 生成，两端字节一致。
    渐变 id 用 getCurrentInstance().uid 派生，SSR / CSR 一致且多实例不冲突。
  -->
  <svg
    class="color-icon"
    :style="{ width: size + 'px', height: size + 'px', '--ci-glow': glow, '--ci-glow-hover': glowHover }"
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
        <stop offset="50%" :stop-color="mid" />
        <stop offset="100%" :stop-color="to" />
      </linearGradient>
      <linearGradient v-if="multi" :id="gradientAltId" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" :stop-color="to" />
        <stop offset="50%" :stop-color="midAlt" />
        <stop offset="100%" :stop-color="from" />
      </linearGradient>
    </defs>
    <path
      v-for="(d, i) in icon.paths"
      :key="d"
      :d="d"
      :fill="`url(#${multi && i % 2 ? gradientAltId : gradientId})`"
    />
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

/* 朝白色提亮 / hex→rgba，与 React ColorIcon 保持同构（纯函数，SSR/CSR 一致） */
const lighten = (hex, amount = 0.3) => {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c) => Math.round(c + (255 - c) * amount)
  return `rgb(${mix((n >> 16) & 255)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`
}
const withAlpha = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}

const uid = getCurrentInstance()?.uid ?? 0
const gradientId = computed(() => `ci-grad-v-${uid}`)
const gradientAltId = computed(() => `ci-grad-alt-v-${uid}`)
const icon = computed(() => COLOR_ICONS[props.name] || COLOR_ICONS.Appstore)
const palette = computed(() => ICON_PALETTES[props.name] || ICON_PALETTES.Appstore || ['#409eff', '#722ed1'])
const from = computed(() => palette.value[0])
const to = computed(() => palette.value[1])
const mid = computed(() => lighten(from.value))
const midAlt = computed(() => lighten(to.value))
const multi = computed(() => icon.value.paths.length > 1)
const glow = computed(() => withAlpha(from.value, 0.22))
const glowHover = computed(() => withAlpha(from.value, 0.42))
</script>

<style scoped>
.color-icon {
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: -0.125em;
  line-height: 1;
  overflow: visible;
  filter: drop-shadow(0 1px 2px var(--ci-glow, rgba(22, 119, 255, 0.22)));
  transition: filter 0.2s ease, transform 0.2s ease;
}
.color-icon:hover {
  transform: translateY(-1px) scale(1.06);
  filter: drop-shadow(0 2px 6px var(--ci-glow-hover, rgba(22, 119, 255, 0.42)));
}
</style>
