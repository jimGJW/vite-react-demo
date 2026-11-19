/**
 * a2uiScenarios.js · 五份 A2UI 消息脚本（JSONL 形式，逐条可回放）
 * ===============================================================
 * 每份脚本 = 一串消息 + 每条消息的教学注解 + 用户操作后的 Agent 回复。
 * 页面按顺序喂给 applyA2uiMessage，就能看到「界面被一段段拼出来」的过程。
 *
 * 写脚本时的三个要点（也是本文档要教的东西）：
 *   1. 组件是**扁平邻接表**：父组件只用 id 引用子组件，嵌套只体现在 children 里；
 *   2. 文案与值全部走 { literalString } 或 { path }，不写死在 props 里；
 *   3. 分批下发（先骨架、再表单、再数据），首屏能更快出现可用界面。
 *
 * 后两份脚本专讲「富内容」：数据只发一份，图表 / 表格 / 图片 / 长文案
 * 各自有自己的组件，视图切换与导出全部在客户端完成。
 *
 * 【数据口径】经营分析那份的合计 / 环比 / 渠道 / 两期数值全部取自
 * backend/data/datasets.js 的 REVENUE_DATASET，结论由 analyzePair 现场算。
 * 以前这里另抄过一份（还把环比写成 +8.4%），和图表、回答对不上；
 * 现在数据集改一处，结论文案与图表 series 一起变。
 */
import { analyzePair } from '@/features/agent-ui/backend/agent/intents.js'
import { REVENUE_DATASET } from '@/features/agent-ui/backend/data/datasets.js'

/** 字面量字符串 */
const lit = (s) => ({ literalString: s })
/** 数据绑定 */
const p = (path) => ({ path })
/** children 显式列表（v0.8 官方写法） */
const kids = (...ids) => ({ explicitList: ids })

/* 内联 SVG 头像：data:image 协议，离线可用，也顺带演示 isSafeUrl 白名单 */
const COFFEE_IMG = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect width='120' height='120' rx='18' fill='%23f3e3d3'/%3E%3Ctext x='60' y='78' font-size='52' text-anchor='middle'%3E%E2%98%95%3C/text%3E%3C/svg%3E"

/** 场景一：咖啡点单（表单 + 数据绑定 + 动作回传） */
const ORDER = {
  id: 'order',
  zh: '咖啡点单',
  userText: '帮我按老规矩点一杯咖啡。',
  messages: [
    {
      note: '建 surface：客户端收到后准备一块渲染区域，根组件是 root',
      msg: { beginRendering: { surfaceId: 'order', root: 'root' } },
    },
    {
      note: '第一批：骨架（标题 / 说明 / 分隔线 / 卡片容器）——先让界面出现轮廓',
      msg: {
        surfaceUpdate: {
          surfaceId: 'order',
          components: [
            { id: 'root', component: { Column: { children: kids('title', 'sub', 'divider', 'card'), gap: 8 } } },
            { id: 'title', component: { Text: { text: lit('☕ 午间咖啡补给'), usageHint: 'h2' } } },
            { id: 'sub', component: { Text: { text: lit('按你的口味偏好生成，确认后提交'), usageHint: 'caption' } } },
            { id: 'divider', component: { Divider: { axis: 'horizontal' } } },
            { id: 'card', component: { Card: { child: 'form' } } },
          ],
        },
      },
    },
    {
      note: '第二批：表单主体。注意每张卡片里的「行」也是独立组件，靠 id 组装',
      msg: {
        surfaceUpdate: {
          surfaceId: 'order',
          components: [
            {
              id: 'form',
              component: {
                Column: {
                  children: kids('itemRow', 'divider2', 'nameField', 'sizeChoice', 'sweetSlider', 'noteField', 'takeAway', 'actions'),
                  gap: 12,
                },
              },
            },
            { id: 'itemRow', component: { Row: { children: kids('itemImg', 'itemInfo'), gap: 12, align: 'center' } } },
            { id: 'itemImg', component: { Image: { url: lit(COFFEE_IMG), altText: lit('拿铁'), fit: 'cover' } } },
            { id: 'itemInfo', component: { Column: { children: kids('itemName', 'itemDesc'), gap: 4 } } },
            { id: 'itemName', component: { Text: { text: lit('燕麦拿铁 · 大杯'), usageHint: 'h3' } } },
            { id: 'itemDesc', component: { Text: { text: p('/order/desc'), usageHint: 'caption' } } },
            { id: 'divider2', component: { Divider: {} } },
          ],
        },
      },
    },
    {
      note: '第三批：输入控件。值全是 { path } 绑定 —— 组件本身不存值，值在 dataModel 里',
      msg: {
        surfaceUpdate: {
          surfaceId: 'order',
          components: [
            {
              id: 'nameField',
              component: {
                TextField: { label: lit('取餐人'), value: p('/form/name'), placeholder: lit('请输入姓名') },
              },
            },
            {
              id: 'sizeChoice',
              component: {
                MultipleChoice: {
                  label: lit('杯型'),
                  selections: p('/form/size'),
                  options: [
                    { label: lit('中杯'), value: lit('M') },
                    { label: lit('大杯'), value: lit('L') },
                    { label: lit('超大杯'), value: lit('XL') },
                  ],
                },
              },
            },
            {
              id: 'sweetSlider',
              component: {
                Slider: { label: lit('甜度'), value: p('/form/sweetness'), minValue: 0, maxValue: 100, steps: 25 },
              },
            },
            {
              id: 'noteField',
              component: {
                TextField: { label: lit('备注'), value: p('/form/note'), variant: 'longText', placeholder: lit('少冰 / 换燕麦奶…') },
              },
            },
            { id: 'takeAway', component: { CheckBox: { label: lit('外带（提供杯套）'), value: p('/form/takeAway') } } },
            {
              id: 'actions',
              component: { Row: { children: kids('submitBtn', 'priceText'), gap: 12, justify: 'between', align: 'center' } },
            },
            {
              id: 'submitBtn',
              component: {
                Button: {
                  label: lit('提交订单'),
                  variant: 'primary',
                  action: {
                    name: 'submit_order',
                    context: [
                      { key: 'size', value: p('/form/size') },
                      { key: 'sweetness', value: p('/form/sweetness') },
                      { key: 'takeAway', value: p('/form/takeAway') },
                    ],
                  },
                },
              },
            },
            { id: 'priceText', component: { Text: { text: p('/order/priceText'), usageHint: 'caption' } } },
          ],
        },
      },
    },
    {
      note: '写数据模型：结构不变、只补数据，组件立刻从空白变成有值',
      msg: {
        dataModelUpdate: {
          surfaceId: 'order',
          contents: [
            { key: 'order', valueMap: [{ key: 'desc', valueString: '38 元 · 预计 12 分钟取餐' }, { key: 'priceText', valueString: '合计 ¥38' }] },
            {
              key: 'form',
              valueMap: [
                { key: 'name', valueString: '凡人' },
                { key: 'size', valueString: 'L' },
                { key: 'sweetness', valueNumber: 50 },
                { key: 'note', valueString: '少冰' },
                { key: 'takeAway', valueBoolean: true },
              ],
            },
          ],
        },
      },
    },
    {
      note: '再补一条状态标签：同一 surface 增量更新，不需要重发整棵树',
      msg: {
        surfaceUpdate: {
          surfaceId: 'order',
          components: [
            { id: 'statusRow', component: { Row: { children: kids('statusTag', 'statusText'), gap: 8, align: 'center' } } },
            { id: 'statusTag', component: { Tag: { text: lit('口味偏好已命中'), tone: 'info' } } },
            { id: 'statusText', component: { Text: { text: lit('历史 3 单都是大杯半糖'), usageHint: 'caption' } } },
            { id: 'root', component: { Column: { children: kids('title', 'statusRow', 'sub', 'divider', 'card'), gap: 8 } } },
          ],
        },
      },
    },
  ],
  /** 用户点「提交订单」后，Agent 回什么（真机上这一段由后端生成） */
  replies: {
    submit_order: [
      {
        note: '动作回传后：Agent 只回一条数据更新 + 一张结果卡，界面增量变化',
        msg: {
          updateDataModel: {
            surfaceId: 'order',
            path: '/result',
            value: { orderId: 'CF-2217', summary: 'CF-2217 · 大杯 · 半糖 · 外带', status: '制作中', toast: '订单已提交，预计 12 分钟取餐' },
          },
        },
      },
      {
        note: '结果卡作为新组件挂到 root 尾部（id 不变即更新，新 id 即追加）',
        msg: {
          surfaceUpdate: {
            surfaceId: 'order',
            components: [
              { id: 'resultCard', component: { Card: { child: 'resultCol' } } },
              { id: 'resultCol', component: { Column: { children: kids('resultTitle', 'resultRow'), gap: 6 } } },
              { id: 'resultTitle', component: { Text: { text: lit('已提交'), usageHint: 'h3' } } },
              { id: 'resultRow', component: { Row: { children: kids('resultText', 'resultTag'), gap: 8, align: 'center' } } },
              { id: 'resultText', component: { Text: { text: p('/result/summary') } } },
              { id: 'resultTag', component: { Tag: { text: p('/result/status'), tone: 'success' } } },
              { id: 'root', component: { Column: { children: kids('title', 'statusRow', 'sub', 'divider', 'card', 'resultCard'), gap: 8 } } },
            ],
          },
        },
      },
    ],
  },
}

/** 场景二：审批表单（演示日期 / 单选 / 布尔同意 与动作双按钮） */
const APPROVAL = {
  id: 'approval',
  zh: '审批表单',
  userText: '把这条采购单整理成审批表给我。',
  messages: [
    { note: '新 surface：审批表与点单互不干扰（surfaceId 隔离）', msg: { beginRendering: { surfaceId: 'approval', root: 'root' } } },
    {
      note: '一次性下发骨架 + 字段（组件少的时候可以合批，减少往返）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'approval',
          components: [
            { id: 'root', component: { Column: { children: kids('title', 'card'), gap: 10 } } },
            { id: 'title', component: { Text: { text: lit('采购审批单 PO-88213'), usageHint: 'h2' } } },
            { id: 'card', component: { Card: { child: 'form' } } },
            {
              id: 'form',
              component: {
                Column: {
                  children: kids('applicant', 'amount', 'dateField', 'priority', 'agree', 'divider', 'actions'),
                  gap: 12,
                },
              },
            },
            { id: 'applicant', component: { TextField: { label: lit('申请人'), value: p('/form/applicant') } } },
            { id: 'amount', component: { TextField: { label: lit('金额（元）'), value: p('/form/amount'), variant: 'number' } } },
            { id: 'dateField', component: { DateTimeInput: { label: lit('期望到货日'), value: p('/form/needBy') } } },
            {
              id: 'priority',
              component: {
                MultipleChoice: {
                  label: lit('优先级'),
                  selections: p('/form/priority'),
                  options: [
                    { label: lit('普通'), value: lit('normal') },
                    { label: lit('加急'), value: lit('urgent') },
                  ],
                },
              },
            },
            { id: 'agree', component: { CheckBox: { label: lit('已确认预算科目与数量'), value: p('/form/agree') } } },
            { id: 'divider', component: { Divider: {} } },
            { id: 'actions', component: { Row: { children: kids('rejectBtn', 'approveBtn'), gap: 8, justify: 'end' } } },
            { id: 'rejectBtn', component: { Button: { label: lit('驳回'), action: { name: 'reject', context: [{ key: 'id', value: lit('PO-88213') }] } } } },
            {
              id: 'approveBtn',
              component: {
                Button: {
                  label: lit('通过'),
                  variant: 'primary',
                  action: { name: 'approve', context: [{ key: 'id', value: lit('PO-88213') }] },
                },
              },
            },
          ],
        },
      },
    },
    {
      note: '补数据：三个字段一次写进去（合并语义，不会冲掉其它字段）',
      msg: {
        dataModelUpdate: {
          surfaceId: 'approval',
          contents: [
            {
              key: 'form',
              valueMap: [
                { key: 'applicant', valueString: '刘一鸣' },
                { key: 'amount', valueNumber: 46800 },
                { key: 'needBy', valueString: '2026-11-20' },
                { key: 'priority', valueString: 'urgent' },
                { key: 'agree', valueBoolean: false },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    approve: [
      {
        note: '动作 → 后端审批 → 回两条：一条改数据、一条换按钮区（状态机思维）',
        msg: {
          updateDataModel: {
            surfaceId: 'approval',
            path: '/decision',
            value: { status: 'approved', text: '已通过 · 审批人 王敏', toast: '审批已通过' },
          },
        },
      },
      {
        note: '用新组件替换 actions 行：旧按钮消失，只留状态标签',
        msg: {
          surfaceUpdate: {
            surfaceId: 'approval',
            components: [
              { id: 'decisionRow', component: { Row: { children: kids('decisionText', 'decisionTag'), gap: 8, align: 'center' } } },
              { id: 'decisionText', component: { Text: { text: p('/decision/text') } } },
              { id: 'decisionTag', component: { Tag: { text: lit('APPROVED'), tone: 'success' } } },
              { id: 'form', component: { Column: { children: kids('applicant', 'amount', 'dateField', 'priority', 'agree', 'divider', 'decisionRow'), gap: 12 } } },
            ],
          },
        },
      },
    ],
    reject: [
      {
        note: '驳回同样只是「改数据 + 换组件」，前端不需要为每种状态写页面',
        msg: {
          updateDataModel: {
            surfaceId: 'approval',
            path: '/decision',
            value: { status: 'rejected', text: '已驳回 · 请补充预算科目', toast: '已驳回' },
          },
        },
      },
      {
        msg: {
          surfaceUpdate: {
            surfaceId: 'approval',
            components: [
              { id: 'decisionRow', component: { Row: { children: kids('decisionText', 'decisionTag'), gap: 8, align: 'center' } } },
              { id: 'decisionText', component: { Text: { text: p('/decision/text') } } },
              { id: 'decisionTag', component: { Tag: { text: lit('REJECTED'), tone: 'error' } } },
              { id: 'form', component: { Column: { children: kids('applicant', 'amount', 'dateField', 'priority', 'agree', 'divider', 'decisionRow'), gap: 12 } } },
            ],
          },
        },
      },
    ],
  },
}

/** 场景三：运行看板（template 模板重复 + 自定义组件 Progress / Tag） */
const DASHBOARD = {
  id: 'dashboard',
  zh: '运行看板',
  userText: '看下三个服务的负载情况。',
  messages: [
    { note: '看板 surface：一个 surface 可以放整块面板', msg: { beginRendering: { surfaceId: 'board', root: 'root' } } },
    {
      note: '骨架 + 汇总行（数值全部绑定，等下用 dataModelUpdate 灌进来）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'board',
          components: [
            { id: 'root', component: { Column: { children: kids('boardTitle', 'summaryRow', 'divider', 'listCard'), gap: 10 } } },
            { id: 'boardTitle', component: { Text: { text: lit('服务负载 · 近 5 分钟'), usageHint: 'h2' } } },
            { id: 'summaryRow', component: { Row: { children: kids('okTag', 'warnTag', 'avgText'), gap: 8, align: 'center' } } },
            { id: 'okTag', component: { Tag: { text: p('/summary/okText'), tone: 'success' } } },
            { id: 'warnTag', component: { Tag: { text: p('/summary/warnText'), tone: 'warning' } } },
            { id: 'avgText', component: { Text: { text: p('/summary/avgText'), usageHint: 'caption' } } },
            { id: 'divider', component: { Divider: {} } },
            { id: 'listCard', component: { Card: { child: 'list' } } },
            {
              id: 'list',
              component: {
                /* 关键：List 的 children 用 template，一个组件定义按数组长度重复渲染 */
                List: { children: { template: { dataBinding: '/services', componentId: 'svcCard' } }, gap: 8 },
              },
            },
            { id: 'svcCard', component: { Card: { child: 'svcRow' } } },
            { id: 'svcRow', component: { Row: { children: kids('svcIcon', 'svcInfo', 'svcProgress'), gap: 10, align: 'center' } } },
            { id: 'svcIcon', component: { Icon: { name: p('icon') } } },
            { id: 'svcInfo', component: { Column: { children: kids('svcName', 'svcMeta'), gap: 2 } } },
            { id: 'svcName', component: { Text: { text: p('name') } } },
            { id: 'svcMeta', component: { Text: { text: p('meta'), usageHint: 'caption' } } },
            { id: 'svcProgress', component: { Progress: { label: lit('负载'), value: p('load') } } },
          ],
        },
      },
    },
    {
      note: '灌数据：数组里的每个对象对应一个模板实例，模板内的相对路径自动落到该项上',
      msg: {
        dataModelUpdate: {
          surfaceId: 'board',
          contents: [
            {
              key: 'summary',
              valueMap: [
                { key: 'okText', valueString: '2 个正常' },
                { key: 'warnText', valueString: '1 个偏高' },
                { key: 'avgText', valueString: '平均负载 61%' },
              ],
            },
            {
              key: 'services',
              valueList: [
                {
                  valueMap: [
                    { key: 'name', valueString: 'api-gateway' },
                    { key: 'meta', valueString: '12 实例 · 延迟 38ms' },
                    { key: 'load', valueNumber: 42 },
                    { key: 'icon', valueString: 'check' },
                  ],
                },
                {
                  valueMap: [
                    { key: 'name', valueString: 'order-service' },
                    { key: 'meta', valueString: '8 实例 · 延迟 126ms' },
                    { key: 'load', valueNumber: 88 },
                    { key: 'icon', valueString: 'warning' },
                  ],
                },
                {
                  valueMap: [
                    { key: 'name', valueString: 'search-index' },
                    { key: 'meta', valueString: '4 实例 · 延迟 54ms' },
                    { key: 'load', valueNumber: 53 },
                    { key: 'icon', valueString: 'truck' },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
    {
      note: '数据变更只发数据：把 order-service 的负载从 88 改成 64，界面那一行自动变',
      msg: {
        dataModelUpdate: {
          surfaceId: 'board',
          path: '/services/1',
          contents: [{ key: 'load', valueNumber: 64 }, { key: 'meta', valueString: '8 实例 · 延迟 92ms · 已扩容' }],
        },
      },
    },
    {
      note: '这一条是故意的：Agent 幻觉出一个未登记的 Iframe 组件，渲染器直接拦截并显示占位块 —— 白名单的实际效果',
      msg: {
        surfaceUpdate: {
          surfaceId: 'board',
          components: [
            { id: 'rogue', component: { Iframe: { src: 'https://evil.example.com' } } },
            { id: 'root', component: { Column: { children: kids('boardTitle', 'summaryRow', 'divider', 'listCard', 'rogue'), gap: 10 } } },
          ],
        },
      },
    },
  ],
  replies: {},
}

/* 内联 SVG 封面：data:image 协议，离线可用，也顺带演示 isSafeUrl 白名单 */
const POSTER_IMG = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23f7c873'/%3E%3Cstop offset='1' stop-color='%23d97706'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3Ccircle cx='520' cy='86' r='52' fill='%23ffffff' opacity='0.35'/%3E%3Ctext x='48' y='186' font-size='44' fill='%23ffffff' font-family='sans-serif'%3E%E7%A7%8B%E6%97%A5%E9%99%90%E5%AE%9A%3C/text%3E%3Ctext x='48' y='234' font-size='22' fill='%23ffffff' opacity='0.85' font-family='sans-serif'%3E%E6%A1%82%E8%8A%B1%E4%B9%8C%E9%BE%99%E6%8B%BF%E9%93%81%3C/text%3E%3C/svg%3E"

/** 结论文案：由唯一真源算出，和同一份脚本里的图表 series 永远一致 */
const REVENUE_SUMMARY = analyzePair(REVENUE_DATASET)
const pctText = (n) => `${n > 0 ? '+' : ''}${n}%`
const valueList = (arr) => ({ valueList: arr.map((value) => ({ valueNumber: value })) })

/** 分析报告的结论文案（Markdown 长文本，演示 heading / 列表 / 加粗混排） */
const SUMMARY_MD = `## 合计 ¥${REVENUE_SUMMARY.total.toFixed(1)} 万，环比 **${pctText(REVENUE_SUMMARY.mom)}**

- **${REVENUE_SUMMARY.top.name}**占 ${Math.round(REVENUE_SUMMARY.top.share)}%，是本期最大渠道
- **${REVENUE_SUMMARY.small.name}**仅 ${REVENUE_SUMMARY.small.value.toFixed(1)} 万，体量最小
- **${REVENUE_SUMMARY.worst.name}**环比 ${pctText(REVENUE_SUMMARY.worst.mom)}，掉得最多`

/** 分析报告脚注 */
const FOOTNOTE_MD = `> 口径：已剔除退款与测试单；外卖数据延迟约 2 小时。
> 图表与表格使用的是**同一份数据**，切换视图不会重新请求后端。`

/** 场景四：经营分析（Markdown 文案 + 图表/表格可切换 + 增量补脚注） */
const INSIGHT = {
  id: 'insight',
  zh: '经营分析',
  userText: '把上周各渠道的营收整理成一页分析，最好能直接给老板看。',
  messages: [
    { note: '建 surface：报表型界面通常一个 surface 装一整页', msg: { beginRendering: { surfaceId: 'insight', root: 'root' } } },
    {
      note: '第一批：骨架。此时还没有任何数据，但布局已经可见 —— 空态由组件自己兜底，不用等数据才出界面',
      msg: {
        surfaceUpdate: {
          surfaceId: 'insight',
          components: [
            { id: 'root', component: { Column: { children: kids('headRow', 'divider', 'summaryCard', 'viewCard', 'conclRow'), gap: 10 } } },
            { id: 'headRow', component: { Row: { children: kids('title', 'rangeTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit(`${REVENUE_DATASET.range}经营分析`), usageHint: 'h2' } } },
            { id: 'rangeTag', component: { Tag: { text: p('/meta/range'), tone: 'info' } } },
            { id: 'divider', component: { Divider: {} } },
            { id: 'summaryCard', component: { Card: { child: 'summaryCol' } } },
            { id: 'summaryCol', component: { Column: { children: kids('summaryTitle', 'summaryMd'), gap: 4 } } },
            { id: 'summaryTitle', component: { Text: { text: lit('一句话结论'), usageHint: 'h3' } } },
            { id: 'summaryMd', component: { Markdown: { text: p('/report/summary') } } },
            { id: 'viewCard', component: { Card: { child: 'viewCol' } } },
            { id: 'viewCol', component: { Column: { children: kids('view'), gap: 4 } } },
            {
              id: 'view',
              component: {
                /* 关键：只给一份数据 + 允许的视图，图 / 表切换由客户端完成 */
                DataView: {
                  views: ['chart', 'table'],
                  chartType: 'bar',
                  title: p('/report/viewTitle'),
                  categories: p('/report/categories'),
                  series: p('/report/series'),
                  unit: lit(REVENUE_DATASET.unit),
                  height: 240,
                  filename: lit('渠道营收.csv'),
                },
              },
            },
            { id: 'conclRow', component: { Row: { children: kids('conclTag', 'conclText'), gap: 8, align: 'center' } } },
            { id: 'conclTag', component: { Tag: { text: lit('待关注'), tone: 'warning' } } },
            { id: 'conclText', component: { Text: { text: p('/report/conclusion') } } },
          ],
        },
      },
    },
    {
      note: '一次灌数据：categories + series 就是图表的全部输入，表格用的也是这一份，不需要为表格再发一遍',
      msg: {
        dataModelUpdate: {
          surfaceId: 'insight',
          contents: [
            { key: 'meta', valueMap: [{ key: 'range', valueString: REVENUE_DATASET.range }] },
            {
              key: 'report',
              valueMap: [
                { key: 'summary', valueString: SUMMARY_MD },
                { key: 'viewTitle', valueString: `渠道营收对比（${REVENUE_DATASET.unit}）` },
                {
                  key: 'categories',
                  valueList: REVENUE_DATASET.categories.map((name) => ({ valueString: name })),
                },
                {
                  key: 'series',
                  valueList: REVENUE_DATASET.series.map((row) => ({
                    valueMap: [
                      { key: 'name', valueString: row.name },
                      { key: 'data', ...valueList(row.data) },
                    ],
                  })),
                },
                { key: 'conclusion', valueString: `${REVENUE_SUMMARY.worst.name}环比 ${pctText(REVENUE_SUMMARY.worst.mom)}，建议排查对应渠道的履约时效。` },
                { key: 'footnote', valueString: FOOTNOTE_MD },
              ],
            },
          ],
        },
      },
    },
    {
      note: '再补一条脚注：id 稳定时只增量下发新组件 + 重挂 root.children，已渲染的卡片不会被重建',
      msg: {
        surfaceUpdate: {
          surfaceId: 'insight',
          components: [
            { id: 'footnote', component: { Markdown: { text: p('/report/footnote'), maxHeight: 160 } } },
            { id: 'root', component: { Column: { children: kids('headRow', 'divider', 'summaryCard', 'viewCard', 'conclRow', 'footnote'), gap: 10 } } },
          ],
        },
      },
    },
  ],
  replies: {},
}

/** 场景五：图文内容（图片 + 长文案 Markdown + 模板重复的标签 + 动作回传） */
const CONTENT = {
  id: 'content',
  zh: '图文内容',
  userText: '给秋季新品写一段小程序推文，配张封面图。',
  messages: [
    { note: '图文型 surface：图片 / 标题 / 正文 / 标签 / 操作区，顺序即阅读顺序', msg: { beginRendering: { surfaceId: 'poster', root: 'root' } } },
    {
      note: '第一批：图片与正文先占位（url 与 text 都是绑定，数据到了才出现内容）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'poster',
          components: [
            { id: 'root', component: { Column: { children: kids('cover', 'title', 'metaRow', 'body', 'tagList', 'actions'), gap: 10 } } },
            { id: 'cover', component: { Image: { url: p('/poster/cover'), altText: p('/poster/alt'), fit: 'cover', usageHint: 'cover' } } },
            { id: 'title', component: { Text: { text: p('/poster/title'), usageHint: 'h2' } } },
            { id: 'metaRow', component: { Row: { children: kids('kindTag', 'readText'), gap: 6, align: 'center' } } },
            { id: 'kindTag', component: { Tag: { text: lit('小程序图文'), tone: 'info' } } },
            { id: 'readText', component: { Text: { text: lit('约 400 字 · 阅读 1 分钟'), usageHint: 'caption' } } },
            { id: 'body', component: { Markdown: { text: p('/poster/body'), maxHeight: 320 } } },
            {
              id: 'tagList',
              component: {
                /* 标签数量由数据决定：template 按数组长度重复，不用为每个标签写组件。
                   用 Row 而不是 List：标签要横排，List 是纵向列表。 */
                Row: { children: { template: { dataBinding: '/poster/tags', componentId: 'tagItem' } }, gap: 6, align: 'center' },
              },
            },
            { id: 'tagItem', component: { Tag: { text: p('text'), tone: p('tone') } } },
            { id: 'actions', component: { Row: { children: kids('copyBtn', 'regenBtn'), gap: 8, justify: 'end' } } },
            {
              id: 'copyBtn',
              component: {
                Button: {
                  label: lit('复制文案'),
                  variant: 'primary',
                  action: { name: 'copy_text', context: [{ key: 'text', value: p('/poster/body') }] },
                },
              },
            },
            { id: 'regenBtn', component: { Button: { label: lit('换一版'), action: { name: 'regenerate', context: [{ key: 'id', value: lit('poster') }] } } } },
          ],
        },
      },
    },
    {
      note: '写数据：封面是 data:image（离线可跑），正文是 Markdown，标签是对象数组',
      msg: {
        dataModelUpdate: {
          surfaceId: 'poster',
          contents: [
            {
              key: 'poster',
              valueMap: [
                { key: 'cover', valueString: POSTER_IMG },
                { key: 'alt', valueString: '秋日限定 · 桂花乌龙拿铁' },
                { key: 'title', valueString: '秋日的第一杯：桂花乌龙拿铁' },
                {
                  key: 'body',
                  valueString: `### 为什么是桂花

桂花香气温和，配上焙火轻的乌龙茶底，**不抢奶味**，冷热都好喝。

### 本周活动

| 规格 | 原价 | 活动价 |
| --- | --- | --- |
| 中杯 | 32 | **26** |
| 大杯 | 36 | **29** |

- 第二杯半价，仅限门店与小程序
- 每日 14:00 后供应，售完即止

> 小提示：少冰更能喝出桂花尾香。`,
                },
                {
                  key: 'tags',
                  valueList: [
                    { valueMap: [{ key: 'text', valueString: '#秋季限定' }, { key: 'tone', valueString: 'warning' }] },
                    { valueMap: [{ key: 'text', valueString: '#桂花乌龙' }, { key: 'tone', valueString: 'info' }] },
                    { valueMap: [{ key: 'text', valueString: '#第二杯半价' }, { key: 'tone', valueString: 'success' }] },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    /** 「换一版」：只改数据，结构一行不动 —— 这是声明式界面最省事的地方 */
    regenerate: [
      {
        note: '重写同一份数据：标题、正文、标签全换，组件树完全不用重发',
        msg: {
          dataModelUpdate: {
            surfaceId: 'poster',
            contents: [
              {
                key: 'poster',
                valueMap: [
                  { key: 'title', valueString: '桂花落进拿铁里，秋天就有了味道' },
                  {
                    key: 'body',
                    valueString: `### 一杯有季节感的拿铁

我们把**金桂**窨制的乌龙茶汤，兑进 4℃ 冷藏的鲜牛乳里。

- 前调：桂花蜜的甜香
- 中调：乌龙焙火气
- 尾调：牛奶的回甘

> 冷饮建议少冰，热饮建议 55℃，风味最完整。`,
                  },
                  {
                    key: 'tags',
                    valueList: [
                      { valueMap: [{ key: 'text', valueString: '#金桂窨制' }, { key: 'tone', valueString: 'warning' }] },
                      { valueMap: [{ key: 'text', valueString: '#冷热皆宜' }, { key: 'tone', valueString: 'info' }] },
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
    ],
  },
}

/** 全部场景 */
export const A2UI_SCENARIOS = [ORDER, APPROVAL, DASHBOARD, INSIGHT, CONTENT]

/**
 * 按 id 取场景。
 * @param {string} id 场景 id
 * @returns {object} 场景
 */
export function getA2uiScenario(id) {
  return A2UI_SCENARIOS.find((s) => s.id === id) || A2UI_SCENARIOS[0]
}
