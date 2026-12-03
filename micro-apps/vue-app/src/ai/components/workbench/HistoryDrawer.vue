<script setup>
/** 历史记录抽屉：完整回看某段会话聊过什么（对标 React Drawer） */
import { Document, CopyDocument } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  data: { type: Object, default: null },
  showProcess: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue'])

function answerText(item) {
  if (Array.isArray(item.answerText)) return item.answerText.join('\n')
  return item.answer || ''
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text || '')
  } catch {
    /* 无剪贴板权限时静默 */
  }
}
</script>

<template>
  <el-drawer
    :model-value="modelValue"
    title="历史记录"
    size="440px"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template v-if="data">
      <div class="hist__meta">
        <el-tag size="small" type="primary" effect="plain">{{ data.title || '会话' }}</el-tag>
        <el-tag size="small" effect="plain">{{ (data.history || []).length }} 轮</el-tag>
      </div>
      <div v-for="(item, i) in data.history || []" :key="i" class="hist__row">
        <div class="hist__line">
          <el-tag size="small" type="info" effect="plain">问</el-tag>
          <span>{{ item.question || '' }}</span>
          <el-button link size="small" :icon="CopyDocument" aria-label="复制提问" @click="copy(item.question)" />
        </div>
        <div class="hist__line">
          <el-tag size="small" effect="plain">答</el-tag>
          <span class="hist__answer">{{ answerText(item) }}</span>
          <el-button link size="small" :icon="Document" aria-label="复制答复" @click="copy(answerText(item))" />
        </div>
        <div v-if="showProcess && item.layer" class="hist__tags">
          <el-tag size="small" effect="plain">layer · {{ item.layer }}</el-tag>
          <el-tag v-if="item.intent" size="small" effect="plain">{{ item.intent }}</el-tag>
          <el-tag v-if="item.caseId" size="small" effect="plain">{{ item.caseId }}</el-tag>
        </div>
      </div>
      <el-empty v-if="!(data.history || []).length" description="这段会话还没有记录" />
    </template>
    <el-skeleton v-else :rows="4" animated />
  </el-drawer>
</template>

<style scoped>
.hist__meta { display: flex; gap: 8px; margin-bottom: 14px; }
.hist__row { padding: 10px; border: 1px solid var(--c-border-soft, #f0f0f0); border-radius: 8px; margin-bottom: 10px; }
.hist__line { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; line-height: 1.7; margin-bottom: 6px; }
.hist__line > span { flex: 1; min-width: 0; word-break: break-word; }
.hist__answer { white-space: pre-wrap; }
.hist__tags { display: flex; flex-wrap: wrap; gap: 5px; }
</style>
