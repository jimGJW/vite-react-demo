/**
 * useAgentWorkbench.js · 案例对话页共享状态（AG-UI / A2UI 共用）
 * ===============================================================
 * 对标 React 两个 ChatPanel 的公共部分：
 *   · 会话列表（本地存储版会话中心）：新建 / 切换 / 重命名 / 删除 / 历史记录；
 *   · 显示选项：处理过程 / 技术解释 / surface 标识，默认都关；
 *   · 开发者选项：回答来源、console 追踪开关、预置问题；
 *   · 滚动跟随：用户离开底部就停止跟随，显示「回到底部」；
 *   · 外部案例卡投递：{ id, text } 只消费一次。
 *
 * 会话数据形状与 React 会话中心接口一致：{ threadId, title, turnCount, history }。
 */
import { computed, nextTick, onMounted, ref, watch } from 'vue'

const KEY_PREFIX = 'vue-agent-workbench:'

/** 读取本地会话（SSR / 隐私模式下降级为空） */
function readSessions(scope) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return []
    const raw = window.localStorage.getItem(`${KEY_PREFIX}${scope}`)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/** 写回本地会话 */
function writeSessions(scope, sessions) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(`${KEY_PREFIX}${scope}`, JSON.stringify(sessions))
  } catch {
    /* 配额满 / 隐私模式：不阻断页面 */
  }
}

/**
 * @param {string} scope 'a2ui' | 'agui'
 * @param {object} [options]
 * @param {Function} [options.onSwitch] 切换会话时清空当前轮次的回调
 * @param {Function} [options.onAsk] 收到外部投递时的提问回调
 */
export function useAgentWorkbench(scope, options = {}) {
  const sessions = ref([])
  const threadId = ref('')
  const loading = ref(false)
  const historyOpen = ref(false)
  const historyData = ref(null)

  const showProcess = ref(false)
  const showExplanations = ref(false)
  const showSurface = ref(false)
  const source = ref('local')
  const traceFrontend = ref(false)
  const traceBackend = ref(false)
  const clientLog = ref([])
  const streamRef = ref(null)
  const atBottom = ref(true)
  const consumedRequest = ref(0)

  let seq = 0
  const nextId = (prefix) => `${prefix}_${Date.now()}_${++seq}`

  const currentTitle = computed(() => (
    sessions.value.find((s) => s.threadId === threadId.value)?.title || '对话式问答'
  ))

  /** 标记当前会话 dirty：保存标题与轮次数 */
  function markDirty(turnCount, history) {
    if (!threadId.value) return
    const idx = sessions.value.findIndex((s) => s.threadId === threadId.value)
    const title = history?.[0]?.question
      ? String(history[0].question).slice(0, 18)
      : (idx >= 0 ? sessions.value[idx].title : '新对话')
    const next = {
      threadId: threadId.value,
      title,
      turnCount: turnCount ?? 0,
      history: history || [],
      updatedAt: Date.now(),
    }
    if (idx >= 0) sessions.value.splice(idx, 1)
    sessions.value.unshift(next)
    writeSessions(scope, sessions.value)
  }

  /** 新建会话：后端下发 id → 这里本地生成并保证唯一 */
  function createSession() {
    threadId.value = nextId('thr')
    options.onSwitch?.()
    const next = {
      threadId: threadId.value, title: '新对话', turnCount: 0, history: [], updatedAt: Date.now(),
    }
    sessions.value.unshift(next)
    writeSessions(scope, sessions.value)
    return next
  }

  /** 切回历史会话：清空当前轮次，让调用方回填历史 */
  function selectSession(id) {
    const found = sessions.value.find((s) => s.threadId === id)
    if (!found) return null
    threadId.value = id
    options.onSwitch?.()
    return found
  }

  function renameSession(id, title) {
    const found = sessions.value.find((s) => s.threadId === id)
    if (!found) return false
    found.title = title
    writeSessions(scope, sessions.value)
    return true
  }

  function removeSession(id) {
    const idx = sessions.value.findIndex((s) => s.threadId === id)
    if (idx < 0) return false
    sessions.value.splice(idx, 1)
    writeSessions(scope, sessions.value)
    if (id === threadId.value) {
      threadId.value = ''
      options.onSwitch?.()
    }
    return true
  }

  function openHistory(id) {
    const found = sessions.value.find((s) => s.threadId === id)
    historyData.value = found || null
    historyOpen.value = true
  }

  function logAction(name, extra) {
    clientLog.value = [
      { id: nextId('log'), name, ...extra },
      ...clientLog.value,
    ].slice(0, 8)
    if (traceFrontend.value && typeof console !== 'undefined') {
      console.log('[AGENT-UI]', name, extra || '')
    }
  }

  function handleScroll() {
    const el = streamRef.value
    if (!el) return
    atBottom.value = el.scrollHeight - el.scrollTop - el.clientHeight < 120
  }

  function jumpToEnd() {
    const el = streamRef.value
    if (!el) return
    el.scrollTop = el.scrollHeight
    atBottom.value = true
  }

  async function followBottom() {
    await nextTick()
    if (atBottom.value) jumpToEnd()
  }

  /* 案例卡「在对话中提问」投递口：同一 id 只消费一次 */
  watch(() => options.chatRequest?.(), (req) => {
    if (!req || !req.id || req.id === consumedRequest.value) return
    consumedRequest.value = req.id
    options.onAsk?.(req.text)
  }, { immediate: true })

  onMounted(() => {
    sessions.value = readSessions(scope)
    if (!threadId.value) threadId.value = sessions.value[0]?.threadId || nextId('thr')
  })

  return {
    sessions, threadId, loading, currentTitle,
    historyOpen, historyData, openHistory,
    showProcess, showExplanations, showSurface,
    source, traceFrontend, traceBackend, clientLog, logAction,
    streamRef, atBottom, handleScroll, jumpToEnd, followBottom,
    createSession, selectSession, renameSession, removeSession, markDirty,
    nextId,
  }
}
