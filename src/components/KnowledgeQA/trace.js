/**
 * KnowledgeQA 运行步骤追踪器（console）
 * ===============================================================
 * 把「提问 → 服务端检索 → SSE 帧 → done 引用 → 落盘」按序号打到浏览器控制台，
 * 方便在不打断点调试的情况下看完整链路。
 *
 * 边界：
 *   · 只打步骤名 + 摘要（长度 / 条数 / 帧名），不打正文与引用原文；
 *   · 浏览器外（node 单测 / SSR）静默，不污染测试输出；
 *   · 浏览器里设 window.__KB_TRACE__ = false 可一键关闭；
 *   · 一轮问答共用一个 tracer，前端与 mock 后端打印序号连续。
 */

const PREFIX = '[kb-qa]'

/** 步骤名唯一表：文档与日志都引用这里，不在各处硬写代码 */
export const KB_TRACE_STEPS = Object.freeze({
  SUBMIT: '用户提问',
  ROTATE: '空闲分段：开启新会话',
  REQUEST: '启动流式请求',
  SERVER_MATCH: '服务端：检索脚本匹配',
  SERVER_FRAMES: '服务端：生成帧序列',
  SERVER_FIRST_CHUNK: '服务端：首字节 chunk',
  SERVER_LAST_CHUNK: '服务端：末字节 chunk',
  SERVER_END: '服务端：SSE 流结束',
  SERVER_ERROR_DEMO: '服务端：触发演示错误帧',
  FRAME: '收到帧',
  DONE: 'done 帧：引用到齐',
  FINISH: '回合完成',
  ABORT: '用户中止',
  FAIL: '回合失败',
  CACHE: '缓存落盘',
  STOP: '用户点击停止',
  NEW_CHAT: '新建会话',
})

/** node / SSR 无 window；浏览器可用 __KB_TRACE__ = false 关掉 */
function canTrace() {
  return typeof window !== 'undefined'
    && typeof console !== 'undefined'
    && window.__KB_TRACE__ !== false
}

/**
 * @param {string} [label] 日志标签，如 'round' / 'new'
 * @returns {(name: string, detail?: object) => void} 带自增序号的打印函数
 */
export function createTracer(label = 'round') {
  let n = 0
  return (name, detail) => {
    if (!canTrace()) return
    n += 1
    const head = `${PREFIX}/${label} ${String(n).padStart(2, '0')} ${name}`
    if (detail === undefined) console.log(head)
    else console.log(head, detail)
  }
}
