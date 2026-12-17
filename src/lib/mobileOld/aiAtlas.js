/**
 * aiAtlas.js · mobile-old AI 能力全景（唯一真源）
 * ===============================================================
 * 与 updates.js 的区别：
 *   - updates.js 登记的是「最近两批移植的 28 项功能」（v1 8 + v2 20）；
 *   - 本文件登记的是 mobile-old 里 **整套 AI 助手体系** —— 8 大域、60+ 模块，
 *     按子系统展开，用于在 /chatbot 页「AI 能力全景」里完整展示。
 *
 * 每个能力点的来源（source）都是 mobile-old 真实模块路径，说明（detail）取自
 * 模块头部注释与测试套件断言，不臆造。landing 标该项在本项目的对应落点或展示形态：
 *   - 已移植：算法/组件已落在本项目（如 text.js / ChatBot / InputEnhancements）；
 *   - 全景展示：以说明 + 流程还原呈现，业务耦合部分不搬（本项目无对应业务页）。
 *
 * 文案中文直给，不新增 i18n 键。纯数据模块，无模块级可变状态。
 */

/** 8 大能力域（顺序即展示顺序） */
export const AI_DOMAINS = [
  { id: 'stream', label: '流式传输与协议', color: 'blue', icon: 'Thunderbolt', desc: 'SSE 分块解析、流拼接、超时中断、WAF 识别——保证字流不断、不丢、不错判。' },
  { id: 'turn', label: '轮次契约与收尾', color: 'purple', icon: 'Branches', desc: '本轮做到什么才算完成的唯一判定：打断、转交、静默、补卡、停止抢占。' },
  { id: 'session', label: '会话与记忆', color: 'cyan', icon: 'History', desc: '双腿时间线、自动恢复、摘要与重挂，跨轮记忆与账号级昵称。' },
  { id: 'tools', label: '工具集（14 件）', color: 'green', icon: 'Tool', desc: '助手可调用的确定性工具：查数、导航、填表、附件、能力清单。' },
  { id: 'guard', label: '权限与路由门禁', color: 'gold', icon: 'SafetyCertificate', desc: '无权限模块拦截、路由访问声明、提交闸门、明细护栏——能做什么、不能做什么。' },
  { id: 'rich', label: '引用与富交互块', color: 'magenta', icon: 'Appstore', desc: '引用角标、步骤流、资产卡、图表、表格、分享转图——答案不只是纯文本。' },
  { id: 'host', label: '宿主桥接与嵌入', color: 'volcano', icon: 'Link', desc: 'postMessage 协议、嵌入态本地路由、页面 Agent 无头接入与视口适配。' },
  { id: 'quota', label: '额度与体验', color: 'geekblue', icon: 'Dashboard', desc: '额度跨门槛一次提醒、表单草稿隔离、长按说话、调试与环境开关。' },
]

/** 全景能力点：每项归属一个域 */
export const AI_CAPABILITIES = [
  // ── 1. 流式传输与协议 ──────────────────────────────
  { id: 'stream-sse-split', domain: 'stream', title: 'SSE 跨分块解析', detail: 'event 与 data 被网络切成两个 chunk 也不丢类型；一个事件的多行 data 按 SSE 规范以 \\n 相连（实测一帧 content 被拆 10 行）。', source: 'src/ai-assistant/apm-stream.js', landing: 'chat.completion 帧解析口径（全景展示）' },
  { id: 'stream-plain-text', domain: 'stream', title: '纯文本帧不误 JSON 解析', detail: 'agent / tool_call / content 的 data 本来就是纯文本，不能无脑 JSON.parse；contentAccumulator 只对 JSON 帧取 text，整段重复不重打。', source: 'src/ai-assistant/apm-stream.js', landing: '流式文本累积（全景展示 + text.js 说明）' },
  { id: 'stream-shim', domain: 'stream', title: 'SSE 拼回 completion 垫片', detail: '把流式响应拼回 chat.completion 形状：arguments 完整、finish_reason 与 usage 都在；请求体改流式并带 include_usage。', source: 'src/ai-assistant/sse-shim.js', landing: '流式协议说明（/chatbot 协议卡 + 文档）' },
  { id: 'stream-progress', domain: 'stream', title: 'next_goal 边收边回调', detail: 'next_goal 前缀边收边回调且不重复；partialNextGoal 只取可见前缀，遇到转义就停。', source: 'src/ai-assistant/stream-progress.js', landing: '思考步骤进度反馈（UpgradeTab ThinkingStrip）' },
  { id: 'stream-timeout', domain: 'stream', title: '超时与用户中断分流', detail: '超时抛 AbortError 并落超时标记、库不重试；用户中断透传 AbortError 且不落标记；已中断 signal 立刻结束。', source: 'src/ai-assistant/fetch-timeout.js', landing: '停止/抢占演示（AguiDemos 可中止轮）' },
  { id: 'stream-waf', domain: 'stream', title: 'WAF 403 与登录失效区分', detail: 'WAF 拦截返回的 403 HTML 不当成登录失效，普通 403 才按失效处理，避免误清会话。', source: 'src/ai-assistant/waf-block.js', landing: '异常帧识别口径（全景展示）' },

  // ── 2. 轮次契约与收尾 ──────────────────────────────
  { id: 'turn-contract', domain: 'turn', title: '本轮契约五段判定', detail: '顺序固定：被打断→stopped；转交拿到正文→silent；零工具+承诺句→代码兜底转交；只做菜单工具→silent；其余→reply，写表单未画卡时补确认卡。', source: 'src/ai-assistant/turn-contract.js', landing: '轮次控制演示（AguiDemos TurnContractDemo）' },
  { id: 'turn-early', domain: 'turn', title: '早停标记与静默收尾', detail: 'isEarlyOutput 两种标记都认；finishWith / finishSilently 带标记；开关关掉时原样返回 fallback，问候语不刷新的根因回归。', source: 'src/ai-assistant/early-finish.js', landing: '空正文轮演示（AguiDemos 等待态切换）' },
  { id: 'turn-hint', domain: 'turn', title: '设备选中轮次提示', detail: '一次性取过即清；带 assetId、禁止再搜、按上文意图分流到各工具；无科室时提示先补。', source: 'src/ai-assistant/turn-hint.js', landing: 'turn-contract 工具分流（全景展示）' },
  { id: 'turn-agent-return', domain: 'turn', title: 'Agent 跳页标记消费', detail: 'execute 期间跳设备编辑页记标记、消费即清、reset 后不残留；静默跳转与同路径 replace 不冒充。', source: 'src/ai-assistant/agent-return.js', landing: 'Agent 跳页标记（v1 已落地 /agent）' },
  { id: 'turn-steps', domain: 'turn', title: '步骤流中文与状态标记', detail: '工具名一律翻中文不摊内部标识；executing/executed 落成一行文案+成功失败，11 步填报不再闪 11 次；ask_user 步骤答复后可移除。', source: 'src/ai-assistant/agent-steps.js', landing: 'ThinkingStrip ✓/✗（v1 已落地）' },
  { id: 'turn-submit-gate', domain: 'turn', title: '提交闸门（代填不代交）', detail: '表单按钮打 data-page-agent-ignore 从可交互树剪掉；递交只走 request_submit 出确认卡，卡上值从 DOM 现读；用户点头后由代码点真按钮。', source: 'src/ai-assistant/submit-gate.js', landing: '表单填充演示（AguiDemos + InputEnhancements 意图判定）' },
  { id: 'turn-follow', domain: 'turn', title: '关注意图判定', detail: '提交闸门 decideByText 只认明确点头/摇头、长句不猜、纯标点等于空；关注卡文字走同一条按钮路径。', source: 'src/ai-assistant/follow-resolvers.js', landing: 'text.js · decideFollowByText()（算法已移植）' },

  // ── 3. 会话与记忆 ──────────────────────────────────
  { id: 'session-dual', domain: 'session', title: '双腿时间线合成', detail: 'rounds（generation 轮）与 blocks（user-agent 交互块）各带 __seq，恢复时按同一套 seq 交错重排，避免刷新后只剩一半。', source: 'src/ai-assistant/session-store.js', landing: '全新对话演示（AguiDemos state vs messageData）' },
  { id: 'session-autorestore', domain: 'session', title: '自动恢复抑制', detail: '新建对话后抑制生效；清空时间线的 setRounds([]) 不解除抑制，真写出第一行才解除；点开历史会话后解除。', source: 'src/ai-assistant/session-store.js', landing: 'v1 重挂上下文恢复（Agent 控制台）' },
  { id: 'session-digest', domain: 'session', title: '跨轮摘要与预算截断', detail: 'recentTurnsDigest 两条腿按 seq 归并、问答与卡片都在；选中过的设备写进记录；excludeText 去本轮原话；预算截断不返空、按时间正序。', source: 'src/ai-assistant/session-store.js', landing: '会话时间线演示（AguiDemos 带用量轮次）' },
  { id: 'session-remount', domain: 'session', title: '重挂与换人隔离', detail: '冷启动读盘后新写的块下次 load 要有；内存优先不拿旧盘盖回；重挂时换人整份丢掉，不借这一路漏给下一个人。', source: 'src/ai-assistant/session-store.js', landing: 'v1 重挂恢复（Agent 控制台）' },
  { id: 'session-restore', domain: 'session', title: '服务端时间线恢复', detail: 'references 随 payload 一起恢复；sanitizeBlocks 等待回答不落历史、空块成 hidden 墓碑；步骤块整体不进历史。', source: 'src/ai-assistant/session-store.js', landing: '引用角标恢复演示（AguiDemos 来源面板）' },
  { id: 'session-memory', domain: 'session', title: '账号级记忆', detail: 'remember-nickname 写入/清除称呼；memory-api 提供跨会话记忆接口；user-agent 聚合用户上下文。', source: 'src/ai-assistant/tools/remember-nickname.js', landing: '嵌入本地路由称呼（全景展示）' },
  { id: 'session-context', domain: 'session', title: '上下文采集与追踪', detail: 'context-api / context-trace 采集当前页面、设备、表单等上下文并留痕，供工具与生成腿取用。', source: 'src/ai-assistant/context-api.js', landing: '工具面收敛演示（AguiDemos embed/mobile 清单）' },

  // ── 4. 工具集 ──────────────────────────────────────
  { id: 'tool-user-context', domain: 'tools', title: 'getUserContext 用户上下文', detail: '把当前用户、科室、权限等上下文作为工具返回给模型。', source: 'src/ai-assistant/tools/user-context.js', landing: '工具集清单（全景展示）' },
  { id: 'tool-search-assets', domain: 'tools', title: 'search_assets 资产搜索', detail: '按关键词搜设备资产；待处理设备提示词点名走此工具、不抢页面。', source: 'src/ai-assistant/tools/search-assets.js', landing: 'pending-device 提示（全景展示）' },
  { id: 'tool-ask-device', domain: 'tools', title: 'ask_device 问设备', detail: '选中设备后按上文意图分流到各设备工具，带 assetId 不再重复搜索。', source: 'src/ai-assistant/tools/ask-device.js', landing: '设备选中分流（全景展示）' },
  { id: 'tool-asset-detail', domain: 'tools', title: 'get_asset_detail 资产详情', detail: '取设备明细；带条件/排序/明细的工单查询有护栏，不走摘要卡。', source: 'src/ai-assistant/tools/asset-detail.js', landing: '明细护栏（全景展示）' },
  { id: 'tool-current-page', domain: 'tools', title: 'get_current_page 当前页面', detail: '把宿主当前页面信息作为工具返回，供导航与页面级问答使用。', source: 'src/ai-assistant/tools/current-page.js', landing: '工具面收敛（AguiDemos）' },
  { id: 'tool-capabilities', domain: 'tools', title: 'list_capabilities 能力清单', detail: '三层展开：L1 分组名（约 29 组）→ L2 组内条目 → L3 跳转坐标；数据源与首页「我的应用」同源，不漂移。', source: 'src/ai-assistant/tools/list-capabilities.js', landing: '能力清单三层（全景展示）' },
  { id: 'tool-entry-cards', domain: 'tools', title: 'open_page / card_summary 入口卡', detail: '导航到页面或返回摘要卡；「要数据不是在要页面」时由明细护栏拦下。', source: 'src/ai-assistant/tools/entry-cards.js', landing: '明细护栏演示（全景展示）' },
  { id: 'tool-menu', domain: 'tools', title: 'list_menu / open_menu_item 菜单', detail: '页面形态唯一的导航工具 open_menu_item，把发送结果写在步骤行；菜单未下发时本地说明。', source: 'src/ai-assistant/tools/open-menu-item.js', landing: '工具面收敛（AguiDemos）' },
  { id: 'tool-repair', domain: 'tools', title: 'start_repair 报修草稿', detail: '代填报修表单；故障词不编造、占位提示；无科室时先提示补科室。', source: 'src/ai-assistant/tools/repair-draft.js', landing: '表单填充演示（AguiDemos）' },
  { id: 'tool-form', domain: 'tools', title: 'input_text / select_option 填表', detail: '覆盖库内建 input_text，选择下拉选项；三类写表单工具计入「写过表单」判定。', source: 'src/ai-assistant/tools/input-text.js', landing: 'InputEnhancements 意图提示 + 表单演示' },
  { id: 'tool-submit', domain: 'tools', title: 'request_submit 请求提交', detail: '不提交，只把将递交的值渲染成确认卡等用户点头；点头后由代码点真按钮。', source: 'src/ai-assistant/tools/request-submit.js', landing: '提交闸门演示（AguiDemos）' },
  { id: 'tool-attachments', domain: 'tools', title: 'insert_attachments 会话附件', detail: '把附件（含视频/图片）插入会话；附件归属按账号隔离，换账号不带走。', source: 'src/ai-assistant/tools/session-attachments.js', landing: 'InputEnhancements 附件选择（图片/视频）' },
  { id: 'tool-detail-ask', domain: 'tools', title: 'detail_ask 明细护栏', detail: '带条件/排序/明细的查询不走摘要卡；要数据不导航；动作表单页不受护栏约束；导出类转交 APM 助手。', source: 'src/ai-assistant/tools/detail-ask.js', landing: '明细护栏演示（全景展示）' },
  { id: 'tool-remember', domain: 'tools', title: 'remember_nickname 记称呼', detail: '本地写入/清除称呼，不交给生成腿；灰度开关关掉时整体回退。', source: 'src/ai-assistant/tools/remember-nickname.js', landing: '嵌入本地路由称呼（全景展示）' },

  // ── 5. 权限与路由门禁 ──────────────────────────────
  { id: 'guard-permission', domain: 'guard', title: '无权限模块拦截', detail: '按下划线/连字符/括号切词，太短不参与；点的模块没权限+有导航动词才命中；口语别名也能命中；在问怎么用则不拦。', source: 'src/ai-assistant/no-permission-guard.js', landing: '工具面按宿主收敛（AguiDemos）' },
  { id: 'guard-route-access', domain: 'guard', title: '路由访问声明', detail: '每个注册路由都要有访问声明，漏声明静默拒绝；未知 target 拒绝并列出可用项；public 路由恒放行。', source: 'src/ai-assistant/route-access.js', landing: '路由门禁（全景展示）' },
  { id: 'guard-route-registry', domain: 'guard', title: '路由表与描述折叠', detail: '每个 target key 恰好出现一次；同组多条折叠成一行、全角竖线分隔；描述字面都在表里，盘点子页面全登记。', source: 'src/ai-assistant/route-registry.js', landing: '能力清单 L3 坐标（全景展示）' },
  { id: 'guard-dirty-form', domain: 'guard', title: '脏表单观察', detail: '未提交表单打标记后给出观察，清除后为空；与提交闸门共用 form-inbox 记账。', source: 'src/ai-assistant/form-inbox.js', landing: '表单填充状态（AguiDemos）' },
  { id: 'guard-form-owner', domain: 'guard', title: '表单草稿账号隔离', detail: '同一账号草稿与附件都进预填负载；换账号一律不带走；设备对不上不带故障描述但附件仍可用。', source: 'src/ai-assistant/form-inbox.js', landing: '附件归属隔离（InputEnhancements 说明）' },
  { id: 'guard-list-filter', domain: 'guard', title: '列表筛选检查', detail: '对列表类回答做筛选条件核对，避免把筛选态当成全量。', source: 'src/ai-assistant/list-filter-check.js', landing: '明细护栏（全景展示）' },
  { id: 'guard-pending', domain: 'guard', title: '待处理设备一次性提示', detail: '一次性取过即不再生效；用户自己用了框可清；提示词点名走 search_assets、不抢页面。', source: 'src/ai-assistant/pending-device.js', landing: '推荐问/引导卡（全景展示）' },

  // ── 6. 引用与富交互块 ──────────────────────────────
  { id: 'rich-citations', domain: 'rich', title: '引用角标标注', detail: '命中段落末尾追加角标；代码块和表格不挂；一个答案最多 3 个；角标沿用 references 原始 ref 序号。', source: 'src/containers/chatbot/common/citations.js', landing: '引用角标演示（AguiDemos 角标+来源面板）' },
  { id: 'rich-citation-index', domain: 'rich', title: '引用索引编号', detail: '同一文档多个片段各占一个编号；无关键词片段仍占编号；编号沿用 ref 序号。', source: 'src/containers/chatbot/common/citations.js', landing: '引用来源面板（AguiDemos）' },
  { id: 'rich-components', domain: 'rich', title: '富交互块渲染', detail: 'ComponentsWidget / InteractionPanel 把结构化块渲染成卡片；块由代码持有、LLM 不产结构。', source: 'src/containers/chatbot/common/ComponentsWidget.js', landing: 'MarkdownText 块渲染 + 演示卡' },
  { id: 'rich-thinking', domain: 'rich', title: '思考步骤条', detail: 'ThinkingStrip 把步骤落成 ✓/✗/… 的可预期进度，全完成头部加 ✓。', source: 'src/containers/chatbot/common/ThinkingStrip.js', landing: 'v1 ThinkingStrip（已落地）' },
  { id: 'rich-tables', domain: 'rich', title: '资产/工单/临时表格', detail: 'AssetList、WorkOrderTable、TempTable 渲染结构化数据；表格粘连修复保证历史回复不重挂。', source: 'src/containers/chatbot/common/table/WorkOrderTable.js', landing: '表格粘连修复（RenderDemos + text.js）' },
  { id: 'rich-chart', domain: 'rich', title: '答案内嵌图表', detail: 'LineChart（echart）在答案里画趋势图，作为富块的一种。', source: 'src/containers/chatbot/common/echart/LineChart.js', landing: '富块清单（全景展示）' },
  { id: 'rich-share', domain: 'rich', title: '分享转图', detail: 'shareDom2Img 把对话/卡片渲染成图片供分享；drawer open/share 走 embed 协议。', source: 'src/containers/chatbot/common/shareDom2Img.js', landing: '分享形态（全景展示）' },
  { id: 'rich-evidence', domain: 'rich', title: '证据录制', detail: 'useEvidenceRecorder 记录回答依据的操作证据，供溯源与复盘。', source: 'src/containers/chatbot/assistant/useEvidenceRecorder.js', landing: '引用溯源（全景展示）' },

  // ── 7. 宿主桥接与嵌入 ──────────────────────────────
  { id: 'host-bridge', domain: 'host', title: 'postMessage 嵌入协议', detail: '信封 { ns: apm-chatbot, v: 1, type, payload }；子→父 ready/open/share/close，父→子 hello/context/close/ack；open 的 ack 上限 1.5s。', source: 'src/ai-assistant/host/embed-bridge.js', landing: '工具面收敛演示（AguiDemos embed）' },
  { id: 'host-menu-cache', domain: 'host', title: '菜单按会话缓存', detail: '父应用只在 ready 后下发一次菜单；iframe 刷新/路由重载后按 sessionStorage 缓存恢复，不回空菜单。', source: 'src/ai-assistant/host/embed-bridge.js', landing: '嵌入态菜单（全景展示）' },
  { id: 'host-router', domain: 'host', title: '嵌入态本地路由', detail: '问候/道谢/告别整句本地答不调模型；称呼本地写入清除；身份问句本地读用户信息；拿不准宁可多走一次 page-agent。', source: 'src/ai-assistant/embedded-router.js', landing: '文字意图判定（InputEnhancements）' },
  { id: 'host-page-agent', domain: 'host', title: '页面 Agent 无头接入', detail: '懒加载避免常驻体积；PageAgentCore 无头不画 Panel；LLM 走服务端代理不落真实 Key；禁用 execute_javascript 防硬跳。', source: 'src/ai-assistant/page-agent.js', landing: 'Agent 控制台 /agent（v1 已落地）' },
  { id: 'host-navigate', domain: 'host', title: '统一 navigate 跳转', detail: '跳转统一走 navigate 自定义工具 → host.navigate；独立宿主 history.push，嵌入宿主交给父应用；同路径 replace 不冒充。', source: 'src/ai-assistant/host/index.js', landing: 'Agent 跳页标记（v1）' },
  { id: 'host-viewport', domain: 'host', title: '抽屉视口适配', detail: 'use-visual-viewport 跟踪可视视口，软键盘弹出/收起时配合滚动差值补偿保持锚点。', source: 'src/containers/chatbot/assistant/use-visual-viewport.js', landing: '滚动高度差值补偿（v1 已落地）' },
  { id: 'host-mobile', domain: 'host', title: '移动/嵌入宿主适配', detail: 'mobile-host 与 embed-host 两套宿主适配，按运行环境取对应 navigate / 上下文能力。', source: 'src/ai-assistant/host/mobile-host.js', landing: '工具面按宿主收敛（AguiDemos）' },

  // ── 8. 额度与体验 ──────────────────────────────────
  { id: 'quota-threshold', domain: 'quota', title: '额度跨门槛一次提醒', detail: '只从 > 门槛跌到 ≤ 门槛那一刻提醒；门槛后台下发绝对值、缺省 10；回升后再跌算新的一次；打开抽屉/恢复历史/新建只刷新不弹。', source: 'src/ai-assistant/quota-notice.js', landing: '额度弹框演示（AguiDemos 2003→弹框→补拉）' },
  { id: 'quota-intercept', domain: 'quota', title: '余额不足拦截', detail: '余额不够被拦下的提醒在每次用户提交时单独检查，与跨门槛提醒共用底部弹框 UI。', source: 'src/ai-assistant/use-quota.js', landing: '额度弹框演示（AguiDemos）' },
  { id: 'quota-hold', domain: 'quota', title: '长按说话手势', detail: 'isHoldToTalkPointer 只认 touch/pen；延迟按平台取阈值（Windows 更高）；无触屏桌面退出长按模式。', source: 'src/ai-assistant/hold-to-talk-gesture.js', landing: '输入栏增强（全景展示）' },
  { id: 'quota-audio', domain: 'quota', title: '语音附件', detail: 'AudioAttachment 承载语音附件，与图片/视频附件同池管理。', source: 'src/containers/chatbot/assistant/AudioAttachment.js', landing: '附件选择（InputEnhancements 图片/视频）' },
  { id: 'quota-debug', domain: 'quota', title: '调试与环境开关', detail: 'agent-debug 控制调试日志；ws-env 判定本地/开发/预发环境，决定本地路由与代理是否启用。', source: 'src/ai-assistant/agent-debug.js', landing: '灰度开关（全景展示）' },
  { id: 'quota-timeout-flag', domain: 'quota', title: '超时标记回落', detail: 'fetch-timeout 落下的超时标记供额度/网络体验统计，与用户主动中断区分开。', source: 'src/ai-assistant/fetch-timeout.js', landing: '停止/抢占演示（AguiDemos）' },
]

/** 域 id → 域对象 */
export const AI_DOMAIN_MAP = Object.fromEntries(AI_DOMAINS.map((d) => [d.id, d]))

/** 按域分组（保持 AI_DOMAINS 顺序，域内保持声明顺序） */
export function groupByDomain() {
  return AI_DOMAINS.map((domain) => ({
    ...domain,
    items: AI_CAPABILITIES.filter((c) => c.domain === domain.id),
  }))
}

/**
 * 搜索全景能力（纯函数，标题/说明/来源/落点上做小写包含）。
 * @param {string} query 搜索词
 * @param {string} domainId 'all' 或域 id
 * @returns {Array} 命中的能力点
 */
export function searchAiCapabilities(query, domainId = 'all') {
  const q = String(query || '').trim().toLowerCase()
  return AI_CAPABILITIES.filter((item) => {
    if (domainId !== 'all' && item.domain !== domainId) return false
    if (!q) return true
    return [item.title, item.detail, item.source, item.landing, AI_DOMAIN_MAP[item.domain]?.label]
      .some((v) => String(v || '').toLowerCase().includes(q))
  })
}
