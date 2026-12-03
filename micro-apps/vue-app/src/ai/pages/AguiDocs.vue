<script setup>
/**
 * AguiDocs.vue · AG-UI 八页签文档（Vue 3 版）
 * ===============================================================
 * 8 个文档页签：
 * 1. protocol（协议剖析 + 上手顺序）
 * 2. start（上手顺序详解）
 * 3. config（接入配置）
 * 4. server（最小后端）
 * 5. rich（富内容产物）
 * 6. cases（实战案例）
 * 7. reuse（组件化复用）
 * 8. compose（与 A2UI 组合）
 *
 * Vue 端不走 i18n，文案直接写中文。
 */
import { computed } from 'vue'
import { ElTag, ElTable, ElTableColumn } from 'element-plus'
import { AGUI_EVENT_GROUPS, summarizeEvent } from '../protocol/aguiEvents.js'
import { AGUI_SCENARIOS } from '../data/aguiScenarios.js'
import { AGUI_WORK_CASES } from '../data/workCases/aguiWorkCases.js'

/** 案例数量从目录真源派生，避免文档里写死过期数字 */
const workCaseCount = AGUI_WORK_CASES.length

const props = defineProps({
  /** 当前文档页签：protocol / start / config / server / rich / cases / reuse / compose */
  type: { type: String, default: 'protocol' },
  catalog: { type: Object, default: () => ({}) },
})

/* p: string - 文本，或 p: { 'zh-CN': '中文', en: '英文' } */
const pick = (v) => (v && typeof v === 'object' ? (v['zh-CN'] ?? '') : (v ?? ''))

/* 事件类型 → 所属分组（表格着色用） */
const TYPE_GROUP = AGUI_EVENT_GROUPS.reduce((acc, g) => {
  for (const type of g.types) acc[type] = g.key
  return acc
}, {})

/* 事件分组着色：统一映射到 Element Plus 标签语义类型 */
const GROUP_TAG_TYPE = {
  lifecycle: 'primary',
  text: 'success',
  tool: 'warning',
  state: 'warning',
  activity: 'info',
  reasoning: 'danger',
  special: 'info',
}

/* 承载方式表格数据 */
const transportWays = [
  { key: '1', k: 'CUSTOM 事件', v: '事件封装 A2UI JSON：{ type:\'CUSTOM\', name:\'a2ui.message\', value:{ surfaceUpdate:{...} } } —— 一条事件一条 A2UI 消息，最直观' },
  { key: '2', k: 'TOOL_CALL_RESULT', v: '把「渲染这张表」当成一次前端工具调用，结果就是 A2UI JSON，天然带工具卡状态' },
  { key: '3', k: '独立 SSE 流', v: '文本走 AG-UI，界面走另一条 a2ui 流；两条流共用 threadId，适合界面与文本互不阻塞' },
]

/* 事件类型注解表 */
const TYPE_NOTE = {
  RUN_STARTED: '重置本轮临时状态（步骤 / 工具），记下 runId',
  RUN_FINISHED: '收尾：把光标停掉，允许下一轮',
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
  TOOL_CALL_RESULT: '填结果，工具卡置为完成',
  TOOL_CALL_CHUNK: '等价 START + ARGS',
  STATE_SNAPSHOT: '整体替换共享状态（首次全量）',
  STATE_DELTA: '按 RFC 6902 打补丁，做局部更新',
  MESSAGES_SNAPSHOT: '整体替换消息列表（恢复会话时用）',
  ACTIVITY_SNAPSHOT: '进度类展示（长任务）',
  ACTIVITY_DELTA: '增量进度',
  REASONING_START: '开一个「思考中」区域，不并入正文',
  REASONING_MESSAGE_START: '思考消息开始',
  REASONING_MESSAGE_CONTENT: '思考内容增量，折叠展示',
  REASONING_MESSAGE_END: '思考消息结束',
  REASONING_END: '思考区收尾',
  RAW: '厂商原始事件，调试时展示',
  CUSTOM: '自定义扩展（本页用它演示人工确认 / 承载 A2UI 载荷）',
}

/* 事件表数据：按分组展开成行 */
const EVENT_ROWS = AGUI_EVENT_GROUPS.flatMap((g, gi) => g.types.map((type, ti) => ({
  key: type,
  group: ti === 0 ? g.zh : '',
  groupKey: g.key,
  type,
  note: TYPE_NOTE[type] || '—',
  _groupStart: ti === 0,
  _gi: gi,
})))

/* 上手顺序步骤 */
const START_ROWS = [
  { key: '1', n: '1', act: '选「订单诊断」→ 点播放', see: '文字逐块出现，中间夹一张工具卡', why: '文本按 messageId 归并、工具参数分片拼接' },
  { key: '2', n: '2', act: '点「单步」慢慢推', see: '一次只前进一个事件', why: '事件是最小单位，不是一次性响应' },
  { key: '3', act: '看右栏「事件检查器」', see: '类型着色 + +Nms 时刻 + 七组占比', why: '七个事件分组各自负责什么' },
  { key: '4', act: '看下方「共享状态」', see: 'JSON 从空到有，补丁标签高亮', why: 'STATE_SNAPSHOT 全量 + STATE_DELTA 补丁' },
  { key: '5', act: '切「人工确认」→ 播放 → 点批准', see: '跑到一半挂起，批准后继续', why: 'HITL：真挂起，不是假确认' },
  { key: '6', act: '切「错误重试」', see: 'RUN_ERROR 后已收到的内容仍在', why: '失败要保留现场，不能白屏' },
  { key: '7', act: '切「富内容周报」→ 播放', see: '文字后依次出现图表 / 封面 / 结论', why: '产物只下发描述，渲染器由宿主决定' },
  { key: '8', act: '到 /ag-ui-cases 案例对话页点示例或输入', see: '现场生成一轮回答，可连续追问', why: '换真后端后的真实形态（threadId 复用）' },
  { key: '9', act: '案例对话页点「随便问」或输入任意一句', see: '工具卡 + 4 条贴题要点 + 产物提纲，随输入变化', why: '基础应答：没命中案例 / 意图也不会冷场' },
]

/* 协议表数据 */
const PROTOCOL_COLUMNS = [
  { title: '项', dataIndex: 'k', width: 150 },
  { title: '要求', dataIndex: 'v' },
]

const PROTOCOL_DATA = [
  { key: 'm', k: '方法 / 路径', v: 'POST /api/agent（路径随意，前端配置里填同一个）' },
  { key: 'hd', k: '请求头', v: 'Content-Type: application/json；鉴权 token 也放这里' },
  { key: 'bd', k: '请求体', v: 'RunAgentInput：threadId / runId / messages / state / tools / context' },
  { key: 'rh', k: '响应头', v: 'Content-Type: text/event-stream；Cache-Control: no-cache；X-Accel-Buffering: no（Nginx 必须关缓冲）' },
  { key: 'en', k: '事件编码', v: '每个事件一行 data: {...}，块间空行；可插入 : ping 心跳' },
  { key: 'err', k: '错误', v: 'HTTP 层失败用 4xx/5xx；运行中失败用 RUN_ERROR 事件（前端能保留已完成内容）' },
]

/* 最小后端示例 */
const MINIMAL_CODE_NODE = `import express from 'express'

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

  send(res, { type: 'RUN_STARTED', threadId, runId })
  send(res, { type: 'TEXT_MESSAGE_START', messageId: msgId, role: 'assistant' })
  for (const delta of ['你好，', '我是事件流。', '这条消息分三段到达。']) {
    send(res, { type: 'TEXT_MESSAGE_CONTENT', messageId: msgId, delta })
    await new Promise((r) => setTimeout(r, 240))
  }
  send(res, { type: 'TEXT_MESSAGE_END', messageId: msgId })
  send(res, { type: 'STATE_DELTA', delta: [{ op: 'replace', path: '/status', value: 'done' }] })
  send(res, { type: 'RUN_FINISHED', threadId, runId })
  res.end()
})

app.listen(8787, () => console.log('agui mock on :8787'))`

/* 复用表数据 */
const REUSE_DATA = [
  { k: '目录', v: 'src/features/agent-ui/frontend/protocol/aguiEvents.js' },
  { k: '传输', v: 'src/features/agent-ui/frontend/protocol/aguiTransport.js' },
  { k: '归约', v: 'applyAgUiEvent / createRunState' },
  { k: 'Hook', v: 'useAgUiRun（封装 transport + 归约）' },
]
</script>

<template>
  <div class="agui-doc">
    <!-- 协议剖析 -->
    <template v-if="type === 'protocol'">
      <h5 class="agui-doc__h5">它解决什么问题</h5>
      <p class="agui-doc__p">
        传统 REST 是「一问一答」：请求 → 响应 → 结束。Agent 不是这样工作的 ——
        它会长时间跑、边跑边输出、中途调工具、可能失败、可能等人确认。
        AG-UI 用<strong>一串带类型的事件</strong>把这段过程完整表达出来，前端按事件更新界面，
        因此「打字机效果 / 工具执行卡片 / 进度 / 人工确认 / 共享状态」都只是同一套机制的副作用。
      </p>
      
      <p class="agui-doc__p">
        <strong>三个协议别混：</strong>
        MCP 管「Agent ↔ 工具与数据」，A2A 管「Agent ↔ Agent」，
        AG-UI 管「Agent ↔ 用户界面」。它们互补，不是竞品。
      </p>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">事件分七组（当前规范约 30 个标准事件）</h5>
      <el-table :data="EVENT_ROWS" size="small" border class="agui-doc__table">
        <el-table-column prop="group" label="分组" width="96">
          <template #default="{ row }">
            <el-tag :type="GROUP_TAG_TYPE[row.groupKey]">{{ row.group }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="事件类型（wire）" width="230">
          <template #default="{ row }">
            <code>{{ row.type }}</code>
          </template>
        </el-table-column>
        <el-table-column prop="note" label="前端该做什么" />
      </el-table>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">为什么用标准事件，而不是自己定一套 JSON</h5>
      <p class="agui-doc__p">
        AG-UI 管的是<strong>事件怎么流</strong>（生命周期 / 文本增量 / 工具调用 / 共享状态 / 人工确认），
        和 A2UI 管的<strong>事件里装什么界面</strong>是两件事。两页文档章节一一对应，但内容各讲各的协议。
      </p>
      <el-table :data="[
        { key: '1', k: '互通', custom: '每家自定义一套字段名，SDK 与网关都要单独适配', std: '统一事件名与扁平字段，任意客户端按同一套归约器渲染' },
        { key: '2', k: '增量', custom: '整段替换，无法边生成边显示', std: 'TEXT_MESSAGE_CONTENT + delta 逐片到达，打字机效果天然成立' },
        { key: '3', k: '挂起', custom: '没有统一的 interrupt / resume 语义', std: 'CUSTOM 事件承载 HITL，approve / reject 走同一条续跑通道' },
        { key: '4', k: '状态', custom: '前端各自维护状态快照，容易与后端不一致', std: 'STATE_SNAPSHOT / STATE_DELTA 由后端下发，前端只归约' },
        { key: '5', k: '可测试', custom: '格式随实现漂移，难以写快照断言', std: '事件流可逐帧录制回放，守卫按事件组计数' },
      ]" size="small" border class="agui-doc__table">
        <el-table-column prop="k" label="维度" width="110" />
        <el-table-column prop="custom" label="自定义 JSON" />
        <el-table-column prop="std" label="AG-UI 标准事件" />
      </el-table>
    </template>

    <!-- 上手顺序 -->
    <template v-if="type === 'start'">
      <h5 class="agui-doc__h5">第一次进来：按这个顺序点</h5>
      <el-table :data="START_ROWS" size="small" border class="agui-doc__table">
        <el-table-column prop="n" label="#" width="40" />
        <el-table-column prop="act" label="操作" width="268" />
        <el-table-column prop="see" label="应该看到" />
        <el-table-column prop="why" label="对应概念" />
      </el-table>

      <el-alert type="success" show-icon class="agui-doc__alert" message="零配置可跑"
        description="不需要 API key、不需要起后端：不填端点就走本地预录 + 本地规则路由，全部功能都能演示。想看细节就 0.5× 倍速 + 单步 ——「工具调用夹在两条消息中间」只有慢放才看得清。" />

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">要接真后端：只配三处</h5>
      <ul class="agui-doc__ul">
        <li><strong>① 端点</strong>：页面上「真实端点」输入框直接填（或改 useAgUiRun 的 endpoint 默认值）；</li>
        <li><strong>② 代理</strong>：开发期同源避免 CORS；<strong>③ 响应头</strong>：缺一条 SSE 就可能变成「一次性刷出」。</li>
      </ul>
    </template>

    <!-- 接入配置 -->
    <template v-if="type === 'config'">
      <h5 class="agui-doc__h5">前后端契约（照这张表对齐就能联调）</h5>
      <el-table :data="PROTOCOL_DATA" size="small" border class="agui-doc__table">
        <el-table-column prop="k" label="项" width="150" />
        <el-table-column prop="v" label="要求" />
      </el-table>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">前端只需要配三样东西</h5>
      <pre class="ai-code-block agui-code">const transport = createFetchTransport({
  url: '/api/agent',                    // ① 端点
  headers: { Authorization: \`Bearer \${token}\` },  // ② 鉴权
})

// ④ 会话 id 只能来自后端：先申请一段会话，服务端回什么就用什么
const { threadId } = await (await fetch('/api/agent/session', { method: 'POST' })).json()

let state = createRunState(threadId)
await transport.run(
  buildRunRequest({ threadId, messages: [{ role: 'user', content: '你好' }] }),
  {
    onEvent: (event) => { state = applyAgUiEvent(state, event); render(state) },
    signal: controller.signal,
  },
)</pre>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">代理与跨域</h5>
      <pre class="ai-code-block agui-code">dev: {
  proxy: {
    '/api/agent': {
      target: 'http://127.0.0.1:8787',
      changeOrigin: true,
      headers: { 'X-Accel-Buffering': 'no' },
    },
  },
}</pre>
    </template>

    <!-- 最小后端 -->
    <template v-if="type === 'server'">
      <h5 class="agui-doc__h5">Node / Express</h5>
      <pre class="ai-code-block agui-code">{{ MINIMAL_CODE_NODE }}</pre>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">30 秒验证</h5>
      <pre class="ai-code-block agui-code"># -N 关掉 curl 缓冲，事件应逐条出现
curl -N -X POST http://127.0.0.1:8787/api/agent \
  -H 'Content-Type: application/json' \
  -d '{"threadId":"thr_1"}'

# 然后回页面「连接真实端点」填入 /api/agent（需 vite 代理），
# 应当看到与离线演示完全一致的渲染效果 —— 这就是同一套归约器的价值。</pre>
    </template>

    <!-- 富内容产物 -->
    <template v-if="type === 'rich'">
      <h5 class="agui-doc__h5">AG-UI 不发组件，只发「产物描述」</h5>
      <p class="agui-doc__p">
        AG-UI 的标准事件里没有「渲染一个图表」这种类型 —— 它管的是过程。
        富内容的正确做法是走 <code>CUSTOM</code> 扩展事件：事件流里只带
        <strong>产物是什么、数据在哪</strong>，渲染成什么样由宿主决定。
      </p>
      
      <h5 class="agui-doc__h5 agui-doc__h5--spaced">四种产物类型与渲染器</h5>
      <el-table :data="[
        { k: 'chart', v: 'categories + series（+ chartType / unit / views）', w: 'ECharts 图，可切表格并导出 CSV（DataView）' },
        { k: 'table', v: 'columns + rows', w: '带滚动区的表格 + 导出（DataTable）' },
        { k: 'markdown', v: 'text', w: '标题 / 列表 / 表格混排的正文（MarkdownText）' },
        { k: 'image', v: 'url + alt', w: '图片（先过协议校验）' },
      ]" size="small" border class="agui-doc__table">
        <el-table-column prop="k" label="kind" width="100" />
        <el-table-column prop="v" label="必填字段" />
        <el-table-column prop="w" label="宿主渲染为" />
      </el-table>
    </template>

    <!-- 实战案例 -->
    <template v-if="type === 'cases'">
      <h5 class="agui-doc__h5">{{ workCaseCount }} 个能直接对着抄的工作场景</h5>
      <p class="agui-doc__p">
        页面上方的「预录演示」讲协议形状；这一组讲<strong>实际工作里怎么排事件</strong>。<br />
        每张卡片两个按钮：<strong>载入播放</strong>多出一个场景、右栏事件流同步可查；<br />
        <strong>在对话中提问</strong>把它丢进案例对话页的输入框，按真实用法问一遍（人工确认就在对话里点）。<br />
        案例源码在 <code>src/features/agent-ui/backend/data/workCases/aguiWorkCases.js</code>，一个案例约 20 行；<br />
        对话路由在服务端 <code>backend/agent/workCaseChat.js</code>（原话与触发词都写在案例数据里）。<br />
        页面只通过 <code>GET /api/catalog</code> 拿案例、<code>POST /api/agent/run</code> 触发，<br />
        不 import 任何后端文件。
      </p>

      <el-alert type="info" show-icon class="agui-doc__alert--cases" message="没命中案例也不会冷场">
        <span class="agui-doc__alert-body">
          对话输入的路由是 <b>实战案例 → 精准意图 → 基础应答</b>。其余任何问题都由 <code>backend/agent/generalAnswer.js</code> 现场解析：<code>/general</code> 可跳过前两层，强制看这套通用推理过程。<br />
          句首加 <code>/general</code> 可跳过前两层，强制看这套通用推理过程。
        </span>
      </el-alert>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">从案例到真后端：只换「谁产生事件」</h5>
      <pre class="ai-code-block agui-code">async function runReal(ticket) {
  const transport = createFetchTransport({ url: '/api/agent/support-triage' })
  return transport.run(
    buildRunRequest({ messages: [{ id: 'm1', role: 'user', content: ticket }] }),
    { onEvent: emit },
  )
}</pre>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">抄的时候守住四条</h5>
      <ul class="agui-doc__ul">
        <li><b>先工具后结论</b>：没有 <code>TOOL_CALL_RESULT</code> 就下判断，接真机时一定会被追问「数据哪来的」。</li>
        <li><b>步骤成对</b>：<code>STEP_STARTED</code> 与 <code>STEP_FINISHED</code> 同名配对，前端按名字合并，写错就永远转圈。</li>
        <li><b>该挂起就挂起</b>：客服工单案例里没有 HITL 是对的；报销、合同、对外发信必须有（参考「差旅报销」「合同审查」两个案例）。。</li>
        <li><b>产物只发描述</b>：<code>artifact.render</code> 里放可序列化数据，别放 HTML / 组件名 / 函数。</li>
      </ul>
    </template>

    <!-- 组件化复用 -->
    <template v-if="type === 'reuse'">
      <h5 class="agui-doc__h5">整包目录：按真实产品的进程边界分三层</h5>
      <pre class="ai-code-block agui-code">src/features/agent-ui/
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
└─ index.js             # 整包出口（A 浏览器 / B 契约 / C 服务端）</pre>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">三步搬到别的项目</h5>
      <ol class="agui-doc__steps">
        <li>把整个 <code>agent-ui/</code> 目录复制过去（纯函数部分只依赖 JS 标准库）。。</li>
        <li>
          安装依赖：React 场景装 <code>react antd @ant-design/icons</code>；
          如果不用 antd，只保留 <code>.js</code> 纯函数 + 自己写渲染器，Hook 里的逻辑可以直接抄。
        </li>
        <li>
          改两处环境相关：<code>agent-ui.scss</code> 的 CSS 变量来源、
          <code>A2uiSurface.jsx</code> 里的组件库替换。
        </li>
      </ol>
    </template>

    <!-- 与 A2UI 组合 -->
    <template v-if="type === 'compose'">
      <h5 class="agui-doc__h5">一句话分工：</h5>
      <p class="agui-doc__p">
        <b>AG-UI 是管道</b>（事件怎么流），A2UI 是<b>载荷</b>（事件里装什么界面）。
        所以「Agent 生成 UI」在企业里最稳的形态是：A2UI JSON 通过 AG-UI 的
        <code>CUSTOM</code> 事件送到前端，前端校验 catalog 后渲染。
      </p>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">承载方式三种，按需选</h5>
      <el-table :data="transportWays" size="small" border class="agui-doc__table">
        <el-table-column prop="k" label="方式" width="210" />
        <el-table-column prop="v" label="形态" />
      </el-table>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">前端接线（不到 20 行）</h5>
      <pre class="ai-code-block agui-code">const store = ref(createSurfaceStore())

// 每收到一条消息就归约一次（不可变，Vue 直接重渲染）
const onA2uiMessage = (msg) => {
  store.value = applyA2uiMessage(store.value, msg)
}

// 用户动作 → 回传后端
const onAction = ({ name, context, surfaceId }) => {
  send({ type: 'a2ui.action', name, context, surfaceId })
}

// 表单变更
const onFieldChange = (path, v) => {
  onA2uiMessage({ updateDataModel: { surfaceId, path, value: v } })
}</pre>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">后端生成时的三条约束</h5>
      <ul class="agui-doc__ul">
        <li>只能使用客户端 catalog 里登记的类型（把 catalog 摘要塞进提示词，或在提示里写明「只能从这些组件里选」）。。</li>
        <li>文案与数据一律走 <code>{ 'literalString': '值' }</code> / <code>{ 'path': '/form/name' }</code>，不要把值写死在结构里，否则改数据要重发整棵树。</li>
        <li>一条 surface 只表达一个界面意图；换页面就新建 surfaceId，别在同一棵树上打补丁到面目全非。</li>
      </ul>
    </template>

    <!-- Vue 端实现注意点（与 A2uiDocs 同格式，内容只讲 AG-UI） -->
    <template v-if="type === 'vue-notes'">
      <h5 class="agui-doc__h5">Vue 3 落 AG-UI 的五条注意点</h5>
      <ol class="agui-doc__steps">
        <li><strong>事件字段在顶层</strong>：<code>messageId</code> / <code>delta</code> / <code>snapshot</code> / <code>stepName</code> 都直接挂在事件上，不在 <code>event.data</code> 里；<code>TEXT_MESSAGE_PART</code> / <code>STATE_UPDATE</code> 不是合法事件。</li>
        <li><strong>归约器是纯函数</strong>：<code>applyAgUiEvent</code> 内部用 <code>structuredClone</code>，绝不能把 <code>reactive</code> / <code>ref</code> 的 Proxy 传进去 —— 会抛 <code>DataCloneError</code>，表现为「点了发送没反应」。</li>
        <li><strong>嵌套 ref 不会自动解包</strong>：<code>computed</code> 返回「装了 ref 的普通对象」时，模板里 <code>players[scope].log</code> 拿到的是 ref 对象，<code>.map</code> 直接报错。用 <code>reactive({...})</code> 或固定实例缓存。</li>
        <li><strong>模板能访问的函数必须在 <code>&lt;script setup&gt;</code> 内</strong>：放第二个普通 <code>&lt;script&gt;</code> 块里的 <code>ref</code> / <code>computed</code> / 常量都取不到，会报 <code>XXX is not defined</code>；class 要写 <code>:class</code> 绑定。</li>
        <li><strong>运行模式用 <code>__POWERED_BY_QIANKUN__</code> 判定</strong>：qiankun 内嵌时沿用宿主顶栏导航；独立打开时走左侧 <code>el-menu</code> 后台布局。子应用路由用 Vue Router，状态隔离由独立 bundle 保证。</li>
      </ol>

      <h5 class="agui-doc__h5 agui-doc__h5--spaced">与 A2UI 页的分工</h5>
      <el-table :data="[
        { key: '1', k: 'AG-UI', v: '事件流协议：管「事件怎么流」——生命周期 / 文本增量 / 工具 / 状态 / 人工确认', w: '本页 + /ai/ag-ui-cases 案例对话页' },
        { key: '2', k: 'A2UI', v: '声明式界面协议：管「事件里装什么界面」——surface / 组件邻接表 / dataModel / action', w: '/ai/a2ui 流程页 + /ai/a2ui-cases 案例对话页' },
        { key: '3', k: '组合', v: 'CUSTOM 事件 name=a2ui.message，一条 AG-UI 事件装一条 A2UI 消息', w: '本页「与 A2UI 组合」页签' },
      ]" size="small" border class="agui-doc__table">
        <el-table-column prop="k" label="协议" width="90" />
        <el-table-column prop="v" label="管什么" />
        <el-table-column prop="w" label="对应页面" width="230" />
      </el-table>
      <p class="agui-doc__p agui-doc__p--sm">
        两页章节一一对应、布局格式一致，但协议内容各讲各的；对话统一在各自的案例页里体验，流程页只做协议讲解与逐帧回放。
      </p>
    </template>

    <!-- 默认空态 -->
    <template v-if="!['protocol', 'start', 'config', 'server', 'rich', 'cases', 'reuse', 'compose', 'vue-notes'].includes(type)">
      <p class="agui-doc__p">请选择文档页签...</p>
    </template>
  </div>
</template>

<style scoped>
.agui-doc__h5 {
  margin: 16px 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary, #303133);
}
.agui-doc__h5--spaced { margin-top: 24px; }
.agui-doc__p {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--el-text-color-regular, #606266);
}
.agui-doc__p--sm { font-size: 12px; }
.agui-doc__ul {
  margin: 8px 0 0;
  padding-left: 20px;
  color: var(--el-text-color-regular, #606266);
  font-size: 13px;
  line-height: 1.7;
}
.agui-doc__steps {
  margin: 12px 0;
  padding-left: 20px;
}
.agui-doc__steps li {
  margin: 4px 0;
  color: var(--el-text-color-regular, #606266);
}
.agui-doc__note {
  font-size: 13px;
  line-height: 1.6;
  color: var(--el-text-color-regular, #606266);
}
.agui-doc__table { width: 100%; }
.agui-doc__alert { margin-top: 12px; }
.agui-doc__alert--cases { margin: 12px 0 8px; }
.agui-doc__alert-body {
  display: block;
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: var(--el-text-color-regular, #606266);
}
.agui-code {
  max-height: 230px;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>