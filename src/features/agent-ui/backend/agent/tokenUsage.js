/**
 * tokenUsage.js · 让「普通提问」也有 token 用量（每轮波动、可复现）
 * ===============================================================
 * 背景：早先只有 case-sql 案例硬编码了 usage，普通提问走 intent / general 层，
 * buildTurn 编码出的 RUN_FINISHED 不带 usage —— 用户看到「普通提问没有 token 消耗」。
 * 补上后又发现用量是固定数（同问句永远 10/52），一眼假：真实 LLM 每轮生成的
 * token 长度与采样都不同。所以这里做**确定性扰动**：
 *   · 基准按服务端真实输入 / 答复长度估算（防伪造，不读客户端传值）；
 *   · 以服务端每轮分配的 runId 为盐做稳定 hash 偏移 —— 不同轮必变、同一轮重放一致；
 *   · 标 estimated=true，与案例的权威用量区分，界面如实标「估算」。
 *
 * 【挂起轮不猜】没有 RUN_FINISHED 的轮次（HITL 中断）不调用本函数，保持 null。
 * 【边界】纯函数、只属 backend；前端只渲染 answer.usage / 收尾帧 usage，不计算。
 */

/**
 * 确定性估算 token 数：中文按字、英文按 4 字符≈1 token。
 * 这是「基准」，实际每轮还会叠加 runId 盐的扰动。
 * @param {string} text 文本
 * @returns {number} 估算 token（至少 1）
 */
export function estimateTokens(text) {
  const s = String(text == null ? '' : text)
  const cjk = (s.match(/[\u3400-\u9fff]/g) || []).length
  const other = s.length - cjk
  return Math.max(1, cjk + Math.ceil(other / 4))
}

/**
 * 稳定 hash（FNV-1a 简化版）：同一串永远得同一数，不依赖 Math.random。
 * @param {string} s 输入串
 * @returns {number} 32 位无符号 hash
 */
export function stableHash(s) {
  let h = 2166136261
  const str = String(s == null ? '' : s)
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * 由 hash 派生一个对称扰动比例，落在 [-rate, +rate]。
 * @param {string} salt 盐（runId / threadId + runId）
 * @param {number} rate 最大偏移比例，如 0.18 表示 ±18%
 * @returns {number} 扰动比例（含小数）
 */
function jitter(salt, rate) {
  const h = stableHash(salt)
  const unit = (h % 1000) / 1000 // 0..0.999
  return (unit * 2 - 1) * rate
}

/**
 * 对一份权威 / 基准用量叠加每轮扰动（runId 为盐），让同一问句每轮都不同。
 * 权威用量也走这里 —— 真实 turn.finished 每次的 prompt/completion 本就不同。
 * @param {object} base 基准用量 { prompt, completion }
 * @param {string} salt 盐（每轮唯一的 runId）
 * @param {number} [rate] 扰动比例，默认 0.18
 * @returns {object} 扰动后的用量（保留原 estimated / partial 标记）
 */
export function varyUsage(base, salt, rate = 0.18) {
  const p = Number(base?.prompt) || 0
  const c = Number(base?.completion) || 0
  const jp = jitter(`${salt}|p`, rate)
  const jc = jitter(`${salt}|c`, rate)
  return {
    ...base,
    prompt: Math.max(1, Math.round(p * (1 + jp))),
    completion: Math.max(1, Math.round(c * (1 + jc))),
  }
}

/**
 * 由输入 + 服务端答复估算本轮用量，并以 runId 扰动。
 * @param {string} input 用户问句
 * @param {object|Array|string} answer 语义答复（取 text 字段拼正文）
 * @param {string} [salt] 每轮唯一盐（runId）；不给则为 0，同一输入结果稳定
 * @returns {{prompt:number, completion:number, partial:boolean, estimated:boolean}}
 */
export function estimateUsage(input, answer, salt = '') {
  const text = Array.isArray(answer?.text)
    ? answer.text.join('\n')
    : (typeof answer === 'string' ? answer : (answer?.text || ''))
  const base = {
    prompt: estimateTokens(input),
    completion: estimateTokens(text),
    partial: false,
    estimated: true,
  }
  return varyUsage(base, salt)
}
