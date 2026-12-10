/**
 * AI 产品功能单测（零依赖）
 * ===============================================================
 * 钉死四项「实际产品使用功能」的可验证部分：
 *   ① 工具结果可视化：按返回字段形状识别天气 / 汇率 / 二维码 / 行情 / 房贷，
 *      只取真实字段，不造数值；二维码 data URL 原样保留；
 *   ② 常用工具面板：两端页面都接了 hook + 面板，面板视图层不碰 client（边界守卫另有覆盖）；
 *   ③ AI 直达项目操作：A2UI 实时轮次也渲染 routes 产物，跳转白名单来自目录；
 *   ④ 多轮对话增强：会话纪要由真实轮次聚合，空会话不给内容，两端都挂了入口。
 */
import fs from 'node:fs'
import path from 'node:path'
import { deepEq, eq, ok } from './harness.mjs'
import { buildToolVisual, asObject } from '../../src/features/agent-ui/frontend/views/chat/toolVisual.js'
import { buildDigest } from '../../src/features/agent-ui/frontend/views/chat/conversationDigest.js'
import { buildProductionCases, groupProductionCases, formatCalls } from '../../src/features/agent-ui/frontend/views/chat/productionCases.js'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['asObject：字符串 JSON / 对象 / 脏数据都安全', () => {
    deepEq(asObject('{"a":1}'), { a: 1 }, 'JSON 字符串应解析为对象')
    deepEq(asObject({ a: 1 }), { a: 1 }, '对象原样返回')
    eq(asObject('not json'), null, '脏字符串返回 null')
    eq(asObject(null), null, '空值返回 null')
  }],

  ['工具可视化：天气取真实字段，温度带单位', () => {
    const v = buildToolVisual({
      current: { temperature: -4.5, weatherText: '阴', humidity: 34 },
      today: { max: -2.9, min: -8.3 },
      city: '北京',
      source: { provider: 'Open-Meteo' },
    })
    eq(v.kind, 'weather', '应识别为天气')
    eq(v.title, '天气 · 北京', '标题带城市')
    ok(v.fields.some((f) => f.label === '温度' && f.value === '-4.5℃'), '温度字段应带 ℃')
    ok(v.fields.some((f) => f.label === '天气' && f.value === '阴'), '天气文字应保留')
    ok(v.hint.includes('Open-Meteo'), '来源应来自返回体')
  }],

  ['工具可视化：汇率换算与二维码图片', () => {
    const fx = buildToolVisual({ base: 'USD', target: 'CNY', rate: 6.6735, converted: 6.6735, date: '2026-12-08' })
    eq(fx.kind, 'exchange', '应识别为汇率')
    ok(fx.fields.some((f) => f.value.includes('USD') && f.value.includes('CNY')), '汇率行应带币种')

    const qr = buildToolVisual({ data: 'https://example.com', image_url: 'data:image/png;base64,iVBORw0KGgo=', size: 200 })
    eq(qr.kind, 'image', '应识别为图片类')
    ok(qr.image.startsWith('data:image/png;base64,'), '二维码 data URL 原样保留')
    ok(qr.fields.some((f) => f.label === '内容' && f.value === 'https://example.com'), '二维码内容应显示')
  }],

  ['工具可视化：行情涨跌与房贷月供', () => {
    const quote = buildToolVisual({ symbol: '600519', name: '贵州茅台', close: 1500, change_pct: 2.5, provider: 'eastmoney' })
    eq(quote.kind, 'quote', '应识别为行情')
    eq(quote.trend, 'up', '涨幅应为 up')
    eq(buildToolVisual({ symbol: 'x', close: 10, change_pct: -1.2 }).trend, 'down', '跌幅应为 down')

    const mortgage = buildToolVisual({ monthly_payment: 4775.06, loan_amount: 1000000, annual_rate: 4.2, years: 30 })
    eq(mortgage.kind, 'mortgage', '应识别为房贷')
    ok(mortgage.fields.some((f) => f.label === '月供' && String(f.value).startsWith('4775')), '月供应取真实值')
  }],

  ['工具可视化：不认的结构退成通用键值，不编数值', () => {
    const generic = buildToolVisual({ foo: 'bar', count: 3 })
    eq(generic.kind, 'generic', '未知结构退为通用')
    eq(generic.fields.length, 2, '只列真实标量字段')
    eq(generic.fields[0].value, 'bar', '值来自返回体')
    eq(buildToolVisual('plain text'), null, '纯文本不给结构化视图')
  }],

  ['会话纪要：只聚合真实轮次，空会话为空', () => {
    eq(buildDigest([]), '', '空会话无纪要')
    eq(buildDigest([{}]), '', '没有内容的轮次不进纪要')
    const text = buildDigest([
      { text: '北京天气', answer: { text: ['北京现在 -4.5℃'], tool: { name: 'query_weather', result: { ok: true, city: '北京' } } } },
      { text: '100美元换多少', answer: { text: ['1 USD = 6.67 CNY'] } },
    ])
    ok(text.includes('# 会话纪要'), '应有标题')
    ok(text.includes('共 2 轮'), '轮次数应来自真实数组')
    ok(text.includes('北京天气'), '应含用户提问原文')
    ok(text.includes('北京现在 -4.5℃'), '应含答复正文')
    ok(text.includes('工具 query_weather'), '应含工具摘要')

    /* 历史回填条目用 question / answerText，不是实时轮的 text / answer.text */
    const fromHistory = buildDigest([
      { question: '看看渠道营收', answerText: ['本月营收 120 万'] },
      { question: '只有问句没有答复' },
    ])
    ok(fromHistory.includes('共 2 轮'), '历史回填的两轮都应进纪要')
    ok(fromHistory.includes('看看渠道营收'), '历史回填的 question 应作问句')
    ok(fromHistory.includes('本月营收 120 万'), '历史回填的 answerText 应作答复')
    ok(fromHistory.includes('只有问句没有答复'), '无答复的历史轮次也该进纪要')

    /* 入口按钮始终可点：空态弹框要有机会被打开 */
    const buttonSrc = read('src/features/agent-ui/frontend/views/chat/DigestButton.jsx')
    const entrySrc = buttonSrc.slice(0, buttonSrc.indexOf('<Modal'))
    ok(!/disabled=/.test(entrySrc), '纪要入口按钮不该 disabled，否则空态永远打不开')
  }],

  ['两端页面：都接了快捷面板 / 纪要 / A2UI 工具卡', () => {
    const agui = read('src/pages/AguiCasesDemo/ChatPanel.jsx')
    const a2ui = read('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    for (const [name, src] of [['AG-UI', agui], ['A2UI', a2ui]]) {
      ok(src.includes('useQuickTools()'), `${name} 页没接工具目录 hook`)
      ok(src.includes('<QuickToolsPanel'), `${name} 页没挂快捷面板`)
      ok(src.includes('<DigestButton'), `${name} 页没挂会话纪要`)
      ok(src.includes('ToolResultCard'), `${name} 页没接工具结果卡`)
    }
    ok(agui.includes('onReask={send}'), 'AG-UI 追问按钮没接发送')
    ok(a2ui.includes('ask(turn.answer.context.prevQuestion)'), 'A2UI 追问按钮没接发送')
  }],

  ['A2UI 实时轮次：直接认 routes 产物，不依赖 caseId', () => {
    const a2ui = read('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    ok(a2ui.includes("a?.kind === 'routes'"), '实时轮次没按产物类型识别导览')
    ok(a2ui.includes('catalog.projectFeatures'), '路由白名单没用目录真源')
  }],

  ['视图层边界：新增可视化文件不碰 client / hooks', () => {
    for (const rel of [
      'src/features/agent-ui/frontend/views/chat/ToolResultCard.jsx',
      'src/features/agent-ui/frontend/views/chat/QuickToolsPanel.jsx',
      'src/features/agent-ui/frontend/views/chat/DigestButton.jsx',
      'src/features/agent-ui/frontend/views/ProductionCaseGallery.jsx',
    ]) {
      const src = read(rel)
      ok(!/frontend\/client|frontend\/hooks|\bfetch\s*\(/.test(src), `${rel} 越界访问 client / hooks / fetch`)
    }
  }],

  /* ——— 12/09 第二轮：生产案例 + 健壮性 + 一致性 ——— */

  ['生产案例：从工具目录派生，只留有 demo 的、按真实 calls 排序', () => {
    const tools = [
      { id: 'weather', zh: '天气', group: '联网', demo: '北京天气', calls: 100, online: true },
      { id: 'calc', zh: '计算', group: '本地', demo: '算一下', calls: 900, online: false },
      { id: 'nodem', zh: '没例子', group: '联网', demo: '', calls: 999 },
    ]
    const cases = buildProductionCases(tools)
    eq(cases.length, 2, '没示例问法的工具不进案例库')
    eq(cases[0].id, 'calc', '应按后端 calls 降序，不是前端写死顺序')
    eq(cases[0].demo, '算一下', '示例问句必须原样来自后端')
    eq(cases[0].online, false, '联网状态如实透传')
    const groups = groupProductionCases(cases)
    eq(groups.length, 2, '分组从数据派生，本地 / 联网各一组')
    eq(formatCalls(12000), '1.2 万次', '调用量用真实字段格式化')
    eq(formatCalls(0), '—', '无调用量不编造')
    deepEq(buildProductionCases(null), [], '脏输入返回空数组')
  }],

  ['工具卡健壮性：纯 base64 二维码 / 错误态 / 空结果', () => {
    /* base64 长度须为 4 的倍数（12 + 192 = 204），且字符集要够杂 */
    const b64 = 'iVBORw0KGgoAB' + 'ABCDEFGH'.repeat(24)
    const qr = buildToolVisual({ data: 'hi', image_base64: b64 })
    eq(qr.kind, 'image', '纯 base64（无 data: 前缀）也应识别成图片卡')
    ok(qr.image.startsWith('data:image/png;base64,'), '纯 base64 应补上 data URL 前缀')

    const bad = buildToolVisual({ ok: false, status: 'error', error: '城市不存在' })
    eq(bad.kind, 'error', '失败返回应识别成错误态')
    ok(!JSON.stringify(bad.fields).includes('status'), '错误卡不该露 status 协议字段')

    const blank = buildToolVisual({ ok: true, status: 'ok', source: { provider: 'x' } })
    eq(blank.kind, 'generic', '只有协议字段走通用卡')
    eq(blank.fields.length, 0, '协议痕迹不该当数据展示')

    const long = buildToolVisual({ result: 'x'.repeat(500) })
    ok(long.fields[0].value.endsWith('…'), '超长普通文本应截断，不误判成图片')
  }],

  ['真仿一致：analyze_input 明确标注离线，真工具卡不标', () => {
    const card = read('src/features/agent-ui/frontend/views/chat/ToolResultCard.jsx')
    ok(card.includes("name === 'analyze_input'"), '没识别仿后端的输入解析工具')
    ok(card.includes('离线演示'), '离线工具卡缺少明确提示')
    ok(card.includes('is-offline'), '离线状态缺少样式类')
  }],

  ['工具目录请求：并发去重 + 可强制刷新', () => {
    const client = read('src/features/agent-ui/frontend/client/toolsClient.js')
    ok(/inFlight/.test(client), '工具目录请求没做并发去重')
    ok(/TOOLS_TTL/.test(client), '工具目录请求没做短缓存')
    ok(/export function fetchTools\(force/.test(client), '重试没有强制刷新入口')
    const quick = read('src/features/agent-ui/frontend/hooks/useQuickTools.js')
    ok(/fetchTools\(true\)/.test(quick), '手动重试没绕过缓存')
    ok(/tool\.group/.test(quick), '搜索没覆盖分组字段')
  }],

  ['两端页面：都挂了生产案例库', () => {
    for (const name of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = read(`src/pages/${name}/index.jsx`)
      ok(src.includes('useProductionCases()'), `${name} 没接生产案例 hook`)
      ok(src.includes('<ProductionCaseGallery'), `${name} 没挂生产案例库`)
    }
  }],
]
