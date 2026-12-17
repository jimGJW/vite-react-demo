/**
 * 登录回跳守卫：未登录点报告深链 → 登录后必须回到同一份报告。
 * 过去登录页只读 state.from.pathname，?doc= 被丢掉，
 * 表现为「AI 开发文档中心里的具体报告都打不开」。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok } from './harness.mjs'
import { getRedirectHint, getRedirectTarget } from '../../src/pages/Login/redirectTarget.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const CASES = []

CASES.push(['回跳保留查询参数（文档中心报告深链）', () => {
  const from = { pathname: '/ai-guide', search: '?doc=report-cases', hash: '' }
  eq(getRedirectTarget(from), '/ai-guide?doc=report-cases', '报告深链查询参数丢失')
  eq(getRedirectHint(from), '/ai-guide', '提示文案应只显示 pathname')
}])

CASES.push(['回跳保留 hash 与复杂查询', () => {
  const from = { pathname: '/legacy/intro', search: '?domain=a&tab=b', hash: '#facts' }
  eq(getRedirectTarget(from), '/legacy/intro?domain=a&tab=b#facts', 'hash 或查询丢失')
}])

CASES.push(['空值与字符串来源兜底', () => {
  eq(getRedirectTarget(null), '/', '无来源应回首页')
  eq(getRedirectTarget({ pathname: '' }), '/', '空 pathname 应回首页')
  eq(getRedirectTarget('/dashboard?tab=1'), '/dashboard?tab=1', '字符串来源应原样返回')
  eq(getRedirectHint(null), '', '空来源不应显示提示')
}])

CASES.push(['登录页确实使用完整回跳函数', () => {
  const code = fs.readFileSync(path.join(ROOT, 'src/pages/Login/index.jsx'), 'utf8')
  ok(code.includes('getRedirectTarget(fromState)'), '登录页没有用完整地址还原回跳')
  ok(!code.includes('from?.pathname ||'), '登录页仍在只取 pathname，查询参数会丢失')
}])

export default CASES
