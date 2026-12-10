/**
 * A2uiNode.vue · A2UI 单个节点的递归渲染（Vue 3 版）
 * ===============================================================
 * 三条硬规则（删掉任一条都会变成安全漏洞或死循环）：
 *   1. 只渲染 A2UI_CATALOG 里登记过的类型，其余降级成占位块，绝不 eval；
 *   2. 递归有深度上限，防「A 引用 B、B 又引用 A」的自引用炸弹；
 *   3. 图片 URL 走 isSafeUrl 校验，挡住 javascript: 之类的伪协议。
 *
 * 事件只回传「动作名 + 上下文 + 字段路径」，不回传整棵树 —— 后端据此决定下一步。
 */
<script setup>
import { computed } from 'vue'
import {
  ElAlert, ElButton, ElCard, ElCheckbox, ElDatePicker, ElDivider, ElImage,
  ElInput, ElProgress, ElRadio, ElRadioGroup, ElSlider, ElTag, ElText,
} from 'element-plus'
import { filterProps, isCatalogComponent, isSafeUrl } from '../protocol/a2uiCatalog.js'
import { joinPath, resolveActionContext, resolveChildren, resolveValue, toText } from '../protocol/a2uiBindings.js'
import A2uiChart from './A2uiChart.vue'
import A2uiDataTable from './A2uiDataTable.vue'
import A2uiDataView from './A2uiDataView.vue'
import A2uiMarkdown from './A2uiMarkdown.vue'

const props = defineProps({
  /** 组件邻接表：{ [id]: { id, type, props } } */
  components: { type: Object, required: true },
  /** 组件 id */
  id: { type: String, required: true },
  /** 数据模型 */
  dataModel: { type: Object, default: () => ({}) },
  /** 当前作用域路径（template 重复时下沉为 /list/0） */
  scopePath: { type: String, default: '' },
  /** 当前递归深度 */
  depth: { type: Number, default: 0 },
  /** 按钮动作回调 */
  onAction: { type: Function, default: null },
  /** 字段变更回调 */
  onFieldChange: { type: Function, default: null },
})

/* 递归深度上限（同时防自引用死循环） */
const MAX_DEPTH = 24

/* 对齐方式映射：只接受安全枚举值 */
const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' }
const JUSTIFY = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' }

/* Element Plus 的语义色名 */
const TONE_TYPE = { success: 'success', warning: 'warning', error: 'danger', info: 'info', neutral: 'info' }

/* 图标白名单：Agent 只能点名这五个，杜绝任意图标名注入 */
const ICON_MAP = {
  check: 'CircleCheckFilled',
  star: 'StarFilled',
  warning: 'WarningFilled',
  clock: 'ClockFilled',
  truck: 'Van',
}

const node = computed(() => props.components[props.id] || null)
const type = computed(() => node.value?.type || '')

/* 第二道防线：按 catalog 白名单裁掉未登记的 props，Agent 幻觉字段不会进渲染分支 */
const p = computed(() => (node.value ? filterProps(node.value.type, node.value.props) : {}))

const ctx = computed(() => ({ dataModel: props.dataModel, scopePath: props.scopePath }))

/** 把绑定值解析成可写的绝对路径（输入类组件用） */
function bindPath(value) {
  if (value && typeof value === 'object' && typeof value.path === 'string') {
    return joinPath(props.scopePath, value.path)
  }
  return ''
}

const isUnknown = computed(() => !node.value || !isCatalogComponent(node.value.type))
const tooDeep = computed(() => props.depth > MAX_DEPTH)

/** 子节点列表：三种 children 写法统一在这里展开 */
const kids = computed(() => resolveChildren(p.value.children, ctx.value))

/** 从组件 props 里拼出图表规格（Chart / DataView 共用） */
const chartSpec = computed(() => ({
  chartType: toText(resolveValue(p.value.chartType, ctx.value)) || 'bar',
  title: toText(resolveValue(p.value.title, ctx.value)),
  unit: toText(resolveValue(p.value.unit, ctx.value)),
  categories: resolveValue(p.value.categories, ctx.value),
  series: resolveValue(p.value.series, ctx.value),
}))

/** DataTable 的列与行（可能是绑定，也可能是字面量数组） */
const tableColumns = computed(() => {
  const v = resolveValue(p.value.columns, ctx.value)
  return Array.isArray(v) ? v : []
})
const tableRows = computed(() => {
  const v = resolveValue(p.value.rows, ctx.value)
  return Array.isArray(v) ? v : []
})

/** Markdown 原文 */
const mdText = computed(() => toText(resolveValue(p.value.text, ctx.value)))
</script>

<template>
  <div v-if="tooDeep" class="a2ui-unknown">
    <el-alert type="warning" :closable="false" title="递归层级超限，已停止渲染（防自引用死循环）" />
  </div>

  <div v-else-if="isUnknown" class="a2ui-unknown">
    <el-alert
      type="warning"
      :closable="false"
      :title="`未登记组件「${type || 'unknown'}」已被拦截（catalog 白名单）`"
    />
  </div>

  <!-- 文本 -->
  <template v-else-if="type === 'Text'">
    <el-text v-if="p.usageHint === 'h1'" class="a2ui-text" tag="h3">{{ toText(resolveValue(p.text, ctx)) }}</el-text>
    <el-text v-else-if="p.usageHint === 'h2'" class="a2ui-text" tag="h4">{{ toText(resolveValue(p.text, ctx)) }}</el-text>
    <el-text v-else-if="p.usageHint === 'h3'" class="a2ui-text" tag="h5">{{ toText(resolveValue(p.text, ctx)) }}</el-text>
    <el-text v-else-if="p.usageHint === 'caption'" class="a2ui-text a2ui-text--caption" tag="div">
      {{ toText(resolveValue(p.text, ctx)) }}
    </el-text>
    <el-text v-else class="a2ui-text">{{ toText(resolveValue(p.text, ctx)) }}</el-text>
  </template>

  <!-- 图片 -->
  <template v-else-if="type === 'Image'">
    <el-alert
      v-if="!isSafeUrl(toText(resolveValue(p.url, ctx)))"
      type="warning"
      :closable="false"
      title="图片地址协议不合法，已阻止加载"
    />
    <el-image
      v-else
      class="a2ui-image"
      :class="{ 'a2ui-image--cover': p.usageHint === 'cover' }"
      :src="toText(resolveValue(p.url, ctx))"
      :alt="toText(resolveValue(p.altText, ctx), 'image')"
      :fit="p.fit === 'contain' ? 'contain' : 'cover'"
    />
  </template>

  <!-- 图标 -->
  <el-icon v-else-if="type === 'Icon'" class="a2ui-icon">
    <component :is="ICON_MAP[toText(resolveValue(p.name, ctx))] || 'StarFilled'" />
  </el-icon>

  <!-- 标签 -->
  <el-tag
    v-else-if="type === 'Tag'"
    class="a2ui-tag"
    :type="TONE_TYPE[toText(resolveValue(p.tone, ctx))] || 'info'"
    effect="light"
  >
    {{ toText(resolveValue(p.text, ctx)) }}
  </el-tag>

  <!-- 进度条 -->
  <div v-else-if="type === 'Progress'" class="a2ui-progress">
    <div class="a2ui-progress__label">{{ toText(resolveValue(p.label, ctx)) }}</div>
    <el-progress
      :percentage="Math.max(0, Math.min(100, Number(resolveValue(p.value, ctx)) || 0))"
      :status="toText(resolveValue(p.tone, ctx)) === 'error' ? 'exception' : undefined"
      :stroke-width="10"
    />
  </div>

  <!-- 分隔线 -->
  <el-divider v-else-if="type === 'Divider'" :direction="p.axis === 'vertical' ? 'vertical' : 'horizontal'" />

  <!-- Markdown 长文案 -->
  <div v-else-if="type === 'Markdown'" class="a2ui-block">
    <A2uiMarkdown :text="mdText" :max-height="Number(p.maxHeight) || 0" />
  </div>

  <!-- 图表 -->
  <A2uiChart
    v-else-if="type === 'Chart'"
    :spec="chartSpec"
    :height="Number(p.height) || 220"
  />

  <!-- 图表 / 表格可切换 -->
  <A2uiDataView
    v-else-if="type === 'DataView'"
    :spec="chartSpec"
    :views="resolveValue(p.views, ctx) || ['chart', 'table']"
    :height="Number(p.height) || 220"
    :filename="toText(resolveValue(p.filename, ctx))"
  />

  <!-- 数据表 -->
  <A2uiDataTable
    v-else-if="type === 'DataTable'"
    :columns="tableColumns"
    :rows="tableRows"
    :height="Number(p.height) || 220"
    :filename="toText(resolveValue(p.filename, ctx)) || 'dataset.csv'"
  />

  <!-- 卡片 -->
  <el-card v-else-if="type === 'Card'" class="a2ui-card" shadow="never">
    <template v-if="p.title" #header>
      <span class="a2ui-card__title">{{ toText(resolveValue(p.title, ctx)) }}</span>
    </template>
    <A2uiNode
      v-if="p.child"
      :components="components"
      :id="p.child"
      :data-model="dataModel"
      :scope-path="scopePath"
      :depth="depth + 1"
      :on-action="onAction"
      :on-field-change="onFieldChange"
    />
    <template v-else>
      <A2uiNode
        v-for="(child, i) in kids"
        :key="`${child.scopePath}-${child.id}-${i}`"
        :components="components"
        :id="child.id"
        :data-model="dataModel"
        :scope-path="child.scopePath"
        :depth="depth + 1"
        :on-action="onAction"
        :on-field-change="onFieldChange"
      />
    </template>
  </el-card>

  <!-- 纵向容器 / 列表 -->
  <div
    v-else-if="type === 'Column' || type === 'List'"
    class="a2ui-col"
    :class="{ 'a2ui-list': type === 'List' }"
    :style="{ gap: `${Number(p.gap) || 10}px`, alignItems: ALIGN[p.align] || 'stretch' }"
  >
    <A2uiNode
      v-for="(child, i) in kids"
      :key="`${child.scopePath}-${child.id}-${i}`"
      :components="components"
      :id="child.id"
      :data-model="dataModel"
      :scope-path="child.scopePath"
      :depth="depth + 1"
      :on-action="onAction"
      :on-field-change="onFieldChange"
    />
  </div>

  <!-- 横向容器 -->
  <div
    v-else-if="type === 'Row'"
    class="a2ui-row"
    :style="{
      gap: `${Number(p.gap) || 10}px`,
      alignItems: ALIGN[p.align] || 'center',
      justifyContent: JUSTIFY[p.justify] || 'flex-start',
    }"
  >
    <A2uiNode
      v-for="(child, i) in kids"
      :key="`${child.scopePath}-${child.id}-${i}`"
      :components="components"
      :id="child.id"
      :data-model="dataModel"
      :scope-path="child.scopePath"
      :depth="depth + 1"
      :on-action="onAction"
      :on-field-change="onFieldChange"
    />
  </div>

  <!-- 按钮 -->
  <el-button
    v-else-if="type === 'Button'"
    class="a2ui-button"
    :type="p.variant === 'primary' ? 'primary' : 'default'"
    :disabled="Boolean(p.disabled)"
    @click="onAction && onAction({
      name: p.action?.name || 'unknown',
      context: resolveActionContext(p.action?.context, ctx),
      surfaceId: components[id]?.surfaceId,
    })"
  >
    {{ toText(resolveValue(p.label, ctx)) || '确定' }}
  </el-button>

  <!-- 文本输入 -->
  <div v-else-if="type === 'TextField'" class="a2ui-field">
    <span class="a2ui-field__label">{{ toText(resolveValue(p.label, ctx)) }}</span>
    <el-input
      v-if="p.variant === 'longText'"
      type="textarea"
      :rows="3"
      :disabled="Boolean(p.disabled)"
      :model-value="toText(resolveValue(p.value, ctx))"
      :placeholder="toText(resolveValue(p.placeholder, ctx))"
      @update:model-value="onFieldChange && onFieldChange(bindPath(p.value), $event)"
    />
    <el-input
      v-else
      :type="p.variant === 'number' ? 'number' : p.variant === 'obscured' ? 'password' : 'text'"
      :disabled="Boolean(p.disabled)"
      :model-value="toText(resolveValue(p.value, ctx))"
      :placeholder="toText(resolveValue(p.placeholder, ctx))"
      @update:model-value="onFieldChange && onFieldChange(bindPath(p.value), p.variant === 'number' ? Number($event) : $event)"
    />
  </div>

  <!-- 日期输入 -->
  <div v-else-if="type === 'DateTimeInput'" class="a2ui-field">
    <span class="a2ui-field__label">{{ toText(resolveValue(p.label, ctx)) }}</span>
    <el-date-picker
      type="date"
      value-format="YYYY-MM-DD"
      :disabled="Boolean(p.disabled)"
      :model-value="toText(resolveValue(p.value, ctx))"
      style="width: 100%"
      @update:model-value="onFieldChange && onFieldChange(bindPath(p.value), $event)"
    />
  </div>

  <!-- 复选框 -->
  <el-checkbox
    v-else-if="type === 'CheckBox'"
    class="a2ui-checkbox"
    :disabled="Boolean(p.disabled)"
    :model-value="Boolean(resolveValue(p.value, ctx))"
    @update:model-value="onFieldChange && onFieldChange(bindPath(p.value), $event)"
  >
    {{ toText(resolveValue(p.label, ctx)) }}
  </el-checkbox>

  <!-- 滑块 -->
  <div v-else-if="type === 'Slider'" class="a2ui-field a2ui-field--slider">
    <span class="a2ui-field__label">{{ toText(resolveValue(p.label, ctx)) }}</span>
    <el-slider
      :min="Number(p.minValue) || 0"
      :max="Number(p.maxValue) || 100"
      :step="Number(p.steps) || 1"
      :disabled="Boolean(p.disabled)"
      :model-value="Number(resolveValue(p.value, ctx)) || 0"
      @update:model-value="onFieldChange && onFieldChange(bindPath(p.value), $event)"
    />
  </div>

  <!-- 单选组 -->
  <div v-else-if="type === 'MultipleChoice'" class="a2ui-field">
    <span class="a2ui-field__label">{{ toText(resolveValue(p.label, ctx)) }}</span>
    <el-radio-group
      :disabled="Boolean(p.disabled)"
      :model-value="(() => { const s = resolveValue(p.selections, ctx); return Array.isArray(s) ? s[0] : s })()"
      @update:model-value="onFieldChange && onFieldChange(bindPath(p.selections), $event)"
    >
      <el-radio
        v-for="(opt, i) in (p.options || [])"
        :key="i"
        :value="resolveValue(opt.value, ctx)"
      >
        {{ toText(resolveValue(opt.label, ctx)) }}
      </el-radio>
    </el-radio-group>
  </div>

  <!-- 兜底：目录里有但本渲染器没实现 -->
  <el-alert
    v-else
    type="info"
    :closable="false"
    :title="`组件「${type}」已登记但尚无渲染实现（catalog 与渲染器不同步）`"
  />
</template>

<script>
export default { name: 'A2uiNode' }
</script>
