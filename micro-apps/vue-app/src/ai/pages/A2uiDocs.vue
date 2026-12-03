<script setup>
/**
 * A2uiDocs.vue · A2UI 文档页签组件（Vue 3 版）
 * ===============================================================
 * 8 个文档页签：
 * 1. protocol（协议模型 + 上手顺序）
 * 2. start（上手顺序详解）
 * 3. config（渲染器配置）
 * 4. rich（图表与图文）
 * 5. cases（实战案例）
 * 6. reuse（组件复用）
 * 7. security（安全边界）
 * 8. vue-notes（Vue 端实现注意点）
 *
 * Vue 端不走 i18n，文案直接写中文。
 */
import { computed, ref } from 'vue'
import { ElTag, ElTable, ElTableColumn, ElAlert } from 'element-plus'
import { catalogList } from '../protocol/a2uiCatalog.js'
import { A2UI_SCENARIOS } from '../data/a2uiScenarios.js'
import { A2UI_WORK_CASES } from '../data/workCases/a2uiWorkCases.js'

/** 实战案例表：从目录真源派生，不在文档里写死第二份数量 */
const workCaseRows = computed(() => A2UI_WORK_CASES.map((c) => {
  const comps = new Set()
  for (const f of c.messages || []) {
    const components = f.msg?.surfaceUpdate?.components || []
    for (const item of components) comps.add(Object.keys(item.component || {})[0] || '')
  }
  const replies = Object.values(c.replies || {}).reduce((n, arr) => n + (arr?.length || 0), 0)
  return {
    zh: c.zh,
    group: c.group || '',
    comps: [...comps].filter(Boolean).join(' · '),
    shape: `${c.messages.length} 消息${replies ? ` · ${replies} 回复` : ''}`,
  }
}))

const props = defineProps({
  /** 当前文档类型：protocol / start / config / rich / cases / reuse / security / vue-notes */
  type: { type: String, default: 'protocol' },
  catalog: { type: Object, default: () => ({}) },
  domains: { type: Array, default: () => [] },
})

/* p: string - 文本，或 p: { 'zh-CN': '中文', en: '英文' } */
const pick = (v) => (v && typeof v === 'object' ? (v['zh-CN'] ?? '') : (v ?? ''))

/* 组件白名单表行 */
const CATALOG_ROWS = catalogList()

/* ===================== ProtocolTab ===================== */
const START_ROWS = [
  { key: '1', n: '1', act: '选「咖啡点单」→ 点播放', see: '界面分 3~4 批长出来', why: 'beginRendering → surfaceUpdate → dataModelUpdate' },
  { key: '2', n: '2', act: '点「上一条」回到第 2 帧', see: '只有骨架、没有值', why: '结构先行、数据后到，空态自己兜底' },
  { key: '3', n: '3', act: '改「取餐人」、拖甜度', see: '值只在本地 dataModel 变', why: '组件不存值，值走 { path } 绑定' },
  { key: '4', n: '4', act: '点「提交订单」', see: '下方出现「客户端 → Agent」动作日志', why: '动作只回传 name + context，界面变化来自增量消息' },
  { key: '5', n: '5', act: '看右栏消息流', see: '每行一条消息 + 注解，可点击跳转', why: '界面 = 一串可回放的消息' },
  { key: '6', n: '6', act: '切「经营分析」', see: '图表与表格可切换、可导出 CSV', why: '一份数据两种视图，切换不回传后端' },
  { key: '7', n: '7', act: '切「运行看板」看末尾', see: '出现黄色占位块', why: '未登记组件被白名单拦下（降级而不是崩）' },
  { key: '8', n: '8', act: '到 /a2ui-cases 案例对话页输入自己的问题', see: '现场拼出一块新界面，历史可切回', why: '换真后端后的真实形态（每次一个新 surface）' },
]

const PROTOCOL_DATA = [
  { key: 's', k: 'surface', v: '一块可渲染区域。一个页面可以有多块，用 surfaceId 隔离（点单表单 / 审批表互不影响）' },
  { key: 'c', k: 'components', v: '组件清单，是扁平邻接表：每个组件一个 id，父组件只用 id 引用子组件，不做深嵌套' },
  { key: 'd', k: 'dataModel', v: '与结构分离的数据。组件用 { path } 绑定，改数据不用重发结构' },
  { key: 'a', k: 'action', v: '用户操作的唯一出口：按钮回传 { name, context }，Agent 据此回下一条消息' },
]

/* ===================== ConfigTab ===================== */
const RENDER_STEPS = [
  '收到 JSON → applyA2uiMessage(store, msg) 归约成 surface（纯函数，可单测）；',
  '取根组件 → 按 children 递归，子节点按 id 从组件表里取；',
  '绑定求值 → { literalString } 直接用，{ path } 去 dataModel 取；',
  '查白名单 → 命中 A2UI_CATALOG 才渲染，未命中降级占位块。',
]

const RENDER_DEPS = [
  { k: 'props', v: 'store（必填）：applyA2uiMessage 归约出来的仓库；一个页面一个 store 即可' },
  { k: 'surfaceId', v: '可选：多块界面时指定渲染哪一块，缺省取第一个' },
  { k: 'onAction', v: '按钮回调 ({name, context, surfaceId})，context 已按当前作用域解析好' },
  { k: 'onFieldChange', v: '输入类回调 (path, value)；不传则输入框只读' },
  { k: 'emptyHint', v: '空态文案（还没收到 beginRendering 时显示）' },
]

/* ===================== RichTab ===================== */
const RICH_COMPONENTS = [
  { k: 'Chart', v: 'ECharts 图（bar / line / pie）', w: '只需要看图，不需要交互切换' },
  { k: 'DataView', v: '图表 ⇄ 表格切换 + 导出 CSV', w: '同一份数据要「看趋势」也要「看明细」，推荐默认用这个' },
  { k: 'DataTable', v: '带滚动区的表格 + 导出 CSV', w: '纯明细（对账、导出给财务）' },
  { k: 'Markdown', v: '标题 / 列表 / 表格 / 引用混排的长文案', w: 'Agent 的正文、结论、说明' },
]

/* ===================== SecurityTab ===================== */
const SECURITY_ROWS = [
  { key: '1', k: '幻觉出未登记组件', v: '轻则白屏，重则加载外部 iframe', d: 'catalog 白名单 → 占位块（本页看板场景最后一条就是现场演示）' },
  { key: '2', k: '图片 URL 用 javascript:', v: '点击即执行脚本', d: 'isSafeUrl 只放 http/https/data:image' },
  { key: '3', k: '组件互相引用成环', v: '递归爆栈，页面卡死', d: 'MAX_DEPTH=24 深度上限' },
  { key: '4', k: '上千条组件 / 巨大数组', v: '一次性渲染把主线程占满', d: '消息条数与数组长度需宿主侧限流（本仓库建议在外层加）' },
  { key: '5', k: '伪造动作名', v: '越权触发后端操作', d: '后端必须校验 action 白名单 + 权限（前端挡不到）' },
  { key: '6', k: '数据里夹带隐私', v: '日志 / 埋点泄漏', d: '动作日志脱敏，别把整份 dataModel 打进日志' },
]

/* ===================== ReuseTab ===================== */
const COMPONENT_MAPPING = [
  { k: 'A2UI 组件', v: 'Element Plus', w: 'Vue 端实现' },
  { k: 'Text', v: 'el-text / 不同大小的 span', w: '不同大小的 span' },
  { k: 'Card', v: 'el-card', w: 'el-card' },
  { k: 'Button', v: 'el-button (type=primary 映射 primary)', w: 'el-button（type=primary 映射）' },
  { k: 'TextField', v: 'el-input (type=textarea)', w: 'el-input（type=textarea）' },
  { k: 'MultipleChoice', v: 'el-radio-group', w: 'el-radio-group' },
  { k: 'Slider', v: 'el-slider', w: 'el-slider' },
  { k: 'CheckBox', v: 'el-checkbox', w: 'el-checkbox' },
  { k: 'Progress', v: 'el-progress', w: 'el-progress' },
]

/* ===================== ProtocolTab 补充数据 ===================== */
const jsonlExample = JSON.stringify(
  { surfaceUpdate: { surfaceId: 'test', components: [] } },
  null, 2
)

const COMPARISON_DATA = [
  { key: '1', k: '安全性', html: '等于让远端执行代码，XSS 与注入无法根治', a2ui: '只能使用客户端登记过的组件，无代码执行面' },
  { key: '2', k: '样式一致性', html: '生成样式千奇百怪，与设计系统打架', a2ui: '渲染用宿主自己的组件库，天然一致' },
  { key: '3', k: '体积', html: '每次都要传完整 DOM / 样式', a2ui: '结构 + 数据分离，增量只传变化部分' },
  { key: '4', k: '可测试', html: '生成的字符串难断言', a2ui: 'JSON 可 schema 校验、可快照测试' },
  { key: '5', k: '跨端', html: 'Web 可用，移动端要重写', a2ui: '一份消息，Web / 移动 / 桌面各用自己的渲染器' },
]

/* ===================== Vue Notes ===================== */
</script>

<template>
  <div class="a2ui-doc">
    <!-- 协议模型 -->
    <template v-if="type === 'protocol'">
      <h5 class="a2ui-doc__h5">四个概念，全部看懂就能落地</h5>
      <el-table :data="PROTOCOL_DATA" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="概念" width="130" />
        <el-table-column prop="v" label="含义" />
      </el-table>

      <h6 class="a2ui-doc__h6">一条完整的流（三消息成型）</h6>
      <pre class="ai-code-block a2ui-code">{{ jsonlExample }}</pre>
      <p class="a2ui-doc__p a2ui-doc__p--sm">
        注意 children 里放的是<strong>字符串 id</strong>，不是嵌套对象。<br />
        这是 A2UI 对 LLM 最友好的设计：可以边生成边下发，也可以分批增量更新。
      </p>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">为什么不直接让 Agent 写 HTML / JSX</h5>
      <el-table :data="COMPARISON_DATA" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="维度" width="110" />
        <el-table-column prop="html" label="Agent 生成 HTML / JSX" />
        <el-table-column prop="a2ui" label="A2UI 声明式组件" />
      </el-table>
    </template>

    <!-- 上手顺序 -->
    <template v-if="type === 'start'">
      <h5 class="a2ui-doc__h5">第一次进来：按这个顺序点</h5>
      <el-table :data="START_ROWS" size="small" border class="a2ui-doc__table">
        <el-table-column prop="n" label="#" width="40" />
        <el-table-column prop="act" label="操作" width="240" />
        <el-table-column prop="see" label="应该看到" />
        <el-table-column prop="why" label="对应概念" />
      </el-table>

      <el-alert type="success" show-icon class="a2ui-doc__alert" message="零配置可跑"
        description="不需要 API key、不需要起后端：案例对话页 /a2ui-cases 用本地规则路由现场拼界面，消息格式与真后端完全一致。换成真后端只需把 buildTurn 换成一次 POST，返回的 JSONL 逐行喂给 applyA2uiMessage。" />

      <h6 class="a2ui-doc__h6">接真后端：注意这三件事</h6>
      <ul class="a2ui-doc__ul">
        <li><strong>每次提问一个 surfaceId</strong>（如 chat_1 / chat_2），否则新界面会覆盖旧的；</li>
        <li><strong>组件必须先在 catalog 登记</strong>，Agent 说出未登记的类型只会得到占位块；</li>
        <li><strong>数据用 updateDataModel 增量下发</strong>，写成整体替换会让表单其它字段消失（本仓库按深合并处理）。</li>
      </ul>

      <h6 class="a2ui-doc__h6">上线前自检 5 条</h6>
      <ul class="a2ui-doc__ul">
        <li>未登记组件渲染成占位块，而不是整页崩</li>
        <li>图片 / 链接只放 http、https、data:image（data:text/html 必须拦）</li>
        <li>改一个字段，其它字段不丢（深合并生效）</li>
        <li>图表切表格数据一致、导出 CSV 中文不乱码</li>
        <li>按钮动作有后端二次校验（前端只回传 name + context）</li>
      </ul>
    </template>

    <!-- 渲染器配置 -->
    <template v-if="type === 'config'">
      <h5 class="a2ui-doc__h5">渲染只需四步</h5>
      <ol class="a2ui-doc__steps">
        <li>收到 JSON → <code>applyA2uiMessage(store, msg)</code> 归约成 surface（纯函数，可单测）；</li>
        <li>取根组件 → 按 <code>children</code> 递归，子节点按 id 从组件表里取；</li>
        <li>绑定求值 → <code>{ 'literalString': '值' }</code> 直接用，<code>{ 'path': '/form/name' }</code> 去 dataModel 取；</li>
        <li>查白名单 → 命中 <code>A2UI_CATALOG</code> 才渲染，未命中降级占位块。</li>
      </ol>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">最小接线代码</h5>
      <pre class="ai-code-block a2ui-code">import { ref, computed } from 'vue'
import { createSurfaceStore, applyA2uiMessage } from '../protocol/a2uiMessages.js'
import { A2uiSurface } from '../components/A2uiSurface.vue'

const store = ref(createSurfaceStore())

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

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">渲染器 props</h5>
      <el-table :data="RENDER_DEPS" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="props" width="150" />
        <el-table-column prop="v" label="说明" />
      </el-table>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">加一个自己的组件（三步）</h5>
      <pre class="ai-code-block a2ui-code">// 1. 在目录里登记（这就是「许可」本身，不登记一路渲染不出来）
Sparkline: {
  zh: '迷你折线（自定义）', group: 'display', antd: 'svg', custom: true,
  props: [{ name: 'points', kind: 'binding', zh: '数字数组' }],
},

// 2. 在渲染器里加一个 case
case 'Sparkline': {
  const points = resolveValue(p.points, ctx) || []
  return h(Sparkline, { points })
}

// 3. 让 Agent 知道有这个组件（把 catalog 摘要放进提示词或工具描述里）
//    "可用组件：Text / Card / Sparkline(points:number[]) …"</pre>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">模板重复（列表场景的关键）</h5>
      <p class="a2ui-doc__p">
        A2UI 不为每个列表项单独发组件：&lt;code&gt;children&lt;/code&gt; 写
        <code>{'{ template: { dataBinding: "/services", componentId: "svcRow" } }'}</code>，
        渲染器按数组长度重复渲染，子组件里的相对路径自动落到当前项（&lt;code&gt;{ 'path': "name" }&lt;/code&gt;
        → &lt;code&gt;/services/1/name&lt;/code&gt;）。本页「运行看板」场景就是这个写法。
      </p>
    </template>

    <!-- 图表与图文 -->
    <template v-if="type === 'rich'">
      <h5 class="a2ui-doc__h5">四个富内容组件，一份数据两种看法</h5>
      <el-table :data="RICH_COMPONENTS" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="组件" width="120" />
        <el-table-column prop="v" label="渲染成什么" width="200" />
        <el-table-column prop="w" label="什么时候用" />
      </el-table>

      <h6 class="a2ui-doc__h6">数据形状：图表和表格吃的是同一份</h6>
      <pre class="ai-code-block a2ui-code">{
  "categories": ["华东", "华南", "华北"],
  "series": [
    { "name": "实际营收", "data": [120, 135, 98] },
    { "name": "预测营收", "data": [115, 140, 102] }
  ]
}</pre>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">三个实现细节（不写会踩）</h5>
      <ul class="a2ui-doc__ul">
        <li>切换视图是<strong>端侧状态</strong>：不回调后端、不发消息。用户偏好在手机看表、在大屏看图很常见，回传反而会让 Agent 误判「数据变了」。</li>
        <li>数值必须清洗：模型给出的可能是 <code>null</code> / <code>"12"</code> / <code>NaN</code>，<code>normalizeChartSpec</code> 统一兜成 0，并把分类截到 24 个、系列截到 6 条。</li>
        <li>导出 CSV 由客户端生成（<code>exportCsv</code> 写 UTF-8 BOM），Excel 双击打开中文不乱码，不需要后端多一个导出接口。</li>
      </ul>
    </template>

    <!-- 实战案例 -->
    <template v-if="type === 'cases'">
      <h5 class="a2ui-doc__h5">{{ workCaseRows.length }} 个真实业务界面，按岗位挑一个抄</h5>
      <p class="a2ui-doc__p">
        上方内置演示讲协议能力；这一组是<strong>业务现场的原样脚本</strong>：报销单、采购审批、OKR 看板、候选人对比、
        库存看板、客服回复面板、活动图文、入职清单，以及周末值班调整与风控预警处置台。<br />
        点「载入播放」会多出一份脚本，右栏可逐帧看 JSON；<br />
        点「在对话中提问」把它丢进案例对话页（<code>/ai/a2ui-cases</code>）的对话框，按真实用法生成一遍 ——
        按钮动作会真的收到增量消息（结构只发一次，之后只改数据）。<br />
        案例源码在 <code>src/ai/data/workCases/a2uiWorkCases.js</code>，Vue 子应用随包内置，等价于 React 的后端目录接口。
      </p>

      <el-alert type="info" show-icon class="a2ui-doc__alert--cases" message="没命中案例也照样有界面">
        <span class="a2ui-doc__alert-body">
          对话输入的路由是 <b>实战案例 → 精准意图 → 基础应答</b>。其余任何一句话都由本地 Agent 产出同一形状的
          <code>doc</code> 界面（标题 / Markdown 提纲 / 标签 / 动作），只是内容换成贴题的通用框架；
          句首加 <code>/general</code> 可跳过前两层单独试用。
        </span>
      </el-alert>

      <el-table :data="workCaseRows" size="small" border class="a2ui-doc__table">
        <el-table-column prop="zh" label="业务界面" width="180" />
        <el-table-column prop="group" label="岗位" width="110" />
        <el-table-column prop="comps" label="用到的组件" />
        <el-table-column prop="shape" label="脚本规模" width="120" />
      </el-table>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">三段可以直接复制的写法</h5>
      <pre class="ai-code-block a2ui-code">// ① 表单：控件只写 { path }，默认值全部来自 dataModel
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
  "filename":{"literalString":"库存健康度.csv"}}}}</pre>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">抄之前先对三件事</h5>
      <ul class="a2ui-doc__ul">
        <li><strong>默认值从哪来</strong>：案例里把「上一张单 / 用户偏好 / 系统带出」都放进 <code>dataModel</code>，组件不写默认值 —— 这样同一条脚本能给不同用户渲染出不同内容。</li>
        <li><strong>谁能改</strong>：<code>TextField</code> / <code>CheckBox</code> / <code>MultipleChoice</code> 绑定到的路径才会被用户改；只读内容一律用 <code>Text</code> / <code>Markdown</code>，别用禁用的输入框冒充。</li>
        <li><strong>动作带什么</strong>：<code>action.context</code> 只放「后端需要再校验一遍」的关键字段（id / 金额 / 选中项），别把整棵树塞回去。</li>
      </ul>

      <el-alert type="info" show-icon class="a2ui-doc__alert" message="状态类组件的 tone 也可以绑定"
        description="Tag / Progress 的 tone 支持 { path } 绑定（template 里每行的颜色常常不同：正常 / 落后 / 风险）。这是本渲染器的扩展，官方 catalog 里这两个组件没有 tone —— 换成别的实现时记得自己在渲染器里补上。" />
    </template>

    <!-- 组件复用 -->
    <template v-if="type === 'reuse'">
      <h5 class="a2ui-doc__h5">A2UI 部分只有 4 个文件</h5>
      <pre class="ai-code-block a2ui-code">a2uiMessages.js    # 消息归约（两代信封统一）——纯函数，可单测
a2uiBindings.js    # 数据绑定 / children / template ——纯函数
a2uiCatalog.js     # 组件白名单 ——纯数据 + 一个 isSafeUrl
A2uiSurface.vue    # 渲染器 ——唯一与组件库耦合的文件</pre>
      <p class="a2ui-doc__p">
        想换组件库（Element Plus / MUI / 自研设计系统），只需要重写
        <code>A2uiSurface.vue</code> 一个文件；前三个文件一行都不用动。
        这也是为什么本仓库把「协议」和「渲染」严格分文件。
      </p>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">搬到别的项目</h5>
      <ol class="a2ui-doc__steps">
        <li>复制上述 4 个文件 + <code>agent-ui.scss</code>；</li>
        <li>把 <code>A2uiSurface.vue</code> 里的 Element Plus 组件换成目标库（对照下表，逐个替换约 40 行）；</li>
        <li>按需扩充 <code>A2UI_CATALOG</code>：登记了才能渲染，不登记等于不存在。</li>
      </ol>
      <el-table :data="COMPONENT_MAPPING" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="A2UI 组件" width="150" />
        <el-table-column prop="v" label="Element Plus" />
        <el-table-column prop="w" label="Vue 端实现" />
      </el-table>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">非 Vue 项目怎么复用</h5>
      <p class="a2ui-doc__p">
        协议层（a2uiMessages / a2uiBindings）全是纯函数，
        与框架无关。Vue 里把「调归约器 + 赋值」包成一个 reactive 对象即可：
      </p>
      <pre class="ai-code-block a2ui-code">import { reactive } from 'vue'
import { applyA2uiMessage, createSurfaceStore } from './a2uiMessages.js'

export function useA2uiSurface() {
  const store = reactive(createSurfaceStore())
  const onMessage = (msg) => {
    Object.assign(store, applyA2uiMessage(store, msg))
  }
  return { store, onMessage }
}</pre>
    </template>

    <!-- 安全边界 -->
    <template v-if="type === 'security'">
      <h5 class="a2ui-doc__h5">A2UI 的核心承诺是「不执行陌生代码」，但这句话只在渲染器真的做了校验时才成立。</h5>
      <p class="a2ui-doc__p">
        下面五类攻击面，本仓库的渲染器逐条挡，接入时建议照抄。
      </p>
      <el-table :data="SECURITY_ROWS" size="small" border class="a2ui-doc__table">
        <el-table-column prop="k" label="攻击 / 故障" width="170" />
        <el-table-column prop="v" label="后果" />
        <el-table-column prop="d" label="本仓库的挡法" />
      </el-table>

      <h5 class="a2ui-doc__h5 a2ui-doc__h5--spaced">三行代码就是全部防线</h5>
      <pre class="ai-code-block a2ui-code">function renderNode(node, ctx) {
  // ① 白名单
  if (!isCatalogComponent(node.type)) return h(Blocked, { type: node.type })

  // ② 协议校验
  if (node.url && !isSafeUrl(node.url)) return h(Blocked, { reason: 'url' })

  // ③ 深度上限
  if (ctx.depth > MAX_DEPTH) return null

  // ... 正常渲染
}</pre>
      <p class="a2ui-doc__p a2ui-doc__p--sm">
        不要把这些判断写进提示词 —— 提示词是「请求模型配合」，不是「安全边界」。<br />
        权限与配额同样必须在后端做：前端只能保证「不乱渲染」，不能保证「不乱调用」。
      </p>

      <el-alert type="warning" show-icon class="a2ui-doc__alert" message="上线前的六个检查">
        <ul class="a2ui-doc__ul a2ui-doc__ul--tight">
          <li>catalog 外的组件真的渲染不出来（改个 json 试一下）；</li>
          <li>图片 / 链接都过了协议校验；</li>
          <li>单条 surface 的组件数、数组长度有上限；</li>
          <li>动作有白名单，后端二次校验权限；</li>
          <li>消息流与动作日志做了脱敏，不落原文；</li>
          <li>渲染异常有 ErrorBoundary 兜底，单块崩不拖垮整页。</li>
        </ul>
      </el-alert>
    </template>

    <!-- Vue 端实现注意点 -->
    <template v-if="type === 'vue-notes'">
      <h5 class="a2ui-doc__h5">Vue 端实现注意点</h5>
      <p class="a2ui-doc__note">
        以下是 Vue 3 + Element Plus 实现 A2UI 协议的关键注意事项：
      </p>
      
      <h6 class="a2ui-doc__h6">1. 组件映射关系</h6>
      <p class="a2ui-doc__note">
        React antd 组件 → Vue Element Plus 组件：<br />
        Typography.Text/Title → el-text / el-title (span 样式)<br />
        Card → el-card<br />
        Button → el-button (type=primary 映射 primary)<br />
        Input / TextArea → el-input (type=textarea)<br />
        Radio.Group → el-radio-group<br />
        Slider → el-slider<br />
        Checkbox → el-checkbox<br />
        Progress → el-progress
      </p>
      
      <h6 class="a2ui-doc__h6">2. 组合式函数对应（Composition API ↔ React Hooks）</h6>
      <p class="a2ui-doc__note">
        useState → ref + computed<br />
        useEffect → watch / onMounted / onBeforeUnmount<br />
        useCallback → 使用 setup() 中的函数或 watchEffect<br />
        useMemo → computed<br />
        useContext → provide / inject
      </p>
      
      <h6 class="a2ui-doc__h6">3. qiankun 子应用注意事项</h6>
      <p class="a2ui-doc__note">
        • 子应用独立构建，路由使用 Vue Router 的 history 模式<br />
        • 主应用通过 qiankun 的 bootstrapushed 注册子应用<br />
        • 子应用状态需在 mounted 时初始化，避免 SSR 时的空指针<br />
        • 通信通过 window.dispatchEvent 或通过 qiankun 提供的 onGlobalEvent
      </p>
      
      <h6 class="a2ui-doc__h6">4. 表单控件注意事项</h6>
      <p class="a2ui-doc__note">
        • Element Plus 的 el-form-item 不支持 label-position 属性<br />
        • 自定义字段结构：&lt;div class="a2ui-field"&gt;&lt;label&gt;&lt;/label&gt;&lt;input /&gt;&lt;/div&gt;<br />
        • 表单值变更用 on-change 或 v-model，结合 handleFieldChange 回传
      </p>
      
      <h6 class="a2ui-doc__h6">5. v-model 双向绑定</h6>
      <p class="a2ui-doc__note">
        • el-input、el-select、el-slider 等组件使用 v-model:value<br />
        • 自定义组件需在 defineProps 中声明 modelValue 或 value<br />
        • 事件名称：update:modelValue 或 update:value
      </p>
      
      <h6 class="a2ui-doc__h6">6. 组件白名单与降级</h6>
      <p class="a2ui-doc__note">
        • registry 字典定义了所有可渲染组件<br />
        • 未登记的组件渲染为占位块：<div class="a2ui-doc__placeholder">组件 &lt;[type]&gt; 未登记</div><br />
        • custom: true 标记的为自定义组件，渲染器需提供专门处理
      </p>
      
      <h6 class="a2ui-doc__h6">7. 作用域插槽 vs React Children</h6>
      <p class="a2ui-doc__note">
        • React 的 children 数组在 Vue 中用 slots 实现<br />
        • A2UI 的 explicitList → Vue 的 v-for + &lt;slot name="default" /&gt; 或 &lt;template #default&gt;&lt;slot /&gt;&lt;/template&gt;<br />
        • 相对路径绑定：{ 'path': '/form/name' } → form.value.name
      </p>
      
      <h6 class="a2ui-doc__h6">8. 性能优化要点</h6>
      <p class="a2ui-doc__note">
        • 频繁更新的局部数据用 computed + watch 实现<br />
        • 避免在模板中直接创建对象：:data="{ a: 1 }" 会导致每次渲染都创建新对象<br />
        • 大列表使用 virtual-scroller 或el-table 的 height 属性实现滚动
      </p>
    </template>
  </div>
</template>

<style scoped>
.a2ui-doc__h5 {
  margin: 16px 0 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary, #303133);
}
.a2ui-doc__h5--spaced { margin-top: 24px; }
.a2ui-doc__h6 {
  margin: 16px 0 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-primary, #303133);
}
.a2ui-doc__p {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--el-text-color-regular, #606266);
}
.a2ui-doc__p--sm { font-size: 12px; }
.a2ui-doc__ul {
  margin: 8px 0 0;
  padding-left: 20px;
  color: var(--el-text-color-regular, #606266);
  font-size: 13px;
  line-height: 1.7;
}
.a2ui-doc__ul--tight {
  margin: 4px 0 0;
  padding-left: 18px;
  line-height: 1.9;
}
.a2ui-doc__steps {
  margin: 12px 0;
  padding-left: 20px;
}
.a2ui-doc__steps li {
  margin: 4px 0;
  color: var(--el-text-color-regular, #606266);
}
.a2ui-doc__note {
  margin: 0 0 12px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--el-text-color-regular, #606266);
}
.a2ui-doc__table { width: 100%; }
.a2ui-doc__alert { margin-top: 12px; }
.a2ui-doc__alert--cases { margin: 12px 0 8px; }
.a2ui-doc__alert-body {
  display: block;
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: var(--el-text-color-regular, #606266);
}
.a2ui-doc__placeholder {
  display: inline-block;
  padding: 16px;
  border-radius: 4px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-secondary, #909399);
}
.a2ui-code {
  max-height: 230px;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>