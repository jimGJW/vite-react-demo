/**
 * updates.js · mobile-old 2026-12 更新清单（唯一真源）
 * ===============================================================
 * 本文件是 /chatbot 页「旧版更新」面板与 docs/CHATBOT-FEATURES-REUSE.md 的共同数据源：
 * 20 项更新逐条登记（提交号 / 日期 / 分类 / 来源 / 说明 / 本项目落点 / 可演示形态）。
 *
 * 基线：de486bef2（2026-12-01）之后到 7f25db418（2026-12-14）的 20 个主线提交。
 * 分类：render（渲染）/ agui（AGUI 通道交互）/ business（业务修复）。
 * port 取值：'logic'（算法内核已真实移植到 src/lib/mobileOld/）、
 *            'demo'（交互演示，还原前端行为）、'note'（说明卡，当前项目无对应业务页）。
 *
 * 新增/删改更新项只改这里 + 同步文档表格；单测 mobile-old-updates.test.mjs 钉死条数与字段齐备。
 */

export const UPDATE_ITEMS = [
  {
    id: 'markdown-table-repair',
    commit: 'd4c48486c',
    date: '2026-12-12',
    category: 'render',
    title: '渲染前修复模型写坏的 Markdown 表格',
    source: 'src/ai-assistant/markdown-tables.js',
    detail:
      '模型把表头/分隔行/数据行写进同一行，GFM 认不出整张表，退化成竖线文本。新增 repairGluedTables() 在渲染前按分隔行列数确定性拆分四种粘连环，列数对不上就不动，避免误伤正文竖线与代码块。历史回复也能重新显示表格。',
    port: 'logic',
    landing: 'src/lib/mobileOld/text.js · repairGluedTables()',
    demo: '输入四种粘连环 + 三组「不该动」样本，实时看修复后的 GFM 与渲染结果',
  },
  {
    id: 'markdown-block-render',
    commit: '61ba3ca42',
    date: '2026-12-12',
    category: 'render',
    title: '助手文本块按 Markdown 渲染，表格不再露竖线',
    source: 'src/containers/chatbot/assistant/InteractionPanel.js',
    detail:
      '助手文本块此前按纯文本渲染，模型输出的表格原样露出 |---| 竖线。改为走 Markdown 渲染管线，配合表格修复让结构化回答正常成表。',
    port: 'demo',
    landing: '演示页「文本块渲染」对照：纯文本 vs Markdown 管线',
    demo: '同一段含表格的回答，切换两种渲染方式看差异',
  },
  {
    id: 'empty-turn-loading',
    commit: '7f25db418',
    date: '2026-12-14',
    category: 'agui',
    title: 'AGUI 空正文轮不再悬停三个点',
    source: 'src/containers/chatbot/acctChatbotDrawer.js',
    detail:
      '有些轮次界面已由卡片/操作块承载、没有助手正文，原先仍在气泡里悬停「三个点」loading，让用户以为还在生成。空正文轮直接不渲染该气泡的等待态。',
    port: 'demo',
    landing: '演示页「等待态」：空正文轮 / 有正文轮切换',
    demo: '切换轮次类型，观察三点 loading 是否出现',
  },
  {
    id: 'abort-and-authoritative-id',
    commit: '23131ca69',
    date: '2026-12-13',
    category: 'agui',
    title: 'AGUI 停止与抢占真中止，轮 id 优先服务端权威 detailId',
    source: 'src/ai-assistant/agui/run.js + acctChatbotDrawer.js',
    detail:
      'AGUI 轮不走旧的 runTask，点「停止」只复位 UI、模型仍在后台生成扣额度。新增 per-turn AbortController：「停止回答」、新提问抢占、路由跳转、组件卸载都掐同一个 signal；只有用户主动停止才弹「已停止」，抢占/跳转静默收尾。轮 id 优先用服务端 turn.finished 下发的权威 detailId，早收尾轮（earlyOnly）不落库故不反查，避免把上一轮 id 挂到本轮。',
    port: 'demo',
    landing: '演示页「停止 / 抢占」：可中止的模拟流式轮 + 权威 id 决策表',
    demo: '发起一轮流式输出，点停止或新提问抢占，看中止与 id 归属',
  },
  {
    id: 'token-usage-timeline',
    commit: 'dfd0e5508',
    date: '2026-12-11',
    category: 'agui',
    title: 'AGUI 轮把 token 用量带上会话时间线',
    source: 'src/ai-assistant/agui/run.js + acctChatbotDrawer.js',
    detail:
      'turn.finished 下发 usage { prompt, completion }，挂到轮对象随 ua_turns 上行，会话时间线里「生成腿 token」只认这份权威用量；旧版只有 step 里的部分数据。',
    port: 'demo',
    landing: '演示页「会话时间线」：带 token 用量的轮次卡',
    demo: '展示 prompt/completion 用量如何落到时间线，并标 partial 兜底',
  },
  {
    id: 'pm-dual-acceptance',
    commit: '6a32f248e',
    date: '2026-12-11',
    category: 'business',
    title: '保养双人验收（Acceptance2 步骤、验收表单分支、二签名）',
    source: 'src/containers/pmorder/PmOrderDetail.js',
    detail:
      '保养工单新增 Acceptance2 待验收2 步骤，走同一套验收表单分支；签名图片列表补入「验收人二签名」(ack2Signature)，双人验收留痕完整。',
    port: 'note',
    landing: '演示页步骤条：Accept → Acceptance → Acceptance2 → Close',
    demo: '步骤条 + 签名清单，演示双签名如何并入',
  },
  {
    id: 'knowledge-citations-restore',
    commit: '80313e0bc',
    date: '2026-12-11',
    category: 'agui',
    title: 'AGUI 恢复知识引用角标与参考来源',
    source: 'src/ai-assistant/agui/run.js + acctChatbotDrawer.js',
    detail:
      'turn.finished 下发的 references 挂到轮上，收尾时用权威 finalText 覆盖流式正文一次，知识角标 #n 与来源面板恢复（与旧 /chat/stream 的 done 帧语义一致）。本项目 KnowledgeQA 已有同款 citations 管线。',
    port: 'demo',
    landing: '演示页「引用角标」：角标 + 来源面板对照',
    demo: '看 done 帧到齐后角标与参考来源如何出现',
  },
  {
    id: 'quota-exhausted-modal',
    commit: '60a9b8498',
    date: '2026-12-11',
    category: 'agui',
    title: 'AGUI 额度用尽恢复领取弹框，收尾补拉余额',
    source: 'src/containers/chatbot/acctChatbotDrawer.js',
    detail:
      'apm-agent 准入短路回 RUN_ERROR 2003（额度用尽）时恢复领取弹框；收尾补拉余额，让弹框关闭后额度显示同步更新。中止轮不做补拉，避免 0 余额立刻弹框。',
    port: 'demo',
    landing: '演示页「额度弹框」：模拟 2003 → 领取弹框 → 补拉余额',
    demo: '点触发额度用尽，看弹框与余额刷新',
  },
  {
    id: 'closed-price-two-decimals',
    commit: '1c9a0fbbd',
    date: '2026-12-11',
    category: 'business',
    title: '备件合同价格按两位小数显示',
    source: 'ApprovalDetailAndAudit.js / PartDetail.js / StepList.js / WoCost.js',
    detail:
      '后端存有 x.xx000000000001 这类浮点尾数，前端四处统一 formatClosedPrice()（空值原样返回、其余 toFixed(2)），录入端补 decimalLength: 2，自动计算改 Math.round(x*100)/100。',
    port: 'logic',
    landing: 'src/lib/mobileOld/text.js · formatClosedPrice()',
    demo: '输入浮点尾数，实时看格式化后的两位小数显示',
  },
  {
    id: 'ocr-empty-guard',
    commit: 'fcee04b2a',
    date: '2026-12-11',
    category: 'business',
    title: '铭牌识别结果为空时不再报 using_year 取值为 null',
    source: 'src/containers/device/DeviceOcrCreate.js',
    detail:
      'OCR 接口成功但 data 为 null 时直接取 using_year 会抛错。新增空值守卫：warning 提示「未识别到铭牌信息」并 reject，不再制造 null 取值异常。',
    port: 'logic',
    landing: 'src/lib/mobileOld/text.js · parseOcrUsingYear()',
    demo: '切换「有结果 / 空结果」，看空值守卫如何拦截',
  },
  {
    id: 'agui-channel-default-on',
    commit: 'c57e0fa66',
    date: '2026-12-11',
    category: 'agui',
    title: 'AGUI 通道在 agui 分支默认启用',
    source: 'src/ai-assistant/agui/flag.js',
    detail: 'AGUI 通道开关默认打开，主脑切到 apm-agent；宿主按 mode 收敛工具面（embed 只留问答与父应用菜单导航，mobile 抽屉给全量）。',
    port: 'note',
    landing: '演示页「工具面收敛」：embed / mobile 两张工具清单',
    demo: '切换宿主模式，看工具面如何按权限收敛',
  },
  {
    id: 'native-assistant-restore',
    commit: '1439a68f5',
    date: '2026-12-11',
    category: 'agui',
    title: '外壳抽屉切回原生助手，退役 harness iframe',
    source: 'WX.js / WXDesktop.js / aguiDrawer.js(删)',
    detail:
      'PC 外壳抽屉曾走独立 harness iframe（aguiDrawer），与原生助手割裂、滚动与输入状态两处维护。本次删除 iframe 方案，切回原生助手组件，AGUI 统一走主抽屉通道。',
    port: 'note',
    landing: '演示页「通道收敛」说明卡：iframe 方案 vs 原生助手',
    demo: '对照两种接入形态，理解为何退役 iframe',
  },
  {
    id: 'video-attachment',
    commit: '4afb62398',
    date: '2026-12-10',
    category: 'agui',
    title: '附件面板支持选择视频',
    source: 'DrawerInputBar.js / acctChatbotDrawer.js',
    detail:
      '附件选择从 image/* 扩到 image/*,video/*，动作标签改「照片/视频」；附件池有内容时即使文字为空也允许发送（由上层合成「上传了…」），否则录音/传图后永远发不出去。',
    port: 'demo',
    landing: '演示页「附件面板」：accept 类型 + 空文字可发送',
    demo: '选图片/视频，看发送按钮在空文字下是否可用',
  },
  {
    id: 'form-fill-feedback',
    commit: 'a39ed27ec',
    date: '2026-12-10',
    category: 'agui',
    title: 'AGUI 表单填充与反馈入口收口',
    source: 'Form.js / form-inbox.js / follow-intent.js / turn-route.js',
    detail:
      '表单填充区分选择类/文本类：DOM 先行写入并回显，选项对不上就不写模型（避免「显示已填、页面仍请选择」）；上报 report() 给主脑读必填/已填。反馈入口由服务端 turn.route 的 turnIntent 判定（只 DATA/KNOWLEDGE 给赞踩分享），纯文字深度问数无法前端自判。关注卡支持文字「关注/不关注」走与点按钮同一条路。',
    port: 'logic',
    landing: 'src/lib/mobileOld/text.js · feedbackEligible() / decideFollowByText()',
    demo: '输入关注口径与 turnIntent，实时看判定结果',
  },
  {
    id: 'assistant-interaction',
    commit: '9438d6ae7',
    date: '2026-12-10',
    category: 'agui',
    title: 'AGUI 助手交互收口（入口卡导航 / 附件续话 / 回复时间 / 卡片视觉）',
    source: 'executor.js / page-tools.js / acctChatbotDrawer.js 等',
    detail:
      '入口卡可导航、附件可续话、回复显示时间戳、卡片视觉统一；session-store 缓存边界重写（主人判据 / 出生标记 / remount 恢复），避免全新对话后串线。',
    port: 'demo',
    landing: '演示页「交互收口」：入口卡 / 时间 / 卡片视觉',
    demo: '点入口卡导航、看回复时间与卡片布局',
  },
  {
    id: 'no-avatar-watermark',
    commit: '186a82fe1',
    date: '2026-12-10',
    category: 'agui',
    title: 'AGUI 助手无头像布局与合规水印收紧',
    source: 'Watermark.js + acctChatbotDrawer.js + index.less',
    detail:
      '助手改为无头像布局，气泡留白收紧；合规水印新增 visible/fade 开关——只摘覆盖层不动子树结构（条件渲染会重挂整棵会话、丢滚动与输入状态），首次铺开做一次淡入。',
    port: 'demo',
    landing: '演示页「合规水印」：visible/fade 开关演示',
    demo: '切水印显隐，观察子树不重挂、淡入只播一次',
  },
  {
    id: 'new-chat-timeline-reset',
    commit: 'bba74af59',
    date: '2026-12-10',
    category: 'agui',
    title: '全新对话后旧时间线回归（种子只认 React 状态并清空 messageData 镜像）',
    source: 'src/containers/chatbot/acctChatbotDrawer.js',
    detail:
      '点「全新对话」后旧消息又从 window.messageData 镜像复活。修复：时间线种子只认 React state，并清空 messageData 镜像，保证新对话是干净起点。',
    port: 'demo',
    landing: '演示页「全新对话」：React state vs messageData 镜像',
    demo: '新建对话后看旧时间线是否被清空',
  },
  {
    id: 'agui-channel-access',
    commit: 'c5508ccab',
    date: '2026-12-10',
    category: 'agui',
    title: 'AGUI 通道接入（apm-agent 主脑 + page-action 执行器）',
    source: 'agui/{executor,page-tools,run,stream}.js 等 9 文件',
    detail:
      '新增完整 AG-UI 通道：POST /agui/run 只带本轮新消息，收到 page_* 工具调用由本地执行器执行、结果作为 tool 消息回灌，直到主脑收尾（最多 8 轮）。工具面按宿主收敛，页面上下文随每轮上报供服务端注入提示词。这是这批更新的主干（+1005 行）。',
    port: 'demo',
    landing: '演示页「轮次控制」：一句话 → run → 工具 → 回灌 → 收尾 流程图',
    demo: '逐步播放一轮 AGUI 的帧序列与工具回灌',
  },
  {
    id: 'part-model-field',
    commit: '556f54038',
    date: '2026-12-09',
    category: 'business',
    title: '微信端备件编辑增加型号字段显示',
    source: 'src/containers/workorder/wosteps/WoCost.js',
    detail: '备件编辑/新增表单补 partModel「型号」字段（maxLength 60），随工单费用步骤一并提交与展示。',
    port: 'note',
    landing: '演示页「备件表单」：型号字段位置',
    demo: '看型号字段在备件行中的呈现',
  },
  {
    id: 'scan-ocr',
    commit: 'cb818edc7',
    date: '2026-12-08',
    category: 'business',
    title: '扫码盘点中图片增加 OCR 识别功能',
    source: 'InventoryCheckList.js + DeviceOcrCreate.js',
    detail:
      '盘点图片可触发铭牌 OCR，只回填盘点表单实际存在的字段（persist:false 只回填不落库）；识别到制造商但没匹配到供应商时插入只读参考行，并尝试精确匹配供应商回填 id。',
    port: 'demo',
    landing: '演示页「盘点 OCR」：字段映射 + 制造商回填',
    demo: '模拟识别结果，看哪些字段被回填、未匹配制造商如何提示',
  },
]

export const UPDATE_CATEGORIES = {
  render: { label: '渲染与 Markdown', color: 'purple' },
  agui: { label: 'AGUI 通道与交互', color: 'blue' },
  business: { label: '业务与表单修复', color: 'gold' },
}

/**
 * 两批移植的版本批次（供 /chatbot 功能清单按版本展示、排序、搜索）。
 * v1 = 12/04 首批 8 项（记录在本文件注释与文档，不重复登记到 UPDATE_ITEMS）；
 * v2 = 12/08–12/14 本批 20 项（UPDATE_ITEMS 唯一真源）。
 */
export const UPDATE_RELEASES = [
  {
    version: 'v1',
    date: '2026-12-04',
    label: '首批 · 聊天体验升级（8 项）',
    doc: 'docs/CHATBOT-FEATURES-REUSE.md 第一节',
    note: '推荐问三池 / Markdown 稳定映射 / 滚动吸底补偿 / 思考步骤标记 / 点踩原因 / Agent 上下文恢复等',
  },
  {
    version: 'v2',
    date: '2026-12-14',
    label: '本批 · 旧版功能更新（20 项）',
    doc: 'docs/CHATBOT-FEATURES-REUSE.md 第六节',
    note: '表格粘连修复 / AGUI 通道与交互收口 / 停止抢占与权威轮 id / 业务表单修复',
  },
]

export const UPDATE_BASELINE = {
  from: 'de486bef2',
  to: '7f25db418',
  fromDate: '2026-12-01',
  toDate: '2026-12-14',
  count: UPDATE_ITEMS.length,
}

/**
 * v1 首批 8 项（2026-12-04）逐条登记，供 /chatbot 功能清单统一搜索。
 * 详细动机与落点见 docs/CHATBOT-FEATURES-REUSE.md 第一节；此处只留可检索字段。
 */
export const V1_ITEMS = [
  { id: 'v1-recommend-pool', version: 'v1', date: '2026-12-04', category: 'agui', title: '推荐问三池轮换（查数 / 操作 / 知识 + 换一批）', commit: 'YHAAO-30374', source: 'src/components/ChatBot/recommendPool.js', detail: '首屏推荐问按查数/操作/知识三池组织，每批三类各一条，独立轮换按 id 去重。', landing: 'ChatBot recommendPools · 案例空状态引导卡 rotate' },
  { id: 'v1-thinking-strip', version: 'v1', date: '2026-12-04', category: 'agui', title: '思考步骤 ✓ / ✗ 状态标记', commit: 'YHAAO-30374', source: 'src/components/ChatBot/ThinkingStrip.jsx', detail: '步骤完成落 ✓、失败落 ✗、运行中 …，全完成头部加 ✓，把不确定的等待变成可预期进度。', landing: 'ChatBot ThinkingStrip · 案例时间轴工具块可映射' },
  { id: 'v1-markdown-map', version: 'v1', date: '2026-12-04', category: 'render', title: 'Markdown 组件映射稳定引用', commit: 'YHAAO-30374', source: 'src/components/ChatBot/AnswerWidget.jsx', detail: '映射固定在模块级，流式打字只做 props 级更新，表格/图片子树不整体重挂。', landing: 'MarkdownText.jsx（两案例共用）· ChatBot AnswerWidget' },
  { id: 'v1-autoscroll', version: 'v1', date: '2026-12-04', category: 'render', title: '滚动高度差值补偿', commit: 'YHAAO-30374', source: 'src/components/ChatBot/useAutoScroll.js', detail: '按高度差值平移 scrollTop，软键盘弹出/收起内容锚点保持原位，上翻不拽回。', landing: '两个案例 ChatPanel · ChatBot 对话区' },
  { id: 'v1-feedback-reason', version: 'v1', date: '2026-12-04', category: 'agui', title: '点踩原因选项', commit: '近期提交', source: 'src/components/ChatBot/Message.jsx', detail: '点踩后展开预设原因（不准确/没解决/不完整/其它）随 comments 一并上报。', landing: 'ChatBot 消息工具条' },
  { id: 'v1-agent-nav-mark', version: 'v1', date: '2026-12-04', category: 'agui', title: 'Agent 跳页标记', commit: 'YHAAO-30262', source: 'src/pages/Agent/lib/sessionPersistence.js', detail: 'navigate 动作记标记、消费即清，回到 Agent 页不再空白。', landing: 'Agent 控制台 /agent' },
  { id: 'v1-remount-restore', version: 'v1', date: '2026-12-04', category: 'agui', title: '重挂上下文恢复', commit: 'YHAAO-30262', source: 'src/pages/Agent/UniversalPageAgent.jsx', detail: 'sessionStorage 落盘 history/mode/input，无后端会话的纯前端 Agent 重挂后恢复。', landing: 'Agent 控制台 /agent' },
  { id: 'v1-i18n-keys', version: 'v1', date: '2026-12-04', category: 'render', title: '首批 i18n 键（10 语种全量）', commit: '—', source: 'src/i18n/locales/*/chatbot.json、agent.json', detail: '首批能力配套的多语种键；本批更新遵循项目约定不再新增 i18n 键。', landing: '10 语种键结构对齐' },
]

/** v1 + v2 全部功能项（供 /chatbot 功能清单统一展示与搜索） */
export const ALL_FEATURE_ITEMS = [
  ...V1_ITEMS,
  ...UPDATE_ITEMS.map((item) => ({ ...item, version: 'v2' })),
]

/**
 * 按关键词与版本过滤功能清单（纯函数，搜索在标题/说明/落点/来源/提交/版本/日期上做小写包含）。
 * @param {string} query 搜索词
 * @param {string} version 'all' | 'v1' | 'v2'
 * @returns {Array} 命中的功能项（保持声明顺序）
 */
export function searchFeatures(query, version = 'all') {
  const q = String(query || '').trim().toLowerCase()
  return ALL_FEATURE_ITEMS.filter((item) => {
    if (version !== 'all' && item.version !== version) return false
    if (!q) return true
    return [item.title, item.detail, item.landing, item.source, item.commit, item.version, item.date]
      .some((v) => String(v || '').toLowerCase().includes(q))
  })
}

/** 按分类分组（保持声明顺序），供演示页分栏渲染 */
export function groupUpdates() {
  const groups = {}
  UPDATE_ITEMS.forEach((item) => {
    ;(groups[item.category] ||= []).push(item)
  })
  return groups
}
