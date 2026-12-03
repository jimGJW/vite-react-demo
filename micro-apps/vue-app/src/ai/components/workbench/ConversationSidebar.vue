<script setup>
/**
 * ConversationSidebar.vue · 会话侧栏（AG-UI / A2UI 案例页共用）
 * 对标 React ConversationSidebar：历史会话 / 新建 / 切换 / 重命名 / 删除 / 查看完整记录。
 * Vue 子应用没有会话中心接口，会话列表保存在 localStorage，形状与 React 接口返回一致。
 */
import { computed, ref } from 'vue'
import { Plus, Delete, EditPen, Document, CircleCheck } from '@element-plus/icons-vue'

const props = defineProps({
  sessions: { type: Array, default: () => [] },
  activeId: { type: String, default: '' },
  loading: { type: Boolean, default: false },
})
const emit = defineEmits(['select', 'create', 'rename', 'remove', 'open-history'])

const editingId = ref('')
const editingTitle = ref('')

function startRename(s) {
  editingId.value = s.threadId
  editingTitle.value = s.title
}
function commitRename(s) {
  const title = editingTitle.value.trim()
  if (title && title !== s.title) emit('rename', s.threadId, title)
  editingId.value = ''
}
const activeTitle = computed(() => props.sessions.find((s) => s.threadId === props.activeId)?.title || '新对话')
</script>

<template>
  <aside class="conv-sidebar">
    <div class="conv-sidebar__head">
      <div>
        <strong>会话列表</strong>
        <span class="conv-sidebar__sub">{{ activeTitle }}</span>
      </div>
      <el-tooltip content="新建对话" placement="bottom">
        <el-button :icon="Plus" size="small" circle @click="emit('create')" />
      </el-tooltip>
    </div>

    <div class="conv-sidebar__list">
      <el-skeleton v-if="loading" :rows="3" animated />
      <el-empty v-else-if="!sessions.length" description="还没有会话，点右上角 + 新建" :image-size="60" />
      <div
        v-for="s in sessions"
        :key="s.threadId"
        class="conv-sidebar__item"
        :class="{ 'is-active': s.threadId === activeId }"
        role="button"
        tabindex="0"
        :aria-pressed="s.threadId === activeId"
        @click="emit('select', s.threadId)"
        @keydown.enter.prevent="emit('select', s.threadId)"
        @keydown.space.prevent="emit('select', s.threadId)"
      >
        <el-icon class="conv-sidebar__dot"><CircleCheck v-if="s.threadId === activeId" /><Document v-else /></el-icon>
        <el-input
          v-if="editingId === s.threadId"
          v-model="editingTitle"
          class="conv-sidebar__input"
          size="small"
          autofocus
          @click.stop
          @keydown.enter.prevent="commitRename(s)"
          @keydown.esc.prevent="editingId = ''"
          @blur="commitRename(s)"
        />
        <span v-else class="conv-sidebar__title" :title="s.title">{{ s.title }}</span>
        <span class="conv-sidebar__count">{{ s.turnCount || 0 }}</span>
        <span class="conv-sidebar__ops" @click.stop>
          <el-tooltip content="重命名" placement="top">
            <el-button link size="small" :icon="EditPen" @click="startRename(s)" />
          </el-tooltip>
          <el-tooltip content="查看完整记录" placement="top">
            <el-button link size="small" :icon="Document" @click="emit('open-history', s.threadId)" />
          </el-tooltip>
          <el-tooltip content="删除" placement="top">
            <el-button link size="small" :icon="Delete" @click="emit('remove', s.threadId)" />
          </el-tooltip>
        </span>
      </div>
    </div>
    <div class="conv-sidebar__foot">本地会话 · 保存在浏览器</div>
  </aside>
</template>

<style scoped>
.conv-sidebar {
  flex: 0 0 218px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border: 1px solid var(--c-border-soft, #e8e8e8);
  border-radius: 12px;
  background: var(--c-card, #fff);
  overflow: hidden;
}
.conv-sidebar__head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 12px; border-bottom: 1px solid var(--c-border-soft, #f0f0f0);
}
.conv-sidebar__head strong { display: block; font-size: 13px; }
.conv-sidebar__sub { display: block; max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--c-text-3, #909399); }
.conv-sidebar__list { flex: 1; min-height: 0; overflow-y: auto; padding: 8px; scrollbar-width: thin; }
.conv-sidebar__item {
  display: flex; align-items: center; gap: 6px; min-height: 34px; padding: 5px 7px;
  border-radius: 7px; cursor: pointer; font-size: 12.5px; color: var(--c-text-2, #606266);
}
.conv-sidebar__item:hover { background: var(--el-fill-color-light, #f5f7fa); }
.conv-sidebar__item.is-active { background: var(--el-color-primary-light-9); color: var(--el-color-primary); font-weight: 600; }
.conv-sidebar__item:focus-visible { outline: 2px solid var(--el-color-primary); outline-offset: -2px; }
.conv-sidebar__dot { flex: 0 0 14px; font-size: 13px; }
.conv-sidebar__title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.conv-sidebar__input { flex: 1; min-width: 0; }
.conv-sidebar__count { flex: 0 0 20px; text-align: center; font-size: 10px; color: var(--c-text-3, #909399); }
.conv-sidebar__ops { display: none; flex: 0 0 auto; }
.conv-sidebar__item:hover .conv-sidebar__ops,
.conv-sidebar__item.is-active .conv-sidebar__ops,
.conv-sidebar__item:focus-within .conv-sidebar__ops { display: inline-flex; }
.conv-sidebar__ops :deep(.el-button) { padding: 2px; margin: 0; height: 20px; }
.conv-sidebar__foot { flex: 0 0 auto; padding: 8px 12px; border-top: 1px solid var(--c-border-soft, #f0f0f0); font-size: 10px; color: var(--c-text-3, #909399); text-align: center; }
@media (max-width: 1100px) { .conv-sidebar { flex-basis: 180px; } }
@media (max-width: 860px) { .conv-sidebar { flex: 0 0 auto; width: 100%; max-height: 180px; } }
</style>
