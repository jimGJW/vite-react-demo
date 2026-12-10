/**
 * A2uiDemo/DocsTabs.jsx · A2UI 七页签文档（协议模型 / 上手顺序 / 渲染器配置 / 图表与图文 / 实战案例 / 组件复用 / 安全边界）
 * ===============================================================
 * 与 AG-UI 页同样的处理原则：技术规范与代码保留中文原文（字段名对得上官方文档），
 * 交互文案走 i18n（agentUi.a2ui.*）。
 */
import { useMemo } from 'react'
import { Alert, Table, Tabs, Tag, Typography } from 'antd'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { UpgradeTab } from '@/features/agent-ui/frontend/views/UpgradeTab.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useI18n } from '@i18n/index.js'

const { Title, Paragraph, Text } = Typography

/* 文档里的协议示例 / 数据示例由 GET /api/catalog 下发（见 backend/data/catalog.js）。
   本文件只保留页签结构、表格与教学代码片段，不含案例库、端点清单、业务数字。 */

/* —— 协议模型 + 上手顺序（第一次进来按这个顺序点，每步都对应一个协议概念） —— */
const START_ROWS = [
  { key: '1', n: '1', act: '选「咖啡点单」→ 点播放', see: '界面分 3~4 批长出来', why: 'beginRendering → surfaceUpdate → dataModelUpdate' },
  { key: '2', n: '2', act: '点「上一条」回到第 2 帧', see: '只有骨架、没有值', why: '结构先行、数据后到，空态自己兜底' },
  { key: '3', n: '3', act: '改「取餐人」、拖甜度', see: '值只在本地 dataModel 变', why: '组件不存值，值走 { path } 绑定' },
  { key: '4', n: '4', act: '点「提交订单」', see: '下方出现「客户端 → Agent」动作日志', why: '动作只回传 name + context，界面变化来自增量消息' },
  { key: '5', n: '5', act: '看右栏消息流', see: '每行一条消息 + 注解，可点击跳转', why: '界面 = 一串可回放的消息' },
  { key: '6', n: '6', act: '切「经营分析」', see: '图表与表格可切换、可导出 CSV', why: '一份数据两种视图，切换不回传后端' },
  { key: '7', n: '7', act: '切「运行看板」看末尾', see: '出现黄色占位块', why: '未登记组件被白名单拦下（降级而不是崩）' },
  { key: '8', n: '8', act: '到 /a2ui-cases 案例对话页输入自己的问题', see: '现场拼出一块新界面，历史可切回', why: '换真后端后的真实形态（每次一个新 surface）' },
  { key: '9', n: '9', act: '对话面板点「随便问」任意一句', see: '同样长出标题 / 提纲 / 标签 / 动作一整块界面', why: '基础应答也会产出完整 doc 界面，没有「暂无组件」' },
]

function StartTab() {
  return (
    <div className="a2ui-doc">
      <Title level={5}>第一次进来：按这个顺序点</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '#', dataIndex: 'n', width: 40 },
          { title: '操作', dataIndex: 'act', width: 240 },
          { title: '应该看到', dataIndex: 'see' },
          { title: '对应概念', dataIndex: 'why' },
        ]}
        dataSource={START_ROWS}
      />

      <Alert
        type="success"
        showIcon
        style={{ marginTop: 12 }}
        message="零配置可跑"
        description="不需要 API key、不需要起后端：案例对话页 /a2ui-cases 用本地规则路由现场拼界面，消息格式与真后端完全一致。换成真后端只需把 buildTurn 换成一次 POST，返回的 JSONL 逐行喂给 applyA2uiMessage。"
      />

      <Title level={5}>接真后端：注意这三件事</Title>
      <ul>
        <li><Text strong>每次提问一个 surfaceId</Text>（如 <Text code>chat_1</Text> / <Text code>chat_2</Text>），否则新界面会覆盖旧的；</li>
        <li><Text strong>组件必须先在 catalog 登记</Text>，Agent 说出未登记的类型只会得到占位块；</li>
        <li><Text strong>数据用 updateDataModel 增量下发</Text>，写成整体替换会让表单其它字段消失（本仓库按深合并处理）。</li>
      </ul>

      <Title level={5}>上线前自检 5 条</Title>
      <ul>
        <li>未登记组件渲染成占位块，而不是整页崩</li>
        <li>图片 / 链接只放 http、https、data:image（<Text code>data:text/html</Text> 必须拦）</li>
        <li>改一个字段，其它字段不丢（深合并生效）</li>
        <li>图表切表格数据一致、导出 CSV 中文不乱码</li>
        <li>按钮动作有后端二次校验（前端只回传 name + context）</li>
      </ul>
    </div>
  )
}

function ProtocolTab({ catalog }) {
  return (
    <div className="a2ui-doc">
      <Title level={5}>四个概念，全部看懂就能落地</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '概念', dataIndex: 'k', width: 130 },
          { title: '含义', dataIndex: 'v' },
        ]}
        dataSource={[
          { key: 's', k: 'surface', v: '一块可渲染区域。一个页面可以有多块，用 surfaceId 隔离（点单表单 / 审批表互不影响）' },
          { key: 'c', k: 'components', v: '组件清单，是**扁平邻接表**：每个组件一个 id，父组件只用 id 引用子组件，不做深嵌套' },
          { key: 'd', k: 'dataModel', v: '与结构分离的数据。组件用 { path } 绑定，改数据不用重发结构' },
          { key: 'a', k: 'action', v: '用户操作的唯一出口：按钮回传 { name, context }，Agent 据此回下一条消息' },
        ]}
      />

      <Title level={5}>一条完整的流（三消息成型）</Title>
      <CodeBlock title="order.a2ui.jsonl" code={catalog.jsonlExample} maxHeight={340} />
      <Paragraph type="secondary">
        注意 <Text code>children</Text> 里放的是**字符串 id**，不是嵌套对象。
        这是 A2UI 对 LLM 最友好的设计：可以边生成边下发，也可以分批增量更新。
      </Paragraph>

      <Title level={5}>为什么不直接让 Agent 写 HTML / JSX</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '维度', dataIndex: 'k', width: 110 },
          { title: 'Agent 生成 HTML / JSX', dataIndex: 'html' },
          { title: 'A2UI 声明式组件', dataIndex: 'a2ui' },
        ]}
        dataSource={[
          { key: '1', k: '安全性', html: '等于让远端执行代码，XSS 与注入无法根治', a2ui: '只能使用客户端登记过的组件，无代码执行面' },
          { key: '2', k: '样式一致性', html: '生成样式千奇百怪，与设计系统打架', a2ui: '渲染用宿主自己的组件库，天然一致' },
          { key: '3', k: '体积', html: '每次都要传完整 DOM / 样式', a2ui: '结构 + 数据分离，增量只传变化部分' },
          { key: '4', k: '可测试', html: '生成的字符串难断言', a2ui: 'JSON 可 schema 校验、可快照测试' },
          { key: '5', k: '跨端', html: 'Web 可用，移动端要重写', a2ui: '一份消息，Web / 移动 / 桌面各用自己的渲染器' },
        ]}
      />

      <Title level={5}>版本差异（读官方文档前先看这张表）</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '能力', dataIndex: 'v', width: 150 },
          { title: 'v0.8（历史）', dataIndex: 'old' },
          { title: 'v0.9 / v1.0（现行为准）', dataIndex: 'now' },
        ]}
        dataSource={[
          { key: '1', v: '建 surface', old: 'beginRendering（root 必填）', now: 'createSurface（catalogId 必填，根组件 id 约定为 root）' },
          { key: '2', v: '下发组件', old: 'surfaceUpdate', now: 'updateComponents（组件写法扁平化为 component:"Text"）' },
          { key: '3', v: '写数据', old: 'dataModelUpdate（contents 带 valueString 等类型后缀）', now: 'updateDataModel（path + value，普通 JSON）' },
          { key: '4', v: '调用函数', old: '无（只能靠 action 回传）', now: 'v1.0 增加 callRendererFunction 等双向 RPC' },
          { key: '5', v: '绑定语法', old: '{ path: "/x" }', now: 'v1.0 起为 @path / @call（本仓库渲染器同时兼容两种）' },
        ]}
      />
      <Alert
        type="info"
        showIcon
        message="本页用 v0.8 信封演示的原因"
        description="v0.8 的写法在各类文章与旧代码里最常见，且结构最直观；渲染器内部把两代信封归约成同一种结构，所以你接 v0.9 / v1.0 后端时，只需要换消息名，页面代码不用动。"
      />
    </div>
  )
}

/* —— 渲染器配置 —— */
function ConfigTab() {
  return (
    <div className="a2ui-doc">
      <Title level={5}>渲染只需四步</Title>
      <ol className="a2ui-doc__steps">
        <li>收到 JSON → <Text code>applyA2uiMessage(store, msg)</Text> 归约成 surface（纯函数，可单测）；</li>
        <li>取根组件 → 按 <Text code>children</Text> 递归，子节点按 id 从组件表里取；</li>
        <li>绑定求值 → <Text code>{'{ literalString }'}</Text> 直接用，<Text code>{'{ path }'}</Text> 去 dataModel 取；</li>
        <li>查白名单 → 命中 <Text code>A2UI_CATALOG</Text> 才渲染，未命中降级占位块。</li>
      </ol>

      <Title level={5}>最小接线代码</Title>
      <CodeBlock
        title="surface.jsx"
        code={`import { useMemo, useState } from 'react'
import { createSurfaceStore, applyA2uiMessage } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'

const [store, setStore] = useState(createSurfaceStore)

// 每收到一条消息就归约一次（不可变，React 直接重渲染）
const onA2uiMessage = (msg) => setStore((prev) => applyA2uiMessage(prev, msg))

// 用户动作 → 回传后端
const onAction = ({ name, context, surfaceId }) => {
  send({ type: 'a2ui.action', name, context, surfaceId })
}

return <A2uiSurface store={store} onAction={onAction} onFieldChange={(path, v) => onA2uiMessage({ updateDataModel: { surfaceId, path, value: v } })} />`}
      />

      <Title level={5}>渲染器 props</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: 'props', dataIndex: 'k', width: 150 },
          { title: '说明', dataIndex: 'v' },
        ]}
        dataSource={[
          { key: '1', k: 'store', v: '必填。applyA2uiMessage 归约出来的仓库；一个页面一个 store 即可' },
          { key: '2', k: 'surfaceId', v: '可选。多块界面时指定渲染哪一块，缺省取第一个' },
          { key: '3', k: 'onAction', v: '按钮回调 ({name, context, surfaceId})，context 已按当前作用域解析好' },
          { key: '4', k: 'onFieldChange', v: '输入类回调 (path, value)；不传则输入框只读' },
          { key: '5', k: 'emptyHint', v: '空态文案（还没收到 createSurface 时显示）' },
        ]}
      />

      <Title level={5}>加一个自己的组件（三步）</Title>
      <CodeBlock
        title="a2uiCatalog.js + A2uiSurface.jsx"
        code={`// 1. 在目录里登记（这就是「许可」本身，不登记一律渲染不出来）
Sparkline: {
  zh: '迷你折线（自定义）', group: 'display', antd: 'svg', custom: true,
  props: [{ name: 'points', kind: 'binding', zh: '数字数组' }],
},

// 2. 在渲染器里加一个 case
case 'Sparkline': {
  const points = resolveValue(p.points, ctx) || []
  return <Sparkline key={key} points={points} />
}

// 3. 让 Agent 知道有这个组件（把 catalog 摘要放进提示词或工具描述里）
//    "可用组件：Text / Card / Sparkline(points:number[]) …"`}
      />

      <Title level={5}>模板重复（列表场景的关键）</Title>
      <Paragraph>
        A2UI 不为每个列表项单独发组件：<Text code>children</Text> 写
        <Text code>{'{ template: { dataBinding: "/services", componentId: "svcRow" } }'}</Text>，
        渲染器按数组长度重复渲染，子组件里的相对路径自动落到当前项（<Text code>{'{ path: "name" }'}</Text>
        → <Text code>/services/1/name</Text>）。本页「运行看板」场景就是这个写法。
      </Paragraph>

      <Alert
        type="warning"
        showIcon
        message="增量更新的两条纪律"
        description="① 同 id 即更新、新 id 即追加，所以改一个组件不要换 id；② 改数据只发 updateDataModel，别重发整棵组件树 —— 否则流式体验会退化成整屏闪烁。"
      />
    </div>
  )
}

/* —— 组件复用 —— */
function ReuseTab() {
  return (
    <div className="a2ui-doc">
      <Title level={5}>A2UI 部分只有 4 个文件</Title>
      <CodeBlock
        title="tree"
        code={`a2uiMessages.js    # 消息归约（两代信封统一）——纯函数，可单测
a2uiBindings.js    # 数据绑定 / children / template ——纯函数
a2uiCatalog.js     # 组件白名单 ——纯数据 + 一个 isSafeUrl
A2uiSurface.jsx    # 渲染器 ——唯一与组件库耦合的文件`}
      />
      <Paragraph>
        想换组件库（Element Plus / MUI / 自研设计系统），只需要重写
        <Text code> A2uiSurface.jsx</Text> 一个文件；前三个文件一行都不用动。
        这也是为什么本仓库把「协议」和「渲染」严格分文件。
      </Paragraph>

      <Title level={5}>搬到别的项目</Title>
      <ol className="a2ui-doc__steps">
        <li>复制上述 4 个文件 + <Text code>agent-ui.scss</Text>；</li>
        <li>把 <Text code>A2uiSurface.jsx</Text> 里的 antd 组件换成目标库（对照下表，逐个替换约 40 行）；</li>
        <li>按需扩充 <Text code>A2UI_CATALOG</Text>：登记了才能渲染，不登记等于不存在。</li>
      </ol>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: 'A2UI 组件', dataIndex: 'k', width: 150 },
          { title: 'antd（本仓库）', dataIndex: 'a' },
          { title: '换成 Element Plus 时', dataIndex: 'v' },
        ]}
        dataSource={[
          { key: '1', k: 'Text', a: 'Typography.Text / Title', v: 'el-text / 不同大小的 span' },
          { key: '2', k: 'Card', a: 'Card', v: 'el-card' },
          { key: '3', k: 'Button', a: 'Button', v: 'el-button（type=primary 映射）' },
          { key: '4', k: 'TextField', a: 'Input / Input.TextArea', v: 'el-input（type=textarea）' },
          { key: '5', k: 'MultipleChoice', a: 'Radio.Group(optionType=button)', v: 'el-radio-group' },
          { key: '6', k: 'Slider', a: 'Slider', v: 'el-slider' },
          { key: '7', k: 'CheckBox', a: 'Checkbox', v: 'el-checkbox' },
          { key: '8', k: 'Progress', a: 'Progress', v: 'el-progress' },
        ]}
      />

      <Title level={5}>非 React 场景</Title>
      <Paragraph>
        Vue 用 <Text code>h()</Text> 写一个递归渲染函数即可（协议层纯函数照抄）；
        Angular 用 <Text code>*ngComponentOutlet</Text> 或一组 <Text code>@switch</Text>；
        移动端 Flutter 官方的 a2ui 渲染器就是同一套思路。关键是三件事别丢：
        <Text strong> id 引用、数据绑定、动作回传</Text>。
      </Paragraph>

      <Title level={5}>与 AG-UI 一起用</Title>
      <CodeBlock
        title="agui + a2ui"
        code={`// 后端：把 A2UI 消息塞进 CUSTOM 事件
yield sse({ type: 'CUSTOM', name: 'a2ui.message', value: surfaceUpdatePayload })

// 前端：文本走 AG-UI 归约器，界面走 A2UI 归约器
if (event.type === 'CUSTOM' && event.name === 'a2ui.message') {
  setStore((prev) => applyA2uiMessage(prev, event.value))
}`}
      />
      <Alert
        type="info"
        showIcon
        message="分工再强调一次"
        description="AG-UI 决定「什么时候发、怎么流、怎么取消」；A2UI 决定「发过来的界面长什么样」。两者可以独立使用，组合起来才是完整的生成式界面方案。"
      />
    </div>
  )
}

/* —— 安全边界 —— */
function SecurityTab() {
  return (
    <div className="a2ui-doc">
      <Paragraph>
        A2UI 的核心承诺是「不执行陌生代码」，但这句话只在**渲染器真的做了校验**时成立。
        下面五类攻击面，本仓库的渲染器逐条挡，接入时建议照抄。
      </Paragraph>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '攻击 / 故障', dataIndex: 'k', width: 170 },
          { title: '后果', dataIndex: 'v' },
          { title: '本仓库的挡法', dataIndex: 'd' },
        ]}
        dataSource={[
          { key: '1', k: '幻觉出未登记组件', v: '轻则白屏，重则加载外部 iframe', d: <Tag color="green">catalog 白名单 → 占位块（本页看板场景最后一条就是现场演示）</Tag> },
          { key: '2', k: '图片 URL 用 javascript:', v: '点击即执行脚本', d: <Tag color="green">isSafeUrl 只放 http/https/data:image</Tag> },
          { key: '3', k: '组件互相引用成环', v: '递归爆栈，页面卡死', d: <Tag color="green">MAX_DEPTH=24 深度上限</Tag> },
          { key: '4', k: '上千条组件 / 巨大数组', v: '一次性渲染把主线程占满', d: <Tag color="orange">消息条数与数组长度需宿主侧限流（本仓库建议在外层加）</Tag> },
          { key: '5', k: '伪造动作名', v: '越权触发后端操作', d: <Tag color="orange">后端必须校验 action 白名单 + 权限（前端挡不住）</Tag> },
          { key: '6', k: '数据里夹带隐私', v: '日志 / 埋点泄漏', d: <Tag color="orange">动作日志脱敏，别把整份 dataModel 打进日志</Tag> },
        ]}
      />

      <Title level={5}>三行代码就是全部防线</Title>
      <CodeBlock
        title="guard.js"
        code={`if (!isCatalogComponent(node.type)) return <Blocked type={node.type} />   // ① 白名单
if (!isSafeUrl(url)) return <Blocked reason="url" />                     // ② 协议校验
if (depth > MAX_DEPTH) return null                                       // ③ 深度上限`}
      />
      <Paragraph type="secondary">
        不要把这些判断写进提示词 —— 提示词是「请求模型配合」，不是「安全边界」。
        权限与配额同样必须在后端做：前端只能保证「不乱渲染」，不能保证「不乱调用」。
      </Paragraph>

      <Alert
        type="warning"
        showIcon
        message="上线前的六个检查"
        description={(
          <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            <li>catalog 外的组件真的渲染不出来（改个 json 试一下）；</li>
            <li>图片 / 链接都过了协议校验；</li>
            <li>单条 surface 的组件数、数组长度有上限；</li>
            <li>动作有白名单，后端二次校验权限；</li>
            <li>消息流与动作日志做了脱敏，不落原文；</li>
            <li>渲染异常有 ErrorBoundary 兜底，单块崩不拖垮整页。</li>
          </ul>
        )}
      />
    </div>
  )
}

/* —— 图表与图文（富内容扩展） —— */
function RichTab({ catalog, domains }) {
  return (
    <div className="a2ui-doc">
      <Title level={5}>四个富内容组件，一份数据两种看法</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '组件', dataIndex: 'k', width: 120 },
          { title: '渲染成什么', dataIndex: 'v' },
          { title: '什么时候用', dataIndex: 'w' },
        ]}
        dataSource={[
          { key: '1', k: 'Chart', v: 'ECharts 图（bar / line / pie）', w: '只需要看图，不需要交互切换' },
          { key: '2', k: 'DataView', v: '图表 ⇄ 表格切换 + 导出 CSV', w: '同一份数据要「看趋势」也要「看明细」，推荐默认用这个' },
          { key: '3', k: 'DataTable', v: '带滚动区的表格 + 导出 CSV', w: '纯明细（对账、导出给财务）' },
          { key: '4', k: 'Markdown', v: '标题 / 列表 / 表格 / 引用混排的长文案', w: 'Agent 的正文、结论、说明' },
        ]}
      />

      <Title level={5}>数据形状：图表和表格吃的是同一份</Title>
      <CodeBlock
        title="dataset.json"
        maxHeight={200}
        /* 示例数值由服务端数据集现场序列化，页面不另抄一份 */
        code={catalog.datasetExample}
      />
      <Title level={5}>业务域 → 数据集 → 案例 → 接口</Title>
      <Paragraph type="secondary">
        11/13 新增的四个业务场景共用一份服务端数据：案例脚本、精准意图、文档示例都从同一个数据集取值。
        下面这张映射表同样由 <Text code>GET /api/catalog</Text> 的 <Text code>domains</Text> 字段下发，
        页面只负责渲染，不在前端拼一份对应关系。
      </Paragraph>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '业务域', dataIndex: 'zh', width: 104 },
          { title: '数据集', dataIndex: 'dataset', width: 104, render: (v) => <Text code>{v}</Text> },
          { title: '过程型案例', dataIndex: 'caseId', width: 150, render: (v) => (v ? <Text code>{v}</Text> : '—') },
          { title: '界面型案例', dataIndex: 'caseIdA2ui', width: 150, render: (v) => <Text code>{v}</Text> },
          { title: '数据接口', dataIndex: 'endpoint', render: (v) => <Text code>{v}</Text> },
        ]}
        dataSource={domains.map((d) => ({ ...d, key: d.id }))}
      />

      <Paragraph type="secondary">
        映射关系是固定的：<Text code>categories</Text> 在图表里是 X 轴、在表格里是首列「维度」；
        每个 <Text code>series</Text> 在图里是一条系列、在表里是一列数值。
        所以 Agent 只要下发这一份，两个视图一定对得上 —— 这是「图表 / Excel 可切换」能成立的前提。
      </Paragraph>

      <Title level={5}>声明写法（图表 + 表格切换）</Title>
      <CodeBlock
        title="insight.a2ui.jsonl"
        maxHeight={230}
        code={`{"surfaceUpdate":{"surfaceId":"insight","components":[
  {"id":"view","component":{"DataView":{
    "views":["chart","table"],
    "chartType":"bar",
    "title":{"path":"/report/viewTitle"},
    "categories":{"path":"/report/categories"},
    "series":{"path":"/report/series"},
    "unit":{"literalString":"万元"},
    "height":240,
    "filename":{"literalString":"渠道营收.csv"}
  }}}
]}}`}
      />

      <Title level={5}>三个实现细节（不写会踩）</Title>
      <ul className="a2ui-doc__steps">
        <li>切换视图是<b>端侧状态</b>：不回调后端、不发消息。用户偏好在手机看表、在大屏看图很常见，回传反而会让 Agent 误判「数据变了」。</li>
        <li>数值必须清洗：模型给出的可能是 <Text code>null</Text> / <Text code>"12"</Text> / <Text code>NaN</Text>，<Text code>normalizeChartSpec</Text> 统一兜成 0，并把分类截到 24 个、系列截到 6 条。</li>
        <li>导出 CSV 由客户端生成（<Text code>exportCsv</Text> 写 UTF-8 BOM），Excel 双击打开中文不乱码，不需要后端多一个导出接口。</li>
      </ul>

      <Title level={5}>图片与长文案的安全边界</Title>
      <Alert
        type="warning"
        showIcon
        message="富内容最容易带进来两类风险"
        description={(
          <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            <li><b>图片</b>：只允许 http / https / data:image / 站内相对路径，挡掉 <Text code>javascript:</Text> 与空 host；外链图片建议再过一层白名单域名。</li>
            <li><b>文案</b>：Markdown 渲染器不开裸 HTML（不用 dangerouslySetInnerHTML），模型写 <Text code>&lt;script&gt;</Text> 也只是文本。</li>
            <li><b>体量</b>：单条 Markdown 建议 ≤ 8KB、单图 ≤ 2MB，否则移动端首屏会明显卡。</li>
          </ul>
        )}
      />
    </div>
  )
}

/* —— Tab：实战案例（数量由 GET /api/catalog 下发，服务端在 backend/data/workCases/） —— */

/**
 * 扫出一份脚本用到的组件类型（去重，按出现顺序）。
 * @param {object} c 案例
 * @returns {string[]} 组件类型
 */
function componentsOf(c) {
  const seen = new Set()
  const out = []
  for (const f of c.messages || []) {
    const list = f.msg?.surfaceUpdate?.components || f.msg?.updateComponents?.components || []
    for (const item of list) {
      const type = typeof item.component === 'string' ? item.component : Object.keys(item.component || {})[0]
      if (type && !seen.has(type)) {
        seen.add(type)
        out.push(type)
      }
    }
  }
  return out
}

const CASE_COLUMNS = [
  { title: '场景', dataIndex: 'zh', width: 168, render: (v) => <Text strong>{v}</Text> },
  { title: '岗位', dataIndex: 'group', width: 104, render: (g) => <Tag color="blue">{g}</Tag> },
  { title: '真实痛点', dataIndex: 'pain' },
  { title: '用到的组件', dataIndex: 'comps', width: 230 },
  { title: '规模', dataIndex: 'shape', width: 110, render: (v) => <Text type="secondary">{v}</Text> },
]

function CasesTab({ catalog }) {
  /* 表格行从目录接口返回的案例派生，不在页面里写死第二份数据 */
  const caseRows = useMemo(() => catalog.workCases.map((c) => {
    const replies = Object.values(c.replies || {}).reduce((n, arr) => n + arr.length, 0)
    return {
      key: c.id,
      zh: c.zh,
      group: c.group,
      pain: c.pain,
      comps: componentsOf(c).join(' · '),
      shape: `${c.messages.length} 消息${replies ? ` · ${replies} 回复` : ''}`,
    }
  }), [catalog.workCases])
  return (
    <div className="a2ui-doc">
      <Title level={5}>{catalog.workCases.length} 个真实业务界面，按岗位挑一个抄</Title>
      <Paragraph type="secondary">
        上方内置演示讲协议能力；这一组是<b>业务现场的原样脚本</b>：报销单、采购审批、OKR 看板、候选人对比、
        库存看板、客服回复面板、活动图文、入职清单，以及新增的周末值班调整与风控预警处置台。
        点「载入播放」会多出一份脚本，右栏可逐帧看 JSON；
        点「在对话中提问」则把它丢进案例对话页（/a2ui-cases）的对话框，按真实用法生成一遍 —— 按钮动作会真的收到增量消息
        （结构只发一次，之后只改数据）。源码在 <Text code>src/features/agent-ui/backend/data/workCases/a2uiWorkCases.js</Text>。
      </Paragraph>

      <Alert
        type="info"
        showIcon
        style={{ margin: '4px 0 12px' }}
        message="没命中案例也照样有界面"
        description={(
          <span>
            对话输入的路由是 <b>实战案例 → 精准意图 → 基础应答</b>。其余任何一句话都由{' '}
            <Text code>backend/agent/generalAnswer.js</Text> 产出同一形状的 <Text code>doc</Text> 界面
            （标题 / Markdown 提纲 / 标签 / 动作），只是内容换成贴题的通用框架；
            句首加 <Text code>/general</Text> 可跳过前两层单独试用。
          </span>
        )}
      />

      <Table size="small" pagination={false} columns={CASE_COLUMNS} dataSource={caseRows} />

      <Title level={5}>三段可以直接复制的写法</Title>
      <CodeBlock
        title="patterns.jsonl"
        maxHeight={280}
        code={`// ① 表单：控件只写 { path }，默认值全部来自 dataModel
{"id":"amountField","component":{"TextField":{
  "label":{"literalString":"金额（元）"},
  "value":{"path":"/form/amount"},
  "variant":"number"}}}

// ② 列表：组件写一次，条目数由数组决定（template + 当前项作用域）
{"id":"krList","component":{"List":{"children":{"template":{
  "dataBinding":"/okr/items","componentId":"krRow"}}}}}
{"id":"krName","component":{"Text":{"text":{"path":"name"}}}}   // 相对路径 → 指向当前项

// ③ 图表 / 表格：一份数据两个视图，切换在客户端完成
{"id":"view","component":{"DataView":{
  "views":["chart","table"],
  "categories":{"path":"/stock/categories"},
  "series":{"path":"/stock/series"},
  "unit":{"literalString":"千件"},
  "filename":{"literalString":"库存健康度.csv"}}}}`}
      />

      <Title level={5}>抄之前先对三件事</Title>
      <ul className="a2ui-doc__steps">
        <li><b>默认值从哪来</b>：案例里把「上一张单 / 用户偏好 / 系统带出」都放进 <Text code>dataModel</Text>，组件不写默认值 —— 这样同一条脚本能给不同用户渲染出不同内容。</li>
        <li><b>谁能改</b>：<Text code>TextField</Text> / <Text code>CheckBox</Text> / <Text code>MultipleChoice</Text> 绑定到的路径才会被用户改；只读内容一律用 <Text code>Text</Text> / <Text code>Markdown</Text>，别用禁用的输入框冒充。</li>
        <li><b>动作带什么</b>：<Text code>action.context</Text> 只放「后端需要再校验一遍」的关键字段（id / 金额 / 选中项），别把整棵树塞回去。</li>
      </ul>

      <Alert
        type="info"
        showIcon
        message="状态类组件的 tone 也可以绑定"
        description="Tag / Progress 的 tone 支持 { path } 绑定（template 里每行的颜色常常不同：正常 / 落后 / 风险）。这是本渲染器的扩展，官方 catalog 里这两个组件没有 tone —— 换成别的实现时记得自己在渲染器里补上。"
      />
    </div>
  )
}

/**
 * A2UI 文档页签组。
 * 官网详解已提升为页面顶部独立模块（见 A2uiDemo/index.jsx 的「官网详解」Card），
 * 与 AGUI 保持一致；此处只保留七份操作型文档 + 一份「体验升级」（安全边界之后）。
 * @returns {JSX.Element} 八页签
 */
export default function A2uiDocs() {
  const { t } = useI18n()
  /* 整个文档页只取一次目录：协议示例、数据示例、案例表格共用同一份接口结果 */
  const { catalog, domains } = useCatalog('a2ui')
  return (
    <Tabs
      size="small"
      items={[
        { key: 'protocol', label: t('agentUi.a2ui.tabProtocol'), children: <ProtocolTab catalog={catalog} /> },
        { key: 'start', label: t('agentUi.a2ui.tabStart'), children: <StartTab /> },
        { key: 'config', label: t('agentUi.a2ui.tabConfig'), children: <ConfigTab /> },
        { key: 'rich', label: t('agentUi.a2ui.tabRich'), children: <RichTab catalog={catalog} domains={domains} /> },
        { key: 'cases', label: t('agentUi.a2ui.tabCases'), children: <CasesTab catalog={catalog} /> },
        { key: 'reuse', label: t('agentUi.a2ui.tabReuse'), children: <ReuseTab /> },
        { key: 'security', label: t('agentUi.a2ui.tabSecurity'), children: <SecurityTab /> },
        { key: 'upgrade', label: '体验升级', children: <UpgradeTab /> },
      ]}
    />
  )
}
