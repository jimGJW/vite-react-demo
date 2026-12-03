/**
 * a2uiPrimitiveCases.js · 原语图谱案例集（20 种单原语 + 3 种混合）
 * ===============================================================
 * 和 a2uiWorkCases.js 的分工：
 *   · workCases 讲「业务现场」—— 报销、审批、OKR 这种一整套界面；
 *   · 本文件讲「零件本身」—— catalog 里每一种原语单独拎出来演示一次，
 *     再用三份混合案例演示「多种原语怎么拼成一整块界面」。
 *
 * 为什么单独一份数据：业务案例的计数被守卫钉死在 10 个（每案只用少量原语），
 * 原语图谱是教学用途，23 个案例全部塞进去会让「业务案例」的语义变味。
 * 两份数据都经 GET /api/catalog 下发，前端页面零硬编码。
 *
 * 每条案例沿用业务案例的字段契约（id / zh / group / pain / capability /
 * keywords / userText / messages），因此可以直接喂给 WorkCaseGallery 载入播放。
 *
 * 三条硬约束（与业务案例一致，单测会红）：
 *   1. 首条消息必须是 beginRendering（createSurface）；
 *   2. components 里引用的 id 必须存在；
 *   3. 只用 A2UI_CATALOG 白名单里的原语，每案不超过 12 种。
 */

/** 字面量字符串 */
const lit = (s) => ({ literalString: s })
/** 数据绑定 */
const p = (path) => ({ path })
/** children 显式列表 */
const kids = (...ids) => ({ explicitList: ids })

/** 演示用内联图片（离线可用，顺带演示 isSafeUrl 只放行 data:image） */
const DEMO_IMAGE = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='160'%3E%3Crect width='320' height='160' fill='%231677ff'/%3E%3Ctext x='160' y='92' font-size='26' fill='white' text-anchor='middle' font-family='sans-serif'%3EImage 示例%3C/text%3E%3C/svg%3E"

/** 原语案例的 surface id：按类型生成，保证全局唯一 */
const sid = (key) => `prim-${key.toLowerCase()}`

/**
 * 造一份「单原语聚焦」案例。
 * 主组件由调用方给，外层只补一条 beginRendering + 一条灌数据的消息，
 * 保证每份都有完整三帧，能直接放进播放器逐帧看。
 * @param {object} spec 案例规格
 * @returns {object} 案例
 */
function solo({ key, zh, pain, note, comps, data, caps }) {
  const surfaceId = sid(key)
  return {
    id: surfaceId,
    zh: `原语 · ${key}（${zh}）`,
    group: '单原语聚焦',
    pain,
    capability: caps || [key],
    keywords: [`原语${key}`, `演示${zh}`, `${key}示例`],
    userText: `演示一下原语${key}（${zh}）的用法。`,
    messages: [
      {
        note: '建 surface：这块界面只演示一种原语，换一种就换一个 surfaceId',
        msg: { beginRendering: { surfaceId, root: 'root' } },
      },
      { note, msg: { surfaceUpdate: { surfaceId, components: comps } } },
      {
        note: '灌数据：可变值全部绑定在 dataModel 上，组件本身不存值',
        msg: { dataModelUpdate: { surfaceId, contents: data || [] } },
      },
    ],
  }
}

/** 一份通用的表单数据，给需要绑定的原语复用 */
const FORM_DATA = [{
  key: 'form',
  valueMap: [
    { key: 'name', valueString: '张三' },
    { key: 'agree', valueBoolean: true },
    { key: 'budget', valueNumber: 60 },
    { key: 'level', valueString: 'p1' },
    { key: 'date', valueString: '2026-11-16' },
    { key: 'note', valueString: '这是 **dataModel** 绑定的长文案，可以写多行。' },
  ],
}]

/* ————————————————— 一、布局类（5 种） ————————————————— */

const SOLO_CASES = [
  solo({
    key: 'Column', zh: '纵向容器', pain: '页面上的字段要从上往下排，间距还得统一',
    note: 'Column 用 explicitList 声明子节点顺序，gap 控制统一间距',
    comps: [
      { id: 'root', component: { Column: { children: kids('h', 'a', 'b'), gap: 10 } } },
      { id: 'h', component: { Text: { text: lit('纵向容器 Column'), usageHint: 'h2' } } },
      { id: 'a', component: { Text: { text: lit('第一行：字段从上往下排') } } },
      { id: 'b', component: { Text: { text: lit('第二行：gap 保证间距一致') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Column' }] }],
  }),
  solo({
    key: 'Row', zh: '横向容器', pain: '标签和值想排在同一行，还要两端对齐',
    note: 'Row 的 justify / align 控制主轴与交叉轴对齐，比逐个写 margin 稳',
    comps: [
      { id: 'root', component: { Row: { children: kids('l', 'm', 'r'), gap: 8, justify: 'between', align: 'center' } } },
      { id: 'l', component: { Text: { text: lit('左侧') } } },
      { id: 'm', component: { Text: { text: lit('中间') } } },
      { id: 'r', component: { Text: { text: lit('右侧') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Row' }] }],
  }),
  solo({
    key: 'List', zh: '列表容器', pain: '一组同类条目要纵向铺开，条目数量还不固定',
    note: 'List 与 Column 都是纵向排，区别在语义：List 表达「一组同类项」',
    comps: [
      { id: 'root', component: { List: { children: kids('i1', 'i2', 'i3') } } },
      { id: 'i1', component: { Text: { text: lit('条目一：待处理') } } },
      { id: 'i2', component: { Text: { text: lit('条目二：处理中') } } },
      { id: 'i3', component: { Text: { text: lit('条目三：已完成') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'List' }] }],
  }),
  solo({
    key: 'Card', zh: '卡片', pain: '一块信息需要标题 + 内容包在一起，视觉上成组',
    note: 'Card 只有 title / child 两个入口，内容复杂时 child 再挂一个 Column',
    comps: [
      { id: 'root', component: { Card: { title: lit('卡片标题'), child: 'cc' } } },
      { id: 'cc', component: { Column: { children: kids('ct'), gap: 4 } } },
      { id: 'ct', component: { Text: { text: lit('卡片正文：标题与内容被包成一组') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Card' }] }],
  }),
  solo({
    key: 'Divider', zh: '分隔线', pain: '上下两块内容要视觉切开，但不想堆一堆空行',
    note: 'Divider 是零 props 原语；axis=vertical 可切竖向，默认横向',
    comps: [
      { id: 'root', component: { Column: { children: kids('d1', 'dv', 'd2'), gap: 6 } } },
      { id: 'd1', component: { Text: { text: lit('线上部分') } } },
      { id: 'dv', component: { Divider: {} } },
      { id: 'd2', component: { Text: { text: lit('线下部分') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Divider' }] }],
  }),

  /* ————————————————— 二、展示类（9 种） ————————————————— */
  solo({
    key: 'Text', zh: '文本', pain: '标题、正文、脚注要一眼分出层级',
    note: 'Text 用 usageHint 表达层级（h1/h2/body/caption），别靠手写字号',
    comps: [
      { id: 'root', component: { Column: { children: kids('t1', 't2', 't3'), gap: 6 } } },
      { id: 't1', component: { Text: { text: lit('二级标题'), usageHint: 'h2' } } },
      { id: 't2', component: { Text: { text: lit('正文：一段普通说明文字') } } },
      { id: 't3', component: { Text: { text: lit('脚注：小字补充'), usageHint: 'caption' } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Text' }] }],
  }),
  solo({
    key: 'Image', zh: '图片', pain: '活动主视觉要能直接嵌进界面，又不能引入外链',
    note: 'Image 的 url 支持 data:image，渲染前走 isSafeUrl 校验；usageHint=cover 铺满',
    comps: [
      { id: 'root', component: { Column: { children: kids('im', 'ic'), gap: 8 } } },
      { id: 'im', component: { Image: { url: lit(DEMO_IMAGE), altText: lit('演示主视觉'), usageHint: 'cover' } } },
      { id: 'ic', component: { Text: { text: lit('内联 SVG：离线也能渲染，不请求外网') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Image' }] }],
  }),
  solo({
    key: 'Icon', zh: '图标', pain: '状态要一眼识别，纯文字太弱',
    note: 'Icon 的 name 走白名单映射（check / star / warning / clock / truck），不是随便传字体名',
    comps: [
      { id: 'root', component: { Row: { children: kids('i1', 'i2', 'i3', 'it'), gap: 12, align: 'center' } } },
      { id: 'i1', component: { Icon: { name: lit('check') } } },
      { id: 'i2', component: { Icon: { name: lit('star') } } },
      { id: 'i3', component: { Icon: { name: lit('warning') } } },
      { id: 'it', component: { Text: { text: lit('三个白名单图标') } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Icon' }] }],
  }),
  solo({
    key: 'Tag', zh: '状态标签', pain: '审批 / 风险这类状态要一眼看出好坏',
    note: 'Tag 的 tone 决定颜色语义（success / warning / error / info），也允许数据绑定',
    comps: [
      { id: 'root', component: { Row: { children: kids('g1', 'g2', 'g3'), gap: 8 } } },
      { id: 'g1', component: { Tag: { text: lit('通过'), tone: 'success' } } },
      { id: 'g2', component: { Tag: { text: lit('待处理'), tone: 'warning' } } },
      { id: 'g3', component: { Tag: { text: lit('驳回'), tone: 'error' } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Tag' }] }],
  }),
  solo({
    key: 'Progress', zh: '进度条', pain: '目标完成度用文字说不清，得有比例',
    note: 'Progress 的 value 绑 0-100 的数字，tone=error 会切成异常色',
    comps: [
      { id: 'root', component: { Column: { children: kids('pg1', 'pg2'), gap: 10 } } },
      { id: 'pg1', component: { Progress: { label: lit('季度目标'), value: lit(72), tone: 'success' } } },
      { id: 'pg2', component: { Progress: { label: '风险项处理', value: lit(35), tone: 'error' } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Progress' }] }],
  }),
  solo({
    key: 'Chart', zh: '图表', pain: '趋势数据排成表格看不出涨跌，需要柱状图',
    note: 'Chart 的 categories / series 可以是字面量数组，也可以是 { path } 绑定',
    comps: [
      { id: 'root', component: { Column: { children: kids('chh', 'ch'), gap: 8 } } },
      { id: 'chh', component: { Text: { text: lit('近三月营收（元）'), usageHint: 'h3' } } },
      {
        id: 'ch',
        component: {
          Chart: {
            chartType: 'bar',
            title: lit('营收趋势'),
            categories: ['9月', '10月', '11月'],
            series: [{ name: '营收', data: [120, 156, 188] }],
            unit: lit('元'),
            height: 220,
          },
        },
      },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Chart' }] }],
  }),
  solo({
    key: 'DataView', zh: '图表表格切换', pain: '同一份数据，有人要看图、有人要导表格',
    note: 'DataView 把 chart / table / CSV 导出合成一个原语，views 控制给哪几种',
    comps: [
      { id: 'root', component: { Column: { children: kids('dvh', 'dv'), gap: 8 } } },
      { id: 'dvh', component: { Text: { text: lit('同一份数据，两种视图'), usageHint: 'h3' } } },
      {
        id: 'dv',
        component: {
          DataView: {
            views: ['chart', 'table'],
            chartType: 'line',
            title: lit('订单趋势'),
            categories: ['周一', '周二', '周三'],
            series: [{ name: '订单数', data: [32, 45, 41] }],
            filename: lit('orders.csv'),
          },
        },
      },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'DataView' }] }],
  }),
  solo({
    key: 'DataTable', zh: '数据表', pain: '明细行要能对齐、能导出给财务继续处理',
    note: 'DataTable 的 columns / rows 都走绑定或字面量数组，filename 决定导出文件名',
    comps: [
      { id: 'root', component: { Column: { children: kids('dt'), gap: 8 } } },
      {
        id: 'dt',
        component: {
          DataTable: {
            columns: [{ key: 'city', title: '城市' }, { key: 'amount', title: '金额' }],
            rows: [
              { city: '杭州', amount: '¥1,080' },
              { city: '上海', amount: '¥920' },
              { city: '北京', amount: '¥1,240' },
            ],
            filename: lit('expense-detail.csv'),
            height: 200,
          },
        },
      },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'DataTable' }] }],
  }),
  solo({
    key: 'Markdown', zh: '长文案', pain: 'Agent 生成的回复有标题和列表，纯文本会糊成一团',
    note: 'Markdown 只渲染安全子集，禁裸 HTML；text 走 dataModel 绑定',
    comps: [
      { id: 'root', component: { Column: { children: kids('md'), gap: 8 } } },
      { id: 'md', component: { Markdown: { text: p('/form/note'), maxHeight: 220 } } },
    ],
    data: FORM_DATA,
  }),

  /* ————————————————— 三、动作类（1 种） ————————————————— */
  solo({
    key: 'Button', zh: '按钮', pain: '用户要能确认 / 取消，动作得带上上下文回传',
    note: 'Button 只回传 action.name + context，具体改什么由后端再查一遍',
    comps: [
      { id: 'root', component: { Row: { children: kids('b1', 'b2'), gap: 8 } } },
      {
        id: 'b1',
        component: {
          Button: {
            label: lit('确认提交'),
            variant: 'primary',
            action: { name: 'prim_confirm', context: [{ key: 'source', valueString: 'Button 示例' }] },
          },
        },
      },
      { id: 'b2', component: { Button: { label: lit('取消'), action: { name: 'prim_cancel' } } } },
    ],
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: 'Button' }] }],
  }),

  /* ————————————————— 四、输入类（5 种） ————————————————— */
  solo({
    key: 'TextField', zh: '文本输入', pain: '姓名 / 事由这类字段要让用户当场改',
    note: 'TextField 的 value 是 { path }，组件不存值；variant 可切 number / longText',
    comps: [
      { id: 'root', component: { Column: { children: kids('tf1', 'tf2'), gap: 10 } } },
      { id: 'tf1', component: { TextField: { label: lit('申请人'), value: p('/form/name'), placeholder: lit('输入姓名') } } },
      { id: 'tf2', component: { TextField: { label: '备注', value: p('/form/note'), variant: 'longText' } } },
    ],
    data: FORM_DATA,
  }),
  solo({
    key: 'CheckBox', zh: '复选框', pain: '「是否已取得发票」这类确认项必须显式勾选',
    note: 'CheckBox 绑布尔路径，勾选后只改 dataModel，不重发整块界面',
    comps: [
      { id: 'root', component: { Column: { children: kids('cb'), gap: 8 } } },
      { id: 'cb', component: { CheckBox: { label: lit('已取得增值税发票'), value: p('/form/agree') } } },
    ],
    data: FORM_DATA,
  }),
  solo({
    key: 'Slider', zh: '滑块', pain: '预算区间要让用户在合理范围内快速拖选',
    note: 'Slider 用 minValue / maxValue / steps 定范围，value 绑数字路径',
    comps: [
      { id: 'root', component: { Column: { children: kids('slh', 'sl'), gap: 8 } } },
      { id: 'slh', component: { Text: { text: lit('预算占比'), usageHint: 'h3' } } },
      { id: 'sl', component: { Slider: { label: lit('调整比例'), value: p('/form/budget'), minValue: 0, maxValue: 100, steps: 5 } } },
    ],
    data: FORM_DATA,
  }),
  solo({
    key: 'MultipleChoice', zh: '单选组', pain: '费用类型只能选一项，下拉不够显眼',
    note: 'MultipleChoice 的 options 是 [{ label, value }]，selections 绑选中值路径',
    comps: [
      { id: 'root', component: { Column: { children: kids('mc'), gap: 8 } } },
      {
        id: 'mc',
        component: {
          MultipleChoice: {
            label: lit('优先级'),
            selections: p('/form/level'),
            options: [
              { label: lit('P0 紧急'), value: lit('p0') },
              { label: lit('P1 高'), value: lit('p1') },
              { label: lit('P2 普通'), value: lit('p2') },
            ],
          },
        },
      },
    ],
    data: FORM_DATA,
  }),
  solo({
    key: 'DateTimeInput', zh: '日期输入', pain: '发生日期要按 YYYY-MM-DD 传给后端，不能让用户随便写',
    note: 'DateTimeInput 绑 YYYY-MM-DD 字符串，浏览器原生日期控件',
    comps: [
      { id: 'root', component: { Column: { children: kids('di'), gap: 8 } } },
      { id: 'di', component: { DateTimeInput: { label: lit('发生日期'), value: p('/form/date') } } },
    ],
    data: FORM_DATA,
  }),
]

/* ————————————————— 五、混合案例（3 份） ————————————————— */

/**
 * 混合案例：演示「多种原语怎么拼成一整块界面」。
 * 每份控制在 12 种以内 —— 超过 12 说明在重复造组件，而不是复用原语（守卫钉死）。
 */
function mixed({ key, zh, pain, note, caps, comps, data }) {
  return {
    id: `prim-mix-${key}`,
    zh: `混合 · ${zh}`,
    group: '混合拼装',
    pain,
    capability: caps,
    keywords: [`混合${zh}`, `${zh}拼装`, `综合演示${key}`],
    userText: `给我看${zh}的混合示例。`,
    messages: [
      {
        note: '建 surface：混合案例是一整块界面，仍然只有一次 beginRendering',
        msg: { beginRendering: { surfaceId: `prim-mix-${key}`, root: 'root' } },
      },
      { note, msg: { surfaceUpdate: { surfaceId: `prim-mix-${key}`, components: comps } } },
      {
        note: '灌数据：所有可编辑值一次性放进 dataModel，界面结构不用重发',
        msg: { dataModelUpdate: { surfaceId: `prim-mix-${key}`, contents: data || [] } },
      },
    ],
  }
}

const MIXED_CASES = [
  mixed({
    key: 'form', zh: '复合表单', caps: ['Column', 'Row', 'Text', 'Divider', 'TextField', 'MultipleChoice', 'CheckBox', 'Slider', 'DateTimeInput', 'Button'],
    pain: '真实表单不是单控件，要把输入、选择、确认、提交拼成一套',
    note: '10 种原语拼一份表单：容器分层 → 输入控件 → 动作回传，结构一次下发',
    data: FORM_DATA,
    comps: [
      { id: 'root', component: { Column: { children: kids('mh', 'mdv', 'mform', 'mact'), gap: 10 } } },
      { id: 'mh', component: { Text: { text: lit('复合表单：一次下发整块结构'), usageHint: 'h2' } } },
      { id: 'mdv', component: { Divider: {} } },
      { id: 'mform', component: { Column: { children: kids('mr1', 'mr2', 'mr3', 'mr4'), gap: 8 } } },
      { id: 'mr1', component: { Row: { children: kids('mf1', 'mf2'), gap: 10 } } },
      { id: 'mf1', component: { TextField: { label: lit('申请人'), value: p('/form/name') } } },
      { id: 'mf2', component: { DateTimeInput: { label: lit('发生日期'), value: p('/form/date') } } },
      { id: 'mr2', component: { MultipleChoice: { label: lit('优先级'), selections: p('/form/level'), options: [{ label: lit('P0'), value: lit('p0') }, { label: lit('P1'), value: lit('p1') }] } } },
      { id: 'mr3', component: { Slider: { label: lit('预算占比'), value: p('/form/budget'), minValue: 0, maxValue: 100, steps: 5 } } },
      { id: 'mr4', component: { CheckBox: { label: lit('已取得发票'), value: p('/form/agree') } } },
      { id: 'mact', component: { Row: { children: kids('mb1', 'mb2'), gap: 8, justify: 'end' } } },
      { id: 'mb1', component: { Button: { label: lit('存草稿'), action: { name: 'mix_save' } } } },
      { id: 'mb2', component: { Button: { label: lit('提交'), variant: 'primary', action: { name: 'mix_submit' } } } },
    ],
  }),
  mixed({
    key: 'board', zh: '运营看板', caps: ['Column', 'Row', 'Card', 'Text', 'Tag', 'Divider', 'Progress', 'Chart', 'DataView', 'DataTable', 'List'],
    pain: '看板要同时有结论、趋势和明细，单一种展示件撑不起来',
    note: '11 种原语拼一块看板：状态标签 + 进度 + 图表 + 明细表 + 事项清单，各司其职',
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: '运营看板' }] }],
    comps: [
      { id: 'root', component: { Column: { children: kids('bh', 'bdv1', 'brow', 'bch', 'bdv', 'bdt', 'bl'), gap: 10 } } },
      { id: 'bdv1', component: { Divider: {} } },
      { id: 'bh', component: { Row: { children: kids('bt', 'bg'), gap: 8, justify: 'between', align: 'center' } } },
      { id: 'bt', component: { Text: { text: lit('运营健康看板'), usageHint: 'h2' } } },
      { id: 'bg', component: { Tag: { text: lit('整体正常'), tone: 'success' } } },
      { id: 'brow', component: { Row: { children: kids('bc1', 'bc2'), gap: 10 } } },
      { id: 'bc1', component: { Card: { title: lit('目标进度'), child: 'bpg' } } },
      { id: 'bpg', component: { Progress: { label: lit('本月完成'), value: lit(68), tone: 'success' } } },
      { id: 'bc2', component: { Card: { title: lit('风险项'), child: 'bpr' } } },
      { id: 'bpr', component: { Progress: { label: lit('待清理'), value: lit(24), tone: 'error' } } },
      { id: 'bch', component: { Chart: { chartType: 'bar', title: lit('渠道订单'), categories: ['直营', '分销', '线上'], series: [{ name: '订单', data: [88, 64, 120] }], height: 180 } } },
      { id: 'bdv', component: { DataView: { views: ['chart', 'table'], chartType: 'bar', title: lit('近三月趋势'), categories: ['9月', '10月', '11月'], series: [{ name: '订单', data: [120, 156, 188] }] } } },
      { id: 'bdt', component: { DataTable: { columns: [{ key: 'city', title: '城市' }, { key: 'n', title: '订单' }], rows: [{ city: '杭州', n: '88' }, { city: '上海', n: '64' }] } } },
      { id: 'bl', component: { List: { children: kids('bl1', 'bl2') } } },
      { id: 'bl1', component: { Text: { text: lit('待办：核对分销渠道口径') } } },
      { id: 'bl2', component: { Text: { text: lit('待办：下周一复盘转化率') } } },
    ],
  }),
  mixed({
    key: 'article', zh: '图文回复', caps: ['Column', 'Row', 'Card', 'Text', 'Image', 'Icon', 'Markdown', 'Tag', 'Button'],
    pain: '客服图文回复要同时有主视觉、提示、正文和下一步动作',
    note: '9 种原语拼一条图文回复：封面 + 图标提示 + Markdown 正文 + 动作按钮',
    data: [{ key: 'demo', valueMap: [{ key: 'title', valueString: '图文回复' }] }],
    comps: [
      { id: 'root', component: { Column: { children: kids('ac', 'amd', 'aact'), gap: 10 } } },
      { id: 'ac', component: { Card: { title: lit('活动说明'), child: 'acol' } } },
      { id: 'acol', component: { Column: { children: kids('aim', 'arow'), gap: 8 } } },
      { id: 'aim', component: { Image: { url: lit(DEMO_IMAGE), altText: lit('活动主视觉'), usageHint: 'cover' } } },
      { id: 'arow', component: { Row: { children: kids('ai', 'atag', 'atext'), gap: 8, align: 'center' } } },
      { id: 'ai', component: { Icon: { name: lit('star') } } },
      { id: 'atag', component: { Tag: { text: lit('限时'), tone: 'warning' } } },
      { id: 'atext', component: { Text: { text: lit('11.15 - 11.30') } } },
      { id: 'amd', component: { Markdown: { text: lit('**活动规则**\n\n1. 全场 8 折\n2. 不与会员券同享\n3. 运费另计'), maxHeight: 200 } } },
      { id: 'aact', component: { Row: { children: kids('ab'), gap: 8, justify: 'end' } } },
      { id: 'ab', component: { Button: { label: lit('复制回复'), action: { name: 'copy_text' } } } },
    ],
  }),
]

/** 全部原语图谱案例（单原语 20 + 混合 3），冻结防误改 */
export const A2UI_PRIMITIVE_CASES = Object.freeze([...SOLO_CASES, ...MIXED_CASES])

/** 按 id 取原语案例 */
export function getA2uiPrimitiveCase(id) {
  return A2UI_PRIMITIVE_CASES.find((c) => c.id === id)
}
