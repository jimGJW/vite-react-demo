<template>
  <!-- Canvas 签名板：指针事件绘制 + 撤销 / 清空 / 导出 PNG -->
  <div class="m-sign">
    <canvas
      ref="canvasEl"
      class="m-sign__canvas"
      :width="width"
      :height="height"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointerleave="onUp"
    />
    <div class="m-row">
      <el-button size="small" type="primary" @click="download">导出 PNG</el-button>
      <el-button size="small" :disabled="!strokes.length" @click="undo">撤销一笔</el-button>
      <el-button size="small" @click="clear">清空</el-button>
      <span class="m-chip m-chip--info">笔画 {{ strokes.length }}</span>
      <span class="m-chip">笔宽 {{ strokeWidth }}px</span>
      <el-slider v-model="strokeWidth" :min="1" :max="8" :step="0.5" class="m-sign__range" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'

const props = defineProps({
  width: { type: Number, default: 460 },
  height: { type: Number, default: 170 },
  fileName: { type: String, default: 'signature.png' },
})

const canvasEl = ref(null)
const strokes = ref([]) // [{ points: [{x,y}], width, color }]
const strokeWidth = ref(2.5)
let drawing = false
let ctx = null

/** canvas 的 fillStyle/strokeStyle 不认 var()，从 Element 令牌读真实色值 */
const elVar = (name, fallback) => {
  if (typeof window === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}
const inkColor = elVar('--el-text-color-primary', '#303133')

/** 重绘全部笔画（撤销靠「删一笔 + 全量重绘」，比逐像素回滚简单可靠） */
const redraw = () => {
  if (!ctx) return
  ctx.clearRect(0, 0, props.width, props.height)
  ctx.fillStyle = '#fff' // 导出 PNG 需要不透明白底
  ctx.fillRect(0, 0, props.width, props.height)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const s of strokes.value) {
    ctx.strokeStyle = s.color
    ctx.lineWidth = s.width
    ctx.beginPath()
    s.points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
    ctx.stroke()
  }
}

const pos = (e) => {
  const rect = canvasEl.value.getBoundingClientRect()
  return {
    x: ((e.clientX - rect.left) / rect.width) * props.width,
    y: ((e.clientY - rect.top) / rect.height) * props.height,
  }
}

const onDown = (e) => {
  drawing = true
  canvasEl.value.setPointerCapture?.(e.pointerId)
  strokes.value = [...strokes.value, { points: [pos(e)], width: strokeWidth.value, color: inkColor }]
  redraw()
}
const onMove = (e) => {
  if (!drawing) return
  const cur = strokes.value[strokes.value.length - 1]
  cur.points.push(pos(e))
  redraw()
}
const onUp = () => { drawing = false }

const undo = () => { strokes.value = strokes.value.slice(0, -1); redraw() }
const clear = () => { strokes.value = []; redraw() }
const download = () => {
  const a = document.createElement('a')
  a.href = canvasEl.value.toDataURL('image/png')
  a.download = props.fileName
  a.click()
}

onMounted(() => {
  ctx = canvasEl.value.getContext('2d')
  redraw()
})
watch(strokeWidth, () => { /* 笔宽只影响后续笔画，无需重绘 */ })
</script>

<style scoped>
.m-sign { min-width: 0; }
.m-sign__canvas {
  width: 100%;
  max-width: 100%;
  display: block;
  border: 1px dashed var(--el-border-color);
  border-radius: var(--el-border-radius-base);
  background: var(--el-bg-color);
  touch-action: none;
  cursor: crosshair;
}
.m-sign__range { width: 140px; max-width: 100%; }
</style>
