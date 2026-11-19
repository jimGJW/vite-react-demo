/**
 * backend/data/aiContent/index.js · 六处 AI 页面统一内容装配点
 * ===============================================================
 * 所有 AI 相关页面（AgentLab / KbQaLab / ChatBot / AI 指南 / AG-UI / A2UI）
 * 的「内容」都从 GET /api/catalog 下发：
 *   · AG-UI / A2UI 的 chips / 案例 / 场景 → data/catalog.js 原有两份目录
 *   · 其余四页 + 乐享知识库 → 本文件按 scope 装配
 *
 * 真项目里这里就是 CMS / 配置中心的查询层；页面不直接 import 本目录任何文件。
 * 关联守卫：tests/unit/agent-boundary.test.mjs「六处 AI 页面统一走目录接口」。
 */
import {
  CATS as AGENT_CATS,
  KNOWLEDGE as AGENT_KNOWLEDGE,
  FRAMEWORKS as AGENT_FRAMEWORKS,
  PROMPTS as AGENT_PROMPTS,
  STREAM_TEXT as AGENT_STREAM_TEXT,
  STREAM_MATRIX as AGENT_STREAM_MATRIX,
  STREAM_CHANNELS as AGENT_STREAM_CHANNELS,
} from './agentLabData.js'
import { ANSWER_RULES, ANSWER_STEPS } from './agentAnswerRules.js'
import { LAB_CASE_ENTRIES } from './labCaseRules.js'
import {
  CATS as KB_CATS,
  KNOWLEDGE as KB_KNOWLEDGE,
  FRAMES as KB_FRAMES,
  PORT_MAP as KB_PORT_MAP,
  PROPS as KB_PROPS,
  USAGE_SNIPPET as KB_USAGE_SNIPPET,
  PLAYGROUND_PRESETS as KB_PRESETS,
} from './kbQaData.js'
import { KB_DOCS, KB_SCRIPTS } from './kbMockContent.js'
import { USAGE as CHATBOT_USAGE, PROTOCOL as CHATBOT_PROTOCOL } from './chatBotContent.js'
import { AI_GUIDE_CATALOG } from './aiGuide.js'
import { LEXIANG_DOCS } from './lexiang.js'
import { FRAMEWORK_PROTOCOL } from './frameworkProtocol.js'
import { ORDER_PROTOCOL } from './orderProtocol.js'
import { RULES18 } from './agentRules18.js'
import { BACKEND_PATTERNS_CATALOG } from './backendPatternsData.js'

/** AgentLab：知识点 / 框架 / 提示词 / 流式演示参数 / 主题化回答规则 */
export const AGENT_LAB_CATALOG = Object.freeze({
  scope: 'agent-lab',
  cats: AGENT_CATS,
  knowledge: AGENT_KNOWLEDGE,
  frameworks: AGENT_FRAMEWORKS,
  prompts: AGENT_PROMPTS,
  streamText: AGENT_STREAM_TEXT,
  streamMatrix: AGENT_STREAM_MATRIX,
  streamChannels: AGENT_STREAM_CHANNELS,
  answerRules: ANSWER_RULES,
  answerSteps: ANSWER_STEPS,
  /* 业务案例快捷入口：question/label 由后端下发，前端只渲染可点击 chip */
  caseEntries: LAB_CASE_ENTRIES,
  /* 对照实现：同一份框架数据按老形式 / AG-UI / A2UI 三种协议下发 */
  frameworkProtocol: FRAMEWORK_PROTOCOL,
  /* 对照实现：同一份点咖啡下单数据按老形式 / AG-UI / A2UI 三种协议下发 */
  orderProtocol: ORDER_PROTOCOL,
  /* 通用规则清单：18 条硬规则 + 演示入口映射，前端只渲染不解释 */
  rules18: RULES18,
})

/** KbQaLab：知识点 / 帧协议 / 移植对照 / 组件 props / 引用实验预设 / 知识库文档与脚本 */
export const KB_QA_CATALOG = Object.freeze({
  scope: 'kb-qa',
  cats: KB_CATS,
  knowledge: KB_KNOWLEDGE,
  frames: KB_FRAMES,
  portMap: KB_PORT_MAP,
  props: KB_PROPS,
  usageSnippet: KB_USAGE_SNIPPET,
  playgroundPresets: KB_PRESETS,
  docs: KB_DOCS,
  scripts: KB_SCRIPTS,
})

/** ChatBot 演示：右侧两段展示用文本（真实接入示例 / 帧协议说明） */
export const CHATBOT_CATALOG = Object.freeze({
  scope: 'chatbot',
  usage: CHATBOT_USAGE,
  protocol: CHATBOT_PROTOCOL,
})

/** 六处 AI 内容页 + 实现模式对照页共用的目录片段，挂到 GET /api/catalog 的 catalogs 字段 */
export const AI_CONTENT_CATALOGS = Object.freeze({
  'agent-lab': AGENT_LAB_CATALOG,
  'kb-qa': KB_QA_CATALOG,
  chatbot: CHATBOT_CATALOG,
  'ai-guide': AI_GUIDE_CATALOG,
  lexiang: Object.freeze({ scope: 'lexiang', docs: LEXIANG_DOCS }),
  'backend-patterns': BACKEND_PATTERNS_CATALOG,
})

export default AI_CONTENT_CATALOGS
