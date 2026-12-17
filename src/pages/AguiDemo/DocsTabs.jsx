/**
 * AguiDemo/DocsTabs.jsx · AG-UI 八页签文档（协议 / 上手顺序 / 配置 / 后端 / 富内容 / 实战案例 / 复用 / 与 A2UI 组合）
 * ===============================================================
 * 页面里的长文档一律留中文原文：这些是**技术规范与代码**，字段名本来就是英文，
 * 逐语种翻译反而会让人对不上官方文档（与洪荒古籍文本同一处理原则）。
 * 交互性文案（按钮、标题、提示）走 i18n，见 agentUi.* 命名空间。
 */
import { useMemo } from 'react'
import { Alert, Table, Tabs, Tag, Typography } from 'antd'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { UpgradeTab } from '@/features/agent-ui/frontend/views/UpgradeTab.jsx'
import { AGUI_EVENT_GROUPS } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useI18n } from '@i18n/index.js'

const { Title, Paragraph, Text } = Typography

/* 每个事件类型的「前端该做什么」：文档表的第三列 */
const TYPE_NOTE = {
  RUN_STARTED: '重置本轮临时状态（步骤 / 工具），记下 runId 与 protocolVersion',
  RUN_FINISHED: '收尾：把光标停掉，允许下一轮；读 outcome 判定成功 / 中断 / 取消',
  RUN_ERROR: '展示错误 + 保留已渲染内容 + 给重试入口',
  STEP_STARTED: '把 stepName 推进步骤列表，标为进行中',
  STEP_FINISHED: '同名步骤置为完成',
  TEXT_MESSAGE_START: '按 messageId 新建一条助手消息（content 为空）',
  TEXT_MESSAGE_CONTENT: '把 delta 追加到该 messageId（注意交错到达）',
  TEXT_MESSAGE_END: '该消息收尾，去掉光标',
  TEXT_MESSAGE_CHUNK: '等价 START + CONTENT，适合一次性给的实现',
  TOOL_CALL_START: '按 toolCallId 建工具卡（名称 + 参数缓冲）',
  TOOL_CALL_ARGS: '参数是 JSON 字符串片段，拼完再 parse',
  TOOL_CALL_END: '参数发送结束（不代表执行成功）',
  TOOL_CALL_RESULT: '填结果，工具卡置为完成（1.0 的 content 可能是 string 或 ContentPart[]）',
  TOOL_CALL_CHUNK: '等价 START + ARGS',
  STATE_SNAPSHOT: '整体替换共享状态（首次全量）',
  STATE_DELTA: '按 RFC 6902 打补丁，做局部更新',
  MESSAGES_SNAPSHOT: '整体替换消息列表（恢复会话时用）',
  ACTIVITY_SNAPSHOT: '进度类展示（长任务）',
  ACTIVITY_DELTA: '增量进度（注意字段名是 patch，不是 delta）',
  REASONING_START: '开一个「思考中」区域，不并入正文',
  REASONING_MESSAGE_START: '思考消息开始',
  REASONING_MESSAGE_CONTENT: '思考内容增量，折叠展示',
  REASONING_MESSAGE_END: '思考消息结束',
  REASONING_MESSAGE_CHUNK: '等价 START + CONTENT',
  REASONING_END: '思考区收尾',
  REASONING_ENCRYPTED_VALUE: '加密推理产物：只存不读（客户端不该解析密文）',
  SUBAGENT_STARTED: '宣告子代理启动，按 subagentRunId 跟踪',
  SUBAGENT_FINISHED: '子代理完成（outcome 缺省即成功，suspended 表示挂起等外部输入）',
  SUBAGENT_ERROR: '子代理失败，独立于主 run 的成败',
  RAW: '厂商原始事件，调试时展示',
  CUSTOM: '自定义扩展（本页用它演示人工确认 / 承载 A2UI 载荷）',
}

const EVENT_COLUMNS = [
  { title: '分组', dataIndex: 'group', width: 96, render: (g) => <Tag color="blue">{g}</Tag> },
  { title: '事件类型（wire）', dataIndex: 'type', width: 230, render: (v) => <Text code>{v}</Text> },
  { title: '前端该做什么', dataIndex: 'note' },
]

/* 事件表数据：按分组展开成行 */
const EVENT_ROWS = AGUI_EVENT_GROUPS.flatMap((g, gi) => g.types.map((type, ti) => ({
  key: type,
  group: ti === 0 ? g.zh : '',
  type,
  note: TYPE_NOTE[type] || '—',
  /* 组内首行加底色分隔，纯视觉 */
  _groupStart: ti === 0,
  _gi: gi,
})))

/* —— 协议剖析 + 上手顺序（第一次进来按这个顺序点，每步都对应一个协议概念） —— */
const START_ROWS = [
  { key: '1', n: '1', act: '选「订单诊断」→ 点播放', see: '文字逐块出现，中间夹一张工具卡', why: '文本按 messageId 归并、工具参数分片拼接' },
  { key: '2', n: '2', act: '点「单步」慢慢推', see: '一次只前进一个事件', why: '事件是最小单位，不是一次性响应' },
  { key: '3', n: '3', act: '看右栏「事件检查器」', see: '类型着色 + +Nms 时刻 + 八组占比', why: '八个事件分组各自负责什么' },
  { key: '4', n: '4', act: '看下方「共享状态」', see: 'JSON 从空到有，补丁标签高亮', why: 'STATE_SNAPSHOT 全量 + STATE_DELTA 补丁' },
  { key: '5', n: '5', act: '切「人工确认」→ 播放 → 点批准', see: '跑到一半挂起，批准后继续', why: 'HITL：真挂起，不是假确认' },
  { key: '6', n: '6', act: '切「错误重试」', see: 'RUN_ERROR 后已收到的内容仍在', why: '失败要保留现场，不能白屏' },
  { key: '7', n: '7', act: '切「富内容周报」→ 播放', see: '文字后依次出现图表 / 封面 / 结论', why: '产物只下发描述，渲染器由宿主决定' },
  { key: '8', n: '8', act: '到 /ag-ui-cases 案例对话页点示例或输入', see: '现场生成一轮回答，可连续追问', why: '换真后端后的真实形态（threadId 复用）' },
  { key: '9', n: '9', act: '案例对话页点「随便问」或输入任意一句', see: '工具卡 + 4 条贴题要点 + 产物提纲，随输入变化', why: '基础应答：没命中案例 / 意图也不会冷场' },
]

function StartTab() {
  return (
    <div className="agui-doc">
      <Title level={5}>第一次进来：按这个顺序点</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '#', dataIndex: 'n', width: 40 },
          { title: '操作', dataIndex: 'act', width: 268 },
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
        description="不需要 API key、不需要起后端：不填端点就走本地预录 + 本地规则路由，全部功能都能演示。想看细节就 0.5× 倍速 + 单步 —— “工具调用夹在两条消息中间”只有慢放才看得清。"
      />

      <Title level={5}>要接真后端：只配三处</Title>
      <Paragraph>
        <Text strong>① 端点</Text>：页面上「真实端点」输入框直接填（或改 <Text code>useAgUiRun</Text> 的 endpoint 默认值）；
        <Text strong> ② 代理</Text>：开发期同源避免 CORS；<Text strong> ③ 响应头</Text>：缺一条 SSE 就可能变成「一次性刷出」。
      </Paragraph>
      <CodeBlock
        title="sse + proxy"
        maxHeight={320}
        code={`// vite.config.js（开发期代理）
server: {
  proxy: {
    '/api/agent': {
      target: 'http://127.0.0.1:8787',
      changeOrigin: true,
      headers: { 'X-Accel-Buffering': 'no' }, // SSE 必须关缓冲
    },
  },
}

// 后端响应头
Content-Type: text/event-stream; charset=utf-8
Cache-Control: no-cache, no-transform
Connection: keep-alive
X-Accel-Buffering: no`}
      />

      <Title level={5}>上线前自检 5 条</Title>
      <ul>
        <li>事件<b>逐条</b>到达，不是一次性刷出（代理缓冲关了吗）</li>
        <li>两条消息交错时正文不串台（按 <Text code>messageId</Text> 归并）</li>
        <li>工具卡参数是完整合法 JSON（分片拼完了吗）</li>
        <li><Text code>RUN_ERROR</Text> 后已有内容还在，且有重试入口</li>
        <li>播放中发送按钮禁用、第二轮不覆盖第一轮（<Text code>runId</Text> / <Text code>threadId</Text> 用对）</li>
      </ul>
    </div>
  )
}

function ProtocolTab() {
  const { catalog } = useCatalog('agui')
  return (
    <div className="agui-doc">
      <Title level={5}>它解决什么问题</Title>
      <Paragraph>
        传统 REST 是「一问一答」：请求 → 响应 → 结束。Agent 不是这样工作的 ——
        它会长时间跑、边跑边输出、中途调工具、可能失败、可能等人确认。
        AG-UI 用**一串带类型的事件**把这段过程完整表达出来，前端按事件更新界面，
        因此「打字机效果 / 工具执行卡片 / 进度 / 人工确认 / 共享状态」都只是同一套机制的副作用。
      </Paragraph>
      <Paragraph>
        <Text strong>三个协议别混：</Text>
        MCP 管「Agent ↔ 工具与数据」，A2A 管「Agent ↔ Agent」，
        AG-UI 管「Agent ↔ 用户界面」。它们互补，不是竞品。
      </Paragraph>

      <Title level={5}>事件分八组（AG-UI 1.0 共 31 个标准事件）</Title>
      <Table
        size="small"
        pagination={false}
        columns={EVENT_COLUMNS}
        dataSource={EVENT_ROWS}
        rowClassName={(r) => (r._groupStart ? 'agui-doc__row-start' : '')}
      />

      <Title level={5}>线上长这样（SSE）</Title>
      <Paragraph type="secondary">
        每条消息是一个 <Text code>data: {'{...}'}</Text> 行，块之间空行分隔；
        以 <Text code>:</Text> 开头的是心跳注释，客户端要忽略。
      </Paragraph>
      <CodeBlock title="sse.txt" code={catalog.sseExample} maxHeight={280} />

      <Alert
        type="warning"
        showIcon
        style={{ marginTop: 12 }}
        message="三个最容易踩的实现坑"
        description={(
          <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            <li><Text strong>按 id 归并，不要按顺序归并</Text>：不同 messageId、不同 toolCallId 的事件会交错到达。</li>
            <li><Text strong>状态是「全量 + 补丁」两件套</Text>：STATE_SNAPSHOT 打底，STATE_DELTA 才是日常增量（RFC 6902）。</li>
            <li><Text strong>思考过程单独一条通道</Text>：REASONING_* 绝不能拼进回答正文，否则用户会看到模型自言自语。</li>
          </ul>
        )}
      />

      <Alert
        type="info"
        showIcon
        style={{ marginTop: 12 }}
        message="AG-UI 1.0 的三条硬约束"
        description={(
          <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            <li><Text strong>RUN_STARTED 要带 protocolVersion</Text>：声明「这条流讲的是哪版协议」。字段可选，因为「缺失」正是识别 pre-1.0 生产者的方式。</li>
            <li><Text strong>RUN_FINISHED 要带 outcome</Text>：缺省即成功；interrupt 带非空 interrupts[]；cancelled 表示被主动停止，不许报成成功。</li>
            <li><Text strong>usage 是数组</Text>：每个 provider + model 一条；cached / cacheWrite / reasoning 是总数里的组成部分不是加法项；缺失 ≠ 0。</li>
          </ul>
        )}
      />
    </div>
  )
}

/* —— 接入配置 —— */
function ConfigTab() {
  return (
    <div className="agui-doc">
      <Title level={5}>前后端契约（照这张表对齐就能联调）</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '项', dataIndex: 'k', width: 150 },
          { title: '要求', dataIndex: 'v' },
        ]}
        dataSource={[
          { key: 'm', k: '方法 / 路径', v: 'POST /api/agent（路径随意，前端配置里填同一个）' },
          { key: 'hd', k: '请求头', v: 'Content-Type: application/json；鉴权 token 也放这里' },
          { key: 'bd', k: '请求体', v: 'RunAgentInput：threadId / runId / messages / state / tools / context' },
          { key: 'rh', k: '响应头', v: 'Content-Type: text/event-stream；Cache-Control: no-cache；X-Accel-Buffering: no（Nginx 必须关缓冲）' },
          { key: 'en', k: '事件编码', v: '每个事件一行 `data: {...}`，块间空行；可插入 `: ping` 心跳' },
          { key: 'err', k: '错误', v: 'HTTP 层失败用 4xx/5xx；运行中失败用 RUN_ERROR 事件（前端能保留已完成内容）' },
        ]}
      />

      <Title level={5}>前端只需要配三样东西</Title>
      <CodeBlock
        title="client.js"
        code={`import { createFetchTransport, buildRunRequest } from '@/features/agent-ui/frontend/protocol/aguiTransport.js'
import { applyAgUiEvent, createRunState } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'

const transport = createFetchTransport({
  url: '/api/agent',                    // ① 端点
  headers: { Authorization: \`Bearer \${token}\` },  // ② 鉴权
})

/* ④ 会话 id 只能来自后端：先申请一段会话，服务端回什么就用什么 */
const { threadId } = await (await fetch('/api/agent/session', { method: 'POST' })).json()

let state = createRunState(threadId)
await transport.run(
  buildRunRequest({ threadId, messages: [{ role: 'user', content: '你好' }] }),  // ③ 请求体
  {
    onEvent: (event) => { state = applyAgUiEvent(state, event); render(state) },
    signal: controller.signal,          // 取消：abort 后后端收到断连即可停
  },
)`}
      />

      <Title level={5}>React 里直接用 Hook（本页就是它）</Title>
      <CodeBlock
        title="demo.jsx"
        code={`const { live, playing, start, play, pause, step, reset, connect } = useAgUiRun()

// 离线演示：喂一份预录事件流
start(scenario)

// 真实后端：填 url 后连接（内部走 createFetchTransport + 同一个归约器）
await connect('https://your-agent.example.com/agui')`}
      />

      <Title level={5}>代理与跨域</Title>
      <Paragraph>
        开发期最省事的做法是让 Vite 代理同源，避开 CORS 预检：
      </Paragraph>
      <CodeBlock
        title="vite.config.js"
        code={`server: {
  proxy: {
    '/api/agent': {
      target: 'http://127.0.0.1:8787',
      changeOrigin: true,
      // SSE 必须关掉压缩缓冲，否则事件会被攒着一起到
      configure: (proxy) => proxy.on('proxyRes', (res) => { res.headers['cache-control'] = 'no-cache' }),
    },
  },
}`}
      />
      <Alert
        type="info"
        showIcon
        style={{ marginTop: 8 }}
        message="鉴权别放 URL"
        description="token 放请求头；如果需要 EventSource 那种不能带 header 的场景，用 fetch + ReadableStream（本实现的做法），不要退回 ?token= 查询参数。"
      />
    </div>
  )
}

/* —— 最小后端 —— */
function ServerTab() {
  return (
    <div className="agui-doc">
      <Paragraph>
        下面两段是**最小可跑**的实现：不接大模型，直接按脚本吐事件，
        用来验证前端链路（SSE 解码 / 归约 / 取消）是否通。接真模型时把「固定脚本」换成
        「模型流式输出 → 逐段转成事件」即可。
      </Paragraph>

      <Title level={5}>Node / Express</Title>
      <CodeBlock
        title="server.mjs"
        code={`import express from 'express'

const app = express()
app.use(express.json())

const send = (res, event) => res.write(\`data: \${JSON.stringify(event)}\\n\\n\`)

app.post('/api/agent', async (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  })

  const threadId = req.body.threadId || 'thr_1'
  const runId = \`run_\${Date.now().toString(36)}\`
  const msgId = \`msg_\${runId}\`

  /* 1.0：生产者必须声明协议版本 */
  send(res, { type: 'RUN_STARTED', threadId, runId, protocolVersion: '1.0' })
  send(res, { type: 'TEXT_MESSAGE_START', messageId: msgId, role: 'assistant' })
  for (const delta of ['你好，', '我是事件流。', '这条消息分三段到达。']) {
    send(res, { type: 'TEXT_MESSAGE_CONTENT', messageId: msgId, delta })
    await new Promise((r) => setTimeout(r, 240))
  }
  send(res, { type: 'TEXT_MESSAGE_END', messageId: msgId })
  send(res, { type: 'STATE_DELTA', delta: [{ op: 'replace', path: '/status', value: 'done' }] })
  /* 1.0：收尾必须带 outcome（缺省即成功，但显式写出来更清楚） */
  send(res, { type: 'RUN_FINISHED', threadId, runId, outcome: { type: 'success' } })
  res.end()
})

app.listen(8787, () => console.log('agui mock on :8787'))`}
      />

      <Title level={5}>Python / FastAPI</Title>
      <CodeBlock
        title="main.py"
        code={`import json, asyncio
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.post("/api/agent")
async def run(request: Request):
    body = await request.json()
    thread_id = body.get("threadId", "thr_1")

    async def gen():
        yield 'data: ' + json.dumps({"type": "RUN_STARTED", "threadId": thread_id, "runId": "r1", "protocolVersion": "1.0"}) + "\\n\\n"
        yield 'data: ' + json.dumps({"type": "TEXT_MESSAGE_START", "messageId": "m1", "role": "assistant"}) + "\\n\\n"
        for delta in ["你好，", "我是事件流。"]:
            yield 'data: ' + json.dumps({"type": "TEXT_MESSAGE_CONTENT", "messageId": "m1", "delta": delta}) + "\\n\\n"
            await asyncio.sleep(0.24)
        yield 'data: ' + json.dumps({"type": "TEXT_MESSAGE_END", "messageId": "m1"}) + "\\n\\n"
        yield 'data: ' + json.dumps({"type": "RUN_FINISHED", "threadId": thread_id, "runId": "r1"}) + "\\n\\n"

    return StreamingResponse(gen(), media_type="text/event-stream")`}
      />

      <Title level={5}>30 秒验证</Title>
      <CodeBlock
        title="shell"
        code={`# -N 关掉 curl 缓冲，事件应逐条出现
curl -N -X POST http://127.0.0.1:8787/api/agent \\
  -H 'Content-Type: application/json' \\
  -d '{"threadId":"thr_1"}'

# 然后回页面「连接真实端点」填入 /api/agent（需 vite 代理），
# 应当看到与离线演示完全一致的渲染效果 —— 这就是同一套归约器的价值。`}
      />
      <Alert
        type="warning"
        showIcon
        message="生产环境还差什么"
        description="鉴权与配额、心跳（长时间无事件时每 15s 发一个 `: ping`）、服务端超时与主动 RUN_ERROR、断线重连（记录最后事件 id 续跑）、以及日志脱敏（事件里可能带用户数据）。"
      />
    </div>
  )
}

/* —— 组件化复用 —— */
function ReuseTab() {
  return (
    <div className="agui-doc">
      <Title level={5}>整包目录：按真实产品的进程边界分三层</Title>
      <CodeBlock
        title="tree"
        code={`src/features/agent-ui/
├─ frontend/            # 浏览器进程：只取数 / 发请求 / 归约 / 渲染
│  ├─ protocol/         # aguiEvents · aguiTransport · a2uiMessages · a2uiBindings · a2uiCatalog · chartSpec
│  ├─ client/           # agentClient（形态判别）· catalogClient · turnClient · dataClient
│  ├─ hooks/            # useCatalog · useAgUiRun · useAgUiChat · useFramePlayback
│  └─ views/            # A2uiSurface · ChartView · DataView · DataTable · MarkdownText · ArtifactView
├─ backend/             # 服务端进程：数据 / 业务 / 传输，页面不许 import
│  ├─ data/             # datasets · catalog · assets · scenarios/ · workCases/
│  ├─ agent/            # intents · generalAnswer · workCaseChat · turn · runAgent · resumeAgent
│  └─ transport/        # endpoints · profiles · server · fetch（真 Response + ReadableStream）
├─ shared/              # 两侧共用的契约与装配，不含业务
│  ├─ encoder.js        # answer → AG-UI 帧 / A2UI 消息（协议 stub）
│  ├─ hydration.js      # 首屏注水 window.__AGENT_CATALOG__
│  ├─ runtime.js        # 注入槽位：前端从这里取 fetch，不认识 backend/
│  └─ bootstrap.js      # 启动装配：接上模拟后端 + 注水目录（换真 SSR 时删掉）
└─ index.js             # 整包出口（A 浏览器 / B 契约 / C 服务端）`}
      />

      <Title level={5}>三步搬到别的项目</Title>
      <ol className="agui-doc__steps">
        <li>把整个 <Text code>agent-ui/</Text> 目录复制过去（纯函数部分只依赖 JS 标准库）。</li>
        <li>
          安装依赖：React 场景装 <Text code>react antd @ant-design/icons</Text>；
          如果不用 antd，只保留 <Text code>.js</Text> 纯函数 + 自己写渲染器，Hook 里的逻辑可以直接抄。
        </li>
        <li>
          改两处环境相关：<Text code>agent-ui.scss</Text> 的 CSS 变量来源、
          <Text code>A2uiSurface.jsx</Text> 里的组件库替换。
        </li>
      </ol>
      <CodeBlock
        title="other-project.jsx"
        code={`import { useAgUiRun } from '@/agent/useAgUiRun.js'
import { A2uiSurface } from '@/agent/A2uiSurface.jsx'

function AgentPanel() {
  const { live, start, connect } = useAgUiRun()
  return (
    <>
      <button onClick={() => connect('/api/agent')}>连接</button>
      {live.run.messages.map((m) => <p key={m.id}>{m.content}</p>)}
    </>
  )
}`}
      />

      <Title level={5}>非 React 项目怎么复用</Title>
      <Paragraph>
        协议层（aguiEvents / aguiTransport / a2uiMessages / a2uiBindings）全是纯函数，
        与框架无关。Vue 里把「调归约器 + 赋值」包成一个 reactive 对象即可：
      </Paragraph>
      <CodeBlock
        title="useAgUi.vue"
        code={`import { reactive } from 'vue'
import { applyAgUiEvent, createRunState } from './aguiEvents.js'
import { createFetchTransport, buildRunRequest } from './aguiTransport.js'

export function useAgUi() {
  const state = reactive({ run: createRunState(), log: [] })
  const transport = createFetchTransport({ url: '/api/agent' })
  const connect = () => transport.run(buildRunRequest({}), {
    onEvent: (e) => {
      state.run = applyAgUiEvent(state.run, e)   // 唯一需要改的一行（不可变 → 赋值）
      state.log.push(e)
    },
  })
  return { state, connect }
}`}
      />

      <Title level={5}>打成包给别人用</Title>
      <CodeBlock
        title="package.json（片段）"
        code={`{
  "name": "@yourorg/agent-ui",
  "type": "module",
  "exports": {
    ".": "./src/index.js",
    "./agui": "./src/aguiEvents.js",
    "./a2ui": "./src/a2uiMessages.js",
    "./surface": "./src/A2uiSurface.jsx"
  },
  "peerDependencies": { "react": ">=18", "antd": ">=5" }
}`}
      />
      <Alert
        type="info"
        showIcon
        message="复用时的验收清单"
        description={(
          <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.9 }}>
            <li>SSE 跨包到达（故意把 JSON 切成两半）仍能解出事件；</li>
            <li>两个 messageId 交错输出时，各自内容不串台；</li>
            <li>STATE_DELTA 打到不存在的路径时不崩、只跳过；</li>
            <li>取消（abort）后不再有 setState 警告；</li>
            <li>未知事件类型被忽略而不是白屏。</li>
          </ul>
        )}
      />
    </div>
  )
}

/* —— 与 A2UI 组合 —— */
function ComposeTab() {
  return (
    <div className="agui-doc">
      <Paragraph>
        <Text strong>一句话分工：</Text>
        AG-UI 是**管道**（事件怎么流），A2UI 是**载荷**（事件里装什么界面）。
        所以「Agent 生成 UI」在企业里最稳的形态是：A2UI JSON 通过 AG-UI 的
        <Text code> CUSTOM </Text> 事件送到前端，前端校验 catalog 后渲染。
      </Paragraph>

      <Title level={5}>承载方式三种，按需选</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: '方式', dataIndex: 'k', width: 210 },
          { title: '形态', dataIndex: 'v' },
        ]}
        dataSource={[
          { key: '1', k: 'CUSTOM 事件', v: '{ type:"CUSTOM", name:"a2ui.message", value:{ surfaceUpdate:{...} } } —— 一条事件一条 A2UI 消息，最直观' },
          { key: '2', k: 'TOOL_CALL_RESULT', v: '把「渲染这张表」当成一次前端工具调用，结果就是 A2UI JSON，天然带工具卡状态' },
          { key: '3', k: '独立 SSE 流', v: '文本走 AG-UI，界面走另一条 a2ui 流；两条流共用 threadId，适合界面与文本互不阻塞' },
        ]}
      />

      <Title level={5}>前端接线（不到 20 行）</Title>
      <CodeBlock
        title="compose.jsx"
        code={`import { createSurfaceStore, applyA2uiMessage } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'

const [store, setStore] = useState(createSurfaceStore)

onEvent((event) => {
  // 文本 / 状态照常走 AG-UI 归约器
  if (event.type !== 'CUSTOM') return applyAgUi(event)

  // 界面载荷单独归约，互不干扰
  if (event.name === 'a2ui.message') {
    setStore((prev) => applyA2uiMessage(prev, event.value))
  }
})

return <A2uiSurface store={store} onAction={(a) => sendAction(a)} onFieldChange={...} />`}
      />

      <Title level={5}>后端生成时的三条约束</Title>
      <ul className="agui-doc__steps">
        <li>只能使用客户端 catalog 里登记的类型（把 catalog 摘要塞进提示词，或在提示里写明「只能从这些组件里选」）。</li>
        <li>文案与数据一律走 <Text code>{'{ literalString }'}</Text> / <Text code>{'{ path }'}</Text>，不要把值写死在结构里，否则改数据要重发整棵树。</li>
        <li>一条 surface 只表达一个界面意图；换页面就新建 surfaceId，别在同一棵树上打补丁到面目全非。</li>
      </ul>
      <Alert
        type="warning"
        showIcon
        message="安全边界：白名单在客户端，不在提示词里"
        description="提示词只是「让它别乱来」，真正的拦截必须在渲染器：未登记组件降级占位、URL 校验协议、递归深度上限。三个都做到，才算把「Agent 生成代码」的风险关掉。"
      />
    </div>
  )
}

/* —— Tab：富内容与产物（图表 / 图片 / 文案） —— */
function RichTab() {
  const { catalog } = useCatalog('agui')
  return (
    <div className="agui-doc">
      <Title level={5}>AG-UI 不发组件，只发「产物描述」</Title>
      <Paragraph>
        AG-UI 的标准事件里没有「渲染一个图表」这种类型 —— 它管的是过程。
        富内容的正确做法是走 <Text code>CUSTOM</Text> 扩展事件：事件流里只带
        <b> 产物是什么、数据在哪 </b>，渲染成什么样由宿主决定。
      </Paragraph>
      <CodeBlock title="artifact.events" maxHeight={230} code={catalog.artifactExample} />

      <Title level={5}>四种产物类型与渲染器</Title>
      <Table
        size="small"
        pagination={false}
        columns={[
          { title: 'kind', dataIndex: 'k', width: 100 },
          { title: '必填字段', dataIndex: 'v' },
          { title: '宿主渲染为', dataIndex: 'w' },
        ]}
        dataSource={[
          { key: '1', k: 'chart', v: 'categories + series（+ chartType / unit / views）', w: 'ECharts 图，可切表格并导出 CSV（DataView）' },
          { key: '2', k: 'table', v: 'columns + rows', w: '带滚动区的表格 + 导出（DataTable）' },
          { key: '3', k: 'markdown', v: 'text', w: '标题 / 列表 / 表格混排的正文（MarkdownText）' },
          { key: '4', k: 'image', v: 'url + alt', w: '图片（先过协议校验）' },
        ]}
      />

      <Title level={5}>前端只需一个分发器</Title>
      <CodeBlock
        title="artifact.jsx"
        maxHeight={220}
        code={`import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'

// 先按到达顺序收集，再统一渲染（与 A2UI 组件同一套实现）
const artifacts = run.custom
  .filter((c) => c.name === 'artifact.render')
  .map((c) => c.value)

return artifacts.map((a) => <ArtifactView key={a.id} artifact={a} />)`}
      />

      <Title level={5}>为什么用 CUSTOM 而不是自己加事件类型</Title>
      <ul className="agui-doc__steps">
        <li>标准事件名属于协议，乱加会让 SDK / 网关无法识别；<Text code>CUSTOM</Text> 是官方留的扩展位，转发与日志都不会丢。</li>
        <li>约定 <Text code>name</Text> 用 <Text code>域名.动作</Text> 形式（<Text code>artifact.render</Text> / <Text code>report.published</Text>），避免和别人的扩展撞名。</li>
        <li>产物描述里不要放函数、DOM、HTML 字符串 —— 只放可序列化数据，这样回放、录制、审计都能用。</li>
      </ul>

      <Alert
        type="info"
        showIcon
        message="和 A2UI 的分工"
        description="AG-UI 负责「什么时候产出什么」（过程 + 产物描述），A2UI 负责「界面由哪些组件组成」（结构 + 数据绑定）。周报这类场景：数据用 AG-UI 事件推进度，界面用 A2UI 拼页面，渲染器共用一套 —— 详见下方「与 A2UI 组合」页签。"
      />
    </div>
  )
}

/* —— Tab：实战案例（数量由 GET /api/catalog 下发，服务端在 backend/data/workCases/） —— */

/** 一段帧表的「形状摘要」：事件数 / 工具数 / 产物数 / 是否含人工确认 */
function shapeOf(c) {
  const events = (c.frames || []).map((f) => f.event)
  const tools = events.filter((e) => e.type === 'TOOL_CALL_START').length
  const arts = events.filter((e) => e.type === 'CUSTOM' && e.name === 'artifact.render').length
  const hasHitl = events.some((e) => e.type === 'CUSTOM' && e.name === 'hitl.interrupt')
  return [
    `${events.length} 事件`,
    tools ? `${tools} 工具` : '',
    arts ? `${arts} 产物` : '',
    hasHitl ? 'HITL' : '',
  ].filter(Boolean).join(' · ')
}

const CASE_COLUMNS = [
  { title: '场景', dataIndex: 'zh', width: 168, render: (v) => <Text strong>{v}</Text> },
  { title: '岗位', dataIndex: 'group', width: 104, render: (g) => <Tag color="blue">{g}</Tag> },
  { title: '真实痛点', dataIndex: 'pain' },
  { title: '用到的能力', dataIndex: 'caps', width: 200 },
  { title: '形状', dataIndex: 'shape', width: 148, render: (v) => <Text type="secondary">{v}</Text> },
]

function CasesTab() {
  /* 表格行从目录接口返回的案例派生，不在页面里写死第二份数据 */
  const { catalog } = useCatalog('agui')
  const caseRows = useMemo(() => catalog.workCases.map((c) => ({
    key: c.id,
    zh: c.zh,
    group: c.group,
    pain: c.pain,
    caps: c.capability.join(' · '),
    shape: shapeOf(c),
  })), [catalog.workCases])
  return (
    <div className="agui-doc">
      <Title level={5}>{catalog.workCases.length} 个能直接对着抄的工作场景</Title>
      <Paragraph type="secondary">
        页面上方的「预录演示」讲协议形状；这一组讲<b>实际工作里怎么排事件</b>。
        每张卡片两个按钮：<b>载入播放</b>多出一个场景、右栏事件流同步可查；
        <b>在对话中提问</b>把它丢进案例对话页（/ag-ui-cases）的输入框，按真实用法问一遍（人工确认就在对话里点）。
        案例源码在
        <Text code>src/features/agent-ui/backend/data/workCases/aguiWorkCases.js</Text>，一个案例约 20 行；
        对话路由在服务端 <Text code>backend/agent/workCaseChat.js</Text>（原话与触发词都写在案例数据里）。
        页面只通过 <Text code>GET /api/catalog</Text> 拿案例、<Text code>POST /api/agent/run</Text> 触发，
        不 import 任何后端文件。
      </Paragraph>

      <Alert
        type="info"
        showIcon
        style={{ margin: '4px 0 12px' }}
        message="没命中案例也不会冷场"
        description={(
          <span>
            对话输入的路由是 <b>实战案例 → 精准意图 → 基础应答</b>。其余任何问题都由{' '}
            <Text code>backend/agent/generalAnswer.js</Text> 现场解析：抽主题词、判 10 类问法、给 4 条贴题要点，
            工具卡 / 状态补丁 / 产物提纲一样不少，也<b>不会编造业务数字</b>。
            句首加 <Text code>/general</Text> 可跳过前两层，强制看这套通用推理过程。
          </span>
        )}
      />

      <Table size="small" pagination={false} columns={CASE_COLUMNS} dataSource={caseRows} />

      <Title level={5}>从案例到真后端：只换「谁产生事件」</Title>
      <CodeBlock
        title="swap-transport.js"
        maxHeight={230}
        code={`// 案例脚本与真后端产出的帧表是同一种东西：一串事件。所以归约 / 渲染 / 产物分发全都不用动。
import { createFetchTransport, buildRunRequest } from '@/features/agent-ui/frontend/protocol/aguiTransport.js'

async function runReal(ticket) {
  const transport = createFetchTransport({ url: '/api/agent/support-triage' })
  // onEvent 就是案例回放里那个 emit：同一套 applyAgUiEvent
  return transport.run(
    buildRunRequest({ messages: [{ id: 'm1', role: 'user', content: ticket }] }),
    { onEvent: emit },
  )
}`}
      />

      <Title level={5}>抄的时候守住四条</Title>
      <ul className="agui-doc__steps">
        <li><b>先工具后结论</b>：没有 <Text code>TOOL_CALL_RESULT</Text> 就下判断，接真机时一定被追问「数据哪来的」。</li>
        <li><b>步骤成对</b>：<Text code>STEP_STARTED</Text> 与 <Text code>STEP_FINISHED</Text> 同名配对，前端按名字合并，写错就永远转圈。</li>
        <li><b>该挂起就挂起</b>：客服工单案例里没有 HITL 是对的；报销、合同、对外发信必须有（参考「差旅报销」「合同审查」两个案例）。</li>
        <li><b>产物只发描述</b>：<Text code>artifact.render</Text> 里放可序列化数据，别放 HTML / 组件名 / 函数。</li>
      </ul>

      <Alert
        type="warning"
        showIcon
        message="别为了演示改归约逻辑"
        description="案例里出现的都是标准事件（生命周期 / 文本 / 工具 / 推理 / 状态 / 活动 / 子代理 / CUSTOM）。如果某个业务非要在前端加分支，先看能不能用 STATE_DELTA 表达状态、用 CUSTOM 表达扩展 —— 加事件类型会让 SDK 与网关识别不了。"
      />
    </div>
  )
}

/**
 * AG-UI 文档页签组。
 * 官网详解已提升为页面上的独立模块（见 AguiDemo/index.jsx 的「官网详解」Card），
 * 不再作为页签藏在文档区里；此处保留八份操作型文档 + 一份「体验升级」（页尾）。
 * @returns {JSX.Element} 九页签
 */
export default function AguiDocs() {
  const { t } = useI18n()
  return (
    <Tabs
      size="small"
      items={[
        { key: 'protocol', label: t('agentUi.agui.tabProtocol'), children: <ProtocolTab /> },
        { key: 'start', label: t('agentUi.agui.tabStart'), children: <StartTab /> },
        { key: 'config', label: t('agentUi.agui.tabConfig'), children: <ConfigTab /> },
        { key: 'server', label: t('agentUi.agui.tabServer'), children: <ServerTab /> },
        { key: 'rich', label: t('agentUi.agui.tabRich'), children: <RichTab /> },
        { key: 'cases', label: t('agentUi.agui.tabCases'), children: <CasesTab /> },
        { key: 'reuse', label: t('agentUi.agui.tabReuse'), children: <ReuseTab /> },
        { key: 'compose', label: t('agentUi.agui.tabCompose'), children: <ComposeTab /> },
        { key: 'upgrade', label: '体验升级', children: <UpgradeTab /> },
      ]}
    />
  )
}
