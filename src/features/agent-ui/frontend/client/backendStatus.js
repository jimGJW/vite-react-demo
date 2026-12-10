/**
 * backendStatus.js · back-AI 真后端探测与端点解析（前端唯一真源）
 * ===============================================================
 * 【它解决什么】
 * back-AI（FastAPI, :8100，经 vite 代理 /api/back-ai）是 vite-react-demo 之外的真实后端。
 * 约定：back-AI 在跑 → 优先调它；没在跑 → 沿用项目内 mock://（本地数据）。
 * 探测结果缓存 10 秒：避免每轮问答都发一次探测；后端刚下线时最迟 10 秒后自动回退。
 *
 * 【整条链路必须同源（11/25 补）】
 * 一段对话要过**三个**请求：申请会话（发 threadId）、推理（记这一轮）、拉历史（列会话）。
 * 这三个必须落在**同一个后端** —— 因为 threadId 是它们的唯一关联键：
 *
 *   session  → back-AI 发了 thr_abc
 *   run      → back-AI 认识 thr_abc，把这一轮记进 back-AI 的会话表
 *   sessions → back-AI 没这个端点（404）→ 前端降级到项目内 mock
 *              → mock 的会话表里根本没有 thr_abc → **历史里没有记录**
 *
 * 之前每个请求各自探测、各自降级，于是「申请」与「记录」分属两个后端，
 * 历史列表永远是空的 —— 症状是「新建以后，历史里面没有记录」。
 *
 * 所以这里改成**按链路整体决策**：先探测真后端**是否具备会话中心能力**
 * （能不能列出会话），具备则整条链路走真后端，不具备则整条链路走项目内 mock。
 * 一条链路只用一个后端，threadId 的发放方与记录方必然是同一个。
 *
 * 【为什么探测「能不能列会话」而不是「health 是否 200」】
 * health 只说明服务活着，不说明它实现了会话中心。
 * back-AI 目前只实现了 session 与 run，没实现 sessions 列表 ——
 * 那种情况下让链路走真后端，历史列表必然查不到。
 * 探测列表端点才能判断「这个后端能不能当会话中心」。
 */

/** back-AI 服务基址（vite 代理：/api/back-ai → http://localhost:8100，rewrite 去掉前缀） */
export const BACKEND_BASE = '/api/back-ai'

/** back-AI 提供的真实端点路径（拼在 BACKEND_BASE 后） */
export const REAL_PATHS = Object.freeze({
  run: '/agent/run',
  session: '/agent/session',
  sessions: '/agent/sessions',
  chat: '/agent/chat',
  health: '/health',
  /* 端点清单：探测「后端有哪些能力」用（它不会 404，能安全地问） */
  catalog: '/catalog',
})

const PROBE_TTL = 10_000

/**
 * 探测超时（12/08 从 1500ms 提到 6000ms）。
 *
 * 【为什么不能太短】
 * 后端刚重启时第一次请求要热 SQLite 连接、加载 1.2 万会话索引，
 * 实测经 Vite 代理的会话列表要 **1.675s** —— 旧值 1.5s 会把它 abort，
 * 浏览器 Network 里表现为请求 `(canceled)`，探测误判「后端不可用」，
 * 整条链路降级到 mock，历史列表自然还是空的。
 * 热状态只要 180ms，但探测必须给冷启动留余量：
 * 6s 仍远小于业务请求的 8s 超时，不会让页面长时间卡住。
 */
const PROBE_TIMEOUT_MS = 6_000

let probePromise = null
let lastProbeAt = 0
let lastResult = false
/* 会话中心能力的探测缓存（与上面同一套 TTL） */
let probeCenterPromise = null
let lastCenterAt = 0
let lastCenterResult = false

/**
 * 探测 back-AI 是否在线（带 PROBE_TIMEOUT_MS 超时；结果缓存 10s）。
 * @param {boolean} [force=false] 强制重新探测
 * @returns {Promise<boolean>}
 */
export async function probeBackend(force = false) {
  const now = Date.now()
  if (!force && now - lastProbeAt < PROBE_TTL) return lastResult
  if (!force && probePromise) return probePromise

  probePromise = (async () => {
    try {
      const controller = typeof AbortController === 'function' ? new AbortController() : null
      const timer = controller ? setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS) : null
      const res = await fetch(BACKEND_BASE + REAL_PATHS.health, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller?.signal,
      })
      if (timer) clearTimeout(timer)
      lastResult = res.ok
    } catch {
      lastResult = false
    }
    lastProbeAt = Date.now()
    return lastResult
  })()

  try {
    return await probePromise
  } finally {
    probePromise = null
  }
}

/**
 * 探测真实后端**能否当会话中心**（能不能列出历史会话）。
 *
 * 【为什么要先查清单，而不是直接打那个端点】（11/25 补）
 * 直接 POST 过去问「你能不能列会话」，在本仓库当前对接的 back-AI 上
 * 会得到 **404** —— 因为它确实没实现会话中心。
 * 那个 404 每 10 秒出现一次（探测缓存周期），在浏览器 Network 面板里
 * 看起来像「页面在报 404 错误」，其实是探测本身问出来的。
 *
 * 所以改成**两步**：
 *   ① 先 GET 它的端点清单（catalog），看清单里有没有会话中心相关的端点；
 *      没有 → 直接判定「不能」，**一个 404 都不产生**；
 *   ② 清单里有 → 再打一次真实的列表请求确认（清单可能过期，实测为准）。
 *
 * 判据是「列会话这个动作能不能成功」，而不是「有没有这个路由」——
 * 有的后端把会话列表挂在别的路径上，但只要能列出来，本链路就能用。
 *
 * @param {boolean} [force=false] 强制重新探测
 * @returns {Promise<boolean>} true = 真后端可以当会话中心
 */
export async function probeSessionCenter(force = false) {
  const now = Date.now()
  if (!force && now - lastCenterAt < PROBE_TTL) return lastCenterResult
  /* 并发去重：AG-UI / A2UI 两个面板可能同时挂载，别让它们各打一遍探测 */
  if (!force && probeCenterPromise) return probeCenterPromise

  probeCenterPromise = (async () => {
    lastCenterResult = await detectSessionCenter()
    lastCenterAt = Date.now()
    return lastCenterResult
  })()

  try {
    return await probeCenterPromise
  } finally {
    probeCenterPromise = null
  }
}

/**
 * 真正去判断一个后端能不能当会话中心。
 * @returns {Promise<boolean>} 是否可用
 */
async function detectSessionCenter() {
  /* ① 先看端点清单：清单里都没有就别去问了（省掉一个 404） */
  try {
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS) : null
    const res = await fetch(BACKEND_BASE + REAL_PATHS.catalog, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller?.signal,
    })
    if (timer) clearTimeout(timer)
    if (res.ok) {
      const data = await res.json().catch(() => null)
      const list = Array.isArray(data?.endpoints) ? data.endpoints : []
      const declared = list.some((e) => /session/i.test(String(e?.url || '')))
      if (!declared) return false
    }
  } catch {
    /* 清单拿不到就往下走：真打一次列表端点确认 */
  }

  /* ② 清单说有 → 实测确认（清单可能过期） */
  let timer = null
  try {
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    timer = controller ? setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS) : null
    const res = await fetch(BACKEND_BASE + REAL_PATHS.sessions, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      /* limit=1：探测只需确认「能列出来」，不必拉全量（1.2 万会话拉全量要 0.5s） */
      body: JSON.stringify({ action: 'list', scope: 'agui', limit: 1 }),
      signal: controller?.signal,
    })
    if (timer) clearTimeout(timer)
    timer = null
    if (!res.ok) return false
    /* 结构也要对：得真的返回会话数组，而不是随便一个 200 */
    const data = await res.json().catch(() => null)
    return Array.isArray(data?.sessions)
  } catch {
    return false
  } finally {
    /* 超时/异常路径也要清掉 timer，否则探测失败后还会有一次迟到的 abort */
    if (timer) clearTimeout(timer)
  }
}

/**
 * 解析整条会话链路该用哪个后端。
 *
 * 【这是本页最重要的一条规则】
 * 申请会话 / 推理 / 列历史 —— 三者要么全在真后端，要么全在项目内 mock。
 * 绝不能出现「一半真一半假」：threadId 由 A 发、这一轮记进 B、历史从 C 读，
 * 三张表按 threadId 对不上，历史列表就永远是空的。
 *
 * @param {boolean} [force=false] 强制重新探测
 * @returns {Promise<boolean>} true = 整条链路走真后端
 */
export async function probeAgentChain(force = false) {
  const up = await probeBackend(force)
  if (!up) return false
  /* 真后端在线，但它能不能列出会话？不能的话它就不是一个合格的会话中心 */
  return probeSessionCenter(force)
}

/**
 * 解析一次请求该用的端点：整条链路同源 → 要么都真，要么都 mock。
 *
 * @param {string} mockUrl 项目内 mock 端点（fallback）
 * @param {string} realPath back-AI 真实路径（REAL_PATHS 之一）
 * @returns {Promise<string>} 实际请求地址
 */
export async function resolveEndpoint(mockUrl, realPath) {
  const useReal = await probeAgentChain()
  return useReal ? BACKEND_BASE + realPath : mockUrl
}
