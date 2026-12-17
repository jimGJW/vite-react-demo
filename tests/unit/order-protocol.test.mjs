/**
 * 点餐三形态对照守卫（/agent-lab 点餐案例对照）
 * ===============================================================
 * 用户要求：同一份数据（点咖啡下单）用三种实现方式产出一样的效果，
 *        基础数据同源、前后端分层一致。这里把四件事钉成断言：
 *   1. 三形态（legacy / AG-UI 帧 / A2UI 消息）都从 ORDER_DRAFT_DATASET 一处派生，
 *      改数据集字段三栏同步变化，前端搜不到业务数字；
 *   2. 目录接口真的下发 orderProtocol；
 *   3. 三形态能被各自通用渲染器正确归约（AG-UI 出订单产物，A2UI 出可编辑表单 surface）；
 *   4. 前端对照组件不 import backend、不写咖啡关键词与价格数字（R4 边界）。
 * 零依赖，不需要起服务、不需要浏览器。
 */
import fs from 'node:fs'
import path from 'node:path'
import { eq, ok, length } from './harness.mjs'
import { ORDER_DRAFT_DATASET } from '../../src/features/agent-ui/backend/data/datasets.js'
import { ORDER_PROTOCOL } from '../../src/features/agent-ui/backend/data/aiContent/orderProtocol.js'
import { buildCatalogPayload } from '../../src/features/agent-ui/backend/data/catalog.js'
import { applyA2uiMessage, createSurfaceStore } from '../../src/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { applyAgUiEvent, createRunState } from '../../src/features/agent-ui/frontend/protocol/aguiEvents.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const D = ORDER_DRAFT_DATASET

const allText = (v) => JSON.stringify(v)

const cases = [
  ['三形态关键字段都来自 ORDER_DRAFT_DATASET 唯一真源', () => {
    const p = ORDER_PROTOCOL
    eq(p.dataset.item, D.item, 'dataset.item 没取真源')
    eq(p.legacy.payload.item, D.item, '老形式商品名没取真源')
    eq(p.legacy.payload.price, D.price, '老形式价格没取真源')
    eq(p.legacy.payload.size, D.size, '老形式杯型没取真源')

    /* AG-UI 帧：文本 + 产物都该带数据集里的商品 / 价格 / 单号 */
    const frames = allText(p.aguiFrames)
    ok(frames.includes(D.item), 'AG-UI 帧没带数据集商品名')
    ok(frames.includes(String(D.price)), 'AG-UI 帧没带数据集价格')
    ok(frames.includes(D.id), 'AG-UI 帧没带数据集单号')

    /* A2UI 消息：dataModel 里同样带数据集字段 */
    const msgs = allText(p.a2uiMessages)
    ok(msgs.includes(D.item), 'A2UI 消息没带数据集商品名')
    ok(msgs.includes(D.size), 'A2UI 消息没带数据集杯型')
    ok(msgs.includes(String(D.price)), 'A2UI 消息没带数据集价格')
  }],

  ['目录接口随 GET /api/catalog 下发 orderProtocol', () => {
    const payload = buildCatalogPayload()
    const lab = payload.catalogs['agent-lab']
    ok(Boolean(lab.orderProtocol), 'agent-lab 目录没下发 orderProtocol')
    eq(lab.orderProtocol.dataset.item, D.item, '下发的 dataset 与真源不一致')
    ok(Boolean(lab.frameworkProtocol), '原有 frameworkProtocol 不该被挤掉')
    length(lab.rules18, 18, '通用规则清单数量变了')
  }],

  ['AG-UI 形态能被通用归约器折叠出订单产物', () => {
    const state = ORDER_PROTOCOL.aguiFrames.reduce(
      (acc, f) => applyAgUiEvent(acc, f.event), createRunState(),
    )
    const art = state.custom.find((c) => c.name === 'artifact.render')?.value
    ok(Boolean(art), 'AG-UI 帧里没有 artifact.render 产物')
    eq(art.kind, 'table', '订单产物不是表格，前端产物渲染器接不住')
    ok(art.rows.some((r) => String(r.value).includes(D.item)), '订单表格没展示数据集商品')
    ok(art.rows.some((r) => r.value === `¥${D.price}`), '订单表格没展示数据集价格')
    ok(ORDER_PROTOCOL.aguiFrames.length > 0, 'AG-UI 帧表为空')
  }],

  ['A2UI 形态能被通用归约器折叠出可编辑点餐 surface', () => {
    const store = ORDER_PROTOCOL.a2uiMessages.reduce(
      (acc, m) => applyA2uiMessage(acc, m.msg), createSurfaceStore(),
    )
    const surface = Object.values(store.surfaces || store)[0]
    ok(Boolean(surface && surface.rendered), 'A2UI 没渲染出 surface')
    /* 消息三件套：建 surface → 骨架，数据模型单独下发（A1 / A2 规则）
       A2UI 1.0：建 surface 的消息是 createSurface（0.8 叫 beginRendering） */
    const first = ORDER_PROTOCOL.a2uiMessages[0]?.msg
    ok(Boolean(first?.createSurface), 'A2UI 第一条消息不是 createSurface')
    ok(Boolean(first?.version), 'A2UI 消息缺 version 声明')
    ok(Boolean(surface.dataModel?.order && surface.dataModel?.form), 'A2UI 数据模型缺 order / form')
  }],

  ['前端三栏组件守住边界：不 import backend、不写业务数字与关键词', () => {
    const file = path.join(ROOT, 'src/pages/AgentLab/components/OrderProtocolCompare.jsx')
    const src = fs.readFileSync(file, 'utf8')
    ok(!src.includes('/backend/'), '对照组件 import 了 backend')
    ok(!src.includes('@/features/agent-ui/backend'), '对照组件 import 了后端目录')
    ok(!src.includes(D.item), '对照组件硬编码了商品名')
    ok(!src.includes(String(D.price)), '对照组件硬编码了价格')
    ok(!src.includes('拿铁'), '对照组件硬编码了咖啡关键词')
    /* 通用机器必须出现，证明前端只认协议结构 */
    ok(src.includes('applyAgUiEvent'), 'AG-UI 通用归约器缺失')
    ok(src.includes('applyA2uiMessage'), 'A2UI 通用归约器缺失')
  }],
]

export default cases
