/**
 * frontend/client/catalogAnswer.js · 通用回答规则执行器
 * ===============================================================
 * 前端学习注意点（未编号）：规则可以下发，判断不能复制
 * 现象：后端下发「关键词 → 回答」配置后，有人又按业务域写 if (question.includes('MCP'))。
 * 为什么危险：那等于在浏览器里留了第二份业务口径，后端改词库前端不会跟着变。
 * 判断标准：本文件只有 new RegExp(rule.pattern, rule.flags) 这一条通用匹配，
 *       没有任何业务词、业务文案、业务数字；命中结果原样交给调用方。
 * 真项目等价物：规则引擎的客户端解释器（配置来自服务端，执行器是通用代码）。
 * 关联守卫：agent-boundary.test.mjs「前端没有主题化回答关键词」。
 */

/**
 * 用服务端下发的规则创建一个回答解析器，签名与 ChatBot 的 answers 注入点一致。
 * @param {object} options
 * @param {Array<{pattern: string, flags?: string, answer: object}>} [options.rules] 规则表
 * @param {Array<object>} [options.steps] 统一的思考步骤
 * @returns {(question: string) => object|null} 解析器
 */
export function createCatalogAnswerResolver({ rules = [], steps = [] } = {}) {
  return function resolveCatalogAnswer(question = '') {
    const text = String(question || '')
    const rule = rules.find((item) => {
      if (!item || typeof item.pattern !== 'string') return false
      try {
        return new RegExp(item.pattern, item.flags || '').test(text)
      } catch {
        return false
      }
    })
    if (!rule?.answer) return null
    return steps.length ? { steps, ...rule.answer } : { ...rule.answer }
  }
}
