<script setup>
/**
 * ErrorIsolationDemo.vue · 错误隔离粒度（Vue 3 版）
 * ===============================================================
 * 演示七：错误边界圈多大 —— 会话里某条消息渲染崩溃时，边界该圈多宽？
 * 直接复用公共件 ErrorBoundary.vue（onErrorCaptured 实现），对比三种圈法：
 *   ① 页级边界（整个面板一个边界：一条坏消息整面板降级）
 *   ② 分组级边界（按对话轮次分组：坏消息所在组降级，其余组照常）
 *   ③ 消息级边界（每条消息独立边界：只有坏消息变占位，其余完全无感）
 * 五条消息共用同一个「坏消息开关」：点「模拟渲染异常」后 #3 在渲染期抛错，
 * 三个面板同时中招，边界圈多大一目了然；降级 UI 里可一键修复并重试。
 * 对应 React 端 AgentLab/components/demos/ErrorIsolationDemo.jsx。
 */
import { computed, defineComponent, ref } from 'vue'
import DemoPanel from './DemoPanel.vue'
import ErrorBoundary from './ErrorBoundary.vue'
import SkillPicker from './SkillPicker.vue'

const SCOPES = ['page', 'group', 'bubble']
const IDS = [1, 2, 3, 4, 5]
const BAD_ID = 3
const COLORS = { page: '#fa541c', group: '#722ed1', bubble: '#13c2c2' }
const SCOPE_LABEL = { page: '页级边界', group: '分组级边界', bubble: '消息级边界' }

const BAD_MSG_TAG = '示例异常源'
const MSG_SAMPLE = '这是一条正常的会话消息。'
const HINT = '同一条消息（#3）在渲染期抛错，三种错误边界圈法同时中招：页级边界整面板降级、分组级边界只坏所在组、消息级边界只有该条变占位；降级 UI 一键「修复并重试」。边界直接复用项目 ErrorBoundary 模块。'

/** 坏消息开关（#3 抛错） */
const bad = ref(false)
/** 技能勾选（取消勾选即卸载对应面板） */
const picked = ref([...SCOPES])
/** 修复计数：+1 即重建错误边界（等价 React 端的 boundary.reset()） */
const repairToken = ref(0)

const pickOptions = SCOPES.map((s) => ({ label: SCOPE_LABEL[s], value: s }))
const activeScopes = computed(() => SCOPES.filter((s) => picked.value.includes(s)))

/**
 * 引爆点：bad 为真且渲染到 #3 时在渲染期抛错。
 * 抛错点刻意放在渲染期而非事件回调 —— 只有渲染期错误才会被错误边界拦住。
 */
const Thrower = defineComponent({
  name: 'LabThrower',
  props: { when: { type: Boolean, default: false } },
  setup(props) {
    return () => {
      if (props.when) throw new Error('simulated render crash')
      return null
    }
  },
})

/** 各作用域下的边界分组：页级 1 组 / 分组级 2 组 / 消息级 5 组 */
function groupsOf(scope) {
  if (scope === 'page') return [IDS]
  if (scope === 'group') return [IDS.slice(0, 2), IDS.slice(2)]
  return IDS.map((id) => [id])
}

/** 一键修复：关掉坏消息开关（坏消息恢复正常渲染）并重建边界 */
function onRepair() {
  bad.value = false
  repairToken.value += 1
}

/** 切换坏消息开关：引爆渲染异常 / 恢复正常 */
function onToggle() {
  if (bad.value) onRepair()
  else bad.value = true
}
</script>

<template>
  <div class="lab-demo">
    <p class="lab-hint">{{ HINT }}</p>
    <SkillPicker v-model:value="picked" :options="pickOptions" />
    <div class="lab-err-trigger">
      <el-button size="small" :type="bad ? 'danger' : 'primary'" @click="onToggle">
        {{ bad ? '修复并重试' : '模拟渲染异常' }}
      </el-button>
    </div>
    <div class="lab-demo-row">
      <DemoPanel
        v-for="scope in activeScopes"
        :key="scope"
        :color="COLORS[scope]"
        :title="SCOPE_LABEL[scope]"
      >
        <div class="lab-err-body">
          <ErrorBoundary
            v-for="(group, gi) in groupsOf(scope)"
            :key="`${scope}-${gi}-${repairToken}`"
            @reset="onRepair"
          >
            <div
              v-for="id in group"
              :key="id"
              class="lab-msg"
              :class="{ 'lab-msg--bad': id === BAD_ID }"
            >
              <span>#{{ id }}</span>
              <span v-if="id === BAD_ID" class="lab-msg-badge">{{ BAD_MSG_TAG }}</span>
              <span class="lab-msg-text">{{ MSG_SAMPLE }}</span>
              <Thrower v-if="id === BAD_ID" :when="bad" />
            </div>
          </ErrorBoundary>
        </div>
      </DemoPanel>
    </div>
  </div>
</template>

<style scoped>
.lab-demo {
  display: grid;
  gap: 12px;
}
.lab-hint {
  margin: 0;
  color: var(--c-text-2, #606266);
  font-size: 12px;
  line-height: 1.7;
}
.lab-demo-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  align-items: stretch;
}
@media (max-width: 900px) {
  .lab-demo-row {
    grid-template-columns: 1fr;
  }
}
.lab-err-trigger {
  display: flex;
  gap: 8px;
}
.lab-err-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 120px;
}
.lab-msg {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--c-bg-soft, #fafafa);
  border: 1px solid var(--c-border-soft, #f0f0f0);
  color: var(--c-text-1, #303133);
  font-size: 12px;
}
.lab-msg--bad {
  border-style: dashed;
}
.lab-msg-badge {
  flex: none;
  padding: 1px 6px;
  border-radius: 4px;
  color: var(--c-danger, #e64545);
  background: rgba(230, 69, 69, 0.08);
  font-size: 11.5px;
}
.lab-msg-text {
  color: var(--c-text-2, #606266);
}
</style>
