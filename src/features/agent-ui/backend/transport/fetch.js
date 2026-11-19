/**
 * 【BE-08 · 后端学习注意点：取消连接要 error，不能 close】
 * 现象：模拟断流 / 超时用 controller.error(new DOMException(..., 'AbortError'))，
 *       不用 controller.close()；取消后还要让 wire 标成 none。
 * 为什么：close() 表示「正常读完」，上层会把半截响应当成完整结果继续渲染，
 *       界面不报错但数据缺一半；只有错误才能让 fetch 的 promise reject。
 * 判断标准：任何「中途停止」的路径都必须产生 AbortError，
 *       且不留 [DONE]、不发 RUN_FINISHED。
 * 真项目等价物：AbortController / ReadableStream.cancel / 网关 504。
 * 关联守卫：agent-client.test.mjs 的超时与取消用例、agent-mock.test.mjs 的 drop 档位。
 */

/**
 * mock/fetch.js · 把响应计划变成真实的 Response（这是「模拟后端」的最后一公里）
 * =====================================================================
 * 关键决定：**不返回假对象，而是构造真的 Response + 真的 ReadableStream**。
 * 于是浏览器里跑起来和真网络一模一样：
 *   · `res.body.getReader()` 逐块 read，分片边界是真的；
 *   · `res.headers.get('content-type')` 大小写不敏感、可以缺省；
 *   · 流是异步 push 的，首字节延迟、块间间隔、中途关闭都能模拟；
 *   · 取消是 AbortError（不是优雅关闭）—— 这点写错，超时永远报不出来。
 *
 * 用法（agentClient 完全不知道自己在跟 mock 说话）：
 *   const client = createAgentClient({ url: 'mock://auto', fetchImpl: createMockFetch() })
 *
 * 换真后端只删掉 fetchImpl 这一行。
 */
import { resolveMockSpec } from './server.js'
import { traceLine } from '@/features/agent-ui/shared/trace.js'

/**
 * 解析请求体（agentClient 发的是 JSON 字符串）。
 * @param {BodyInit|null} body 请求体
 * @returns {object} 解析结果（失败给空对象，别让 mock 自己崩）
 */
function parseBody(body) {
  if (!body) return {}
  if (typeof body === 'object') return body
  try {
    return JSON.parse(String(body))
  } catch {
    return {}
  }
}

/** 简单的等待（不依赖 DOM，浏览器 / Node 都能跑） */
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms) })

/** 造一个 AbortError（和真 fetch 被取消时一致） */
function abortError() {
  return new DOMException('The operation was aborted.', 'AbortError')
}

/**
 * 创建一个「像真后端一样」的 fetch 实现。
 *
 * @param {object} [options]
 * @param {number} [options.speed=1] 播放倍速：2 = 快一倍，0.5 = 慢一倍（演示加载态用）
 * @param {number} [options.ttfbScale=1] 首字节延迟缩放（只想调慢流、不改延迟时用它）
 * @param {boolean} [options.record=false] 是否记录每次请求（调试 / 单测断言用）
 * @returns {Function & {log: Array}} fetch 实现，附带 `.log` 请求记录
 */
export function createMockFetch({ speed = 1, ttfbScale = 1, record = false } = {}) {
  const log = []
  const pace = Math.max(0.05, speed)
  const wait = (ms) => sleep(Math.max(0, ms) / pace)

  const mockFetch = async function mockFetch(url, init = {}) {
    const body = parseBody(init.body)
    { const _t = traceLine('X', `④ [后端·收到 fetch 请求] ${init.method || 'GET'} ${url}`, {
      input: body.input,
      output: body.output,
      caseId: body.caseId,
      decision: body.decision,
    }); if (_t) console.log(..._t) }
    const spec = resolveMockSpec(String(url), body)
    const payloadText = spec.chunks.map((c) => c.text).join('')
    { const _t = traceLine('X', `   ④↩ [后端·返回 Response] status=${spec.status} 协议=${spec.headers?.['X-Agent-Protocol']} 字节=${payloadText.length}（这是接口实际吐出的字节，下面给前 800 字预览）`, {
      status: spec.status,
      protocol: spec.headers?.['X-Agent-Protocol'],
      byteLength: payloadText.length,
      payloadPreview: payloadText.slice(0, 800),
    }); if (_t) console.log(..._t) }
    if (record) {
      log.push({
        url: String(url),
        body,
        status: spec.status,
        wire: spec.headers?.['X-Agent-Protocol'] || null,
        chunks: spec.chunks.length,
      })
    }

    /* 挂死：连接建立了，但一个字节都不给 —— 验证前端超时 / 取消 */
    if (spec.hang) {
      const stream = new ReadableStream({
        start(controller) {
          const onAbort = () => {
            try { controller.error(abortError()) } catch { /* 已关闭 */ }
          }
          if (init.signal) {
            if (init.signal.aborted) onAbort()
            else init.signal.addEventListener('abort', onAbort, { once: true })
          }
        },
      })
      return new Response(stream, { status: spec.status, headers: spec.headers })
    }

    /* 200 但没有 body：网关吞流的典型表现 */
    if (spec.noBody) {
      return new Response(null, { status: spec.status, headers: spec.headers })
    }

    const encoder = new TextEncoder()
    let cancelled = false

    const stream = new ReadableStream({
      async start(controller) {
        const onAbort = () => { cancelled = true }
        if (init.signal) {
          if (init.signal.aborted) cancelled = true
          else init.signal.addEventListener('abort', onAbort, { once: true })
        }

        try {
          if (spec.ttfb > 0) await wait(spec.ttfb * ttfbScale)
          for (const chunk of spec.chunks) {
            if (cancelled) break
            controller.enqueue(encoder.encode(chunk.text))
            if (chunk.delay > 0) await wait(chunk.delay)
          }
        } catch {
          /* 下游取消时 enqueue 会抛：静默收尾，别变成 unhandled rejection */
        } finally {
          if (init.signal) init.signal.removeEventListener('abort', onAbort)
          if (cancelled) {
            /* 与真 fetch 一致：取消是「异常结束」，不是「优雅关闭」 */
            try { controller.error(abortError()) } catch { /* 已关闭 */ }
          } else {
            try { controller.close() } catch { /* 已关闭 */ }
          }
        }
      },
    })

    return new Response(stream, { status: spec.status, headers: spec.headers })
  }

  mockFetch.log = log
  return mockFetch
}

/**
 * 起一个「假网关」：把真实 URL 也映射到 mock。
 * 用于「代码里 url 写着 /api/agent，但今天没有后端」的场景 ——
 * 不用改业务代码，只把 fetch 换掉。
 *
 * @param {object} [options] 透传给 createMockFetch
 * @param {string} [options.defaultEndpoint='mock://auto'] 所有请求都打到这个端点
 * @returns {Function} fetch 实现
 */
export function createGatewayMockFetch({ defaultEndpoint = 'mock://auto', ...options } = {}) {
  const inner = createMockFetch(options)
  return async function gatewayFetch(url, init) {
    const raw = String(url || '')
    const target = raw.startsWith('mock://') || raw.includes('/mock/')
      ? raw
      : `${defaultEndpoint}${raw.includes('?') ? raw.slice(raw.indexOf('?')) : ''}`
    return inner(target, init)
  }
}
