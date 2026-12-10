<script setup>
/**
 * A2uiChatPanel.vue · A2UI 对话式生成（对标 React A2uiCasesDemo/ChatPanel）
 * ===============================================================
 * 输入一句话 → 本地 Agent 决定界面由哪些白名单组件组成 → 消息流归约 → 逐轮渲染。
 * 每轮都保留自己的 surface store，历史界面可以一路往下翻看，不是「换一块板子」。
 *
 * 【Vue 端踩坑记录】
 *   1. turn 必须 reactive：普通对象装进 ref 数组时，turn.log.push 不会触发 computed 依赖更新；
 *   2. applyA2uiMessage 是纯函数，传普通对象，绝不 structuredClone(reactive)；
 *   3. 表单字段覆盖写在 formValuesByTurn，store 计算时合并进 dataModel，
 *      否则受控输入框每次重渲染都被还原成初始值（表单无法输入）；
 *   4. 同一动作在同一轮不重复提交，闭环状态由 handledByTurn 持有。
 */
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Promotion, Delete, ChatDotRound, ArrowDown, Refresh, Document } from '@element-plus/icons-vue'
import A2uiSurface from './A2uiSurface.vue'
import ConversationSidebar from './workbench/ConversationSidebar.vue'
import WorkbenchControls from './workbench/WorkbenchControls.vue'
import HistoryDrawer from './workbench/HistoryDrawer.vue'
import { askAgent, resumeAgent } from '../data/localAgent.js'
import { getCatalog } from '../data/agentCatalog.js'
import { applyA2uiMessage, createSurfaceStore, pickSurface } from '../protocol/a2uiMessages.js'
import { useAgentWorkbench } from '../composables/useAgentWorkbench.js'

const props = defineProps({
  chatRequest: { type: Object, default: null },
})
const scope = 'a2ui'
const catalog = getCatalog(scope)
const SUGGESTIONS = [
  ...(catalog.intentExamples || []).slice(0, 3),
  ...(catalog.workCases || []).slice(0, 3),
  ...(catalog.generalExamples || []).slice(0, 2),
]

const draft = ref('')
const turns = ref([])
const activeId = ref(null)
const pending = ref(false)
const handledByTurn = ref({})
const formValuesByTurn = ref({})

const wb = useAgentWorkbench(scope, {
  chatRequest: () => props.chatRequest,
  onAsk: (text) => ask(text),
  onSwitch: () => {
    turns.value = []
    activeId.value = null
    handledByTurn.value = {}
    formValuesByTurn.value = {}
  },
})

/** 每轮各自归约成自己的 store，并合并用户改过的字段（表单能输入的关键） */
function buildStore(turn) {
  if (!turn) return createSurfaceStore()
  let acc = turn.messages.reduce((s, f) => applyA2uiMessage(s, f.msg), createSurfaceStore())
  const sid = Object.keys(acc.surfaces || {})[0]
  const overrides = formValuesByTurn.value[turn.id] || {}
  if (sid && Object.keys(overrides).length) {
    for (const [path, value] of Object.entries(overrides)) {
      acc = applyA2uiMessage(acc, { dataModelUpdate: { surfaceId: sid, path, value } })
    }
  }
  return acc
}

const storesByTurn = computed(() => {
  const map = {}
  for (const turn of turns.value) map[turn.id] = buildStore(turn)
  return map
})

function jsonlOf(turn) {
  return (turn.messages || []).map((f) => JSON.stringify(f.msg)).join('\n')
}

async function ask(text) {
  const input = String(text ?? draft.value).trim()
  if (!input || pending.value) return
  if (wb.traceFrontend.value) console.log('[FE] 提问', input)
  draft.value = ''
  pending.value = true
  wb.logAction('send', { input })

  const id = wb.nextId('turn')
  const turn = reactive({
    id, text: input, answer: null, messages: [], caseId: null, layer: null,
    followups: [], status: 'streaming', error: null, format: null, remote: false,
    receipt: null,
  })
  turns.value.push(turn)
  activeId.value = id
  await wb.followBottom()

  /* 本地 Agent 等价 POST /api/agent/run：这里有意留一个空档模拟网络往返 */
  await new Promise((r) => setTimeout(r, 160))
  const res = askAgent(input, scope)
  if (!res.ok) {
    turn.status = 'error'
    turn.error = res.error
    pending.value = false
    return
  }
  const data = res.data
  turn.answer = data.answer
  turn.messages = data.messages || []
  turn.caseId = data.caseId || null
  turn.layer = data.layer || null
  turn.followups = data.followups || []
  turn.status = 'done'
  wb.markDirty(turns.value.length, turns.value.map((t) => ({
    question: t.text,
    answer: t.answer?.text || '',
    layer: t.layer,
    caseId: t.caseId,
  })))
  pending.value = false
  await wb.followBottom()
}

/** 回执增量里是否带了「界面上看得见」的结构消息（建 surface / 下发组件） */
function hasVisibleChange(messages) {
  return (messages || []).some((item) => {
    const msg = item?.msg || item || {}
    return Boolean(msg.surfaceUpdate || msg.updateComponents || msg.beginRendering || msg.createSurface)
  })
}

/** 从 dataModelUpdate.flow 里读出「阶段 + 摘要」（后端只回数据层回执时兜底展示） */
function readReceipt(messages) {
  for (const item of messages || []) {
    const contents = (item?.msg || item)?.dataModelUpdate?.contents
    if (!Array.isArray(contents)) continue
    for (const entry of contents) {
      if (entry?.key !== 'flow' || !Array.isArray(entry.valueMap)) continue
      const map = {}
      for (const cell of entry.valueMap) {
        if (cell?.key && typeof cell.valueString === 'string') map[cell.key] = cell.valueString
      }
      if (map.summary || map.stage) return { stage: map.stage || '已处理', summary: map.summary || '' }
    }
  }
  return null
}

/** 增量里是否带了「终态锁定」补丁（组件被置灰）—— 收口后不再展示后续动作 */
function hasLockPatch(messages) {
  return (messages || []).some((item) => (
    ((item?.msg || item)?.surfaceUpdate?.components || []).some((c) => {
      const type = c?.component ? Object.keys(c.component)[0] : ''
      return Boolean(type && c.component[type]?.disabled)
    })
  ))
}

/** 按钮动作：动作名 + 用户输入值回传，本地 Agent 找该案例的预录回执 */
async function handleAction(turn, payload) {
  const { name, context } = payload || {}
  wb.logAction(name, { context })
  if (!name) return
  if ((handledByTurn.value[turn.id] || []).includes(name)) {
    ElMessage.info(`「${name}」本轮已处理`)
    return
  }
  const sid = pickSurface(storesByTurn.value[turn.id])?.id
  if (!sid) {
    ElMessage.warning('界面加载中，请稍后再操作')
    return
  }
  const res = resumeAgent(turn.caseId, name, scope)
  if (!res.ok) {
    ElMessage.warning(res.error)
    return
  }
  const extra = res.data.messages || []
  turn.messages.push(...extra)
  /* 回执只写了数据、没有新增可见组件时，补一条可见回执 —— 否则点了按钮界面一动不动 */
  turn.receipt = hasVisibleChange(extra) ? null : (readReceipt(extra) || {
    stage: '已处理',
    summary: '已处理本次操作。',
  })
  /* 终态动作后界面已锁定：清掉「提交订单 / 暂存草稿 / 取消本次」等后续动作候选 */
  if (hasLockPatch(extra)) turn.followups = []
  handledByTurn.value = { ...handledByTurn.value, [turn.id]: [...(handledByTurn.value[turn.id] || []), name] }
  ElMessage.success(turn.receipt ? `${turn.receipt.stage} · ${turn.receipt.summary}`.slice(0, 60) : '动作已处理')
}

function handleFieldChange(turn, path, value) {
  if (!path) return
  wb.logAction('dataModelChange', { path, value })
  formValuesByTurn.value = {
    ...formValuesByTurn.value,
    [turn.id]: { ...(formValuesByTurn.value[turn.id] || {}), [path]: value },
  }
}

/** 后续动作按钮：把当前 dataModel 的用户值作为 context 回传 */
function handleFollowup(turn, f) {
  const store = storesByTurn.value[turn.id]
  const sid = pickSurface(store)?.id
  const ctx = {}
  const dm = sid ? (store?.surfaces?.[sid]?.dataModel || {}) : {}
  for (const map of Object.values(dm)) {
    if (!map || typeof map !== 'object') continue
    for (const [key, value] of Object.entries(map)) {
      if (value !== '' && value != null && typeof value !== 'object') ctx[key] = value
    }
  }
  handleAction(turn, { name: f.name, context: ctx })
}

function reset() {
  if (pending.value) return
  turns.value = []
  activeId.value = null
  handledByTurn.value = {}
  formValuesByTurn.value = {}
  wb.createSession()
}

function onKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    ask()
  }
}

/** 点击事件：把本轮设为当前，方便对照右侧原语说明 */
function activate(turn) { activeId.value = turn.id }

async function copyJsonl(turn) {
  try {
    await navigator.clipboard.writeText(jsonlOf(turn))
    ElMessage.success('本轮消息已复制（JSONL）')
  } catch {
    ElMessage.warning('复制失败，请手动选择')
  }
}
</script>

<template>
  <div class="a2ui-panel">
    <div class="a2ui-panel__body">
      <ConversationSidebar
        :sessions="wb.sessions.value"
        :active-id="wb.threadId.value"
        @select="wb.selectSession"
        @create="wb.createSession"
        @rename="wb.renameSession"
        @remove="wb.removeSession"
        @open-history="wb.openHistory"
      />

      <div class="a2ui-panel__main">
        <div class="a2ui-panel__shell">
          <div class="a2ui-panel__head">
            <div class="a2ui-panel__title">
              <span class="a2ui-panel__glyph"><el-icon><ChatDotRound /></el-icon></span>
              <div>
                <strong>{{ wb.currentTitle.value }}</strong>
                <span class="a2ui-panel__sub">
                  {{ turns.length ? `${turns.length} 轮 · 每轮一块独立界面` : '输入一句话，Agent 决定界面由哪些组件组成' }}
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
              <el-tooltip content="清空当前对话" placement="bottom">
                <el-button link size="small" :icon="Delete" :disabled="!turns.length || pending" @click="reset" />
              </el-tooltip>
            </WorkbenchControls>
          </div>

          <div
            :ref="(el) => { wb.streamRef.value = el }"
            class="a2ui-panel__stream"
            @scroll="wb.handleScroll"
          >
            <el-empty v-if="!turns.length" description="开始一个新对话" :image-size="80">
              <template #description>
                <div class="a2ui-panel__empty-title">开始一个新对话</div>
                <div class="a2ui-panel__empty-desc">输入一句话，Agent 自己决定界面由哪些白名单组件组成，每次提问生成一个独立的界面单元。</div>
              </template>
              <div class="a2ui-panel__suggest">
                <div class="a2ui-panel__suggest-head">试试这样问</div>
                <el-button
                  v-for="(s, i) in SUGGESTIONS"
                  :key="i" size="small" :disabled="pending"
                  @click="ask(typeof s === 'string' ? s : s.userText)"
                >{{ typeof s === 'string' ? s : s.zh }}</el-button>
              </div>
            </el-empty>

            <article
              v-for="turn in turns"
              :key="turn.id"
              class="a2ui-turn"
              :class="{ 'is-current': turn.id === activeId }"
              role="button"
              tabindex="0"
              @click="activate(turn)"
              @keydown.enter.prevent="activate(turn)"
              @keydown.space.prevent="activate(turn)"
            >
              <div class="a2ui-turn__q">
                <span class="a2ui-turn__tag">你</span>
                <div class="a2ui-turn__bubble">{{ turn.text }}</div>
              </div>
              <div class="a2ui-turn__a">
                <span class="a2ui-turn__tag a2ui-turn__tag--ai">AI</span>
                <div class="a2ui-turn__bubble">
                  <div class="a2ui-turn__meta">
                    <el-tag v-if="wb.showProcess.value && turn.answer?.intent?.zh" size="small" type="primary" effect="plain">{{ turn.answer.intent.zh }}</el-tag>
                    <el-tag v-if="wb.showProcess.value && turn.layer" size="small" effect="plain">layer · {{ turn.layer }}</el-tag>
                    <el-tag v-if="wb.showProcess.value && turn.caseId" size="small" type="warning" effect="plain">实战案例</el-tag>
                    <span>{{ turn.status === 'streaming' ? '正在生成界面…' : (wb.showProcess.value ? `${turn.messages.length} 条消息` : '已完成') }}</span>
                  </div>

                  <el-skeleton v-if="turn.status === 'streaming'" :rows="4" animated />
                  <A2uiSurface
                    v-else
                    :store="storesByTurn[turn.id]"
                    :on-action="(payload) => handleAction(turn, payload)"
                    :on-field-change="(path, value) => handleFieldChange(turn, path, value)"
                    empty-hint="等待 Agent 下发 surface…"
                  />

                  <div v-if="turn.receipt" class="a2ui-turn__receipt">
                    <el-tag size="small" type="success" effect="plain">{{ turn.receipt.stage }}</el-tag>
                    <span>{{ turn.receipt.summary }}</span>
                  </div>

                  <div v-if="turn.followups?.length && turn.status === 'done'" class="a2ui-turn__followups">
                    <span>接下来可以做</span>
                    <el-button
                      v-for="f in turn.followups"
                      :key="f.name"
                      size="small"
                      :disabled="(handledByTurn[turn.id] || []).includes(f.name)"
                      @click.stop="handleFollowup(turn, f)"
                    >
                      {{ (handledByTurn[turn.id] || []).includes(f.name) ? `${f.label} · 已处理` : f.label }}
                    </el-button>
                  </div>

                  <p v-if="turn.error" class="a2ui-turn__error">{{ turn.error }}</p>

                  <el-collapse v-if="wb.showSurface.value && turn.messages.length" size="small">
                    <el-collapse-item>
                      <template #title>
                        <el-tag size="small" type="primary" effect="plain">
                          surface · {{ pickSurface(storesByTurn[turn.id])?.id || '—' }}
                        </el-tag>
                        <span class="a2ui-turn__hint">{{ turn.messages.length }} 条消息</span>
                      </template>
                      <div class="a2ui-turn__code-head">
                        <code>answer.jsonl</code>
                        <el-button link size="small" :icon="Document" @click.stop="copyJsonl(turn)">复制</el-button>
                      </div>
                      <pre class="ai-code-block a2ui-turn__code">{{ jsonlOf(turn) }}</pre>
                    </el-collapse-item>
                  </el-collapse>
                </div>
              </div>
            </article>

            <el-button
              v-if="!wb.atBottom.value"
              class="a2ui-panel__jump"
              :icon="ArrowDown"
              size="small"
              @click="wb.jumpToEnd"
            >回到底部</el-button>
          </div>

          <div class="a2ui-panel__composer">
            <div class="a2ui-panel__composer-box">
              <el-input
                v-model="draft"
                type="textarea"
                :rows="1"
                :autosize="{ minRows: 1, maxRows: 6 }"
                resize="none"
                :disabled="pending"
                placeholder="试着说一句话，Agent 会生成一块界面…"
                aria-label="输入消息"
                @keydown="onKeydown"
              />
              <el-button
                class="a2ui-panel__send"
                type="primary" circle :icon="wb.source.value === 'local' ? Promotion : Refresh"
                :disabled="!draft.trim() || pending" :loading="pending"
                aria-label="生成界面"
                @click="ask()"
              />
            </div>
            <div class="a2ui-panel__hint">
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
.a2ui-panel { width: 100%; }
.a2ui-panel__body { display: flex; align-items: stretch; gap: 12px; min-height: 520px; }
.a2ui-panel__main { flex: 1; min-width: 0; }
.a2ui-panel__shell { display: flex; flex-direction: column; height: 620px; border: 1px solid var(--c-border-soft, #e8e8e8); border-radius: 12px; overflow: hidden; background: var(--c-card, #fff); }
.a2ui-panel__head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--c-border-soft, #f0f0f0); flex: 0 0 auto; }
.a2ui-panel__title { display: flex; align-items: center; gap: 10px; min-width: 0; }
.a2ui-panel__title strong { display: block; font-size: 14px; }
.a2ui-panel__sub { display: block; font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-panel__glyph { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, var(--el-color-primary), var(--el-color-primary-light-3)); color: #fff; font-size: 18px; flex: 0 0 auto; }
.a2ui-panel__stream { position: relative; flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 16px; background: var(--c-bg-soft, #fafbfc); scrollbar-width: thin; }
.a2ui-panel__empty-title { font-size: 14px; font-weight: 600; color: var(--c-text-2, #606266); }
.a2ui-panel__empty-desc { font-size: 12px; margin-top: 4px; line-height: 1.6; }
.a2ui-panel__suggest { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; max-width: 640px; margin: 16px auto 0; }
.a2ui-panel__suggest-head { flex-basis: 100%; text-align: center; font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-turn { display: flex; flex-direction: column; gap: 10px; margin-bottom: 18px; padding: 10px; border-radius: 10px; border: 1px solid transparent; }
.a2ui-turn.is-current { border-color: var(--el-color-primary-light-7); background: var(--el-color-primary-light-9); }
.a2ui-turn:focus-visible { outline: 2px solid var(--el-color-primary); outline-offset: 2px; }
.a2ui-turn__q, .a2ui-turn__a { display: flex; gap: 8px; align-items: flex-start; }
.a2ui-turn__q { flex-direction: row-reverse; }
.a2ui-turn__tag { flex: 0 0 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; background: var(--el-color-primary); color: #fff; }
.a2ui-turn__tag--ai { background: var(--el-color-primary-light-3); }
.a2ui-turn__bubble { max-width: calc(100% - 42px); padding: 10px 13px; border-radius: 9px; background: var(--c-card, #fff); border: 1px solid var(--c-border-soft, #e8e8e8); font-size: 12.5px; line-height: 1.7; overflow: hidden; }
.a2ui-turn__q .a2ui-turn__bubble { background: var(--el-color-primary-light-9); border-color: var(--el-color-primary-light-8); }
.a2ui-turn__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 8px; font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-turn__followups { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--c-border-soft, #f0f0f0); font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-turn__receipt { display: flex; align-items: flex-start; gap: 6px; margin-top: 8px; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--c-border-soft, #f0f0f0); background: var(--c-fill-weak, #fafafa); font-size: 12px; line-height: 1.55; color: var(--c-text-2, #606266); }
.a2ui-turn__error { margin: 8px 0 0; color: var(--el-color-danger); font-size: 12px; }
.a2ui-turn__hint { margin-left: 8px; font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-turn__code-head { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--c-text-3, #909399); }
.a2ui-turn__code { max-height: 220px; white-space: pre-wrap; word-break: break-all; }
.a2ui-panel__jump { position: sticky; bottom: 8px; left: 50%; transform: translateX(-50%); z-index: 2; }
.a2ui-panel__composer { flex: 0 0 auto; padding: 12px 14px; border-top: 1px solid var(--c-border-soft, #f0f0f0); }
.a2ui-panel__composer-box { display: flex; align-items: flex-end; gap: 8px; }
.a2ui-panel__composer-box :deep(.el-textarea) { flex: 1; min-width: 0; }
.a2ui-panel__send { flex: 0 0 auto; }
.a2ui-panel__hint { display: flex; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: 10.5px; color: var(--c-text-3, #909399); }
@media (max-width: 900px) { .a2ui-panel__body { flex-direction: column; } .a2ui-panel__shell { height: 560px; } }
@media (max-width: 720px) {
  .a2ui-panel__head { flex-wrap: wrap; }
  .a2ui-panel__stream { padding: 12px; }
  .a2ui-turn__bubble { max-width: 100%; }
  .a2ui-panel__hint { flex-wrap: wrap; }
}
</style>
