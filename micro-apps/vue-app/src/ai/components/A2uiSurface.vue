/**
 * A2uiSurface.vue · A2UI 渲染器容器（Vue 3 版 · 白名单驱动）
 * ===============================================================
 * 输入：applyA2uiMessage 归约出来的 surface（组件邻接表 + 数据模型）
 * 输出：用宿主自己的组件库（这里用 Element Plus）渲染出来的真实界面
 *
 * 边界：只吃 props（store + 回调），不发请求、不引业务数据。
 */
<script setup>
import { computed } from 'vue'
import { pickSurface } from '../protocol/a2uiMessages.js'
import A2uiNode from './A2uiNode.vue'

const props = defineProps({
  /** applyA2uiMessage 归约后的仓库 */
  store: { type: Object, default: () => ({ surfaces: {} }) },
  /** 指定 surface，缺省取第一个 */
  surfaceId: { type: String, default: '' },
  /** 按钮回调 ({ name, context, surfaceId }) */
  onAction: { type: Function, default: null },
  /** 字段回调 (path, value) */
  onFieldChange: { type: Function, default: null },
  /** 空态文案 */
  emptyHint: { type: String, default: '等待 Agent 下发 surface…' },
})

const surface = computed(() => pickSurface(props.store, props.surfaceId))
const ready = computed(() => Boolean(surface.value && surface.value.rendered && surface.value.root))
</script>

<template>
  <div class="a2ui-surface">
    <div v-if="!ready" class="a2ui-surface a2ui-surface--empty">{{ emptyHint }}</div>
    <A2uiNode
      v-else
      :components="surface.components"
      :id="surface.root"
      :data-model="surface.dataModel"
      scope-path=""
      :depth="0"
      :on-action="onAction"
      :on-field-change="onFieldChange"
    />
  </div>
</template>
