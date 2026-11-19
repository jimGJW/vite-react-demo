/**
 * a2uiWorkCases.js · 十个「实际工作」A2UI 案例（可载入渲染台逐帧播放）
 * ===============================================================
 * a2uiScenarios.js 讲的是**协议能力**（表单 / 审批 / 看板 / 图文各一份）；
 * 这份文件讲的是**业务现场**：报销、采购、OKR、招聘、库存、客服、活动、入职，
 * 每个都按真实系统里的界面来写，并标注「哪一步是这个场景的关键」。
 *
 * 十份脚本刻意覆盖了白名单里的全部交互件：
 *   TextField / MultipleChoice / CheckBox / Slider / DateTimeInput / Button / Progress / DataTable / DataView / Image
 * 这样把案例抄到自己项目里时，需要哪个控件都有现成写法。
 *
 * 三条写业务脚本的经验：
 *   1. 「能改」比「好看」重要 —— 表单类先把可编辑控件挂稳，再加装饰；
 *   2. 只读看板也要留动作 —— 没有下一步动作的看板，业务方看完还得去别的系统操作；
 *   3. 动作只回传「名字 + 上下文」—— 具体改什么由后端再查一遍，前端不替后端做判断。
 *
 * 注意：文案属于 Agent 的产出内容（数据），不做 i18n（与 a2uiScenarios 一致）。
 *
 * 每个案例的字段契约（页面 / 案例库 / 单测都按这张表消费）：
 *   id         案例 id（场景选择器 value + 「已载入」高亮判据，全局唯一）
 *   zh         案例名（展示用，属数据）
 *   group      岗位分组（案例库筛选维度，从数据派生）
 *   pain       真实痛点（为什么现有系统做不到，才需要 Agent 现场拼界面）
 *   capability 用到的界面能力（案例卡标签；文档表里对应「用到的组件」列）
 *   keywords   对话触发词（workCaseChat.js 用：输入框里说这句话就直接生成该界面；
 *              挑词要具体、互不重叠，别放「帮我 / 数据」这类泛词 —— 单测钉死了不误命中）
 *   userText   用户那句话（案例卡展示；真机上就是发给 Agent 的 prompt）
 *   messages   消息脚本 [{ note, msg }]：note 是教学注解（右侧消息流显示），msg 是协议消息
 *   replies    { 动作名: [{ note, msg }] }：用户点按钮后 Agent 回的增量消息（只改数据，不重发结构）
 *
 * 三条硬约束（单测会红）：首条消息必须是 createSurface；components 里引用的 id 必须存在；
 * replies 的键必须在某个 Button.action.name 里出现过（否则这段回复永远不会被触发）。
 */

/* 两个新增界面案例的表格数据与判定结果取自 data/datasets.js（见 BE-01）；
   按钮只回传动作名 + 上下文，决策由后端补发（见 BE-08）。 */
import { SCHEDULE_DATASET, RISK_DATASET } from '../datasets.js'

/** 字面量字符串 */
const lit = (s) => ({ literalString: s })
/** 数据绑定 */
const p = (path) => ({ path })
/** children 显式列表 */
const kids = (...ids) => ({ explicitList: ids })

/* 活动主视觉：内联 SVG（离线可用，也顺带演示 isSafeUrl 只放行 data:image） */
const CAMPAIGN_COVER = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='300'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23111827'/%3E%3Cstop offset='1' stop-color='%23b45309'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='300' fill='url(%23g)'/%3E%3Ctext x='40' y='150' font-size='40' fill='%23ffffff' font-family='sans-serif'%3E%E5%85%A5%E5%86%AC%E7%AC%AC%E4%B8%80%E6%9D%AF%3C/text%3E%3Ctext x='40' y='196' font-size='20' fill='%23ffffff' opacity='0.8' font-family='sans-serif'%3E11.15 - 11.30 %C2%B7 %E5%85%A8%E5%9C%BA 8 %E6%8A%98%3C/text%3E%3C/svg%3E"

/* ————————————————— 一、差旅报销填报 ————————————————— */
const EXPENSE_FORM = {
  id: 'case-expense-form',
  zh: '报销 · 差旅费用填报',
  group: '财务与审批',
  pain: '员工在三个系统之间抄金额，科目选错要退回重填',
  capability: ['表单 + 数据绑定', '单选 / 复选 / 日期', '提交动作回传'],
  keywords: ['填一张', '报销单', '填报', '差旅费', '报销'],
  userText: '帮我填一张杭州出差的报销单。',
  messages: [
    {
      note: '建 surface：报销单是一个独立 surface，换一张单换一个 surfaceId',
      msg: { beginRendering: { surfaceId: 'expense', root: 'root' } },
    },
    {
      note: '先出骨架 + 只读摘要：金额和行程由系统带出，员工不需要重抄',
      msg: {
        surfaceUpdate: {
          surfaceId: 'expense',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'divider', 'tripCard', 'formCard'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'tripTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('差旅费用报销单'), usageHint: 'h2' } } },
            { id: 'tripTag', component: { Tag: { text: p('/trip/status'), tone: 'info' } } },
            { id: 'divider', component: { Divider: {} } },
            { id: 'tripCard', component: { Card: { child: 'tripCol' } } },
            { id: 'tripCol', component: { Column: { children: kids('tripMd'), gap: 4 } } },
            { id: 'tripMd', component: { Markdown: { text: p('/trip/summary'), maxHeight: 120 } } },
            { id: 'formCard', component: { Card: { title: lit('填写明细'), child: 'form' } } },
          ],
        },
      },
    },
    {
      note: '再挂可编辑控件：每个控件的 value 都是 { path }，组件本身不存值',
      msg: {
        surfaceUpdate: {
          surfaceId: 'expense',
          components: [
            { id: 'form', component: { Column: { children: kids('catChoice', 'amountField', 'dateField', 'invoiceCheck', 'noteField', 'actions'), gap: 10 } } },
            {
              id: 'catChoice',
              component: {
                MultipleChoice: {
                  label: lit('费用类型'),
                  selections: p('/form/category'),
                  options: [
                    { label: lit('交通'), value: lit('traffic') },
                    { label: lit('住宿'), value: lit('hotel') },
                    { label: lit('餐饮'), value: lit('meal') },
                    { label: lit('其他'), value: lit('other') },
                  ],
                },
              },
            },
            { id: 'amountField', component: { TextField: { label: lit('金额（元）'), value: p('/form/amount'), placeholder: lit('例如 1080'), variant: 'number' } } },
            { id: 'dateField', component: { DateTimeInput: { label: lit('发生日期'), value: p('/form/date') } } },
            { id: 'invoiceCheck', component: { CheckBox: { label: lit('已取得增值税发票'), value: p('/form/hasInvoice') } } },
            { id: 'noteField', component: { TextField: { label: lit('事由'), value: p('/form/note'), variant: 'longText', placeholder: lit('简要说明业务事由，超标需说明原因') } } },
            { id: 'actions', component: { Row: { children: kids('draftBtn', 'submitBtn', 'totalText'), gap: 10, justify: 'between', align: 'center' } } },
            {
              id: 'draftBtn',
              component: { Button: { label: lit('存草稿'), action: { name: 'save_draft', context: [{ key: 'amount', value: p('/form/amount') }] } } },
            },
            {
              id: 'submitBtn',
              component: {
                Button: {
                  label: lit('提交审批'),
                  variant: 'primary',
                  action: {
                    name: 'submit_expense',
                    context: [
                      { key: 'category', value: p('/form/category') },
                      { key: 'amount', value: p('/form/amount') },
                      { key: 'date', value: p('/form/date') },
                      { key: 'hasInvoice', value: p('/form/hasInvoice') },
                    ],
                  },
                },
              },
            },
            { id: 'totalText', component: { Text: { text: p('/trip/limitText'), usageHint: 'caption' } } },
          ],
        },
      },
    },
    {
      note: '最后写数据：行程与标准来自系统，表单默认值来自上一张单（这才是「不用重填」）',
      msg: {
        dataModelUpdate: {
          surfaceId: 'expense',
          contents: [
            {
              key: 'trip',
              valueMap: [
                { key: 'status', valueString: '待提交' },
                { key: 'summary', valueString: '**行程**：杭州 · 11-10 ~ 11-12（3 天）\n\n**出差事由**：客户现场实施\n\n**住宿标准**：¥900/晚 · 市内交通 ¥100/天' },
                { key: 'limitText', valueString: '当前提交 1 笔，本次上限 ¥2,700' },
              ],
            },
            {
              key: 'form',
              valueMap: [
                { key: 'category', valueString: 'hotel' },
                { key: 'amount', valueNumber: 1080 },
                { key: 'date', valueString: '2026-11-10' },
                { key: 'hasInvoice', valueBoolean: true },
                { key: 'note', valueString: '' },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    submit_expense: [
      {
        note: 'Agent 回执：不改界面结构，只补两条数据（状态 + 单号），这就是增量更新的价值',
        msg: {
          dataModelUpdate: {
            surfaceId: 'expense',
            contents: [
              {
                key: 'trip',
                valueMap: [
                  { key: 'status', valueString: '已提交 · EXP-77121' },
                  { key: 'summary', valueString: '**已提交**：EXP-77121\n\n审批人：张敏（直属主管）→ 财务复核\n\n预计 1 个工作日内到账。超标 ¥180 由个人承担，已从本次金额中扣除。' },
                ],
              },
            ],
          },
        },
      },
    ],
    save_draft: [
      {
        note: '存草稿：只回报一句状态，界面其余部分不动',
        msg: {
          dataModelUpdate: {
            surfaceId: 'expense',
            contents: [{ key: 'trip', valueMap: [{ key: 'status', valueString: '已存草稿' }] }],
          },
        },
      },
    ],
  },
}

/* ————————————————— 二、采购申请审批 ————————————————— */
const APPROVAL = {
  id: 'case-approval',
  zh: '审批 · 采购申请',
  group: '财务与审批',
  pain: '审批人只看到一个金额，看不到比价与预算占用，只能凭感觉点通过',
  capability: ['只读摘要 + 决策依据', '双按钮动作', '通过 / 驳回各有回复'],
  keywords: ['采购申请', '该不该批', '审批', '批不批', '驳回'],
  userText: '这条采购申请该不该批？',
  messages: [
    {
      note: '建 surface：审批面板的关键是「决策依据」，不是把表单再显示一遍',
      msg: { beginRendering: { surfaceId: 'approval', root: 'root' } },
    },
    {
      note: '结构：标题 + 金额卡 + 比价表 + 预算占用 + 动作区',
      msg: {
        surfaceUpdate: {
          surfaceId: 'approval',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'amountCard', 'compareTable', 'reasonMd', 'actions'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'levelTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: p('/req/title'), usageHint: 'h2' } } },
            { id: 'levelTag', component: { Tag: { text: p('/req/level'), tone: 'warning' } } },
            { id: 'amountCard', component: { Card: { child: 'amountMd' } } },
            { id: 'amountMd', component: { Markdown: { text: p('/req/amountMd') } } },
            { id: 'compareTable', component: { DataTable: { columns: p('/req/columns'), rows: p('/req/quotes'), filename: lit('采购比价.csv'), height: 150 } } },
            { id: 'reasonMd', component: { Markdown: { text: p('/req/reason'), maxHeight: 130 } } },
            { id: 'actions', component: { Row: { children: kids('rejectBtn', 'approveBtn'), gap: 8, justify: 'end' } } },
            {
              id: 'rejectBtn',
              component: {
                Button: {
                  label: lit('驳回'),
                  action: { name: 'reject', context: [{ key: 'reqId', value: p('/req/id') }] },
                },
              },
            },
            {
              id: 'approveBtn',
              component: {
                Button: {
                  label: lit('通过'),
                  variant: 'primary',
                  action: { name: 'approve', context: [{ key: 'reqId', value: p('/req/id') }, { key: 'amount', value: p('/req/amount') }] },
                },
              },
            },
          ],
        },
      },
    },
    {
      note: '数据：金额、比价、预算占用三块一起给 —— 审批人一屏看完就能决策',
      msg: {
        dataModelUpdate: {
          surfaceId: 'approval',
          contents: [
            {
              key: 'req',
              valueMap: [
                { key: 'id', valueString: 'PR-2026-0412' },
                { key: 'title', valueString: '研发部 12 台显示器采购' },
                { key: 'level', valueString: '金额 3 万以上需二级审批' },
                { key: 'amount', valueNumber: 31200 },
                { key: 'amountMd', valueString: '**申请金额 ¥31,200**（12 台 × ¥2,600）\n\n预算科目：研发设备 · **剩余 ¥48,600 / 季度额度 ¥120,000**' },
                {
                  key: 'columns',
                  valueList: [
                    { valueMap: [{ key: 'key', valueString: 'vendor' }, { key: 'title', valueString: '供应商' }] },
                    { valueMap: [{ key: 'key', valueString: 'price' }, { key: 'title', valueString: '单价' }] },
                    { valueMap: [{ key: 'key', valueString: 'eta' }, { key: 'title', valueString: '交期' }] },
                    { valueMap: [{ key: 'key', valueString: 'note' }, { key: 'title', valueString: '备注' }] },
                  ],
                },
                {
                  key: 'quotes',
                  valueList: [
                    {
                      valueMap: [
                        { key: 'key', valueString: 'q1' },
                        { key: 'vendor', valueString: 'A 供应商（现用）' },
                        { key: 'price', valueString: '¥2,600' },
                        { key: 'eta', valueString: '5 天' },
                        { key: 'note', valueString: '含 3 年上门' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'key', valueString: 'q2' },
                        { key: 'vendor', valueString: 'B 供应商' },
                        { key: 'price', valueString: '¥2,380' },
                        { key: 'eta', valueString: '12 天' },
                        { key: 'note', valueString: '保修 1 年' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'key', valueString: 'q3' },
                        { key: 'vendor', valueString: 'C 供应商' },
                        { key: 'price', valueString: '¥2,720' },
                        { key: 'eta', valueString: '3 天' },
                        { key: 'note', valueString: '含校色服务' },
                      ],
                    },
                  ],
                },
                { key: 'reason', valueString: '**为什么选 A**：比 B 贵 ¥2,640，但含 3 年上门且交期 5 天，B 的 12 天交期会拖到项目上线之后。\n\n**风险**：本季度设备预算已用 59%，通过后剩 ¥17,400。' },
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
        note: '通过：只补数据（状态 + 下一节点），组件一个都不用重发',
        msg: {
          dataModelUpdate: {
            surfaceId: 'approval',
            contents: [
              {
                key: 'req',
                valueMap: [
                  { key: 'level', valueString: '已通过 · 待财务复核' },
                  { key: 'reason', valueString: '**审批结果**：已通过（张敏 · 11-12 16:41）\n\n已推送财务复核与 PO 创建，预计 30 分钟内出采购单。' },
                ],
              },
            ],
          },
        },
      },
    ],
    reject: [
      {
        note: '驳回：同样只补数据，把原因写回摘要，申请人能直接看到为什么',
        msg: {
          dataModelUpdate: {
            surfaceId: 'approval',
            contents: [
              {
                key: 'req',
                valueMap: [
                  { key: 'level', valueString: '已驳回' },
                  { key: 'reason', valueString: '**驳回原因**：本季度设备预算剩余不足，建议拆分到 Q1 申请，或先采购 6 台。' },
                ],
              },
            ],
          },
        },
      },
    ],
  },
}

/* ————————————————— 三、季度 OKR 看板 ————————————————— */
const OKR = {
  id: 'case-okr',
  zh: '管理 · 季度 OKR 看板',
  group: '数据与分析',
  pain: 'OKR 写在文档里，进度靠人肉更新，季度末才发现跑偏',
  capability: ['template 重复', 'Progress 绑定', '状态标签'],
  keywords: ['okr', '季度进度', '目标进度', '团队进度'],
  userText: '看下研发团队这季度的 OKR 进度。',
  messages: [
    {
      note: '建 surface：看板类界面一次建好，之后只更新数据',
      msg: { beginRendering: { surfaceId: 'okr', root: 'root' } },
    },
    {
      note: '关键写法：List + template 绑定数组 —— 组件只写一次，条目数由数据决定',
      msg: {
        surfaceUpdate: {
          surfaceId: 'okr',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'divider', 'kpiRow', 'listCard'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'quarterTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: p('/okr/title'), usageHint: 'h2' } } },
            { id: 'quarterTag', component: { Tag: { text: p('/okr/quarter'), tone: 'info' } } },
            { id: 'divider', component: { Divider: {} } },
            { id: 'kpiRow', component: { Row: { children: kids('kpiMd'), gap: 8 } } },
            { id: 'kpiMd', component: { Markdown: { text: p('/okr/kpi') } } },
            { id: 'listCard', component: { Card: { title: lit('关键结果'), child: 'krList' } } },
            { id: 'krList', component: { List: { children: { template: { dataBinding: '/okr/items', componentId: 'krRow' } }, gap: 12 } } },
            { id: 'krRow', component: { Column: { children: kids('krHead', 'krProgress'), gap: 4 } } },
            { id: 'krHead', component: { Row: { children: kids('krName', 'krTag'), gap: 6, justify: 'between', align: 'center' } } },
            { id: 'krName', component: { Text: { text: p('name'), usageHint: 'body' } } },
            { id: 'krTag', component: { Tag: { text: p('state'), tone: p('tone') } } },
            { id: 'krProgress', component: { Progress: { label: p('owner'), value: p('value'), tone: p('tone') } } },
          ],
        },
      },
    },
    {
      note: '数据：5 条 KR，各自带负责人 / 进度 / 状态；进度 60% 以下标红靠 tone 字段控制',
      msg: {
        dataModelUpdate: {
          surfaceId: 'okr',
          contents: [
            {
              key: 'okr',
              valueMap: [
                { key: 'title', valueString: '研发团队 · Q4 OKR' },
                { key: 'quarter', valueString: '2026 Q4 · 第 7 周 / 13 周' },
                { key: 'kpi', valueString: '**整体进度 62%**（时间进度 54%，略超前）\n\n- 目标 O1：把线上事故数压到每月 ≤ 2 起\n- 目标 O2：交付效率提升 20%' },
                {
                  key: 'items',
                  valueList: [
                    {
                      valueMap: [
                        { key: 'name', valueString: 'KR1 支付链路 P1 事故 ≤ 2 起/月' },
                        { key: 'owner', valueString: '李维 · 已完成 8/10' },
                        { key: 'value', valueNumber: 80 },
                        { key: 'state', valueString: '正常' },
                        { key: 'tone', valueString: 'success' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'name', valueString: 'KR2 核心接口 P99 降到 220ms' },
                        { key: 'owner', valueString: '王琳 · 当前 268ms' },
                        { key: 'value', valueNumber: 55 },
                        { key: 'state', valueString: '落后' },
                        { key: 'tone', valueString: 'warning' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'name', valueString: 'KR3 需求平均交付周期 9 天 → 7 天' },
                        { key: 'owner', valueString: '张敏 · 当前 8.2 天' },
                        { key: 'value', valueNumber: 68 },
                        { key: 'state', valueString: '正常' },
                        { key: 'tone', valueString: 'success' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'name', valueString: 'KR4 自动化测试覆盖率 45% → 60%' },
                        { key: 'owner', valueString: '陈昊 · 当前 51%' },
                        { key: 'value', valueNumber: 40 },
                        { key: 'state', valueString: '风险' },
                        { key: 'tone', valueString: 'error' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'name', valueString: 'KR5 前端包体 1.8MB → 1.4MB' },
                        { key: 'owner', valueString: '周洁 · 当前 1.52MB' },
                        { key: 'value', valueNumber: 72 },
                        { key: 'state', valueString: '正常' },
                        { key: 'tone', valueString: 'success' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {},
}

/* ————————————————— 四、招聘候选人对比 ————————————————— */
const RECRUIT = {
  id: 'case-recruit',
  zh: '招聘 · 候选人对比',
  group: '客服与运营',
  pain: '面试记录散在三个人手里，比较只能凭印象',
  capability: ['结构化表格', '评分结论', '一键约面'],
  keywords: ['候选人', '面试', '招聘', '简历', '约面'],
  userText: '这三个后端候选人帮我拉个对比。',
  messages: [
    {
      note: '建 surface',
      msg: { beginRendering: { surfaceId: 'recruit', root: 'root' } },
    },
    {
      note: '结构：标题 + 结构化表格 + 结论 + 动作',
      msg: {
        surfaceUpdate: {
          surfaceId: 'recruit',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'tableCard', 'noteMd', 'actions'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'posTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('候选人对比 · 后端工程师（P6）'), usageHint: 'h2' } } },
            { id: 'posTag', component: { Tag: { text: p('/pos/status'), tone: 'info' } } },
            { id: 'tableCard', component: { Card: { title: lit('面试评分（5 分制）'), child: 'table' } } },
            { id: 'table', component: { DataTable: { columns: p('/pos/columns'), rows: p('/pos/rows'), filename: lit('候选人对比.csv'), height: 190 } } },
            { id: 'noteMd', component: { Markdown: { text: p('/pos/note'), maxHeight: 150 } } },
            { id: 'actions', component: { Row: { children: kids('copyBtn', 'inviteBtn'), gap: 8, justify: 'end' } } },
            { id: 'copyBtn', component: { Button: { label: lit('复制对比'), action: { name: 'copy_text', context: [{ key: 'text', value: p('/pos/note') }] } } } },
            { id: 'inviteBtn', component: { Button: { label: lit('约下一轮'), variant: 'primary', action: { name: 'invite', context: [{ key: 'candidate', value: p('/pos/top') }] } } } },
          ],
        },
      },
    },
    {
      note: '数据：列定义与行数据都走绑定，加一个候选人只需多一行数据',
      msg: {
        dataModelUpdate: {
          surfaceId: 'recruit',
          contents: [
            {
              key: 'pos',
              valueMap: [
                { key: 'status', valueString: '3 人已面 · 待定 1 人' },
                { key: 'top', valueString: '刘洋' },
                {
                  key: 'columns',
                  valueList: [
                    { valueMap: [{ key: 'key', valueString: 'name' }, { key: 'title', valueString: '候选人' }] },
                    { valueMap: [{ key: 'key', valueString: 'years' }, { key: 'title', valueString: '经验' }] },
                    { valueMap: [{ key: 'key', valueString: 'code' }, { key: 'title', valueString: '编码' }] },
                    { valueMap: [{ key: 'key', valueString: 'design' }, { key: 'title', valueString: '设计' }] },
                    { valueMap: [{ key: 'key', valueString: 'comm' }, { key: 'title', valueString: '沟通' }] },
                    { valueMap: [{ key: 'key', valueString: 'ask' }, { key: 'title', valueString: '期望' }] },
                  ],
                },
                {
                  key: 'rows',
                  valueList: [
                    {
                      valueMap: [
                        { key: 'key', valueString: 'c1' },
                        { key: 'name', valueString: '刘洋' },
                        { key: 'years', valueString: '6 年' },
                        { key: 'code', valueString: '4.5' },
                        { key: 'design', valueString: '4.0' },
                        { key: 'comm', valueString: '4.5' },
                        { key: 'ask', valueString: '45K' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'key', valueString: 'c2' },
                        { key: 'name', valueString: '孙蕊' },
                        { key: 'years', valueString: '8 年' },
                        { key: 'code', valueString: '4.0' },
                        { key: 'design', valueString: '4.8' },
                        { key: 'comm', valueString: '3.5' },
                        { key: 'ask', valueString: '52K' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'key', valueString: 'c3' },
                        { key: 'name', valueString: '陈默' },
                        { key: 'years', valueString: '4 年' },
                        { key: 'code', valueString: '4.2' },
                        { key: 'design', valueString: '3.2' },
                        { key: 'comm', valueString: '4.0' },
                        { key: 'ask', valueString: '38K' },
                      ],
                    },
                  ],
                },
                {
                  key: 'note',
                  valueString: '**建议：刘洋（4.3 均分 · 45K）** —— 编码与沟通都强，薪资在区间内。\n\n- 孙蕊设计最强（4.8）但沟通 3.5，P6 需要独立对接业务，风险偏高；期望 52K 已超区间上沿。\n- 陈默性价比高（38K），但设计 3.2，适合先做业务迭代、后补架构。\n\n> 若预算可放宽到 50K，孙蕊可作为架构方向备选。',
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    invite: [
      {
        note: '约面：只改状态文本，表格不重建',
        msg: {
          dataModelUpdate: {
            surfaceId: 'recruit',
            contents: [{ key: 'pos', valueMap: [{ key: 'status', valueString: '已发起约面 · 刘洋（待候选人确认）' }] }],
          },
        },
      },
    ],
  },
}

/* ————————————————— 五、库存健康看板 ————————————————— */
const STOCK = {
  id: 'case-stock',
  zh: '供应链 · 库存健康看板',
  group: '数据与分析',
  pain: '运营只看总量，看不到「哪些 SKU 在断货、哪些在积压」',
  capability: ['图表 / 表格切换', '预警标签', '导出 CSV'],
  keywords: ['哪些货要断', '库存健康', '断货预警', '库存看板', '安全库存'],
  userText: '华东仓现在哪些货要断？',
  messages: [
    {
      note: '建 surface',
      msg: { beginRendering: { surfaceId: 'stock', root: 'root' } },
    },
    {
      note: '结构：KPI 行 + 图（可切表）+ 预警清单（template）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'stock',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'viewCard', 'alertCard'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'rangeTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('华东仓 · 库存健康度'), usageHint: 'h2' } } },
            { id: 'rangeTag', component: { Tag: { text: p('/stock/range'), tone: 'info' } } },
            { id: 'viewCard', component: { Card: { child: 'view' } } },
            {
              id: 'view',
              component: {
                DataView: {
                  views: ['chart', 'table'],
                  chartType: 'line',
                  title: p('/stock/chartTitle'),
                  categories: p('/stock/categories'),
                  series: p('/stock/series'),
                  unit: lit('千件'),
                  height: 210,
                  filename: lit('库存健康度.csv'),
                },
              },
            },
            { id: 'alertCard', component: { Card: { title: lit('需要处理'), child: 'alertList' } } },
            { id: 'alertList', component: { List: { children: { template: { dataBinding: '/stock/alerts', componentId: 'alertRow' } }, gap: 8 } } },
            { id: 'alertRow', component: { Row: { children: kids('alertTag', 'alertText'), gap: 8, align: 'center' } } },
            { id: 'alertTag', component: { Tag: { text: p('label'), tone: p('tone') } } },
            { id: 'alertText', component: { Text: { text: p('text') } } },
          ],
        },
      },
    },
    {
      note: '数据：一份 categories + series 同时供图和表，切视图不重新取数',
      msg: {
        dataModelUpdate: {
          surfaceId: 'stock',
          contents: [
            {
              key: 'stock',
              valueMap: [
                { key: 'range', valueString: '11-13 ~ 11-19 · TSB 预测' },
                { key: 'chartTitle', valueString: '可用库存 vs 预测需求（千件）' },
                {
                  key: 'categories',
                  valueList: [
                    { valueString: '11-13' }, { valueString: '11-14' }, { valueString: '11-15' },
                    { valueString: '11-16' }, { valueString: '11-17' }, { valueString: '11-18' }, { valueString: '11-19' },
                  ],
                },
                {
                  key: 'series',
                  valueList: [
                    {
                      valueMap: [
                        { key: 'name', valueString: '可用库存' },
                        { key: 'data', valueList: [{ valueNumber: 48.2 }, { valueNumber: 44.6 }, { valueNumber: 40.9 }, { valueNumber: 36.4 }, { valueNumber: 32.1 }, { valueNumber: 27.5 }, { valueNumber: 23.8 }] },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'name', valueString: '预测需求' },
                        { key: 'data', valueList: [{ valueNumber: 6.8 }, { valueNumber: 7.2 }, { valueNumber: 7.9 }, { valueNumber: 8.4 }, { valueNumber: 7.1 }, { valueNumber: 6.6 }, { valueNumber: 6.2 }] },
                      ],
                    },
                  ],
                },
                {
                  key: 'alerts',
                  valueList: [
                    {
                      valueMap: [
                        { key: 'label', valueString: '断货' },
                        { key: 'tone', valueString: 'error' },
                        { key: 'text', valueString: 'SKU-8841 保温杯 · 11-16 断货（库存 1,240 / 日均 420）' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'label', valueString: '低于安全线' },
                        { key: 'tone', valueString: 'warning' },
                        { key: 'text', valueString: 'SKU-2307 羊毛袜 · 安全库存 1,500 / 当前 860' },
                      ],
                    },
                    {
                      valueMap: [
                        { key: 'label', valueString: '积压' },
                        { key: 'tone', valueString: 'neutral' },
                        { key: 'text', valueString: 'SKU-1180 加绒手套 · 周转 46 天，建议促销清 800 件' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {},
}

/* ————————————————— 六、客服回复面板 ————————————————— */
const REPLY = {
  id: 'case-reply',
  zh: '客服 · 建议回复编辑',
  group: '客服与运营',
  pain: '标准话术存在文档里，客服要复制粘贴再改，改完忘了留存',
  capability: ['Markdown 建议 + 可编辑字段', '复制 / 发送双动作', '发送后回执'],
  keywords: ['写个回复', '回复客户', '退款时效', '回复文案', '客诉'],
  userText: '给这个客户写个回复，说明退款时效。',
  messages: [
    {
      note: '建 surface',
      msg: { beginRendering: { surfaceId: 'reply', root: 'root' } },
    },
    {
      note: '结构：背景摘要（只读）+ 建议回复（可编辑）+ 动作区',
      msg: {
        surfaceUpdate: {
          surfaceId: 'reply',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'ctxCard', 'editCard', 'actions'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'slaTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('建议回复 · TK-2291'), usageHint: 'h3' } } },
            { id: 'slaTag', component: { Tag: { text: p('/reply/sla'), tone: 'warning' } } },
            { id: 'ctxCard', component: { Card: { title: lit('客户原话'), child: 'ctxMd' } } },
            { id: 'ctxMd', component: { Markdown: { text: p('/reply/context'), maxHeight: 120 } } },
            { id: 'editCard', component: { Card: { title: lit('回复内容（可修改后发送）'), child: 'editField' } } },
            { id: 'editField', component: { TextField: { label: lit('发给客户的内容'), value: p('/reply/draft'), variant: 'longText', placeholder: lit('在这里改语气…') } } },
            { id: 'actions', component: { Row: { children: kids('copyBtn', 'sendBtn'), gap: 8, justify: 'end' } } },
            { id: 'copyBtn', component: { Button: { label: lit('复制'), action: { name: 'copy_text', context: [{ key: 'text', value: p('/reply/draft') }] } } } },
            { id: 'sendBtn', component: { Button: { label: lit('发送'), variant: 'primary', action: { name: 'send_reply', context: [{ key: 'ticketId', value: p('/reply/ticketId') }, { key: 'text', value: p('/reply/draft') }] } } } },
          ],
        },
      },
    },
    {
      note: '数据：草稿进 dataModel，用户在界面上改的就是这份值（不会回传给 Agent，除非点发送）',
      msg: {
        dataModelUpdate: {
          surfaceId: 'reply',
          contents: [
            {
              key: 'reply',
              valueMap: [
                { key: 'ticketId', valueString: 'TK-2291' },
                { key: 'sla', valueString: '剩余 SLA 42 分钟' },
                { key: 'context', valueString: '> 「显示已签收可是我根本没收到，你们到底什么时候处理？」\n\n订单 A-2291 · 京东 · 11-12 11:26 前台代收' },
                { key: 'draft', valueString: '王女士您好，非常抱歉让您久等了。\n\n物流记录显示包裹于 11-12 11:26 由前台代收签收（杭州西湖站），麻烦您先到 12 层物业前台或楼下快递柜确认一下。\n\n如果 24 小时内仍未找到，请直接回复我，我们会按丢件流程为您补发或全额退款。\n\n退款到账时效：审核通过后 2 小时内原路退回，最迟不超过 24 小时。' },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    send_reply: [
      {
        note: '发送成功：状态标签变绿，草稿保留（客服可以回看自己发了什么）',
        msg: {
          dataModelUpdate: {
            surfaceId: 'reply',
            contents: [{ key: 'reply', valueMap: [{ key: 'sla', valueString: '已发送 · 11-12 16:44 · 工单转待客户回复' }] }],
          },
        },
      },
    ],
  },
}

/* ————————————————— 七、营销活动图文 ————————————————— */
const CAMPAIGN = {
  id: 'case-campaign',
  zh: '营销 · 活动图文生成',
  group: '内容与增长',
  pain: '一版文案要改八遍，主图和文案还对不上',
  capability: ['封面图 + 长文案', '标签 template', '换一版回复'],
  keywords: ['公众号', '推文', '活动图文', '入冬', '文案'],
  userText: '给入冬活动写一版公众号推文。',
  messages: [
    {
      note: '建 surface：图文类界面「顺序即叙事」，封面必须排在最前',
      msg: { beginRendering: { surfaceId: 'campaign', root: 'root' } },
    },
    {
      note: '结构：封面 → 标题 → 元信息 → 正文 → 标签（template）→ 动作',
      msg: {
        surfaceUpdate: {
          surfaceId: 'campaign',
          components: [
            { id: 'root', component: { Column: { children: kids('cover', 'title', 'metaRow', 'body', 'tagList', 'actions'), gap: 10 } } },
            { id: 'cover', component: { Image: { url: p('/poster/cover'), altText: lit('入冬第一杯活动主视觉'), fit: 'cover', usageHint: 'cover' } } },
            { id: 'title', component: { Text: { text: p('/poster/title'), usageHint: 'h2' } } },
            { id: 'metaRow', component: { Row: { children: kids('kindTag', 'subText'), gap: 6, align: 'center' } } },
            { id: 'kindTag', component: { Tag: { text: lit('公众号推文'), tone: 'info' } } },
            { id: 'subText', component: { Text: { text: p('/poster/sub'), usageHint: 'caption' } } },
            { id: 'body', component: { Markdown: { text: p('/poster/body'), maxHeight: 300 } } },
            { id: 'tagList', component: { Row: { children: { template: { dataBinding: '/poster/tags', componentId: 'tagItem' } }, gap: 6, align: 'center' } } },
            { id: 'tagItem', component: { Tag: { text: p('text'), tone: p('tone') } } },
            { id: 'actions', component: { Row: { children: kids('copyBtn', 'regenBtn'), gap: 8, justify: 'end' } } },
            { id: 'copyBtn', component: { Button: { label: lit('复制全文'), variant: 'primary', action: { name: 'copy_text', context: [{ key: 'text', value: p('/poster/body') }] } } } },
            { id: 'regenBtn', component: { Button: { label: lit('换个口吻'), action: { name: 'regenerate', context: [{ key: 'topic', value: p('/poster/topic') }] } } } },
          ],
        },
      },
    },
    {
      note: '数据：正文是 Markdown，标签是对象数组 —— 数量随数据变，组件不重发',
      msg: {
        dataModelUpdate: {
          surfaceId: 'campaign',
          contents: [
            {
              key: 'poster',
              valueMap: [
                { key: 'cover', valueString: CAMPAIGN_COVER },
                { key: 'title', valueString: '入冬第一杯，8 折请你喝' },
                { key: 'sub', valueString: '11-15 ~ 11-30 · 全场 8 折 · 门店 / 小程序同享' },
                { key: 'topic', valueString: '入冬热饮活动' },
                {
                  key: 'body',
                  valueString: `### 降温了，先把手捂热

今年的第一场寒潮比往年早了一周。我们把**姜汁黑糖**重新上了架，也把热拿铁的温度调到了 55℃ —— 这个温度入口最舒服，不会烫到第一口。

**活动怎么参与**

1. 门店：出示会员码，全场 8 折；
2. 小程序：首页领券，外卖同享（配送费不参与）；
3. 自带杯：再减 3 元，不限冷热。

> 提醒：11-15 当天 10:00 前到店，前 100 位送姜饼一块。

天冷了，别让自己的手一直凉着。`,
                },
                {
                  key: 'tags',
                  valueList: [
                    { valueMap: [{ key: 'text', valueString: '#入冬热饮' }, { key: 'tone', valueString: 'warning' }] },
                    { valueMap: [{ key: 'text', valueString: '#全场8折' }, { key: 'tone', valueString: 'success' }] },
                    { valueMap: [{ key: 'text', valueString: '#自带杯减3元' }, { key: 'tone', valueString: 'info' }] },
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
    regenerate: [
      {
        note: '换口吻：只改标题与正文两处绑定，图 / 标签 / 动作全不动 —— 这是声明式的收益',
        msg: {
          dataModelUpdate: {
            surfaceId: 'campaign',
            contents: [
              {
                key: 'poster',
                valueMap: [
                  { key: 'title', valueString: '天冷了，第 1 杯我们请' },
                  { key: 'sub', valueString: '11-15 ~ 11-30 · 首杯 8 折 · 到店 / 外卖同享' },
                  {
                    key: 'body',
                    valueString: `### 冬天最值得花的 12 块

一杯 55℃ 的热拿铁，能让你从地铁口走到工位这段时间不再缩着脖子。

**我们做了三件事**

- 姜汁黑糖回归，姜味只留一点点；
- 全线热饮固定 55℃，不烫口；
- 自带杯再减 3 元，一年能省出一顿午饭。

**怎么拿这杯 8 折**

门店出示会员码，或在小程序首页领券；外卖同享，配送费除外。

> 11-15 10:00 前到店，前 100 位送姜饼一块。`,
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

/* ————————————————— 八、入职清单 ————————————————— */
const ONBOARDING = {
  id: 'case-onboarding',
  zh: '人事 · 新人入职清单',
  group: '内容与增长',
  pain: '入职事项靠群里 @，漏办账号权限最影响第一天体验',
  capability: ['CheckBox template', '整体进度绑定', '勾选即更新'],
  keywords: ['入职', '新人', '清单', 'onboarding', '报到'],
  userText: '给下周一入职的新同学开一份清单。',
  messages: [
    {
      note: '建 surface',
      msg: { beginRendering: { surfaceId: 'onboarding', root: 'root' } },
    },
    {
      note: '结构：概览进度 + 分组清单（template 复用同一个 CheckBox）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'onboarding',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'overallCard', 'todoCard', 'noteText'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'dayTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: p('/onboarding/title'), usageHint: 'h2' } } },
            { id: 'dayTag', component: { Tag: { text: p('/onboarding/day'), tone: 'info' } } },
            { id: 'overallCard', component: { Card: { child: 'overallProgress' } } },
            { id: 'overallProgress', component: { Progress: { label: lit('入职准备完成度'), value: p('/onboarding/percent'), tone: 'success' } } },
            { id: 'todoCard', component: { Card: { title: lit('待办清单（勾选即生效）'), child: 'todoList' } } },
            { id: 'todoList', component: { List: { children: { template: { dataBinding: '/onboarding/tasks', componentId: 'taskRow' } }, gap: 8 } } },
            { id: 'taskRow', component: { Row: { children: kids('taskCheck', 'taskOwner'), gap: 8, align: 'center' } } },
            { id: 'taskCheck', component: { CheckBox: { label: p('title'), value: p('done') } } },
            { id: 'taskOwner', component: { Text: { text: p('owner'), usageHint: 'caption' } } },
            { id: 'noteText', component: { Markdown: { text: p('/onboarding/note'), maxHeight: 120 } } },
          ],
        },
      },
    },
    {
      note: '数据：8 条待办，负责人写在数据里 —— 加一条不用改组件',
      msg: {
        dataModelUpdate: {
          surfaceId: 'onboarding',
          contents: [
            {
              key: 'onboarding',
              valueMap: [
                { key: 'title', valueString: '新同学入职准备 · 李想（前端）' },
                { key: 'day', valueString: '11-16（周一）· Day 0' },
                { key: 'percent', valueNumber: 50 },
                {
                  key: 'tasks',
                  valueList: [
                    { valueMap: [{ key: 'title', valueString: '创建企业邮箱与 IM 账号' }, { key: 'owner', valueString: 'IT · 王工' }, { key: 'done', valueBoolean: true }] },
                    { valueMap: [{ key: 'title', valueString: '开通代码仓库与 CI 权限' }, { key: 'owner', valueString: '研发 · 张敏' }, { key: 'done', valueBoolean: true }] },
                    { valueMap: [{ key: 'title', valueString: '准备笔记本并装好开发环境' }, { key: 'owner', valueString: 'IT · 王工' }, { key: 'done', valueBoolean: true }] },
                    { valueMap: [{ key: 'title', valueString: '配置 VPN 与内网知识库权限' }, { key: 'owner', valueString: 'IT · 王工' }, { key: 'done', valueBoolean: true }] },
                    { valueMap: [{ key: 'title', valueString: '指定导师并预约第一天 1v1' }, { key: 'owner', valueString: '前端 · 周洁' }, { key: 'done', valueBoolean: false }] },
                    { valueMap: [{ key: 'title', valueString: '准备入职礼包与工位' }, { key: 'owner', valueString: '行政 · 陈晨' }, { key: 'done', valueBoolean: false }] },
                    { valueMap: [{ key: 'title', valueString: '把新人拉进项目群与周会日历' }, { key: 'owner', valueString: 'PM · 刘洋' }, { key: 'done', valueBoolean: false }] },
                    { valueMap: [{ key: 'title', valueString: '安排第一周任务（可独立交付的小需求）' }, { key: 'owner', valueString: '前端 · 周洁' }, { key: 'done', valueBoolean: false }] },
                  ],
                },
                { key: 'note', valueString: '**第一天优先保证**：邮箱、仓库、VPN 三项，缺一项新同学就只能干坐着。\n\n勾选状态会即时写入 dataModel；需要同步给 HR 系统时，在 `onFieldChange` 里按 `sendDataModel` 策略批量上报即可，不必每次勾选都请求后端。' },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {},
}

/* ————————————————— 九、排班：周末值班调整 ————————————————— */
/**
 * 只读表格 + 一个可编辑控件 + 两个动作。
 * 缺口人数、候选人与排班规则全部来自 SCHEDULE_DATASET（服务端判定「谁该补」），
 * 前端不参与判断，只把用户选的人名作为 action.context 回传。
 */
const SCHEDULE = {
  id: 'case-schedule',
  zh: '运营 · 周末值班调整',
  group: '客服与运营',
  pain: '排班表在群里传来传去，谁还缺人、谁不能连夜班全靠人记',
  capability: ['只读表格 + 数据绑定', '单选补班人选', '动作回增量消息'],
  keywords: ['值班表', '排班', '调班', '周末值班', '覆盖缺口'],
  userText: '帮我排一下这周末的值班表。',
  messages: [
    {
      note: '建 surface：排班是独立界面，换一周换一个 surfaceId',
      msg: { beginRendering: { surfaceId: 'schedule', root: 'root' } },
    },
    {
      note: '结构：标题 + 规则说明 + 缺口表 + 补班人选 + 动作区（组件本身不存值）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'schedule',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'ruleMd', 'scheduleTable', 'choice', 'actions'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'gapTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('周末值班调整'), usageHint: 'h2' } } },
            { id: 'gapTag', component: { Tag: { text: p('/schedule/gapText'), tone: 'warning' } } },
            { id: 'ruleMd', component: { Markdown: { text: p('/schedule/rule'), maxHeight: 90 } } },
            { id: 'scheduleTable', component: { DataTable: { columns: p('/schedule/columns'), rows: p('/schedule/rows'), filename: lit('值班缺口.csv'), height: 150 } } },
            {
              id: 'choice',
              component: {
                MultipleChoice: {
                  label: lit('补班人选'),
                  selections: p('/schedule/candidate'),
                  options: SCHEDULE_DATASET.candidates.map((c) => ({ label: lit(c), value: lit(c) })),
                },
              },
            },
            { id: 'actions', component: { Row: { children: kids('assignBtn', 'resetBtn'), gap: 8, justify: 'end' } } },
            {
              id: 'assignBtn',
              component: {
                Button: {
                  label: lit('提交调整'), variant: 'primary',
                  action: { name: 'assign_shift', context: [{ key: 'candidate', value: p('/schedule/candidate') }] },
                },
              },
            },
            { id: 'resetBtn', component: { Button: { label: lit('清空重选'), action: { name: 'reset_shift' } } } },
          ],
        },
      },
    },
    {
      note: '数据：缺口表由服务端排班服务下发，前端不做「谁不能连夜班」的判断',
      msg: {
        dataModelUpdate: {
          surfaceId: 'schedule',
          contents: [
            {
              key: 'schedule',
              valueMap: [
                { key: 'gapText', valueString: `待补 ${SCHEDULE_DATASET.gapCount} 个夜班` },
                { key: 'rule', valueString: `**排班规则**：${SCHEDULE_DATASET.rule}\n\n周期 ${SCHEDULE_DATASET.range} · 单位 ${SCHEDULE_DATASET.unit}` },
                { key: 'candidate', valueString: '' },
                {
                  key: 'columns',
                  valueList: [
                    { valueMap: [{ key: 'key', valueString: 'day' }, { key: 'title', valueString: '班次' }] },
                    { valueMap: [{ key: 'key', valueString: 'team' }, { key: 'title', valueString: '班组' }] },
                    { valueMap: [{ key: 'key', valueString: 'owner' }, { key: 'title', valueString: '值班人' }] },
                    { valueMap: [{ key: 'key', valueString: 'state' }, { key: 'title', valueString: '状态' }] },
                  ],
                },
                {
                  key: 'rows',
                  valueList: SCHEDULE_DATASET.slots.map((s) => ({
                    valueMap: [
                      { key: 'key', valueString: s.key },
                      { key: 'day', valueString: s.day },
                      { key: 'team', valueString: s.team },
                      { key: 'owner', valueString: s.owner },
                      { key: 'state', valueString: s.gap > 0 ? '待补' : '已排' },
                    ],
                  })),
                },
              ],
            },
          ],
        },
      },
    },
  ],
  /* 动作只回「名字 + 上下文」，补谁、合不合规由服务端再查一遍；增量消息只改数据，不重发结构 */
  replies: {
    assign_shift: [
      {
        note: '提交：后端校验连班规则后回一条数据更新，组件一个都不重发',
        msg: {
          dataModelUpdate: {
            surfaceId: 'schedule',
            contents: [{
              key: 'schedule',
              valueMap: [
                { key: 'gapText', valueString: '已提交 · 待排班负责人确认' },
                { key: 'rule', valueString: '**已收到调整**：服务端已按「不得连值两个夜班」校验，确认后会写入排班系统并通知到人。\n\n这里只回数据，没有重发任何组件。' },
              ],
            }],
          },
        },
      },
    ],
    reset_shift: [
      {
        note: '清空：只把选择项置空，界面结构完全不动',
        msg: {
          dataModelUpdate: {
            surfaceId: 'schedule',
            contents: [{
              key: 'schedule',
              valueMap: [
                { key: 'candidate', valueString: '' },
                { key: 'gapText', valueString: `待补 ${SCHEDULE_DATASET.gapCount} 个夜班` },
              ],
            }],
          },
        },
      },
    ],
  },
}

/* ————————————————— 十、风控：预警处置看板 ————————————————— */
/**
 * 纯只读看板也必须有下一步动作：否则业务方看完还得切到别的系统操作。
 * 规则命中数、风险等级、建议动作都是 RISK_DATASET 里的服务端判定结果。
 */
const RISK = {
  id: 'case-risk',
  zh: '风控 · 预警处置台',
  group: '数据与分析',
  pain: '告警散在多个规则里，看板只报数不给动作，处置还得跳三个系统',
  capability: ['规则命中表格', '只读摘要', '三种处置动作各自回增量'],
  keywords: ['风控预警', '待处置', '规则命中', '拦截率', '风险看板'],
  userText: '看一下今天的风控预警待处置项。',
  messages: [
    {
      note: '建 surface：风险处置台是一个独立 surface，刷新数据不重建结构',
      msg: { beginRendering: { surfaceId: 'risk', root: 'root' } },
    },
    {
      note: '结构：标题 + 摘要 + 规则表 + 处置说明 + 三个动作（看板也要留出口）',
      msg: {
        surfaceUpdate: {
          surfaceId: 'risk',
          components: [
            { id: 'root', component: { Column: { children: kids('head', 'summaryMd', 'riskTable', 'noteMd', 'actions'), gap: 10 } } },
            { id: 'head', component: { Row: { children: kids('title', 'levelTag'), gap: 8, justify: 'between', align: 'center' } } },
            { id: 'title', component: { Text: { text: lit('风控预警处置台'), usageHint: 'h2' } } },
            { id: 'levelTag', component: { Tag: { text: p('/risk/level'), tone: 'warning' } } },
            { id: 'summaryMd', component: { Markdown: { text: p('/risk/summary'), maxHeight: 100 } } },
            { id: 'riskTable', component: { DataTable: { columns: p('/risk/columns'), rows: p('/risk/rows'), filename: lit('风控规则命中.csv'), height: 160 } } },
            { id: 'noteMd', component: { Markdown: { text: p('/risk/note'), maxHeight: 110 } } },
            { id: 'actions', component: { Row: { children: kids('blockBtn', 'reviewBtn', 'observeBtn'), gap: 8, justify: 'end' } } },
            {
              id: 'blockBtn',
              component: {
                Button: {
                  label: lit('立即拦截'), variant: 'primary',
                  action: { name: 'block_rules', context: [{ key: 'level', value: p('/risk/level') }] },
                },
              },
            },
            { id: 'reviewBtn', component: { Button: { label: lit('转人工复核'), action: { name: 'manual_review' } } } },
            { id: 'observeBtn', component: { Button: { label: lit('仅记录'), action: { name: 'observe_rules' } } } },
          ],
        },
      },
    },
    {
      note: '数据：命中数与建议动作由服务端规则引擎给出，前端只上色、只展示',
      msg: {
        dataModelUpdate: {
          surfaceId: 'risk',
          contents: [
            {
              key: 'risk',
              valueMap: [
                { key: 'level', valueString: `${RISK_DATASET.pendingCount} 条待处置` },
                { key: 'summary', valueString: `**统计窗口** ${RISK_DATASET.range}\n\n拦截率 **${RISK_DATASET.interceptRate}%** · 待处置 **${RISK_DATASET.pendingCount}** 条 · 命中规则 ${RISK_DATASET.rules.length} 类` },
                { key: 'note', valueString: `**处置口径**：高风险立即拦截并留审计，中风险转人工复核，低风险仅记录。\n\n按钮只回传动作名，具体拦截哪些规则由服务端再查一次，不在前端拼名单。` },
                {
                  key: 'columns',
                  valueList: [
                    { valueMap: [{ key: 'key', valueString: 'name' }, { key: 'title', valueString: '规则' }] },
                    { valueMap: [{ key: 'key', valueString: 'hits' }, { key: 'title', valueString: '命中' }] },
                    { valueMap: [{ key: 'key', valueString: 'level' }, { key: 'title', valueString: '等级' }] },
                    { valueMap: [{ key: 'key', valueString: 'suggested' }, { key: 'title', valueString: '建议' }] },
                  ],
                },
                {
                  key: 'rows',
                  valueList: RISK_DATASET.rules.map((r) => ({
                    valueMap: [
                      { key: 'key', valueString: r.key },
                      { key: 'name', valueString: r.name },
                      { key: 'hits', valueString: `${r.hits} 条` },
                      { key: 'level', valueString: r.level },
                      { key: 'suggested', valueString: r.suggested },
                    ],
                  })),
                },
              ],
            },
          ],
        },
      },
    },
  ],
  replies: {
    block_rules: [
      {
        note: '立即拦截：只回状态与摘要，规则名单由服务端写库，前端不接触',
        msg: {
          dataModelUpdate: {
            surfaceId: 'risk',
            contents: [{
              key: 'risk',
              valueMap: [
                { key: 'level', valueString: '已拦截 · 0 条待处置' },
                { key: 'note', valueString: '**已执行拦截**：高风险规则已下发网关并写入审计日志，命中名单由服务端保存，前端不持有。' },
              ],
            }],
          },
        },
      },
    ],
    manual_review: [
      {
        note: '转人工：把待处置状态改成复核中，表格结构不动',
        msg: {
          dataModelUpdate: {
            surfaceId: 'risk',
            contents: [{
              key: 'risk',
              valueMap: [
                { key: 'level', valueString: '复核中' },
                { key: 'note', valueString: `**已转人工复核**：${RISK_DATASET.pendingCount} 条待处置已推给风控值班，复核结论回来后服务端再补一条数据更新。` },
              ],
            }],
          },
        },
      },
    ],
    observe_rules: [
      {
        note: '仅记录：最保守的动作，同样只改数据',
        msg: {
          dataModelUpdate: {
            surfaceId: 'risk',
            contents: [{
              key: 'risk',
              valueMap: [
                { key: 'level', valueString: '观察中' },
                { key: 'note', valueString: '**已切为观察**：不下发任何拦截策略，仅保留命中记录，1 小时后由服务端复评。' },
              ],
            }],
          },
        },
      },
    ],
  },
}

/** 全部实战案例 */
export const A2UI_WORK_CASES = Object.freeze([
  EXPENSE_FORM, APPROVAL, OKR, RECRUIT, STOCK, REPLY, CAMPAIGN, ONBOARDING, SCHEDULE, RISK,
])

/**
 * 按 id 取实战案例。
 * @param {string} id 案例 id
 * @returns {object|undefined} 案例
 */
export function getA2uiWorkCase(id) {
  return A2UI_WORK_CASES.find((c) => c.id === id)
}
