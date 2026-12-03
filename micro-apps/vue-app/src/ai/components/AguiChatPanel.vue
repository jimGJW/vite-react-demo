<script setup>
/**
 * AguiChatPanel.vue · AG-UI 对话式问答（对标 React AguiCasesDemo/ChatPanel）
 * ===============================================================
 * 输入一句话 → 本地 Agent 产出事件流 → 逐条归约成 run 状态 → 时间线块渲染。
 *
 * 【与 React 对齐的关键点】
 *   1. 事件字段扁平：messageId / delta / snapshot / stepName 都在顶层；
 *   2. applyAgUiEvent 是纯函数，绝不 structuredClone(reactive)；
 *   3. buildTimelineBlocks 按「到达顺序」还原块，不按类型分组（时序就是信息）；
 *   4. HITL：挂起轮次给 approve/reject 按钮，本地 Agent 用对应续跑帧表继续；
 *   5. 工具调用结果属于「结果」始终显示，步骤参数与事件计数收进「处理过程」。
 */
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Promotion, Delete, ChatDotRound, ArrowDown, Refresh, VideoPause, VideoPlay, Document,
} from '@element-plus/icons-vue'
import ConversationSidebar from './workbench/ConversationSidebar.vue'
import WorkbenchControls from './workbench/WorkbenchControls.vue'
import HistoryDrawer from './workbench/HistoryDrawer.vue'
import AguiArtifactView from './AguiArtifactView.vue'
import { askAgent, resolveAgent } from '../data/localAgent.js'
import { getCatalog } from '../data/agentCatalog.js'
import { applyAgUiEvent, createRunState } from '../protocol/aguiEvents.js'
import { buildTimelineBlocks } from '../protocol/aguiTimeline.js'
import { useAgentWorkbench } from '../composables/useAgentWorkbench.js'

const props = defineProps({
  chatRequest: { type: Object, default: null },
})
const scope = 'agui'
const catalog = getCatalog(scope)
const SUGGESTIONS = [
  ...(catalog.intentExamples || []).slice(0, 3),
  ...(catalog.workCases || []).slice(0, 3),
  ...(catalog.generalExamples || []).slice(0, 2),
]

const draft = ref('')
const turns = ref([])
const pending = ref(false)
const paused = ref(false)
const activeId = ref(null)

const wb = useAgentWorkbench(scope, {
  chatRequest: () => props.chatRequest,
  onAsk: (text) => ask(text),
  onSwitch: () => { turns.value = []; activeId.value = null },
})

/** 每轮各自 run 状态（纯对象 state → reactive 包装，避免嵌套 ref 不解包） */
function reduceRun(turn) {
  let state = createRunState(wb.threadId.value || 'thr_local')
  for (const frame of turn.log) state = applyAgUiEvent(state, frame)
  return state
}
const runsByTurn = computed(() => {
  const map = {}
  for (const turn of turns.value) map[turn.id] = reduceRun(turn)
  return map
})
const blocksByTurn = computed(() => {
  const map = {}
  for (const turn of turns.value) map[turn.id] = buildTimelineBlocks(turn.log)
  return map
})

/** 正在做什么：从真实步骤/工具里读，不编造 */
function describeWorking(turn) {
  const run = runsByTurn.value[turn.id]
  const steps = run?.steps || []
  const tools = run?.toolCalls || []
  const lastStep = [...steps].reverse().find((s) => s.status !== 'done')
  if (lastStep?.name) return `正在${lastStep.name}…`
  const running = tools.find((t) => !t.result)
  if (running?.name) return `正在调用 ${running.name}…`
  if (steps[steps.length - 1]?.name) return `正在${steps[steps.length - 1].name}…`
  return '正在思考…'
}

function textOf(turn) {
  const run = runsByTurn.value[turn.id]
  const blocks = blocksByTurn.value[turn.id] || []
  return blocks.filter((b) => b.kind === 'text').map((b) => (
    run?.messages?.find((m) => m.id === b.id)?.content || ''
  )).filter(Boolean).join('\n')
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function playFrames(turn, frames) {
  for (const frame of frames) {
    if (paused.value) {
      /* 暂停：把剩余帧挂到 turn.pendingFrames，再点继续时接着播 */
      turn.pendingFrames = frames.slice(frames.indexOf(frame))
      return
    }
    turn.log.push(frame)
    if (wb.atBottom.value) await wb.followBottom()
    await sleep(18)
  }
  turn.pendingFrames = []
}

async function ask(text) {
  const input = String(text ?? draft.value).trim()
  if (!input || pending.value) return
  draft.value = ''
  pending.value = true
  paused.value = false
  wb.logAction('send', { input })

  const id = wb.nextId('turn')
  const turn = reactive({
    id, text: input, log: [], caseId: null, layer: null, answer: null,
    followups: [], status: 'streaming', error: null, decision: null,
    pendingFrames: [], remote: false,
  })
  turns.value.push(turn)
  activeId.value = id
  await wb.followBottom()

  await sleep(140)
  const res = askAgent(input, scope)
  if (!res.ok) {
    turn.status = 'error'
    turn.error = res.error
    pending.value = false
    return
  }
  const data = res.data
  turn.caseId = data.caseId || null
  turn.layer = data.layer || null
  turn.answer = data.answer
  turn.followups = data.followups || []
  const frames = data.frames || []
  await playFrames(turn, frames)
  turn.status = 'done'
  pending.value = false
  wb.markDirty(turns.value.length, turns.value.map((t) => ({
    question: t.text,
    answerText: textOf(t),
    layer: t.layer,
    caseId: t.caseId,
  })))
  await wb.followBottom()
}

/** 继续播放：暂停后从 pendingFrames 接着走 */
async function resumePlay() {
  paused.value = false
  const turn = turns.value.find((t) => t.pendingFrames?.length)
  if (!turn) return
  const frames = turn.pendingFrames
  turn.pendingFrames = []
  pending.value = true
  await playFrames(turn, frames)
  turn.status = 'done'
  pending.value = false
  wb.markDirty(turns.value.length, turns.value.map((t) => ({ question: t.text, answerText: textOf(t), layer: t.layer, caseId: t.caseId })))
}

/** 人工确认：approve / reject 走对应续跑帧表 */
async function resolve(turn, decision) {
  if (turn.decision) return
  const res = resolveAgent(turn.caseId, decision, scope)
  if (!res.ok) {
    ElMessage.warning(res.error)
    return
  }
  turn.decision = decision
  wb.logAction(decision, { caseId: turn.caseId })
  pending.value = true
  await playFrames(turn, res.data.frames)
  turn.status = 'done'
  pending.value = false
  ElMessage.success(decision === 'approve' ? '已确认执行' : '已取消')
  wb.markDirty(turns.value.length, turns.value.map((t) => ({
    question: t.text, answerText: textOf(t), layer: t.layer, caseId: t.caseId, decision: t.decision,
  })))
}

function isWaiting(turn) {
  const blocks = blocksByTurn.value[turn.id] || []
  return Boolean(turn.caseId) && !turn.decision && turn.status === 'done'
    && blocks.some((b) => b.kind === 'hitl')
}

function toolOf(turn, id) {
  return runsByTurn.value[turn.id]?.toolCalls?.find((t) => t.id === id)
}
function stepDone(turn, name) {
  return runsByTurn.value[turn.id]?.steps?.find((s) => s.name === name)?.status === 'done'
}
function followupDone(turn, name) {
  return Boolean(turn.decision) || (turn.followups || []).some((f) => f.name === name && turn.decision === name)
}

function reset() {
  if (pending.value) return
  turns.value = []
  activeId.value = null
  wb.createSession()
}

function onKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    ask()
  }
}

async function copyTurn(turn) {
  try {
    await navigator.clipboard.writeText(textOf(turn))
    ElMessage.success('答复已复制')
  } catch {
    ElMessage.warning('复制失败，请手动选择')
  }
}
</script>

<template>
  <div class="agui-panel">
    <div class="agui-panel__body">
      <ConversationSidebar
        :sessions="wb.sessions.value"
        :active-id="wb.threadId.value"
        @select="wb.selectSession"
        @create="wb.createSession"
        @rename="wb.renameSession"
        @remove="wb.removeSession"
        @open-history="wb.openHistory"
      />

      <div class="agui-panel__main">
        <div class="agui-panel__shell">
          <div class="agui-panel__head">
            <div class="agui-panel__title">
              <span class="agui-panel__glyph"><el-icon><ChatDotRound /></el-icon></span>
              <div>
                <strong>{{ wb.currentTitle.value }}</strong>
                <span class="agui-panel__sub">
                  {{ turns.length ? `${turns.length} 轮 · ${turns.reduce((n, t) => n + t.log.length, 0)} 个事件` : '输入一句话，看事件流如何长成回答' }}
                </span>
              </div>
            </div>
            <WorkbenchControls
              v-model:show-process="wb.showProcess.value"
              v-model:show-explanations="wb.showExplanations.value"
              v-model:show-surface="wb.showSurface.value"
              v-model:source="wb.source.value"
              v-model:trace-frontend="wb.traceFrontend.value"
              v-model:trace-backend="wb.traceBackend.value"
              :client-log="wb.clientLog.value"
              :suggestions="SUGGESTIONS"
              :busy="pending"
              @pick="ask"
            >
              <el-tooltip v-if="pending" :content="paused ? '继续播放事件流' : '暂停播放'" placement="bottom">
                <el-button link size="small" :icon="paused ? VideoPlay : VideoPause" @click="paused ? resumePlay() : (paused = true)" />
              </el-tooltip>
              <el-tooltip content="清空当前对话" placement="bottom">
                <el-button link size="small" :icon="Delete" :disabled="!turns.length || pending" @click="reset" />
              </el-tooltip>
            </WorkbenchControls>
          </div>

          <div
            :ref="(el) => { wb.streamRef.value = el }"
            class="agui-panel__stream"
            @scroll="wb.handleScroll"
          >
            <el-empty v-if="!turns.length" description="开始一个新对话" :image-size="80">
              <template #description>
                <div class="agui-panel__empty-title">开始一个新对话</div>
                <div class="agui-panel__empty-desc">在下面输入一句话，Agent 会现场生成一轮 AG-UI 事件流。左侧可随时切回历史会话。</div>
              </template>
              <div class="agui-panel__suggest">
                <div class="agui-panel__suggest-head">试试这样问</div>
                <el-button
                  v-for="(s, i) in SUGGESTIONS"
                  :key="i" size="small" :disabled="pending"
                  @click="ask(typeof s === 'string' ? s : s.userText)"
                >{{ typeof s === 'string' ? s : s.zh }}</el-button>
              </div>
            </el-empty>

            <article v-for="turn in turns" :key="turn.id" class="agui-turn">
              <div class="agui-turn__q">
                <span class="agui-turn__tag">你</span>
                <div class="agui-turn__bubble">{{ turn.text }}</div>
              </div>
              <div class="agui-turn__a">
                <span class="agui-turn__tag agui-turn__tag--ai">AI</span>
                <div class="agui-turn__bubble">
                  <div class="agui-turn__meta">
                    <el-tag v-if="wb.showProcess.value && turn.answer?.intent?.zh" size="small" type="primary" effect="plain">{{ turn.answer.intent.zh }}</el-tag>
                    <el-tag v-if="wb.showProcess.value && turn.layer" size="small" effect="plain">layer · {{ turn.layer }}</el-tag>
                    <el-tag v-if="wb.showSurface.value && wb.threadId.value" size="small" effect="plain">surface · {{ wb.threadId.value }}</el-tag>
                    <span :class="{ 'is-error': turn.status === 'error' }">
                      {{ turn.status === 'error' ? turn.error : (turn.status === 'done' ? (wb.showProcess.value ? `${turn.log.length} 个事件` : '已完成') : describeWorking(turn)) }}
                    </span>
                  </div>

                  <el-skeleton v-if="turn.status === 'streaming' && !textOf(turn)" :rows="3" animated />
                  <p v-else class="agui-turn__text">{{ textOf(turn) || (turn.status === 'streaming' ? describeWorking(turn) : '') }}</p>

                  <!-- 产物：属于「结果」，始终显示 -->
                  <div
                    v-for="b in (blocksByTurn[turn.id] || []).filter((x) => x.kind === 'artifact')"
                    :key="b.id"
                    class="agui-turn__artifact"
                  >
                    <div class="agui-turn__artifact-head">
                      <el-tag size="small" type="warning" effect="plain">{{ b.artifactKind }}</el-tag>
                      <strong>{{ b.title }}</strong>
                    </div>
                    <AguiArtifactView :artifact="b.artifact" :height="180" />
                  </div>

                  <!-- 工具结果：Agent 查到的真实数据，始终显示；完整参数收进「处理过程」 -->
                  <div
                    v-for="b in (blocksByTurn[turn.id] || []).filter((x) => x.kind === 'tool')"
                    :key="b.id"
                    class="agui-turn__tool"
                  >
                    <div class="agui-turn__tool-head">
                      <el-tag size="small" type="success" effect="plain">工具</el-tag>
                      <strong>{{ toolOf(turn, b.id)?.name || b.id }}</strong>
                    </div>
                    <code>{{ toolOf(turn, b.id)?.result || '等待结果…' }}</code>
                    <code v-if="wb.showProcess.value" class="agui-turn__tool-args">{{ toolOf(turn, b.id)?.args || '' }}</code>
                  </div>

                  <!-- 人工确认：挂起时给按钮，处理后给状态 -->
                  <div
                    v-for="b in (blocksByTurn[turn.id] || []).filter((x) => x.kind === 'hitl')"
                    :key="b.id"
                    class="agui-turn__hitl"
                  >
                    <div class="agui-turn__hitl-title">人工确认（interrupt）</div>
                    <div class="agui-turn__hitl-prompt">{{ b.value?.prompt }}</div>
                    <div v-if="isWaiting(turn)" class="agui-turn__hitl-ops">
                      <el-button type="primary" size="small" @click="resolve(turn, 'approve')">{{ b.value?.approveLabel || '确认执行' }}</el-button>
                      <el-button size="small" @click="resolve(turn, 'reject')">{{ b.value?.rejectLabel || '取消' }}</el-button>
                    </div>
                    <el-tag v-else-if="turn.decision" size="small" :type="turn.decision === 'reject' ? 'warning' : 'success'" effect="plain">
                      {{ turn.decision === 'reject' ? '已取消' : '已处理' }}
                    </el-tag>
                    <el-tag v-else size="small" effect="plain">执行中</el-tag>
                  </div>

                  <!-- 处理过程：步骤默认收起 -->
                  <div v-if="wb.showProcess.value" class="agui-turn__steps">
                    <span>处理过程</span>
                    <el-tag
                      v-for="b in (blocksByTurn[turn.id] || []).filter((x) => x.kind === 'step')"
                      :key="b.id" size="small" :type="stepDone(turn, b.name) ? 'success' : 'primary'" effect="plain"
                    >STEP · {{ b.name }}</el-tag>
                  </div>

                  <!-- 后续动作：确认后才出现；已处理变灰 -->
                  <div v-if="!isWaiting(turn) && turn.followups?.length && turn.status === 'done'" class="agui-turn__followups">
                    <span>接下来可以做</span>
                    <el-button
                      v-for="f in turn.followups" :key="f.name" size="small"
                      :type="f.name === 'submit' ? 'primary' : 'default'"
                      :disabled="turn.decision === f.name"
                      @click="resolve(turn, f.name)"
                    >{{ turn.decision === f.name ? `${f.label} · 已处理` : f.label }}</el-button>
                  </div>

                  <p v-if="turn.error" class="agui-turn__error">{{ turn.error }}</p>

                  <div class="agui-turn__code-head">
                    <code>events.jsonl · {{ turn.log.length }} 条</code>
                    <div>
                      <el-button link size="small" :icon="Document" @click="copyTurn(turn)">复制答复</el-button>
                    </div>
                  </div>
                  <pre v-if="wb.showSurface.value" class="ai-code-block agui-turn__code">{{ turn.log.map((f) => JSON.stringify(f)).join('\n') }}</pre>
                </div>
              </div>
            </article>

            <el-button
              v-if="!wb.atBottom.value"
              class="agui-panel__jump"
              :icon="ArrowDown"
              size="small"
              @click="wb.jumpToEnd"
            >回到底部</el-button>
          </div>

          <div class="agui-panel__composer">
            <div class="agui-panel__composer-box">
              <el-input
                v-model="draft"
                type="textarea"
                :rows="1"
                :autosize="{ minRows: 1, maxRows: 6 }"
                resize="none"
                :disabled="pending"
                placeholder="输入你的问题…（Enter 发送 · Shift+Enter 换行）"
                aria-label="输入消息"
                @keydown="onKeydown"
              />
              <el-button
                class="agui-panel__send"
                type="primary" circle :icon="Promotion"
                :disabled="!draft.trim() || pending" :loading="pending"
                aria-label="发送"
                @click="ask()"
              />
            </div>
            <div class="agui-panel__hint">
              <span>Enter 发送 · Shift+Enter 换行</span>
              <span>{{ wb.source.value === 'local' ? '本地 Agent · 离线可用' : `当前后端：${wb.source.value}` }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <HistoryDrawer
      v-model="wb.historyOpen.value"
      :data="wb.historyData.value"
      :show-process="wb.showProcess.value"
    />
  </div>
</template>

<style scoped>
.agui-panel { width: 100%; }
.agui-panel__body { display: flex; align-items: stretch; gap: 12px; min-height: 520px; }
.agui-panel__main { flex: 1; min-width: 0; }
.agui-panel__shell { display: flex; flex-direction: column; height: 620px; border: 1px solid var(--c-border-soft, #e8e8e8); border-radius: 12px; overflow: hidden; background: var(--c-card, #fff); }
.agui-panel__head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--c-border-soft, #f0f0f0); flex: 0 0 auto; }
.agui-panel__title { display: flex; align-items: center; gap: 10px; min-width: 0; }
.agui-panel__title strong { display: block; font-size: 14px; }
.agui-panel__sub { display: block; font-size: 11px; color: var(--c-text-3, #909399); }
.agui-panel__glyph { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, var(--el-color-primary), var(--el-color-primary-light-3)); color: #fff; font-size: 18px; flex: 0 0 auto; }
.agui-panel__stream { position: relative; flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 16px; background: var(--c-bg-soft, #fafbfc); scrollbar-width: thin; }
.agui-panel__empty-title { font-size: 14px; font-weight: 600; color: var(--c-text-2, #606266); }
.agui-panel__empty-desc { font-size: 12px; margin-top: 4px; line-height: 1.6; }
.agui-panel__suggest { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; max-width: 640px; margin: 16px auto 0; }
.agui-panel__suggest-head { flex-basis: 100%; text-align: center; font-size: 11px; color: var(--c-text-3, #909399); }
.agui-turn { display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; }
.agui-turn__q, .agui-turn__a { display: flex; gap: 8px; align-items: flex-start; }
.agui-turn__q { flex-direction: row-reverse; }
.agui-turn__tag { flex: 0 0 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; background: var(--el-color-primary); color: #fff; }
.agui-turn__tag--ai { background: var(--el-color-primary-light-3); }
.agui-turn__bubble { max-width: calc(100% - 42px); padding: 10px 13px; border-radius: 9px; background: var(--c-card, #fff); border: 1px solid var(--c-border-soft, #e8e8e8); font-size: 12.5px; line-height: 1.7; overflow: hidden; }
.agui-turn__q .agui-turn__bubble { background: var(--el-color-primary-light-9); border-color: var(--el-color-primary-light-8); }
.agui-turn__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; font-size: 11px; color: var(--c-text-3, #909399); }
.agui-turn__meta .is-error { color: var(--el-color-danger); }
.agui-turn__text { margin: 0; white-space: pre-wrap; word-break: break-word; }
.agui-turn__artifact, .agui-turn__tool, .agui-turn__hitl { margin-top: 10px; padding: 9px; border: 1px solid var(--c-border-soft, #e8e8e8); border-radius: 8px; }
.agui-turn__artifact-head, .agui-turn__tool-head { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; font-size: 12px; }
.agui-turn__tool code { display: block; font-size: 11px; line-height: 1.6; word-break: break-all; color: var(--c-text-2, #606266); }
.agui-turn__tool-args { color: var(--c-text-3, #909399) !important; }
.agui-turn__hitl { border-color: var(--el-color-warning-light-5); background: var(--el-color-warning-light-9); }
.agui-turn__hitl-title { font-size: 12px; font-weight: 700; color: var(--el-color-warning); }
.agui-turn__hitl-prompt { margin: 4px 0 8px; font-size: 12px; }
.agui-turn__hitl-ops { display: flex; gap: 6px; flex-wrap: wrap; }
.agui-turn__steps, .agui-turn__followups { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--c-border-soft, #f0f0f0); font-size: 11px; color: var(--c-text-3, #909399); }
.agui-turn__error { margin: 8px 0 0; color: var(--el-color-danger); font-size: 12px; }
.agui-turn__code-head { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: var(--c-text-3, #909399); }
.agui-turn__code { max-height: 220px; white-space: pre-wrap; word-break: break-all; }
.agui-panel__jump { position: sticky; bottom: 8px; left: 50%; transform: translateX(-50%); z-index: 2; }
.agui-panel__composer { flex: 0 0 auto; padding: 12px 14px; border-top: 1px solid var(--c-border-soft, #f0f0f0); }
.agui-panel__composer-box { display: flex; align-items: flex-end; gap: 8px; }
.agui-panel__composer-box :deep(.el-textarea) { flex: 1; min-width: 0; }
.agui-panel__send { flex: 0 0 auto; }
.agui-panel__hint { display: flex; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: 10.5px; color: var(--c-text-3, #909399); }
@media (max-width: 900px) { .agui-panel__body { flex-direction: column; } .agui-panel__shell { height: 560px; } }
@media (max-width: 720px) {
  .agui-panel__head { flex-wrap: wrap; }
  .agui-panel__stream { padding: 12px; }
  .agui-turn__bubble { max-width: 100%; }
  .agui-panel__hint { flex-wrap: wrap; }
}
</style>
