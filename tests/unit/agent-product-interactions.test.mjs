/**
 * AI 产品级交互单测（零依赖）
 * ===============================================================
 * 钉死这轮「对外产品标配」的可验证部分：
 *   ① 消息级操作：赞踩切换/取消、会话元数据置顶/标签（localStorage 按 scope 隔离）；
 *   ② 停止生成：请求层把外部 signal 与超时叠加，取消不进请求体；
 *   ③ 场景预设：问句来自 catalog 字段，前端零业务问句，三种条目形状归一；
 *   ④ 命令面板：纯视图、命令由页面注入，快捷键与侧栏 Cmd+K 不冲突。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok } from './harness.mjs'
import {
  getFeedback, toggleFeedback, readAllFeedback,
} from '../../src/features/agent-ui/frontend/client/messageFeedback.js'
import {
  readAllMeta, getMeta, togglePin, setTags,
} from '../../src/features/agent-ui/frontend/client/sessionMetaClient.js'
import {
  normalizeScenarioItems, buildScenarioGroups,
} from '../../src/features/agent-ui/frontend/views/chat/scenarioPresets.js'
import { plainText } from '../../src/features/agent-ui/frontend/views/chat/messageText.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

/** 极简 localStorage 桩（每个用例前重置） */
function installStorage() {
  const store = new Map()
  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  }
  return store
}

export default [
  ['消息赞踩：切换 / 取消 / 按 scope 隔离', () => {
    installStorage()
    eq(getFeedback('agui', 'turn_1'), null, '初始应无反馈')
    eq(toggleFeedback('agui', 'turn_1', 'up'), 'up', '首次点赞应为 up')
    eq(getFeedback('agui', 'turn_1'), 'up', '点赞应落库')
    eq(toggleFeedback('agui', 'turn_1', 'up'), null, '再点同值应取消')
    eq(toggleFeedback('agui', 'turn_1', 'down'), 'down', '改踩应生效')
    eq(toggleFeedback('agui', 'turn_1', 'up'), 'up', '踩改赞应直接替换')
    eq(getFeedback('a2ui', 'turn_1'), null, '不同 scope 不应串反馈')
    deepEq(readAllFeedback('agui'), { turn_1: 'up' }, '整表读取应只含本 scope')
  }],

  ['会话元数据：置顶 / 标签 / 按 scope 隔离', () => {
    installStorage()
    eq(getMeta('agui', 'thr_1').pinned, false, '初始不应置顶')
    deepEq(getMeta('agui', 'thr_1').tags, [], '初始不应有标签')
    eq(togglePin('agui', 'thr_1'), true, '首次置顶应为 true')
    eq(togglePin('agui', 'thr_1'), false, '再点应取消置顶')
    togglePin('agui', 'thr_1')
    deepEq(setTags('agui', 'thr_1', [' 重要 ', '', '季度复盘']), ['重要', '季度复盘'], '标签应去空去空白')
    deepEq(getMeta('agui', 'thr_1'), { pinned: true, tags: ['重要', '季度复盘'] }, '置顶与标签应共存')
    eq(getMeta('a2ui', 'thr_1').pinned, false, '不同 scope 不应串元数据')
    eq(getMeta('agui', 'thr_2').pinned, false, '不同会话不应串元数据')
  }],

  ['场景预设：三种条目形状归一，空条目丢弃', () => {
    const items = normalizeScenarioItems([
      '看看渠道营收',
      { id: 'case-order', label: '点杯咖啡', question: '来一杯咖啡' },
      { id: 'wc-1', zh: '客服 · 签收', userText: '签收未收到怎么办' },
      null,
      { label: '无问句' },
    ])
    eq(items.length, 3, '应归一出 3 条')
    deepEq(items[0], { key: '看看渠道营收', label: '看看渠道营收', text: '看看渠道营收' })
    eq(items[1].text, '来一杯咖啡', 'question 应优先于 label')
    eq(items[2].label, '客服 · 签收', 'workCase 应用 zh 作短标题')
    eq(items[2].text, '签收未收到怎么办', 'workCase 应用 userText 作问句')
  }],

  ['场景分组：只按 catalog 字段派生，空组丢弃', () => {
    const groups = buildScenarioGroups(
      { caseEntries: [{ id: 'a', label: 'A', question: '问A' }], intentExamples: [], generalExamples: ['随便问'] },
      [
        { label: '业务场景', field: 'caseEntries' },
        { label: '分析能力', field: 'intentExamples' },
        { label: '日常问答', field: 'generalExamples' },
      ],
    )
    eq(groups.length, 2, '空分组应被丢弃')
    eq(groups[0].label, '业务场景')
    eq(groups[0].items[0].text, '问A')
    eq(groups[1].items[0].text, '随便问')
  }],

  ['答复文本归一：字符串 / 数组 / 对象', () => {
    eq(plainText('一段回答'), '一段回答')
    eq(plainText(['第一段', '第二段']), '第一段\n第二段')
    eq(plainText({ text: '结构化回答' }), '结构化回答')
    eq(plainText(null), '')
  }],

  ['请求层：外部取消信号与超时叠加，signal 不进请求体', () => {
    const client = read('src/features/agent-ui/frontend/client/turnClient.js')
    ok(/externalSignal\.addEventListener\('abort'/.test(client), '没有监听外部取消信号')
    ok(/post\(\{ \.\.\.body, output: 'turn' \}, signal\)/.test(client), 'ask 没有把 signal 透传给 post')
    ok(/const \{ signal, \.\.\.body \} = request/.test(client), 'signal 没有从请求体里剥离')
    ok(/error: cancelled \? '已停止生成'/.test(client), '取消与超时的错误文案没有区分')
  }],

  ['两端一致：都挂了消息操作 / 停止 / 场景 / 命令面板', () => {
    for (const name of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = read(`src/pages/${name}/ChatPanel.jsx`)
      for (const marker of ['MessageActions', 'ScenarioPresets', 'CommandPalette', 'onStop={stop}', 'readAllFeedback', 'useSessionMeta']) {
        ok(src.includes(marker), `${name} 缺少 ${marker}`)
      }
      ok(/status === 'stopped'/.test(src), `${name} 没有停止态展示`)
    }
    /* 视图层组件不越界 */
    for (const rel of [
      'src/features/agent-ui/frontend/views/chat/MessageActions.jsx',
      'src/features/agent-ui/frontend/views/chat/ScenarioPresets.jsx',
      'src/features/agent-ui/frontend/views/chat/CommandPalette.jsx',
    ]) {
      const src = read(rel)
      ok(!/frontend\/client|frontend\/hooks|\bfetch\s*\(/.test(src), `${rel} 越界访问 client / hooks / fetch`)
    }
  }],

  ['快捷键：命令面板与会话搜索不冲突', () => {
    const sidebar = read('src/features/agent-ui/frontend/views/ConversationSidebar.jsx')
    ok(/event\.key\.toLowerCase\(\) === 'k'/.test(sidebar), '侧栏 Cmd+K 搜索应保留')
    for (const name of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = read(`src/pages/${name}/ChatPanel.jsx`)
      ok(/event\.shiftKey && event\.key\.toLowerCase\(\) === 'k'/.test(src), `${name} 命令面板快捷键应与侧栏区分`)
    }
  }],
]
