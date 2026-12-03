/**
 * A2uiMarkdown.vue · 长文案渲染（Agent 产出的正文 / 报告 / 说明）
 * ===============================================================
 * 不走 v-html：markdown.js 解析出结构化 block，本组件逐块用模板渲染，
 * 模型输出里的任何 HTML 标签都只会作为纯文本显示 —— 与 React 端
 * 「react-markdown 不允许裸 HTML」的安全口径一致。
 */
<script setup>
import { computed } from 'vue'
import { parseInline, parseMarkdown } from '../protocol/markdown.js'

const props = defineProps({
  /** Markdown 原文 */
  text: { type: String, default: '' },
  /** 最大高度 px，超出滚动 */
  maxHeight: { type: Number, default: 0 },
})

const blocks = computed(() => parseMarkdown(props.text))

/** 行内片段也预解析：模板里不跑正则；表格列/行一并整理成 el-table 需要的形状 */
const parsed = computed(() => blocks.value.map((b) => {
  if (b.type === 'heading') return { ...b, inline: parseInline(b.text) }
  if (b.type === 'paragraph') return { ...b, inline: parseInline(b.text) }
  if (b.type === 'quote') return { ...b, inline: parseInline(b.text) }
  if (b.type === 'list') return { ...b, inline: b.items.map((it) => parseInline(it)) }
  if (b.type === 'table') {
    return {
      ...b,
      columns: (b.header || []).map((h, i) => ({ key: String(i), label: h })),
      tableData: (b.rows || []).map((row) => Object.fromEntries(
        (row || []).map((cell, i) => [String(i), cell])
      )),
    }
  }
  return b
}))
</script>

<template>
  <div v-if="blocks.length" class="a2ui-md" :style="maxHeight ? { maxHeight: `${maxHeight}px`, overflowY: 'auto' } : {}">
    <template v-for="(b, bi) in parsed" :key="bi">
      <h3 v-if="b.type === 'heading' && b.level <= 2" class="a2ui-md__h">
        <template v-for="(seg, si) in b.inline" :key="si">
          <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
          <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
          <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
          <a v-else-if="seg.type === 'link'" :href="seg.href" target="_blank" rel="noopener">{{ seg.text }}</a>
          <span v-else>{{ seg.text }}</span>
        </template>
      </h3>
      <h4 v-else-if="b.type === 'heading'" class="a2ui-md__h a2ui-md__h--sm">
        <template v-for="(seg, si) in b.inline" :key="si">
          <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
          <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
          <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
          <span v-else>{{ seg.text }}</span>
        </template>
      </h4>

      <p v-else-if="b.type === 'paragraph'" class="a2ui-md__p">
        <template v-for="(seg, si) in b.inline" :key="si">
          <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
          <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
          <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
          <a v-else-if="seg.type === 'link'" :href="seg.href" target="_blank" rel="noopener">{{ seg.text }}</a>
          <span v-else>{{ seg.text }}</span>
        </template>
      </p>

      <ul v-else-if="b.type === 'list' && !b.ordered" class="a2ui-md__ul">
        <li v-for="(item, ii) in b.inline" :key="ii">
          <template v-for="(seg, si) in item" :key="si">
            <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
            <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
            <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
            <span v-else>{{ seg.text }}</span>
          </template>
        </li>
      </ul>

      <ol v-else-if="b.type === 'list'" class="a2ui-md__ol">
        <li v-for="(item, ii) in b.inline" :key="ii">
          <template v-for="(seg, si) in item" :key="si">
            <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
            <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
            <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
            <span v-else>{{ seg.text }}</span>
          </template>
        </li>
      </ol>

      <blockquote v-else-if="b.type === 'quote'" class="a2ui-md__quote">
        <template v-for="(seg, si) in b.inline" :key="si">
          <code v-if="seg.type === 'code'" class="a2ui-md__code">{{ seg.text }}</code>
          <strong v-else-if="seg.type === 'bold'">{{ seg.text }}</strong>
          <em v-else-if="seg.type === 'italic'">{{ seg.text }}</em>
          <span v-else>{{ seg.text }}</span>
        </template>
      </blockquote>

      <pre v-else-if="b.type === 'code'" class="a2ui-md__pre"><code>{{ b.text }}</code></pre>

      <el-table
        v-else-if="b.type === 'table'"
        class="a2ui-md__el-table"
        :data="b.tableData"
        size="small"
        border
      >
        <el-table-column v-for="col in b.columns" :key="col.key" :prop="col.key" :label="col.label" />
      </el-table>

      <hr v-else-if="b.type === 'hr'" class="a2ui-md__hr" />
    </template>
  </div>
</template>

<style scoped>
.a2ui-md__el-table {
  width: 100%;
  max-width: 100%;
}
</style>
