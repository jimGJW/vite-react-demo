/**
 * 【FE-01 · 前端学习注意点：只传意图，不传业务数据】
 * 现象：请求体里只放 input / scope / threadId / runId / surfaceId，
 *       没有 datasets、没有关键词表、也没有「我觉得该走哪个意图」。
 * 为什么：一旦前端把业务数据或路由判断塞进请求，服务端就不再是唯一决策方；
 *       换真 LLM、改口径、加权限校验时，还得同时改前端版本，且客户端可绕过。
 * 判断标准：请求体里出现任何一个业务数值或业务字段名，都说明分工漏了；
 *       前端允许的只有「用户说了什么」和「本轮会话标识」两类信息。
 * 真项目等价物：POST /api/agent/run 的 body；鉴权走 header，不进业务参数。
 * 关联守卫：agent-boundary.test.mjs「后端只信自己的数据集，前端伪造 datasets 改不了答案」。
 */

/**
 * frontend/client/turnClient.js · 答案接入层（浏览器侧唯一「问一句」的入口）
 * ===============================================================
 * 【真实产品里的对应物】
 *   POST /api/agent/run     —— 发一句话，拿回一份完整回合（答案 + AG-UI 帧表 + A2UI 消息）
 *   POST /api/agent/resume  —— HITL 人工确认后，拿回第二段续跑剧本
 *
 * 【这层替前端挡掉了什么】
 * 以前 useAgUiChat / A2uiDemo 的 ChatPanel 直接 import `buildTurn`、`matchAguiCase`、
 * `continueA2uiCase` 在浏览器里现场造答案 —— 关键词表、业务文案、案例脚本全被
 * 打进了前端 bundle。现在这些只在 backend/agent 里跑，前端只发请求、收 JSON。
 *
 * 页面拿到的仍然是 `{ answer, frames, messages, caseId }` 这种可直接播放的形状：
 * 协议契约（shared/encoder.js）不变，所以归约器、播放器、渲染组件一行都不用改。
 */
import { getMockFetch } from '@/features/agent-ui/shared/runtime.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'
import { isMockUrl } from './mockUrl.js'
import { resolveEndpoint } from './backendStatus.js'

/** 默认推理端点 */
export const TURN_ENDPOINT = 'mock://agent/run'

/** back-AI 真实推理端点路径（back-AI 在线时优先用它，离线回退 mock://） */
const REAL_TURN_PATH = '/agent/run'

/**
 * 创建答案客户端。
 * @param {object} [options]
 * @param {string} [options.url=TURN_ENDPOINT] 推理端点
 * @param {Function} [options.fetchImpl] 注入 fetch（mock / 单测）
 * @param {object} [options.headers] 额外请求头（鉴权放这里）
 * @param {number} [options.timeoutMs=15000] 超时
 * @returns {{ask: Function, resume: Function}} 客户端
 */
export function createTurnClient({ url = TURN_ENDPOINT, fetchImpl, headers = {}, timeoutMs = 15000 } = {}) {
  /**
   * 发一次请求（两个接口共用同一套错误翻译）。
   * @param {object} body 请求体
   * @param {AbortSignal} [externalSignal] 外部取消信号（「停止生成」按钮用；与超时信号叠加）
   * @returns {Promise<{ok: boolean, status: number, data: object|null, error: string|null, aborted?: boolean}>} 结果
   */
  async function post(body, externalSignal) {
    const base = { ok: false, status: 0, data: null, error: null }
    /* url 可以是函数：每次请求前解析一次（back-AI 在线走真端点，离线回退 mock://）。
       fetch 实现也按实际 url 再定：mock:// 用注入的模拟 fetch，真地址走原生 fetch。 */
    const targetUrl = typeof url === 'function' ? await url() : url
    const doFetch2 = isMockUrl(targetUrl)
      ? getMockFetch()
      : (fetchImpl || (typeof fetch === 'function' ? fetch : null))
    if (!doFetch2) return { ...base, error: '当前环境没有 fetch' }
    { const _t = traceLine('F', `③ [前端·组装请求体] POST ${targetUrl}（真实请求体如下，只含 input+会话标识，不含业务数据，FE-01）`, body); if (_t) console.log(..._t) }
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    let timedOut = false
    let cancelled = false
    /* 超时与「用户点停止」共用一个 controller：两个来源谁先到谁生效。
       外部 signal 只是转发 abort 动作，不进请求体（FE-01：请求体只含用户意图与会话标识）。 */
    const onExternalAbort = () => { cancelled = true; controller?.abort() }
    if (externalSignal) {
      if (externalSignal.aborted) onExternalAbort()
      else externalSignal.addEventListener('abort', onExternalAbort, { once: true })
    }
    const timer = controller ? setTimeout(() => { timedOut = true; controller.abort() }, timeoutMs) : null
    let res
    try {
      { const _t = traceLine('F', `③↘ [前端·真正发起 POST] await doFetch(${targetUrl}, { method:'POST', body:JSON } ) —— POST 调用的真正起点就在这里`); if (_t) console.log(..._t) }
      res = await doFetch2(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
        body: JSON.stringify(body),
        signal: controller?.signal,
      })
    } catch (err) {
      if (timer) clearTimeout(timer)
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort)
      const isAbort = err?.name === 'AbortError'
      return {
        ...base,
        aborted: cancelled || timedOut,
        error: cancelled ? '已停止生成' : isAbort ? `推理超时（${timeoutMs}ms）` : `推理请求失败：${err?.message || err}`,
      }
    }
    if (timer) clearTimeout(timer)
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort)
    if (timer) clearTimeout(timer)
    if (!res.ok) return { ...base, status: res.status, error: `推理接口 HTTP ${res.status}` }
    try {
      const data = await res.json()
      if (!data?.ok) return { ...base, status: res.status, error: '推理接口没有返回 ok' }
      { const _t = traceLine('F', '④ [前端·收到 fetch 返回数据] HTTP 200，已解析完整返回对象（下面就是这个接口的返回数据，可展开看 answer + messages）', data); if (_t) console.log(..._t) }
      return { ok: true, status: res.status, data, error: null }
    } catch (err) {
      return { ...base, status: res.status, error: `推理结果解析失败：${err?.message || err}` }
    }
  }

  return {
    /**
     * 问一句：服务端跑三层路由（案例 → 精准意图 → 基础应答）并编码两种协议。
     * @param {object} request { input, scope?, threadId, runId, surfaceId }
     * @returns {Promise<{ok, status, data, error}>} data 含 answer / frames / messages / caseId / layer
     */
    ask(request) {
      const { signal, ...body } = request || {}
      return post({ ...body, output: 'turn' }, signal)
    },
    /**
     * 交互落定：把「哪个动作、用户填的值」送回服务端，拿续跑回执。
     * context 只是界面上用户填的值（杯型 / 甜度 / 备注…），前端不做任何业务判断。
     * @param {object} request { caseId?, decision, scope?, threadId, runId, surfaceId, offset?, context? }
     * @returns {Promise<{ok, status, data, error}>} data 含 frames / messages / source / action
     */
    resume(request) {
      const { signal, ...body } = request || {}
      return post({ ...body, output: 'resume' }, signal)
    },
  }
}

/** 默认实例：back-AI 在线优先调真实端点，离线自动回退 mock://（fetch 实现按实际 url 再定） */
export function createDefaultTurnClient(options = {}) {
  return createTurnClient({
    url: () => resolveEndpoint(TURN_ENDPOINT, REAL_TURN_PATH),
    ...options,
  })
}
