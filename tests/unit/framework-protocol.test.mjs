/**
 * 协议对照守卫：同一份框架数据按三种形态下发，前端零业务代码
 * ===============================================================
 * 钉死用户要的「直观对照」不退化成空洞示例：
 *   1. 三形态（legacy / AG-UI / A2UI）都来自 FRAMEWORKS 一处，行数一致；
 *   2. AG-UI 帧表能被通用归约器折叠出表格产物；
 *   3. A2UI 消息能被通用归约器折叠出带列 / 行的 surface；
 *   4. 三张表还原出的数据逐字段相同（不是各写一份）；
 *   5. 前端对照视图不含框架业务字段、不 import backend（业务不漏回浏览器）。
 * 零依赖，不需要起服务。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok } from './harness.mjs'
import { FRAMEWORK_PROTOCOL } from '../../src/features/agent-ui/backend/data/aiContent/frameworkProtocol.js'
import { FRAMEWORKS } from '../../src/features/agent-ui/backend/data/aiContent/agentLabData.js'
import { applyAgUiEvent, createRunState } from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'
import {
  applyA2uiMessage, createSurfaceStore, pickSurface,
} from '../../src/features/agent-ui/frontend/protocol/a2uiMessages.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const VIEW = path.join(ROOT, 'src/pages/AgentLab/components/ProtocolCompare.jsx')

/** AG-UI 帧表 → 表格产物 */
function aguiArtifact() {
  const state = FRAMEWORK_PROTOCOL.aguiFrames.reduce(
    (acc, frame) => applyAgUiEvent(acc, frame.event), createRunState(),
  )
  return state.custom.find((c) => c.name === 'artifact.render')?.value || null
}

/** A2UI 消息 → surface */
function a2uiSurface() {
  return pickSurface(FRAMEWORK_PROTOCOL.a2uiMessages.reduce(
    (acc, item) => applyA2uiMessage(acc, item.msg), createSurfaceStore(),
  ))
}

/** 去掉块注释与整行注释，避免注释里的字段名造成误报 */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => (/^\s*\/\//.test(line) ? '' : line))
    .join('\n')
}

export default [
  ['三形态都来自 FRAMEWORKS 一处，行数与统计一致', () => {
    const p = FRAMEWORK_PROTOCOL
    const n = FRAMEWORKS.length
    ok(n >= 5, '框架数据太少，对照无意义')
    eq(p.legacy.payload.length, n, '老形式行数与真源不同步')
    eq(p.stats.frameworks, n, '统计里的框架数与真源不同步')
    eq(p.stats.aguiFrames, p.aguiFrames.length, 'AG-UI 帧数统计与实际不符')
    eq(p.stats.a2uiMessages, p.a2uiMessages.length, 'A2UI 消息数统计与实际不符')
    eq(p.stats.a2uiComponents, p.a2uiMessages.reduce((s, m) => s + (m.msg.surfaceUpdate?.components?.length || 0), 0), '组件数统计不符')
    for (const key of ['legacyBytes', 'aguiBytes', 'a2uiBytes']) ok(p.stats[key] > 0, `字节统计 ${key} 缺失`)
  }],

  ['AG-UI：通用归约器能折叠出表格产物', () => {
    const art = aguiArtifact()
    ok(art, '帧表里没有 artifact.render 产物')
    eq(art.kind, 'table', '产物类型应为 table')
    eq(art.rows.length, FRAMEWORKS.length, 'AG-UI 产物行数与真源不同步')
    eq(art.columns.length, 5, 'AG-UI 列定义应为 5 列')
  }],

  ['A2UI：通用归约器能折叠出带列 / 行的 surface', () => {
    const surface = a2uiSurface()
    ok(surface, '没有建出 surface')
    eq(surface.rendered, true, 'surface 未标记渲染')
    eq(Object.keys(surface.components).length, 3, '组件树应为 root + title + table')
    eq(surface.components.table.type, 'DataTable', '表格节点应使用 DataTable 原语')
    eq(surface.dataModel.fw.rows.length, FRAMEWORKS.length, 'A2UI 行数与真源不同步')
    eq(surface.dataModel.fw.columns.length, 5, 'A2UI 列定义应为 5 列')
  }],

  ['三张表还原出的数据逐字段相同（同一份数据的三种讲法）', () => {
    const legacy = FRAMEWORK_PROTOCOL.legacy.payload
    const art = aguiArtifact()
    const data = a2uiSurface().dataModel.fw
    eq(legacy.length, art.rows.length, '老形式与 AG-UI 行数不同')
    eq(art.rows.length, data.rows.length, 'AG-UI 与 A2UI 行数不同')
    for (let i = 0; i < art.rows.length; i += 1) {
      eq(legacy[i]['框架'], art.rows[i].name, `第 ${i} 行框架名三形态不一致`)
      eq(legacy[i]['框架'], data.rows[i].name, `第 ${i} 行 A2UI 框架名不一致`)
      eq(legacy[i]['核心亮点'], art.rows[i].highlight, `第 ${i} 行亮点三形态不一致`)
      eq(legacy[i]['适用场景'], data.rows[i].scene, `第 ${i} 行场景 A2UI 不一致`)
    }
    deepEq(art.columns.map((c) => c.key), data.columns.map((c) => c.key), '两种协议的列键不同')
  }],

  ['前端对照视图：业务字段只锁在 LegacyTable 反例里，协议两栏零业务', () => {
    const src = stripComments(fs.readFileSync(VIEW, 'utf8'))
    ok(!/from\s+['"][^'"]*backend\//.test(src), '对照视图 import 了 backend')

    /* 老形式栏需要故意写死业务列来展示耦合点 —— 但必须集中在 LegacyTable 一处。
       把它整段剔除后，剩余代码（协议两栏）不许出现任何业务字段。 */
    const legacyStart = src.indexOf('function LegacyTable(')
    const protocolPart = src.slice(0, legacyStart) + src.slice(src.indexOf('/', legacyStart))
    ok(legacyStart > 0, '缺少 LegacyTable 反例函数')
    /* 只认「作为字符串字面量出现在列定义里」这种真耦合；说明性中文文案不算业务数据 */
    for (const word of ['框架', '定位', '核心亮点', '适用场景']) {
      const inLegacy = new RegExp(`(?:dataIndex|key|title):\\s*'${word}'`).test(src)
      ok(inLegacy, `业务列「${word}」应集中在 LegacyTable 反例的列定义里`)
      ok(!new RegExp(`(?:dataIndex|key|title):\\s*'${word}'`).test(protocolPart), `协议栏漏了业务列定义「${word}」`)
    }
    for (const brand of ['LangGraph', 'CrewAI', 'Dify']) {
      ok(!src.includes(brand), `对照视图写死了框架品牌「${brand}」`)
    }
    /* 通用能力齐全：两种归约器 + 两个通用渲染器 */
    for (const symbol of ['applyAgUiEvent', 'applyA2uiMessage', 'A2uiSurface', 'ArtifactView']) {
      ok(src.includes(symbol), `对照视图缺少通用能力 ${symbol}`)
    }
  }],

  ['目录接口真的下发 frameworkProtocol（不是页面本地拼的）', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/pages/AgentLab/index.jsx'), 'utf8')
    ok(/useCatalog\(\s*['"]agent-lab['"]\s*\)/.test(src), 'AgentLab 没调 agent-lab 目录')
    ok(/catalog\.frameworkProtocol/.test(src), '页面没读目录下发的 frameworkProtocol')
    /* 协议产物经 aiContent/index.js 挂到 agent-lab scope */
    const idx = fs.readFileSync(path.join(ROOT, 'src/features/agent-ui/backend/data/aiContent/index.js'), 'utf8')
    ok(/frameworkProtocol:\s*FRAMEWORK_PROTOCOL/.test(idx), '协议产物没挂到 agent-lab 目录')
  }],
]
