/**
 * 【BE-03 · 后端学习注意点：关键词表、回复模板、指标口径只在服务端】
 * 现象：INTENTS 的 keywords / examples / reply() 全在这里，
 *       reply 只接收服务端查好的 datasets，数字由它算，取不到就明说没有。
 * 为什么：路由规则与话术是 Agent 服务的资产，放在前端既能被绕过，
 *       又会让「改一条话术」变成发版；口径（含税/剔除退款）更不能由客户端决定。
 * 判断标准：把任一条 keywords 或模板挪到 frontend/ 即破坏边界；
 *       新增意图的关键词不得撞案例触发词，也不得吞掉基础应答示例。
 * 真项目等价物：LLM 的路由模型 / function calling + 提示词模板管理后台。
 * 关联守卫：agent-ui.test.mjs 遍历 AGENT_INTENTS 的路由与答案自检。
 */

/**
 * backend/agent/intents.js · 后端 Agent 业务层：意图识别 + 回答模板
 * ===============================================================
 * 【真实产品里这是什么】
 * 就是服务端 Agent 的意图路由 + 提示词模板 + 工具结果拼装。以前它叫 agentBrain.js，
 * 放在前端目录里，页面甚至直接 import 它现场造答案 —— 这在真实产品里不可能发生：
 * 关键词表、业务文案、指标口径都是服务端资产，前端不该持有，更不该能自己生成答案。
 *
 * 现在它只在 backend/ 内被调用，前端唯一能拿到它的方式是发一次 HTTP 请求。
 *
 * 【数据从哪来】
 * 本文件不存业务数字。渠道营收 / 每日新增 / 订单草稿都在 data/datasets.js，
 * 由 data 接口返回；`reply(input, { datasets })` 用它们算文案，取不到就走 noDataAnswer
 * （只解释、不编数字）。静态资产（周报封面）在 data/assets.js。
 *
 * 【回答三层路由】
 *   ① 实战案例 → agent/workCases.js 匹配岗位句子，播预录完整过程；
 *   ② 精准意图 → 本文件 7 类意图模板；
 *   ③ 其余一切 → generalAnswer.js 基础应答引擎，保证任意输入都有回答。
 *   输入带 /general 前缀时跳过 ①②，强制走 ③。
 */
import { buildGeneralAnswer, isGeneralRequest } from './generalAnswer.js'
import { REPORT_COVER } from '../data/assets.js'
import { PROJECT_FEATURE_MODULES, PROJECT_FEATURE_COUNT } from '../data/projectFeatures.js'


/* 数值全部来自「后端」：页面挂载时用 dataClient 拉 datasets，再传进来。
   这里只留「把数据算成话」的纯函数 —— 不存任何业务数字，避免图和文案各写一份。 */
const sum = (arr) => arr.reduce((a, b) => a + b, 0)
const round1 = (n) => Math.round(n * 10) / 10
const pctOf = (cur, prev) => (prev ? round1(((cur - prev) / prev) * 100) : 0)
const signed = (n) => `${n > 0 ? '+' : ''}${n}%`

/**
 * 把「按维度 + 两期」的数据算成结论：合计、环比、占比、掉得最多的那个。
 *
 * 导出给 backend/data/ 下要引用同一份结论的样本用（长文本、场景脚本文案），
 * 这样「合计 / 环比 / 占比」只有一个算法，不再由每个样本自己抄一份数字。
 * @param {object} ds 数据集（categories + series[本月, 上月]）
 * @returns {object} 派生结果
 */
export function analyzePair(ds) {
  const [cur, prev] = ds.series
  const total = round1(sum(cur.data))
  const prevTotal = round1(sum(prev.data))
  const rows = ds.categories.map((name, i) => ({
    name,
    value: cur.data[i],
    prev: prev.data[i],
    mom: pctOf(cur.data[i], prev.data[i]),
    share: total ? round1((cur.data[i] / total) * 100) : 0,
  }))
  const byValue = [...rows].sort((a, b) => b.value - a.value)
  const worst = [...rows].sort((a, b) => a.mom - b.mom)[0]
  return {
    rows,
    total,
    prevTotal,
    mom: pctOf(total, prevTotal),
    top: byValue[0],
    small: byValue[byValue.length - 1],
    worst,
    flat: rows.filter((r) => r !== byValue[0] && Math.abs(r.mom) < 2),
  }
}

/**
 * 取不到数据时的答案：**不给数字**。
 * 前端编一个数字比留白危险得多 —— 这条分支就是「宁可说没有，也不猜」。
 * @param {string} title 标题
 * @returns {object} answer
 */
function noDataAnswer(title) {
  return {
    title,
    steps: ['请求指标数据'],
    tool: {
      name: 'query_metrics',
      args: { source: 'metrics', status: 'unavailable' },
      result: '数据接口未连通 · 不返回数字',
    },
    text: [
      '这次没拿到业务数据，所以先不给数字 —— 图表和文案里的数值必须来自接口，不猜。',
      '数据端点恢复后再问一次即可；下面说明了这一层是怎么取数的。',
    ],
    state: { dataReady: false },
    artifacts: [{
      kind: 'markdown',
      id: 'art-nodata-md',
      title: '为什么没有数字',
      text: `**取数链路**

1. 页面挂载 → \`useAgentData()\` → \`GET /api/metrics\`（本仓库是 \`mock://data/metrics\`）
2. 拿到 \`datasets\` 后 → \`buildAnswer(input, { datasets })\` 才计算合计、环比、占比
3. 拿不到 → 走这条分支：只解释原因，不产出任何数值

> 口径：宁可承认没有数据，也不让前端编一个看起来合理的数字。`,
    }],
    ui: {
      kind: 'doc',
      title,
      sub: '等待数据接口',
      body: `### 当前状态

数据接口未连通，**未生成任何数值**。

### 恢复后会发生什么

取到数据后，图表、表格、文案里的数字都由同一份数据算出：合计、环比、占比、掉量渠道，不再各写一份。

> 这类「先取数再作答」的链路，才是接真后端时的真实形态。`,
      tags: [
        { text: '#无数据', tone: 'warning' },
        { text: '#不编数字', tone: 'default' },
      ],
      actions: [{ name: 'retry_data', label: '重新取数', variant: 'primary' }],
    },
  }
}

/** 图表规格 → 表格产物（同一份数据换一种看法，导出可直接进 Excel） */
function specToTable(spec, filename) {
  const columns = [
    { key: 'name', title: '维度' },
    ...spec.series.map((s, i) => ({ key: `s${i}`, title: s.name })),
  ]
  const rows = spec.categories.map((name, i) => {
    const row = { key: `${name}-${i}`, name }
    spec.series.forEach((s, j) => { row[`s${j}`] = s.data[i] })
    return row
  })
  return { kind: 'table', title: spec.title || '明细', columns, rows, filename }
}

/**
 * 意图表。每条 = 关键词 + 示例问法 + 回答模板。
 * 打分规则很简单：命中一个关键词 +1，取最高分；全不命中交给 generalAnswer 基础应答。
 * 真实项目里这一层是 LLM 的 function calling / 路由模型，接口形状可以不变。
 */
const INTENTS = [
  {
    id: 'revenue',
    zh: '渠道营收',
    keywords: ['营收', '收入', '渠道', '销售', '业绩', '流水', 'gmv', '卖得', '营业额'],
    examples: ['上月各渠道营收怎么样？', '哪个渠道卖得最好？'],
    reply: (input, { datasets } = {}) => {
      const rev = datasets?.revenue
      if (!rev) return noDataAnswer('渠道营收分析')
      const a = analyzePair(rev)
      const u = rev.unit
      const flatText = a.flat.length
        ? `${a.flat.map((r) => `${r.name}基本持平（${r.value} ${u}）`).join('、')}；`
        : ''
      const smallText = a.small && a.small !== a.worst && a.small !== a.top
        ? `${a.small.name}体量最小但环比 ${signed(a.small.mom)}。`
        : ''
      return {
        title: '渠道营收分析',
        steps: ['识别口径与时间范围', '按渠道聚合营收'],
        tool: {
          name: 'query_metrics',
          args: { metric: 'revenue', range: rev.range, groupBy: 'channel' },
          result: `${a.rows.length} 个渠道 · 合计 ${a.total} ${u} · 环比 ${signed(a.mom)}`,
        },
        text: [
          `已按渠道聚合${rev.range}营收，合计 ${a.total} ${u}，环比 ${signed(a.mom)}。`,
          `${a.top.name}仍是大头（${a.top.value} ${u}，占 ${a.top.share}%）；${flatText}${a.worst.name} ${a.worst.value} ${u}、环比 ${signed(a.worst.mom)}，是掉得最多的渠道；${smallText}`,
        ],
        state: { metric: 'revenue', range: rev.range, groupBy: 'channel', total: a.total },
        patch: [{ op: 'add', path: '/insight', value: `${a.worst.name}环比 ${signed(a.worst.mom)}，建议排查履约时效` }],
        artifacts: [
          {
            kind: 'chart',
            id: 'art-revenue-chart',
            title: `渠道营收（${u}）`,
            chartType: 'bar',
            categories: rev.categories,
            series: rev.series,
            unit: rev.unit,
            filename: '渠道营收.csv',
          },
          {
            kind: 'markdown',
            id: 'art-revenue-md',
            title: '结论',
            text: `**三条要点**

1. ${a.top.name}占 ${a.top.share}%，是体量与增长的主引擎；
2. ${a.flat.length ? a.flat.map((r) => r.name).join('、') : '其余渠道'}环比变化在 ±2% 内；
3. ${a.worst.name}环比 **${signed(a.worst.mom)}**，需要单独看履约时效。

> 口径：已剔除退款与测试单，金额为含税收入。`,
          },
        ],
        ui: {
          kind: 'metric',
          title: '渠道营收',
          tag: rev.range,
          range: `${rev.range} · 含税`,
          viewTitle: `渠道营收对比（${u}）`,
          chartType: 'bar',
          unit: u,
          /* 图与表共用这一份：A2UI 侧通过 { path } 绑定，AG-UI 侧放进 chart 产物 */
          categories: rev.categories,
          series: rev.series,
          conclusion: `${a.worst.name}环比 ${signed(a.worst.mom)}，是掉得最多的渠道。`,
          summary: `${rev.range}合计 **${a.total} ${u}**，环比 **${signed(a.mom)}**。

${a.rows.map((r) => `- ${r.name} ${r.value} ${u}（${signed(r.mom)}）`).join('\n')}`,
          footnote: '*数据为演示口径，图表与表格同源，切换视图不会重新取数。*',
        },
      }
    },
  },
  {
    id: 'trend',
    zh: '用户趋势',
    keywords: ['趋势', '增长', '新增', '留存', '曲线', '走势', '日活', 'dau', '用户', '拉新'],
    examples: ['最近 7 天新增用户趋势', '这周新增走势怎么样？'],
    reply: (input, { datasets } = {}) => {
      const ds = datasets?.newUsers
      if (!ds) return noDataAnswer('新增用户趋势')
      const cur = ds.series[0]
      const len = cur.data.length
      const total = sum(cur.data)
      const avg = Math.round(total / len)
      const peak = Math.max(...cur.data)
      const low = Math.min(...cur.data)
      const peakDay = ds.categories[cur.data.indexOf(peak)]
      const lowDay = ds.categories[cur.data.indexOf(low)]
      const mom = pctOf(total, ds.previousTotal)
      const weekend = ds.weekend || []
      const weekendTotal = weekend.reduce((acc, day) => {
        const i = ds.categories.indexOf(day)
        return i >= 0 ? acc + cur.data[i] : acc
      }, 0)
      const weekendShare = total ? round1((weekendTotal / total) * 100) : 0
      return {
        title: '新增用户趋势',
        steps: ['确认时间窗口', '拉取日粒度序列'],
        tool: {
          name: 'query_series',
          args: { metric: 'new_users', days: len, granularity: 'day' },
          result: `${len} 个数据点 · 合计 ${total} · 峰值 ${peak}`,
        },
        text: [
          `最近 ${len} 天新增 ${total} ${ds.unit}，日均 ${avg}，较${ds.previousLabel}（${ds.previousTotal}）${mom >= 0 ? '增长' : '下降'} ${Math.abs(mom)}%。`,
          `峰值出现在 ${peakDay}（${peak} ${ds.unit}）${weekend.length ? `，周末两天贡献 ${weekendShare}%` : ''}；${lowDay} 为谷值（${low} ${ds.unit}），属正常波动。`,
        ],
        state: { metric: 'new_users', window: `${len}d`, total, peak },
        patch: [{ op: 'add', path: '/nextAction', value: `周末投放预算上调 10%，观察一周（当前周末贡献 ${weekendShare}%）` }],
        artifacts: [
          {
            kind: 'chart',
            id: 'art-trend-chart',
            title: `新增用户（${ds.unit}）`,
            chartType: 'line',
            categories: ds.categories,
            series: ds.series,
            unit: ds.unit,
            filename: '新增用户.csv',
          },
          specToTable(
            { title: '每日新增明细', categories: ds.categories, series: ds.series },
            '新增用户明细.csv',
          ),
        ],
        ui: {
          kind: 'metric',
          title: '新增用户趋势',
          tag: `近 ${len} 天`,
          range: ds.range,
          viewTitle: `每日新增（${ds.unit}）`,
          chartType: 'line',
          unit: ds.unit,
          categories: ds.categories,
          series: ds.series,
          conclusion: `周末贡献 ${weekendShare}%，可优先加投周末时段。`,
          summary: `${len} 天新增 **${total} ${ds.unit}**，日均 ${avg}，环比 **${signed(mom)}**。

- 峰值 ${peakDay}：${peak} ${ds.unit}
- 谷值 ${lowDay}：${low} ${ds.unit}`,
          footnote: '*点击右上角可切「表格」查看每日明细并导出 CSV。*',
        },
      }
    },
  },
  {
    id: 'faq',
    zh: '协议概念',
    keywords: ['区别', '什么是', '怎么选', 'ag-ui', 'a2ui', '协议', '对比', '为什么', '原理'],
    examples: ['AG-UI 和 A2UI 有什么区别？', '什么时候该用 A2UI？'],
    reply: () => ({
      title: '协议分工',
      steps: ['检索知识库', '整理对比要点'],
      tool: {
        name: 'search_docs',
        args: { query: 'AG-UI vs A2UI 分工', topK: 3 },
        result: '命中 3 段：AG-UI 事件模型 / A2UI 声明式界面 / 组合方案',
      },
      text: [
        '一句话：AG-UI 管「过程」，A2UI 管「界面」。',
        'AG-UI 是一串事件（RUN_STARTED、TEXT_MESSAGE_CONTENT、TOOL_CALL_*、STATE_DELTA），前端把事件折成界面状态；A2UI 是一串声明式消息（createSurface、updateComponents、updateDataModel），前端用白名单组件把 JSON 渲染成原生界面。',
        '两者不冲突：AG-UI 推进度与产物，A2UI 拼界面，渲染器可以共用一套 —— 本页右侧的产物卡片和 A2UI 页的卡片就是同一批组件。',
      ],
      state: { topic: 'agui-a2ui', confidence: 0.92 },
      artifacts: [
        {
          kind: 'markdown',
          id: 'art-faq-md',
          title: '对比表',
          text: `| 维度 | AG-UI | A2UI |
| --- | --- | --- |
| 传什么 | 事件（发生了什么） | 结构（长什么样） |
| 单位 | 一条事件 | 一条消息 |
| 前端职责 | 归约成状态 | 白名单渲染 |
| 典型场景 | 对话 / 工具 / 人工确认 | 表单 / 看板 / 图文 |
| 失败姿势 | 事件丢序、按消息分组渲染 | 直接渲染 HTML / 放开组件白名单 |

**选择顺序**：先问「要不要 Agent 决定界面结构」——要，就用 A2UI；只是展示过程与结果，AG-UI 足够。`,
        },
      ],
      ui: {
        kind: 'doc',
        title: 'AG-UI 与 A2UI 的分工',
        sub: '知识库命中 3 段 · 置信度 0.92',
        body: `### 一句话分工

AG-UI 管 **过程**（事件流），A2UI 管 **界面**（声明式结构）。

### 各自解决什么

- **AG-UI**：让前端知道「Agent 正在干什么」——文本在流、工具在跑、状态在变、需要人确认。
- **A2UI**：让 Agent 决定「界面由哪些组件组成」——但只能用宿主登记过的组件。

### 为什么不直接返回 HTML

HTML 能表达一切，也就意味着能注入一切：脚本、外链、钓鱼表单。声明式 + 白名单把「能表达什么」限死在安全集合里。

> 组合用法：AG-UI 推进度，A2UI 拼界面，渲染器共用。`,
        tags: [
          { text: '#AG-UI', tone: 'info' },
          { text: '#A2UI', tone: 'purple' },
          { text: '#分工', tone: 'success' },
        ],
        actions: [
          { name: 'copy_text', label: '复制结论', variant: 'primary' },
          { name: 'more_detail', label: '看完整文档' },
        ],
      },
    }),
  },
  {
    id: 'order',
    zh: '点单下单',
    keywords: ['点单', '咖啡', '下单', '拿铁', '美式', '来一杯', '订一杯', '外卖'],
    examples: ['帮我点一杯燕麦拿铁', '按老规矩来一杯'],
    reply: (input, { datasets } = {}) => {
      const o = datasets?.orderDraft
      if (!o) return noDataAnswer('下单草稿')
      return {
        title: '下单草稿',
        steps: ['读取口味偏好', '生成订单草稿'],
        tool: {
          name: 'create_order_draft',
          args: { item: o.item, size: o.size, sweetness: o.sweetness, takeAway: true },
          result: `草稿 #${o.id} · ${o.price} 元 · 预计 ${o.etaMinutes} 分钟取餐`,
        },
        text: [
          `按你的偏好生成了草稿：${o.item} · ${o.size} · ${o.sweetness} · ${o.cup}。`,
          `价格 ${o.price} 元，预计 ${o.etaMinutes} 分钟可取。界面上可以改杯型、甜度和备注，改完点「提交订单」才会真正下单。`,
        ],
        state: { draftId: o.id, amount: o.price, etaMinutes: o.etaMinutes },
        artifacts: [
          {
            kind: 'table',
            id: 'art-order-table',
            title: '订单明细',
            columns: [
              { key: 'name', title: '项目' },
              { key: 'value', title: '内容' },
            ],
            rows: [
              { key: 'item', name: '商品', value: `${o.item} · ${o.size}` },
              { key: 'sweet', name: '甜度', value: o.sweetness },
              { key: 'cup', name: '杯型', value: o.cup },
              { key: 'price', name: '合计', value: `¥${o.price}` },
            ],
            filename: '订单明细.csv',
          },
        ],
        /* 表单界面的文案与默认值也是服务端资产：协议层只按这些字段画图，
           不再自己编「燕麦拿铁 · 大杯」「中杯/大杯/超大杯」这类点单事实。 */
        ui: {
          kind: 'form',
          title: '☕ 确认你的订单',
          sub: `草稿 #${o.id} · 提交前可修改`,
          desc: `${o.price} 元 · 预计 ${o.etaMinutes} 分钟取餐`,
          priceText: `合计 ¥${o.price}`,
          itemText: `${o.item} · ${o.size}`,
          note: '少冰 / 换燕麦奶…',
          labels: {
            name: '取餐人',
            namePlaceholder: '请输入姓名',
            size: '杯型',
            sweetness: '甜度',
            note: '备注',
            submit: '提交订单',
          },
          sizeOptions: [
            { label: '中杯', value: 'M' },
            { label: '大杯', value: 'L' },
            { label: '超大杯', value: 'XL' },
          ],
          formDefaults: {
            name: '',
            size: 'L',
            sweetness: 30,
            note: '',
          },
        },
      }
    },
  },
  {
    id: 'report',
    zh: '周报总结',
    keywords: ['周报', '月报', '总结', '汇报', '整理', '老板', '复盘', '写一份'],
    examples: ['把本周数据整理成周报', '帮我写一份给老板的周报'],
    reply: (input, { datasets } = {}) => {
      const rev = datasets?.revenue
      const users = datasets?.newUsers
      if (!rev || !users) return noDataAnswer('本周经营周报')
      const a = analyzePair(rev)
      const cur = users.series[0]
      const userTotal = sum(cur.data)
      const userMom = pctOf(userTotal, users.previousTotal)
      const worst = a.worst
      const table = `| 指标 | 本周 | 环比 |
| --- | --- | --- |
| 营收 | ${a.total} ${rev.unit} | ${signed(a.mom)} |
| 新增用户 | ${userTotal} | ${signed(userMom)} |
| ${worst.name}营收 | ${worst.value} ${rev.unit} | ${signed(worst.mom)} |`
      return {
        title: '本周经营周报',
        steps: ['汇总三张核心表', '生成结论与下周动作'],
        tool: {
          name: 'query_metrics',
          args: { metric: 'weekly_digest', week: users.week },
          result: `2 个指标 · 1 个风险项 · 生成草稿 1 篇`,
        },
        text: [
          `本周三条主线：营收 ${a.total} ${rev.unit}（${signed(a.mom)}）、新增 ${userTotal} ${users.unit}（${signed(userMom)}）、${worst.name}掉量 ${Math.abs(worst.mom)}%。`,
          '周报草稿已生成，含结论、图表和下周三个动作，可以直接复制给老板；图表支持切表格后导出 CSV 附在汇报里。',
        ],
        state: { week: users.week, revenue: a.total, newUsers: userTotal, risk: `${worst.name}履约时效` },
        patch: [{ op: 'add', path: '/status', value: 'draft' }],
        artifacts: [
          {
            kind: 'image',
            id: 'art-report-cover',
            title: '封面',
            url: REPORT_COVER,
            alt: '本周经营周报封面',
          },
          {
            kind: 'chart',
            id: 'art-report-chart',
            title: `渠道营收（${rev.unit}）`,
            chartType: 'bar',
            categories: rev.categories,
            series: rev.series,
            unit: rev.unit,
            filename: '周报-渠道营收.csv',
          },
          {
            kind: 'markdown',
            id: 'art-report-md',
            title: '正文',
            text: `### 一、核心结论

营收与新增双增，${worst.name}是唯一风险项。

${table}

### 二、下周三个动作

1. ${worst.name}：排查 19:00-21:00 配送时效，目标回到 ${round1(worst.prev)} ${rev.unit}；
2. ${a.top.name}：把周末投放预算上调 10%；
3. ${a.small.name}：做一次定向触达。

> 需要更细的数据口径，可以在对话里继续问，例如「${worst.name}为什么掉量」。`,
          },
        ],
        ui: {
          kind: 'doc',
          title: '本周经营周报（草稿）',
          sub: `${users.week} · ${users.range} · 自动生成`,
          cover: REPORT_COVER,
          body: `### 一、核心结论

营收与新增双增，${worst.name}是唯一风险项。

${table}

### 二、下周三个动作

1. ${worst.name}：排查 19:00-21:00 配送时效；
2. ${a.top.name}：周末投放预算 +10%；
3. ${a.small.name}：定向触达一次。`,
          tags: [
            { text: '#周报', tone: 'info' },
            { text: '#草稿', tone: 'warning' },
            { text: '#待审', tone: 'default' },
          ],
          actions: [
            { name: 'copy_text', label: '复制周报', variant: 'primary' },
            { name: 'regenerate', label: '换个口吻' },
          ],
        },
      }
    },
  },
  /* ---------------------------------------------------------------- *
   * 11/13 新增两个运营意图：和上面 5 个一样，文案里的数字全部由 datasets 算，
   * 不在这里写死。挑关键词时避开两处地雷：
   *   ① 不能撞实战案例的 keywords（案例在 runAgent 里优先，会把例句抢走）；
   *   ② 不能撞 GENERAL_EXAMPLES（那几句必须始终走基础应答）。
   * 单测 agent-ui.test.mjs 会遍历 AGENT_INTENTS 逐条钉死这两点。
   * ---------------------------------------------------------------- */
  {
    id: 'refund',
    zh: '售后指标',
    keywords: ['退款率', '退款口径', '售后指标', '退款分析', '退款数据'],
    examples: ['这个月退款率怎么样？', '帮我看下退款数据'],
    reply: (input, { datasets } = {}) => {
      const ds = datasets?.refunds
      if (!ds) return noDataAnswer('售后退款分析')
      const a = analyzePair(ds)
      const u = ds.unit
      const fastest = [...a.rows].sort((x, y) => y.mom - x.mom)[0]
      return {
        title: '售后退款分析',
        steps: ['确认统计窗口', '按渠道聚合退款单', '对照目标退款率'],
        tool: {
          name: 'query_metrics',
          args: { metric: 'refunds', range: ds.range, groupBy: 'channel' },
          result: `${a.rows.length} 个渠道 · 合计 ${a.total} ${u} · 环比 ${signed(a.mom)}`,
        },
        text: [
          `${ds.range} 共 ${a.total} ${u}退款申请，环比 ${signed(a.mom)}；当前退款率 ${ds.rate}%，目标 ${ds.targetRate}%，还差 ${round1(ds.rate - ds.targetRate)} 个百分点。`,
          `${a.top.name}最多（${a.top.value} ${u}，占 ${a.top.share}%）；${fastest.name}环比 ${signed(fastest.mom)} 涨得最快。平均处理 ${ds.avgHours} 小时，SLA ${ds.slaHours} 小时内。`,
        ],
        state: { metric: 'refunds', range: ds.range, total: a.total, rate: ds.rate },
        patch: [{ op: 'add', path: '/insight', value: `${fastest.name}环比 ${signed(fastest.mom)}，建议核查履约时效` }],
        artifacts: [
          {
            kind: 'chart',
            id: 'art-refund-chart',
            title: `退款申请（${u}）`,
            chartType: 'bar',
            categories: ds.categories,
            series: ds.series,
            unit: u,
            filename: '退款申请.csv',
          },
          specToTable({ title: '各渠道退款明细', categories: ds.categories, series: ds.series }, '退款明细.csv'),
        ],
        ui: {
          kind: 'metric',
          title: '售后退款',
          tag: ds.range,
          range: `${ds.range} · 目标 ${ds.targetRate}%`,
          viewTitle: `退款申请对比（${u}）`,
          chartType: 'bar',
          unit: u,
          categories: ds.categories,
          series: ds.series,
          conclusion: `退款率 ${ds.rate}%，高于目标 ${round1(ds.rate - ds.targetRate)} 个百分点。`,
          summary: `${ds.range} 共 **${a.total} ${u}**，环比 **${signed(a.mom)}**。
${a.rows.map((r) => `- ${r.name} ${r.value} ${u}（${signed(r.mom)}）`).join('\n')}`,
          footnote: `*待审工单 ${ds.ticket}：¥${ds.amount} · ${ds.reason} · SLA ${ds.slaHours}h。*`,
        },
      }
    },
  },
  {
    id: 'projectFeatures',
    zh: '项目功能',
    /* 与 back-AI 的 INTENTS 表同键同口径：两端对同一问句必须给出同一结构，
       否则真后端有 routes artifact 能点链接、仿后端只有案例文本，历史里就对不上。 */
    keywords: ['功能列表', '有哪些功能', '功能清单', '项目功能', '给我路由',
      '项目路由', '有哪些页面', '模块清单',
      'project features', 'show me the routes', 'module list',
      'what pages', 'list the routes'],
    examples: ['这个项目有哪些功能？按模块给我路由。',
      'What features does this project have? Show me the routes.'],
    reply: () => {
      /* 与 back-AI 同口径：正文里同时给出页面名和路由地址，
         文本本身就是可复制的路由清单，产物里的 path 与这里同源。 */
      const groups = PROJECT_FEATURE_MODULES.map(
        (m) => `- **${m.name}**：${m.items.map((i) => `${i.label}（${i.path}）`).join('、')}`,
      )
      const summary = `这个项目共有 ${PROJECT_FEATURE_MODULES.length} 个功能模块、${PROJECT_FEATURE_COUNT} 个页面。下面按模块分组列出路由，点标题即可跳到对应页面。`
      return {
        title: '项目功能清单',
        steps: ['读取路由注册表', '按模块分组', '下发可点击清单'],
        tool: {
          name: 'list_project_routes',
          args: { groupBy: 'module' },
          result: `${PROJECT_FEATURE_MODULES.length} 个模块 / ${PROJECT_FEATURE_COUNT} 个页面`,
        },
        text: [summary, `按模块分组：\n${groups.join('\n')}`],
        state: { project: { modules: PROJECT_FEATURE_MODULES.length, routes: PROJECT_FEATURE_COUNT } },
        patch: [{ op: 'add', path: '/project/modules', value: PROJECT_FEATURE_MODULES.length }],
        artifacts: [{
          kind: 'routes',
          id: 'art-project-features',
          title: '项目功能 · 按模块分组',
          modules: PROJECT_FEATURE_MODULES,
        }],
        ui: {
          kind: 'list',
          title: '项目功能 · 按模块分组',
          tag: '可点击跳转',
          count: `${PROJECT_FEATURE_MODULES.length} 个模块 / ${PROJECT_FEATURE_COUNT} 个页面`,
          summary: groups.join('\n'),
          /* body/tags 是 A2UI 通用界面的数据模型入口：encoder 把它们写进
             /poster/body 与 /poster/tags，缺了就只剩空壳（守卫会拦）。 */
          body: groups.join('\n'),
          tags: PROJECT_FEATURE_MODULES.map((m) => m.name),
          modules: PROJECT_FEATURE_MODULES,
          footnote: '*路由来自服务端注册表；点击按钮跳转到项目内对应页面。*',
        },
        /* 路由清单本身就是终点界面：再挂「确认执行」只会把清单换成一条回执。 */
        followups: [],
      }
    },
  },
  {
    id: 'release',
    zh: '发布检查',
    keywords: ['发布检查', '回归结果', '上线检查', '发布通过率', '灰度结论'],
    examples: ['看一下这次发布检查的结果。', '回归结果出来了吗？'],
    reply: (input, { datasets } = {}) => {
      const ds = datasets?.release
      if (!ds) return noDataAnswer('发布检查结论')
      const a = analyzePair(ds)
      const u = ds.unit
      return {
        title: '发布检查结论',
        steps: ['拉取本次流水线结果', '按检查项对比上次耗时', '核对阻断项'],
        tool: {
          name: 'query_pipeline',
          args: { build: ds.build, stage: 'regression' },
          result: `${ds.casesTotal} 条用例 · 通过 ${ds.casesPassed} · 失败 ${ds.casesFailed} · 覆盖率 ${ds.coverage}%`,
        },
        text: [
          `${ds.build} 回归 ${ds.casesTotal} 条用例，通过 ${ds.casesPassed} 条、失败 ${ds.casesFailed} 条（${ds.failedSuite}），覆盖率 ${ds.coverage}%。`,
          `五项检查本次合计 ${a.total} ${u}，较${ds.previousLabel} ${signed(a.mom)}；当前阻断项是「${ds.blocker}」，负责人 ${ds.owner}。`,
        ],
        state: { metric: 'release', build: ds.build, passed: ds.casesPassed, failed: ds.casesFailed, blocked: true },
        patch: [{ op: 'add', path: '/release/blocker', value: ds.blocker }],
        artifacts: [
          {
            kind: 'chart',
            id: 'art-release-chart',
            title: `检查耗时（${u}）`,
            chartType: 'bar',
            categories: ds.categories,
            series: ds.series,
            unit: u,
            filename: '发布检查耗时.csv',
          },
          specToTable({ title: '各检查项耗时明细', categories: ds.categories, series: ds.series }, '发布检查明细.csv'),
        ],
        ui: {
          kind: 'metric',
          title: '发布检查',
          tag: ds.build,
          range: `${ds.range} · 覆盖率 ${ds.coverage}%`,
          viewTitle: `检查耗时对比（${u}）`,
          chartType: 'bar',
          unit: u,
          categories: ds.categories,
          series: ds.series,
          conclusion: `${ds.casesFailed} 条用例失败，发布暂缓；阻断项 ${ds.blocker}。`,
          summary: `本次 **${a.total} ${u}**，较${ds.previousLabel} **${signed(a.mom)}**。
- 通过 ${ds.casesPassed} / ${ds.casesTotal}
- 失败套件 ${ds.failedSuite}
- 阻断项 ${ds.blocker}`,
          footnote: '*结论由服务端流水线数据生成，前端只负责画图与展示。*',
        },
      }
    },
  },
]

/**
 * 未命中精准意图时的路由结果。
 * 注意这里**不再**放一份「我能做什么」的固定文案：真正的回答由 generalAnswer.js
 * 现场生成，任何输入都能拿到结构化内容。此处只保留一个 id/名称给路由用。
 */
const GENERAL = { id: 'general', zh: '通用应答' }

/** 意图列表（页面画示例 chips 用；不含兜底） */
export const AGENT_INTENTS = Object.freeze(INTENTS.map((it) => ({
  id: it.id,
  zh: it.zh,
  examples: it.examples,
})))

/** 扁平示例问法（点击即问） */
/**
 * 顶部通用示例（每个意图一句）。
 *
 * 项目导览例外：它的问句同时也是案例库里可点击的导览案例，
 * 由 catalog 的 projectCases 单独下发。若这里再放一句，案例匹配测试会把它
 * 判成「通用示例被案例抢走」—— 它本就不该走案例层，直接由 intent 应答。
 */
export const AGENT_EXAMPLES = Object.freeze(
  INTENTS.filter((it) => it.id !== 'projectFeatures').flatMap((it) => it.examples.slice(0, 1)),
)

/**
 * 意图路由：关键词打分，取最高分；全不命中（或带 /general 前缀）返回 GENERAL，
 * 由 buildAnswer 交给基础应答引擎 —— 不是「没有答案」，是「换一套通用能力来答」。
 * @param {string} input 用户输入
 * @returns {{id: string, zh: string, score: number, matched: string[]}} 路由结果
 */
export function classifyIntent(input) {
  const text = String(input || '').trim().toLowerCase()
  if (!text || isGeneralRequest(input)) return { id: GENERAL.id, zh: GENERAL.zh, score: 0, matched: [] }

  let best = { id: GENERAL.id, zh: GENERAL.zh, score: 0, matched: [] }
  for (const it of INTENTS) {
    const matched = it.keywords.filter((k) => text.includes(k))
    if (matched.length > best.score) {
      best = { id: it.id, zh: it.zh, score: matched.length, matched }
    }
  }
  return best
}

/**
 * 输入 → 语义化答案（协议无关）。
 *
 * `datasets` 是**后端取回来的业务数据**（渠道营收 / 每日新增 / 订单草稿…）。
 * 不传也能跑：带数字的意图会走「没有数据就不编数字」的分支，
 * 这样前端永远不会用写死的常量把图与文案凑成一对。
 *
 * `history` 是**这一段对话的历史轮次**（真产品里是把历史消息一起发给模型）。
 * 它的作用只有一个：让「那上个月呢」这种指代式追问能接回上一轮的意图，
 * 而不是掉进基础应答（详见 context.js）。判定在调用方做完，
 * 这里只收判定结果 `context`。
 *
 * @param {string} input 用户输入
 * @param {object} [options]
 * @param {object} [options.datasets] 业务数据集（来自 dataClient / useAgentData）
 * @param {object} [options.context] detectFollowUp 的判定结果
 * @returns {object} answer
 */
export function buildAnswer(input, { datasets, context = null } = {}) {
  const intent = classifyIntent(input)
  /* 未命中 → 基础应答：任意输入都产出完整答案，不再有「暂时没有数据源」这句空话 */
  if (intent.id === GENERAL.id) {
    /* 上下文继承：追问接回上一轮的意图，走同一套数据与文案 */
    if (context?.followUp && context.carryIntentId) {
      const carried = INTENTS.find((it) => it.id === context.carryIntentId)
      if (carried) {
        const draft = carried.reply(input, { datasets })
        return {
          input: String(input || ''),
          intent: {
            id: carried.id,
            zh: carried.zh,
            score: intent.score,
            matched: intent.matched,
            /* carriedFrom 告诉前端「这一轮是承接上一轮的」 */
            carriedFrom: context.prevQuestion,
          },
          ...draft,
          context: {
            followUp: true,
            carryIntentId: carried.id,
            prevQuestion: context.prevQuestion,
          },
        }
      }
    }
    return buildGeneralAnswer(input)
  }
  const def = INTENTS.find((it) => it.id === intent.id)
  const draft = def.reply(input, { datasets })
  return { input: String(input || ''), intent, ...draft }
}

