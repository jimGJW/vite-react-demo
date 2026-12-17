/**
 * backend/data/aiContent/orderProtocol.js · 点咖啡下单：同一份数据的三种下发形态（对照实现）
 * ===============================================================
 * 【后端学习注意点 · BE-01 业务数值唯一真源 / R4 前端零业务】
 * 现象：同一个「点燕麦拿铁」场景，用户希望看到三种实现方式的差别 ——
 *   ① legacy  老形式：后端给 { contentType:'order', payload }，前端 switch 决定画什么卡片；
 *   ② AG-UI   事件帧：语义答案经 shared/encoder 编成事件帧，前端通用归约 + 产物渲染；
 *   ③ A2UI    界面消息：同一答案编成声明式组件树，前端通用归约 + 白名单 surface 渲染。
 * 三者的商品名 / 杯型 / 甜度 / 价格 / 取餐时间**全部来自 ORDER_DRAFT_DATASET 一处**，
 * 本文件不写任何第二份数字、不写 JSX、不 import 前端目录。
 *
 * 为什么：效果要「一样」（同一杯咖啡），实现要「不一样」（三种协议形态），
 *        基础数据要「一样」（同一真源），前后端分层要「一样」（内容全在后端，前端只渲染）。
 * 判断标准：改 ORDER_DRAFT_DATASET 的 price，三栏界面同步变化；前端搜不到 38 / 燕麦拿铁。
 * 真项目等价物：一次下单服务的返回，经 API Gateway 编成不同 wire format 给不同客户端。
 */
import { ORDER_DRAFT_DATASET } from '../datasets.js'
import { toAguiFrames, toA2uiMessages } from '@/features/agent-ui/shared/encoder.js'

const D = ORDER_DRAFT_DATASET

/* ---------------------------------------------------------------- 唯一数据源派生的展示文案 */
/* 所有面向用户的字串都从数据集字段拼出来，这里只做「拼装」，不引入新业务事实 */

const zh = (s) => String(s)
const orderTitle = zh(`下单 · ${D.item}`)
const orderSub = zh(`${D.id} · ${D.cup} · 预计 ${D.etaMinutes} 分钟取餐`)
const desc = zh(`${D.size} · ${D.sweetness} · 现磨热饮，下单后才开始制作`)
const priceText = zh(`¥${D.price} · ${D.etaMinutes} 分钟后可取`)

/* ---------------------------------------------------------------- 形态一：老形式 answer */

/** 后端给 contentType + payload，前端 AnswerWidget switch 到一张「订单卡」组件。
 *  这张卡片是老形式耦合点：多一种卡片就要改前端 switch + 发版。 */
const LEGACY_ANSWER = Object.freeze({
  contentType: 'order',
  title: orderTitle,
  sub: orderSub,
  payload: Object.freeze({
    id: D.id,
    item: D.item,
    size: D.size,
    sweetness: D.sweetness,
    cup: D.cup,
    price: D.price,
    etaMinutes: D.etaMinutes,
  }),
  recommend: Object.freeze(['换个杯型', '改成少冰']),
})

/* ---------------------------------------------------------------- 形态二：AG-UI 事件帧 */

/** 与协议无关的语义答案：正文 + 订单表格产物 + 步骤 + 服务端状态。
 *  数字来自数据集；toAguiFrames 只负责编字节，不判断「这是订单」。 */
const SEMANTIC_ANSWER = Object.freeze({
  intent: { id: 'order' },
  steps: ['识别点单意图', '调用下单服务', '生成订单草稿'],
  text: [zh(`已为你下单：${D.size}${D.item}，${D.sweetness}，${D.cup}。`), zh(`${priceText}，请留意取餐提醒。`)],
  tool: {
    name: 'create_order_draft',
    args: { item: D.item, size: D.size, sweetness: D.sweetness },
    result: zh(`{"orderId":"${D.id}","price":${D.price},"etaMinutes":${D.etaMinutes}}`),
  },
  state: Object.freeze({ order: { id: D.id, item: D.item, price: D.price } }),
  artifacts: [Object.freeze({
    id: 'order-receipt',
    kind: 'table',
    title: orderTitle,
    columns: Object.freeze([
      { key: 'field', title: '项目', width: 120 },
      { key: 'value', title: '内容', width: 220 },
    ]),
    rows: Object.freeze([
      { field: '订单号', value: D.id },
      { field: '商品', value: `${D.size}${D.item}` },
      { field: '甜度', value: D.sweetness },
      { field: '取餐方式', value: D.cup },
      { field: '金额', value: `¥${D.price}` },
      { field: '预计取餐', value: `${D.etaMinutes} 分钟` },
    ]),
    filename: 'order-receipt.csv',
  })],
})

/** 服务端编成事件帧（threadId / runId 由服务端分配，前端只保管） */
const AGUI_FRAMES = toAguiFrames(SEMANTIC_ANSWER, {
  threadId: 'thr_srv_order',
  runId: 'run_order_1',
})

/* ---------------------------------------------------------------- 形态三：A2UI 界面消息 */

/** 声明式点餐表单：商品 / 杯型 / 甜度 / 备注 / 金额全部由后端 answer.ui 下发，
 *  控件用 { path } 绑定，用户改杯型不改组件树、只写回 dataModel。 */
const A2UI_ANSWER = Object.freeze({
  ui: Object.freeze({
    kind: 'form',
    title: orderTitle,
    sub: orderSub,
    itemText: D.item,
    desc,
    priceText,
    note: zh('例如：去冰、多一份浓缩'),
    labels: Object.freeze({
      name: '取餐人',
      namePlaceholder: '怎么称呼你',
      size: '杯型',
      sweetness: '甜度',
      note: '备注',
      submit: '确认下单',
    }),
    sizeOptions: Object.freeze([
      { label: '中杯', value: '中杯' },
      { label: '大杯', value: '大杯' },
    ]),
    formDefaults: Object.freeze({ name: '凡人', size: D.size, sweetness: 25, note: '' }),
  }),
})

/** 服务端编成声明式消息脚本（surfaceId 服务端分配） */
const A2UI_MESSAGES = toA2uiMessages(A2UI_ANSWER, { surfaceId: 'surface_order' })

/* ---------------------------------------------------------------- 汇总下发 */

/** 三形态 + 字节量统计，随 GET /api/catalog 下发；前端只按形态选通用机器还原 */
export const ORDER_PROTOCOL = Object.freeze({
  dataset: Object.freeze({
    name: D.name,
    id: D.id,
    item: D.item,
    price: D.price,
    etaMinutes: D.etaMinutes,
  }),
  legacy: LEGACY_ANSWER,
  aguiFrames: AGUI_FRAMES,
  a2uiMessages: A2UI_MESSAGES,
  stats: Object.freeze({
    aguiFrames: AGUI_FRAMES.length,
    a2uiMessages: A2UI_MESSAGES.length,
    /* A2UI 1.0：组件在 updateComponents 里，0.8 是 surfaceUpdate —— 两种都认，
       统计口径才不会被协议版本切换悄悄清零 */
    a2uiComponents: A2UI_MESSAGES.reduce(
      (n, m) => n + (m.msg.updateComponents?.components?.length || m.msg.surfaceUpdate?.components?.length || 0),
      0,
    ),
    legacyBytes: JSON.stringify(LEGACY_ANSWER).length,
    aguiBytes: JSON.stringify(AGUI_FRAMES).length,
    a2uiBytes: JSON.stringify(A2UI_MESSAGES).length,
  }),
})

export default ORDER_PROTOCOL
