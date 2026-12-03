<script setup>
/**
 * AguiDemo.vue · AG-UI 事件协议演示页（Vue 3 版）
 * ===============================================================
 * 一页讲清 AG-UI 的三件事：
 *   1. 它是一串**事件**，不是一次 HTTP 响应 —— 页面把事件逐条摊开给你看；
 *   2. 前端只需要一个归约器（applyAgUiEvent）把事件折成界面状态；
 *   3. 接真实后端只需换一个 url（createFetchTransport），本地回放与真机共用同一套归约逻辑。
 *
 * 与 React 端 /ag-ui 页同构：左「运行控制台 + 端点 + 产物」，右「运行指标 + 事件流 + 共享状态」。
 * 数据来源：场景脚本由 data/aguiScenarios.js 提供，页面不内置内容数据。
 */
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  CopyDocument, Refresh, RefreshRight, VideoPause, VideoPlay, ArrowRight,
} from '@element-plus/icons-vue'
import AguiArtifactView from '../components/AguiArtifactView.vue'
import { useAgUiRun } from '../composables/useAgUiRun.js'
import { AGUI_EVENT_GROUPS, summarizeEvent } from '../protocol/aguiEvents.js'
import { buildTimelineBlocks } from '../protocol/aguiTimeline.js'
import { framesToJsonl } from '../protocol/aguiEncoder.js'
import { AGUI_SCENARIOS, SSE_RESPONSE_EXAMPLE } from '../data/aguiScenarios.js'
import { copyText } from '../../utils/index.js'
import '../components/ai-common.scss'
import AguiDocs from './AguiDocs.vue'

const route = useRoute()
const router = useRouter()

/* 案例对话页「回放协议过程」带 ?case=<id> 过来：首帧前就决定播哪条脚本 */
const linkedCaseId = computed(() => route.query.case || '')
const scenarioId = ref(linkedCaseId.value || AGUI_SCENARIOS[0]?.id || '')

const scenario = computed(() => AGUI_SCENARIOS.find((s) => s.id === scenarioId.value) || AGUI_SCENARIOS[0])

const {
  live, playing, speed, mode, endpoint, connecting,
  setSpeed, setEndpoint, start, resume, play, pause, step, reset, connect, disconnect,
} = useAgUiRun()

/* 事件类型 → 所属分组（表格着色用） */
const TYPE_GROUP = AGUI_EVENT_GROUPS.reduce((acc, g) => {
  for (const type of g.types) acc[type] = g.key
  return acc
}, {})

/* 事件分组语义：标签用 Element 内置类型，进度条用集中定义的 Element 色变量 */
const GROUP_TAG_TYPE = {
  lifecycle: 'primary',
  text: 'success',
  tool: 'warning',
  state: 'warning',
  activity: 'info',
  reasoning: 'danger',
  special: 'info',
}
const GROUP_COLOR = {
  lifecycle: 'var(--el-color-primary)',
  text: 'var(--el-color-success)',
  tool: 'var(--el-color-warning)',
  state: 'var(--el-color-warning)',
  activity: 'var(--el-color-info)',
  reasoning: 'var(--el-color-danger)',
  special: 'var(--el-text-color-secondary)',
}

const blocks = computed(() => buildTimelineBlocks(live.value.log))

/* 事件分组计数（指标卡的占比条用） */
const counts = computed(() => {
  const acc = {}
  for (const g of AGUI_EVENT_GROUPS) acc[g.key] = 0
  for (const e of live.value.log) {
    const key = TYPE_GROUP[e.type]
    if (key) acc[key] += 1
  }
  return acc
})

/* 人工确认卡：事件流里的 hitl.interrupt */
const hitl = computed(() => live.value.run.custom.find((c) => c.name === 'hitl.interrupt'))
const pending = computed(() => Boolean(hitl.value) && live.value.run.status !== 'done')

/* 富内容产物：事件里只带描述，渲染交给宿主 */
const artifacts = computed(() => live.value.run.custom
  .filter((c) => c.name === 'artifact.render' && c.value)
  .map((c) => c.value))

/* 事件流表格：逐条摊开 */
const rows = computed(() => live.value.log.map((e, i) => ({
  key: `${i}-${e.type}`,
  idx: i + 1,
  at: e.__at || 0,
  ...summarizeEvent(e),
  group: TYPE_GROUP[e.type] || 'special',
})))

const STATUS_TEXT = { idle: '空闲', running: '运行中', done: '已完成', error: '失败' }
const statusText = computed(() => STATUS_TEXT[live.value.run.status] || live.value.run.status)
const statusType = computed(() => (
  live.value.run.status === 'error' ? 'danger' : live.value.run.status === 'done' ? 'success' : 'primary'
))

const sharedJson = computed(() => (
  Object.keys(live.value.run.shared).length
    ? JSON.stringify(live.value.run.shared, null, 2)
    : '（尚无共享状态：STATE_SNAPSHOT / STATE_DELTA 到达后会出现在这里）'
))

/* 文档页签激活状态 */
const activeTab = ref('protocol')

/** 切场景：立刻清空并从第 0 帧开始播 */
function handleScenario(id) {
  scenarioId.value = id
  const next = AGUI_SCENARIOS.find((s) => s.id === id)
  if (next) start(next)
}

/** 重置：清空运行态后按当前场景重新开播（与 React 端行为一致） */
function handleReset() {
  reset()
  handleScenario(scenarioId.value)
}

/** 主播放键：暂停 → 继续 → 从头开演 */
function handlePlay() {
  if (playing.value) {
    pause()
    return
  }
  /* 有进度且未结束 → 继续；否则从头开演 */
  if (live.value.log.length > 0 && !live.value.run.error) {
    play()
    return
  }
  start(scenario.value)
}

/** 复制事件：帧表拍平成 JSONL，方便粘到终端 / 后端脚本复现 */
async function copyEvents() {
  const ok = await copyText(framesToJsonl(scenario.value?.frames || []))
  if (ok) ElMessage.success('事件流已复制（JSONL，一行一个事件）')
  else ElMessage.warning('复制失败，请手动选择文本')
}

/** 连接真实端点：SSE 直连，与回放共用同一套归约逻辑 */
async function handleConnect() {
  const target = (endpoint.value || scenario.value?.endpoint || '').trim()
  if (!target) {
    ElMessage.warning('请先填写端点地址')
    return
  }
  setEndpoint(target)
  const res = await connect(target)
  if (res && res.ok) ElMessage.success(`已连接 ${target}，收到 ${res.events} 个事件`)
  else if (res && res.error) ElMessage.error(`连接失败：${res.error}`)
}
</script>

<template>
  <div class="agui-demo-page">
    <!-- 文档页签区域（置顶） -->
    <el-card shadow="never" class="agui-demo__card agui-demo__docs">
      <template #header>
        <div class="agui-demo__card-head">
          <span>文档页签</span>
          <el-tag type="info" effect="plain" size="small">8 个 AG-UI 文档 + 1 个 Vue 注意点</el-tag>
        </div>
      </template>
      <el-tabs v-model="activeTab" type="card" class="agui-demo__tab-content">
        <el-tab-pane lazy name="protocol" label="协议模型">
          <AguiDocs type="protocol" :catalog="{}"></AguiDocs>
        </el-tab-pane>
        <el-tab-pane lazy name="start" label="上手顺序">
          <AguiDocs type="start" />
        </el-tab-pane>
        <el-tab-pane lazy name="config" label="接入配置">
          <AguiDocs type="config" />
        </el-tab-pane>
        <el-tab-pane lazy name="server" label="最小后端">
          <AguiDocs type="server" />
        </el-tab-pane>
        <el-tab-pane lazy name="rich" label="富内容产物">
          <AguiDocs type="rich" />
        </el-tab-pane>
        <el-tab-pane lazy name="cases" label="实战案例">
          <AguiDocs type="cases" />
        </el-tab-pane>
        <el-tab-pane lazy name="reuse" label="组件复用">
          <AguiDocs type="reuse" />
        </el-tab-pane>
        <el-tab-pane lazy name="compose" label="与 A2UI 组合">
          <AguiDocs type="compose" />
        </el-tab-pane>
        <el-tab-pane lazy name="vue-notes" label="Vue 端实现注意点">
          <AguiDocs type="vue-notes" />
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <header class="page-header-vue">
      <div>
        <h1>AG-UI 事件协议</h1>
        <p>
          AG-UI 传输的不是「一次响应」，而是<strong>一串事件</strong>。
          本页把每一条事件摊开给你看：谁在说话、调了哪个工具、共享状态怎么变、中间卡在哪等人拍板。
        </p>
      </div>
      <el-button type="primary" plain :icon="ArrowRight" @click="router.push('/ai/ag-ui-cases')">
        去案例对话页
      </el-button>
    </header>

    <div class="agui-demo__tags">
      <el-tag type="primary" effect="plain">事件流</el-tag>
      <el-tag type="info" effect="plain">SSE 传输</el-tag>
      <el-tag type="warning" effect="plain">共享状态</el-tag>
      <el-tag type="danger" effect="plain">工具调用</el-tag>
      <el-tag type="success" effect="plain">人工确认</el-tag>
    </div>

    <el-row :gutter="16" class="agui-demo__row">
      <!-- 左：运行控制台 -->
      <el-col :xs="24" :xl="13">
        <el-card shadow="never" class="agui-demo__card">
          <template #header>
            <div class="agui-demo__card-head">
              <span>运行控制台</span>
              <el-tag size="small" effect="plain">{{ `事件 ${live.run.count} 条` }}</el-tag>
            </div>
          </template>

          <el-radio-group
            :model-value="scenarioId"
            class="agui-demo__scenario"
            size="small"
            @update:model-value="handleScenario"
          >
            <el-radio-button v-for="s in AGUI_SCENARIOS" :key="s.id" :value="s.id">{{ s.zh }}</el-radio-button>
          </el-radio-group>

          <div class="agui-demo__toolbar">
            <div class="agui-demo__btns">
              <el-button type="primary" size="small" :icon="playing ? VideoPause : VideoPlay" @click="handlePlay">
                {{ playing ? '暂停' : '播放' }}
              </el-button>
              <el-button size="small" :icon="RefreshRight" :disabled="mode === 'remote'" @click="step">单步</el-button>
              <el-button size="small" :icon="Refresh" @click="handleReset">重置</el-button>
              <el-button size="small" :icon="CopyDocument" @click="copyEvents">复制事件</el-button>
            </div>
            <el-radio-group :model-value="speed" size="small" @update:model-value="setSpeed">
              <el-radio-button :value="0.5">0.5×</el-radio-button>
              <el-radio-button :value="1">1×</el-radio-button>
              <el-radio-button :value="2">2×</el-radio-button>
            </el-radio-group>
          </div>

          <div class="agui-demo__transcript">
            <el-empty
              v-if="live.log.length === 0 && !playing"
              description="点击「播放」按时间轴逐条回放事件流"
              :image-size="80"
            >
              <el-button type="primary" size="small" @click="handlePlay">播放</el-button>
            </el-empty>

            <template v-else>
              <div class="agui-msg agui-msg--user">
                <span class="agui-msg__role">user</span>
                <span>{{ scenario?.userText }}</span>
              </div>

              <template v-for="b in blocks" :key="b.id">
                <!-- 步骤：后端规划的一次动作 -->
                <div v-if="b.kind === 'step'" class="agui-step">
                  <el-tag
                    size="small"
                    effect="light"
                    :type="live.run.steps.find((s) => s.name === b.name)?.status === 'done' ? 'success' : 'primary'"
                  >
                    {{ `STEP · ${b.name}` }}
                  </el-tag>
                </div>

                <!-- 工具调用：名字 / 参数 / 结果 -->
                <div v-else-if="b.kind === 'tool'" class="agui-tool">
                  <template v-if="live.run.toolCalls.find((tc) => tc.id === b.id)">
                    <div class="agui-tool__head">
                      <el-tag size="small" effect="light" :type="GROUP_TAG_TYPE.tool">TOOL</el-tag>
                      <code>{{ live.run.toolCalls.find((tc) => tc.id === b.id).name }}</code>
                      <el-tag
                        size="small"
                        effect="light"
                        :type="live.run.toolCalls.find((tc) => tc.id === b.id).result ? 'success' : 'primary'"
                      >
                        {{ live.run.toolCalls.find((tc) => tc.id === b.id).result ? '已完成' : '执行中' }}
                      </el-tag>
                    </div>
                    <code class="agui-tool__args">{{ live.run.toolCalls.find((tc) => tc.id === b.id).args || '…' }}</code>
                    <code
                      v-if="live.run.toolCalls.find((tc) => tc.id === b.id).result"
                      class="agui-tool__result"
                    >{{ String(live.run.toolCalls.find((tc) => tc.id === b.id).result) }}</code>
                  </template>
                </div>

                <!-- 产物：只显示一个 chip，实际渲染在下方「产物」卡 -->
                <div v-else-if="b.kind === 'artifact'" class="agui-artchip">
                  <el-tag size="small" effect="light" :type="GROUP_TAG_TYPE.state">ARTIFACT</el-tag>
                  <code>{{ b.artifactKind || 'unknown' }}</code>
                  <span class="agui-artchip__title">{{ b.title || '' }}</span>
                </div>

                <!-- 人工确认：跑到一半挂起，等人拍板 -->
                <div v-else-if="b.kind === 'hitl'" class="agui-hitl">
                  <div class="agui-hitl__title">等待人工确认</div>
                  <div class="agui-hitl__prompt">{{ hitl?.value?.prompt }}</div>
                  <div v-if="pending" class="agui-hitl__btns">
                    <el-button type="primary" size="small" @click="resume(scenario?.resume || [])">
                      {{ hitl?.value?.approveLabel || '批准' }}
                    </el-button>
                    <el-button size="small" @click="resume(scenario?.reject || [])">
                      {{ hitl?.value?.rejectLabel || '拒绝' }}
                    </el-button>
                  </div>
                  <el-tag v-else size="small" effect="plain">已处理</el-tag>
                </div>

                <!-- 助手文本：流式追加，未结束时有光标 -->
                <div v-else class="agui-msg agui-msg--assistant">
                  <template v-if="live.run.messages.find((m) => m.id === b.id)">
                    <span class="agui-msg__role">{{ live.run.messages.find((m) => m.id === b.id).role }}</span>
                    <span>{{ live.run.messages.find((m) => m.id === b.id).content || '…' }}</span>
                    <span v-if="!live.run.messages.find((m) => m.id === b.id).done" class="agui-caret" />
                  </template>
                </div>
              </template>

              <el-alert
                v-if="live.run.error"
                type="error"
                :closable="false"
                show-icon
                :title="live.run.error"
                class="agui-demo__alert"
              >
                <template #default>
                  <el-button size="small" @click="handlePlay">重试</el-button>
                </template>
              </el-alert>
            </template>
          </div>
        </el-card>

        <!-- 端点：本地回放之外，也能接真实 SSE -->
        <el-card shadow="never" class="agui-demo__card">
          <template #header><span>真实端点（SSE）</span></template>
          <div class="agui-demo__endpoint">
            <el-input
              :model-value="endpoint"
              placeholder="/api/agent/run"
              clearable
              @update:model-value="setEndpoint"
            />
            <el-button v-if="connecting" @click="disconnect">停止</el-button>
            <el-button v-else type="primary" @click="handleConnect">连接</el-button>
          </div>
          <p class="agui-demo__hint">
            填好后点「连接」，页面会 POST 到该地址并逐条消费 SSE 事件 —— 与本地回放走的是同一个归约器。
            当前场景预置端点：<code>{{ scenario?.endpoint || '—' }}</code>
          </p>
          <pre class="ai-code-block agui-code agui-code--sse">{{ SSE_RESPONSE_EXAMPLE }}</pre>
        </el-card>

        <!-- 产物：事件里只带描述，渲染交给宿主 -->
        <el-card v-if="artifacts.length > 0" shadow="never" class="agui-demo__card">
          <template #header>
            <div class="agui-demo__card-head">
              <span>富内容产物</span>
              <el-tag size="small" effect="plain">{{ artifacts.length }}</el-tag>
            </div>
          </template>
          <div class="agui-artifacts">
            <div v-for="(a, i) in artifacts" :key="a.id || `art-${i}`" class="agui-artifacts__item">
              <div class="agui-artifacts__head">
                <el-tag size="small" effect="light" :type="GROUP_TAG_TYPE.state">{{ a.kind }}</el-tag>
                <strong>{{ a.title || '' }}</strong>
              </div>
              <AguiArtifactView :artifact="a" :height="190" />
            </div>
          </div>
          <p class="agui-demo__hint">
            产物只是「数据描述」，真正的界面由宿主决定放在哪 —— 这条路和 A2UI 的组件目录共用同一套渲染器。
          </p>
        </el-card>
      </el-col>

      <!-- 右：运行指标 / 事件流 / 共享状态 -->
      <el-col :xs="24" :xl="11">
        <el-card shadow="never" class="agui-demo__card">
          <template #header><span>运行指标</span></template>
          <div class="agui-meta">
            <div class="agui-meta__item">
              <span class="agui-meta__label">状态</span>
              <el-tag size="small" effect="light" :type="statusType">{{ statusText }}</el-tag>
            </div>
            <div class="agui-meta__item">
              <span class="agui-meta__label">事件数</span>
              <strong>{{ live.run.count }}</strong>
            </div>
            <div class="agui-meta__item">
              <span class="agui-meta__label">工具数</span>
              <strong>{{ live.run.toolCalls.length }}</strong>
            </div>
            <div class="agui-meta__item">
              <span class="agui-meta__label">步骤数</span>
              <strong>{{ live.run.steps.length }}</strong>
            </div>
          </div>
          <div class="agui-bars">
            <div v-for="g in AGUI_EVENT_GROUPS" :key="g.key" class="agui-bars__row">
              <span class="agui-bars__label">{{ g.zh }}</span>
              <span class="agui-bars__track">
                <span
                  class="agui-bars__fill"
                  :style="{
                    width: `${Math.round((counts[g.key] / (live.log.length || 1)) * 100)}%`,
                    background: GROUP_COLOR[g.key].fg,
                  }"
                />
              </span>
              <span class="agui-bars__num">{{ counts[g.key] }}</span>
            </div>
          </div>
        </el-card>

        <el-card shadow="never" class="agui-demo__card">
          <template #header>
            <div class="agui-demo__card-head">
              <span>事件流</span>
              <el-tag size="small" effect="plain">{{ live.log.length }}</el-tag>
            </div>
          </template>
          <el-table :data="rows" size="small" border max-height="260" empty-text="尚未收到任何事件">
            <el-table-column prop="idx" label="#" width="46" />
            <el-table-column label="类型" width="190">
              <template #default="{ row }">
                <el-tag size="small" effect="light" :type="GROUP_TAG_TYPE[row.group]">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="detail" label="细节" show-overflow-tooltip />
            <el-table-column label="时刻" width="78" align="right">
              <template #default="{ row }">
                <span class="agui-at">{{ `+${row.at}ms` }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <el-card shadow="never" class="agui-demo__card">
          <template #header><span>共享状态</span></template>
          <div v-if="live.run.patches.length > 0" class="agui-patches">
            <el-tag
              v-for="(op, i) in live.run.patches"
              :key="`${op.path}-${i}`"
              size="small"
              effect="light"
              :type="GROUP_TAG_TYPE.state"
            >{{ `${op.op} ${op.path}` }}</el-tag>
          </div>
          <pre class="ai-code-block agui-code">{{ sharedJson }}</pre>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
/* —— 页面容器 & 文档页签 —— */
.agui-demo-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 4px 2px 24px;
}
.agui-demo__docs {
  flex-shrink: 0;
  margin-bottom: 0;
}
.agui-demo__tab-content {
  min-height: 300px;
}

/* —— 页面结构 —— */
.agui-demo__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.agui-demo__row {
  margin-bottom: 16px;
}
.agui-demo__card {
  margin-bottom: 16px;
  min-width: 0;
}
.agui-demo__card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.agui-demo__scenario {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.agui-demo__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.agui-demo__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.agui-demo__hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--c-text-3, #909399);
  line-height: 1.7;
}
.agui-demo__hint code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--c-bg-soft, #fafafa);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.agui-demo__endpoint {
  display: flex;
  gap: 6px;
  align-items: center;
}
.agui-demo__endpoint :deep(.el-input) {
  flex: 1;
  min-width: 0;
}
.agui-demo__alert {
  margin-top: 10px;
}
.agui-code {
  max-height: 230px;
  white-space: pre-wrap;
  word-break: break-all;
}
.agui-code--sse {
  max-height: 150px;
}
.agui-at {
  color: var(--c-text-3, #909399);
  font-size: 12px;
}
.agui-patches {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 8px;
}
@media (max-width: 720px) {
  .agui-demo__toolbar { flex-direction: column; align-items: flex-start; }
  .agui-demo__endpoint { flex-wrap: wrap; }
  .agui-demo__card-head { flex-wrap: wrap; }
  .agui-bars__label { flex-basis: 64px; }
}
</style>

<style>
/* —— 事件流正文（跨多层组件，用非 scoped 样式） —— */
.agui-msg {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  max-width: 92%;
  margin: 8px 0;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--c-text-1, #303133);
  animation: m-fade-up calc(var(--m-dur) * var(--m-speed)) var(--m-ease-out) backwards;
}
.agui-msg__role {
  flex: 0 0 auto;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-lighter);
  color: var(--c-text-3, #909399);
  font-size: 12px;
  line-height: 18px;
}
.agui-msg--assistant .agui-msg__role {
  background: var(--el-color-primary-light-9);
  border-color: var(--el-color-primary-light-7);
  color: var(--el-color-primary);
}
.agui-caret {
  display: inline-block;
  width: 6px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--el-color-primary);
  animation: agui-caret 1s steps(2, start) infinite;
}
@keyframes agui-caret {
  50% {
    opacity: 0;
  }
}

.agui-msg--user {
  align-self: flex-end;
  background: var(--el-color-primary-light-9);
  color: var(--c-text-1, #303133);
  border: 1px solid var(--el-color-primary-light-7);
}
.agui-msg--assistant {
  align-self: flex-start;
  background: var(--c-card, #fff);
  color: var(--c-text-1, #303133);
  border: 1px solid var(--el-border-color-lighter);
  white-space: pre-wrap;
}

.agui-step {
  margin: 8px 0;
}

.agui-tool {
  margin: 8px 0;
  padding: 8px 10px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-light);
}
.agui-tool__head {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}
.agui-tool__head code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--c-text-1, #303133);
}
.agui-tool__args,
.agui-tool__result {
  display: block;
  padding: 4px 6px;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  line-height: 1.6;
  word-break: break-all;
  white-space: pre-wrap;
}
.agui-tool__args {
  background: var(--el-color-warning-light-9);
  color: var(--el-color-warning);
}
.agui-tool__result {
  margin-top: 4px;
  background: var(--el-color-success-light-9);
  color: var(--el-color-success);
}

.agui-artchip {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 8px 0;
  font-size: 12px;
}
.agui-artchip code {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
}
.agui-artchip__title {
  color: var(--c-text-3, #909399);
}

.agui-hitl {
  margin: 10px 0;
  padding: 10px 12px;
  border: 1px solid var(--el-color-warning-light-5);
  border-radius: 8px;
  background: var(--el-color-warning-light-9);
}
.agui-hitl__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-color-warning);
  margin-bottom: 4px;
}
.agui-hitl__prompt {
  font-size: 13px;
  line-height: 1.7;
  color: var(--c-text-1, #303133);
}
.agui-hitl__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.agui-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}
.agui-meta__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--el-fill-color-light);
  font-size: 13px;
}
.agui-meta__label {
  color: var(--c-text-3, #909399);
  font-size: 12px;
}
.agui-meta__item strong {
  font-size: 15px;
}

.agui-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.agui-bars__row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.agui-bars__label {
  flex: 0 0 76px;
  color: var(--c-text-2, #606266);
}
.agui-bars__track {
  flex: 1;
  min-width: 0;
  height: 6px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-lighter);
  overflow: hidden;
}
.agui-bars__fill {
  display: block;
  height: 100%;
  border-radius: 4px;
  transition: width 0.28s var(--m-ease-out, ease);
}
.agui-bars__num {
  flex: 0 0 28px;
  text-align: right;
  color: var(--c-text-3, #909399);
}

.agui-artifacts {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.agui-artifacts__item {
  padding: 10px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
}
.agui-artifacts__head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 13px;
}
</style>

<style>
/* 过渡动画变量 */
:root {
  --m-dur: 0.3s;
  --m-speed: 1;
  --m-ease-out: ease-out;
}

@keyframes m-fade-up {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .agui-msg {
    animation: none !important;
  }
  .agui-caret {
    animation: none !important;
  }
}
</style>
