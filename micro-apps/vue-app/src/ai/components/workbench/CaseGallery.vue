<script setup>
/**
 * CaseGallery.vue · 业务场景卡 + 实战案例库（对标 React BusinessDemos / WorkCaseGallery）
 * 纯展示组件：案例数据由页面从目录传入（Vue 端是本地内置目录，等价于 React 的 GET /api/catalog）。
 */
import { computed, ref } from 'vue'
import { Promotion, VideoPlay, ArrowDown, ArrowUp, ChatDotRound } from '@element-plus/icons-vue'

const props = defineProps({
  cases: { type: Array, default: () => [] },
  title: { type: String, default: '实战案例库' },
  desc: { type: String, default: '按岗位挑一个场景：看协议过程，或直接把问句送进对话。' },
  activeId: { type: String, default: '' },
  visibleCount: { type: Number, default: 6 },
  mode: { type: String, default: 'work' }, // work | business | primitive
})
const emit = defineEmits(['ask', 'pick'])

const group = ref('all')
const expanded = ref(false)
const groups = computed(() => ['all', ...new Set(props.cases.map((c) => c.group).filter(Boolean))])
const list = computed(() => (group.value === 'all' ? props.cases : props.cases.filter((c) => c.group === group.value)))
const shown = computed(() => (expanded.value ? list.value : list.value.slice(0, props.visibleCount)))
const rest = computed(() => list.value.length - shown.value.length)
</script>

<template>
  <section class="case-gallery">
    <div class="case-gallery__head">
      <div>
        <strong>{{ title }}</strong>
        <p>{{ desc }}</p>
      </div>
      <div class="case-gallery__tools">
        <el-tag size="small" effect="plain">{{ cases.length }} 个</el-tag>
        <el-select v-model="group" size="small" style="width: 130px">
          <el-option v-for="g in groups" :key="g" :label="g === 'all' ? '全部分组' : g" :value="g" />
        </el-select>
      </div>
    </div>

    <div class="case-gallery__grid">
      <el-card
        v-for="c in shown"
        :key="c.id"
        shadow="never"
        class="case-card"
        :class="{ 'is-active': c.id === activeId }"
      >
        <div class="case-card__head">
          <strong :title="c.zh">{{ c.zh }}</strong>
          <el-tag size="small" :type="c.id === activeId ? 'success' : 'primary'" effect="plain">
            {{ mode === 'business' ? (c.sceneLabel || c.scene) : c.group }}
          </el-tag>
        </div>
        <p class="case-card__pain">{{ c.pain }}</p>
        <div class="case-card__caps">
          <el-tag v-for="cap in c.capability || []" :key="cap" size="small" effect="plain" type="info">{{ cap }}</el-tag>
        </div>
        <code class="case-card__input">{{ c.userText }}</code>
        <div class="case-card__foot">
          <span class="case-card__endpoint">{{ c.endpoint || '' }}</span>
          <div class="case-card__ops">
            <el-button v-if="mode !== 'primitive'" size="small" :icon="ChatDotRound" @click="emit('ask', c)">对话中提问</el-button>
            <el-button size="small" type="primary" :icon="VideoPlay" @click="emit('pick', c)">
              {{ c.id === activeId ? '已载入 · 重播' : '回放协议过程' }}
            </el-button>
          </div>
        </div>
      </el-card>
    </div>

    <div v-if="rest > 0 || expanded" class="case-gallery__more">
      <el-button link size="small" :icon="expanded ? ArrowUp : ArrowDown" @click="expanded = !expanded">
        {{ expanded ? '收起' : `展开更多 ${rest} 个案例` }}
      </el-button>
    </div>
  </section>
</template>

<style scoped>
.case-gallery { padding: 12px; }
.case-gallery__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
.case-gallery__head strong { font-size: 14px; }
.case-gallery__head p { margin: 3px 0 0; font-size: 12px; color: var(--c-text-3, #909399); }
.case-gallery__tools { display: flex; align-items: center; gap: 8px; }
.case-gallery__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 10px; }
.case-card { transition: border-color .16s, box-shadow .16s; }
.case-card :deep(.el-card__body) { display: flex; flex-direction: column; gap: 8px; padding: 12px; }
.case-card:hover { border-color: var(--el-color-primary-light-5); }
.case-card.is-active { border-color: var(--el-color-primary); box-shadow: 0 0 0 2px var(--el-color-primary-light-9); }
.case-card__head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.case-card__head strong { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
.case-card__pain { margin: 0; font-size: 12px; line-height: 1.6; color: var(--c-text-2, #606266); }
.case-card__caps { display: flex; flex-wrap: wrap; gap: 4px; }
.case-card__input { display: block; padding: 7px 9px; border-radius: 6px; background: var(--c-bg-soft, #f5f7fa); font-size: 11.5px; line-height: 1.5; color: var(--c-text-2, #606266); word-break: break-word; }
.case-card__foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 8px; margin-top: auto; }
.case-card__endpoint { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px; color: var(--c-text-3, #909399); }
.case-card__ops { display: flex; flex-wrap: wrap; gap: 4px; justify-content: flex-end; }
.case-card__ops :deep(.el-button) { margin: 0; padding: 5px 8px; }
.case-gallery__more { text-align: center; padding-top: 10px; }
</style>
