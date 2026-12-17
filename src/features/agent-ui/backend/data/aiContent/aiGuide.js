/**
 * 后端学习注意点（未编号）：文档清单也是配置
 * 现象：/ai-guide 的文档 key、分组、名称键、章节标签键，以前写在页面里。
 * 为什么：新增一份归档文档不该改页面代码；分组顺序、URL 定位键都是内容配置。
 * 判断标准：页面只拿清单去渲染；正文按 path 从静态资源层取，链接与元信息一律来自接口。
 * 真项目等价物：文档中心 CMS 的目录树 + 静态站点资源。
 */

/**
 * backend/data/aiContent/aiGuide.js · AI 文档中心目录（元数据）
 * ===============================================================
 * 本地归档文档的正文由前端静态资源层按 path 读取（?raw，构建期内联），
 * 乐享知识库文档的正文随本目录下发。页面不维护任何清单数组。
 *
 * 12/16 按「AI 归 AI、项目归项目」重排分组，顺序即页面 tab 顺序：
 *   general（通识）→ agent（协议）→ prod-updates（生产项目更新，含原生产实战）
 *   → lexiang（乐享镜像）→ project（项目工程文档）→ report（测试报告）
 * 每条文档 key 保持不变 —— 侧边栏 / 工作台 / 登录深链 ?doc=<key> 继续有效。
 */
import { LEXIANG_DOCS } from './lexiang.js'
import { DOC_TIME_META } from './docTimeMeta.js'

/** FRONTEND-AI-GUIDE 的章节标签键，按 md 二级标题顺序 */
const GUIDE_SECTION_LABEL_KEYS = [
  'aiGuide.secIntro',
  'aiGuide.secHowTo',
  'aiGuide.secMap',
  'aiGuide.secLearn',
  'aiGuide.secUse',
  'aiGuide.secPick',
  'aiGuide.secProto',
  'aiGuide.secAnti',
  'aiGuide.secIndex',
  'aiGuide.secMaintain',
]

/**
 * 目录排序器：**升级类 / 新加入的条目一律排最前**。
 *
 * 【为什么要有机制，而不是手工挪位置】
 * 手工挪一次管一次：下次新增文档又会被追加到数组末尾，于是
 * 「明明是最新升级说明的那份文档，却排在目录最后」——这就是历史上
 * 协议升级说明（AG-UI 1.0 / A2UI 1.0）的真实处境。
 * 改成数据驱动后，新增文档只要标一个 fresh 字段，位置由排序器决定，
 * 人不用记、也忘不掉。
 *
 * 【排序规则】
 *   1. 带 fresh 的排在前面（升级类与新加入同级，按声明顺序）；
 *   2. **稳定排序**：同组内其余条目的相对顺序完全不变 ——
 *      所以历次手工调好的既有顺序不会被冲掉。
 *
 * 【fresh 取值】
 *   'upgraded' —— 升级类（既有文档被升级到新协议/新口径）
 *   'new'       —— 新加入（本次新增的文档）
 *   两种都排最前；渲染层据此挂角标，让用户一眼看出哪几份是新的。
 *
 * @param {Array<object>} docs 同组文档条目
 * @returns {Array<object>} 排好序的新数组（不改原数组）
 */
function sortFreshFirst(docs) {
  const list = Array.isArray(docs) ? docs : []
  const fresh = list.filter((d) => d && d.fresh)
  const rest = list.filter((d) => !d || !d.fresh)
  return [...fresh, ...rest]
}

/**
 * ① 通用 AI 文档：与具体协议、具体项目无关的 AI 通识。
 * 收指南 / 知识点 / 易错点 / 分诊 / 六范式；全功能说明、知识库问答等
 * 项目实践内容已归到 PROJECT_DOCS，不再混在通识组。
 */
export const GENERAL_DOCS = Object.freeze(sortFreshFirst([
  { key: 'guide', nameKey: 'aiGuide.docNameGuide', path: 'docs/FRONTEND-AI-GUIDE.md', sectionLabelKeys: GUIDE_SECTION_LABEL_KEYS },
  { key: 'knowledge', nameKey: 'aiGuide.docNameKnowledge', path: 'docs/AI-KNOWLEDGE-BASE.md' },
  { key: 'pitfalls', nameKey: 'aiGuide.docNamePitfalls', path: 'docs/AI-PITFALLS.md' },
  { key: 'triage', nameKey: 'aiGuide.docNameTriage', path: 'docs/AI-FAQ-TRIAGE.md' },
  { key: 'ai-frontend-patterns', name: '🧩 前端 AI 六范式全景对照', path: 'docs/AI-FRONTEND-PATTERNS-FULL-COMPARE.md' },
]))

/**
 * ② 生产项目更新（12/16 由原「生产实战」+「生产项目更新」两组合并）：
 *    **真实生产项目的逐行取证 + 近期更新清单**（不是本项目的自造演示）。
 * 两组合并的理由：它们讲的是同一件事——「别人家生产环境怎么跑」，拆成两个 tab
 * 只会让读者来回切换。现在 8 份文档共用「生产项目更新」一条 tabbar：
 *   apm-agent master / agui 分支解析、双分支对照、mobile-old AG-UI 全链路（逐行取证）
 *   大屏看板 / 设备资产 BI 的完整解析与近期更新清单
 * 每条 key 保持不变 —— 侧边栏 / 工作台 / 深链 ?doc=<key> 继续有效。
 * 排序：升级类 / 新加入（带 fresh:'new'）排最前，更新清单排后（sortFreshFirst 保证）。
 */
export const PROD_UPDATE_DOCS = Object.freeze(sortFreshFirst([
  { key: 'agentuimobileoldfullchain', name: '🔗 mobile-old 的 AG-UI 全链路（逐步骤真实代码）', path: 'docs/AGUI-MOBILE-OLD-FULLCHAIN.md', fresh: 'new' },
  { key: 'apm-agent-master-branch', name: '🧭 apm-agent master 分支解析（功能作用与使用方式）', path: 'docs/APM-AGENT-MASTER-BRANCH.md', fresh: 'new' },
  { key: 'apm-agent-agui-branch', name: '🧪 apm-agent agui 分支解析（功能作用与使用方式）', path: 'docs/APM-AGENT-AGUI-BRANCH.md', fresh: 'new' },
  { key: 'apm-agent-branches-compare', name: '⚖️ apm-agent 双分支对照（agui vs master）', path: 'docs/APM-AGENT-BRANCHES-COMPARE.md', fresh: 'new' },
  { key: 'prod-analysis-dashboard', name: '📊 大屏看板桌面端 · 完整解析', path: 'docs/PROD-ANALYSIS-DASHBOARD-DESKTOP.md', fresh: 'new' },
  { key: 'prod-analysis-bi', name: '📊 设备资产 BI 前端 · 完整解析', path: 'docs/PROD-ANALYSIS-BI-FRONTEND.md', fresh: 'new' },
  { key: 'prod-update-dashboard', name: '🔄 大屏看板桌面端 · 近期更新清单', path: 'docs/PROD-UPDATE-DASHBOARD-DESKTOP.md' },
  { key: 'prod-update-bi', name: '🔄 设备资产 BI 前端 · 近期更新清单', path: 'docs/PROD-UPDATE-BI-FRONTEND.md' },
]))

/**
 * ③ AG-UI / A2UI 专属文档：与「AI Agent 实验场」菜单配套。
 * A2UI 前端数据处理原在通用组，12/14 归位到协议组。
 * aiworkspace / crawlerguard 是项目实践手册，已归到 PROJECT_DOCS。
 */
export const AGENT_DOCS = Object.freeze(sortFreshFirst([
  /* 升级类与新加入的排最前（fresh 字段驱动，见 sortFreshFirst） */
  { key: 'agentuiprotocol10', name: '🧭 协议升级说明（AG-UI 1.0 / A2UI 1.0 官方口径核对）', path: 'docs/AG-UI-A2UI-PROTOCOL-1.0.md', fresh: 'upgraded' },
  { key: 'agentuithreelists', name: '📋 三张清单速查（13 / 31 / 20）', path: 'docs/AGUI-A2UI-THREE-LISTS.md', fresh: 'upgraded' },
  { key: 'agentui', nameKey: 'aiGuide.docNameAgentUi', path: 'docs/AG-UI-A2UI-GUIDE.md' },
  { key: 'agentuicases', nameKey: 'aiGuide.docNameAgentUiCases', path: 'docs/AG-UI-A2UI-CASES.md' },
  { key: 'agentuilayers', nameKey: 'aiGuide.docNameAgentUiLayers', path: 'docs/AG-UI-A2UI-LAYERS.md' },
  { key: 'agentuilearning', nameKey: 'aiGuide.docNameAgentUiLearning', path: 'docs/AG-UI-A2UI-LEARNING.md' },
  { key: 'agentuipipeline', nameKey: 'aiGuide.docNameAgentUiPipeline', path: 'docs/A2UI-AGUI-PIPELINE.md' },
  { key: 'agentuisessioncase', nameKey: 'aiGuide.docNameAgentUiSessionCase', path: 'docs/AG-UI-A2UI-SESSION-CASE.md' },
  { key: 'agentuicompare', nameKey: 'aiGuide.docNameAgentUiCompare', path: 'docs/AGUI-A2UI-VS-LEGACY-COMPARE.md' },
  { key: 'agentuifilemap', name: '🗺️ 三页面文件地图（查找用）', path: 'docs/AGUI-A2UI-AGENTLAB-FILE-MAP.md' },
  { key: 'a2ui-frontend-data-flow', name: '🔄 A2UI 前端数据处理与渲染逻辑', path: 'docs/A2UI-FRONTEND-DATA-FLOW.md' },
]))

/**
 * ③ 项目工程文档：本项目自身的总览 / 组件 / 包 / 子应用 / 设计演讲说明，
 * 外加项目实践手册（全功能说明 / 知识库问答 / 聊天移植 / 工作台 / 防抓取）。
 * 这些原本混在通用 AI 与协议组里，12/14 统一归位到项目类。
 * 中文名直给，不新增 i18n 键；path 是相对仓库根的真实路径。
 */
export const PROJECT_DOCS = Object.freeze(sortFreshFirst([
  /* 项目实践手册 —— 从通用 AI / 协议组归位 */
  { key: 'features', name: '📘 全功能说明', path: 'docs/FEATURES.md' },
  { key: 'kb-qa-from-old-repo', name: '🏥 mobile-old 知识库问答知识点', path: 'docs/KB-QA-KNOWLEDGE-FROM-OLD-REPO.md' },
  { key: 'chatbot-features', name: '💬 聊天能力移植说明与两批更新清单（8 + 20 项）', path: 'docs/CHATBOT-FEATURES-REUSE.md' },
  { key: 'aiworkspace', name: '🧰 AI 工作台学习手册（四场景接真接口）', path: 'docs/AI-WORKSPACE.md' },
  { key: 'crawlerguard', name: '项目内容防抓取手册（含 canary 溯源）', path: 'docs/PROJECT-CRAWLER-GUARD.md' },
  /* 12/16：apm-agent 分支解析与 mobile-old 全链路已并入「生产项目更新」组，此处不再重复 */

  /* 项目总览 */
  { key: 'proj-root-readme', name: '项目总览 README', path: 'README.md' },

  /* src 组件与模块 */
  { key: 'proj-chatbot', name: 'ChatBot 组件说明', path: 'src/components/ChatBot/README.md' },
  { key: 'proj-chatbot-sharing', name: 'ChatBot 分享复用说明', path: 'src/components/ChatBot/sharing/README.md' },
  { key: 'proj-kit', name: 'Kit 组件库说明', path: 'src/components/Kit/README.md' },
  { key: 'proj-studio', name: 'Studio 工作台说明', path: 'src/components/Studio/README.md' },
  { key: 'proj-perflab', name: 'PerfLab 性能实验室说明', path: 'src/components/PerfLab/README.md' },
  { key: 'proj-pageshell', name: 'PageShell 页面壳说明', path: 'src/components/PageShell/README.md' },
  { key: 'proj-knowledgeqa', name: 'KnowledgeQA 知识问答说明', path: 'src/components/KnowledgeQA/README.md' },
  { key: 'proj-utils', name: 'Utils 工具集说明', path: 'src/components/Utils/README.md' },
  { key: 'proj-motion', name: '动效模块说明', path: 'src/motion/README.md' },
  { key: 'proj-i18n', name: '多语言模块说明', path: 'src/i18n/README.md' },
  { key: 'proj-creative', name: '创意算法模块说明', path: 'src/creative/README.md' },
  { key: 'proj-agentlab', name: 'AgentLab 页面说明', path: 'src/pages/AgentLab/README.md' },

  /* workspace 包 */
  { key: 'pkg-react-admin-shell', name: '包：react-admin-shell', path: 'packages/@myorg/react-admin-shell/README.md' },
  { key: 'pkg-react-core-hooks', name: '包：react-core-hooks', path: 'packages/@myorg/react-core-hooks/README.md' },
  { key: 'pkg-react-media-tools', name: '包：react-media-tools', path: 'packages/@myorg/react-media-tools/README.md' },
  { key: 'pkg-react-styles-reset', name: '包：react-styles-reset', path: 'packages/@myorg/react-styles-reset/README.md' },
  { key: 'pkg-react-svg-charts', name: '包：react-svg-charts', path: 'packages/@myorg/react-svg-charts/README.md' },
  { key: 'pkg-react-ui-basic', name: '包：react-ui-basic', path: 'packages/@myorg/react-ui-basic/README.md' },
  { key: 'pkg-vue-admin-shell', name: '包：vue-admin-shell', path: 'packages/@myorg/vue-admin-shell/README.md' },
  { key: 'pkg-vue-core-composables', name: '包：vue-core-composables', path: 'packages/@myorg/vue-core-composables/README.md' },
  { key: 'pkg-vue-media-tools', name: '包：vue-media-tools', path: 'packages/@myorg/vue-media-tools/README.md' },
  { key: 'pkg-vue-styles-reset', name: '包：vue-styles-reset', path: 'packages/@myorg/vue-styles-reset/README.md' },
  { key: 'pkg-vue-svg-charts', name: '包：vue-svg-charts', path: 'packages/@myorg/vue-svg-charts/README.md' },
  { key: 'pkg-vue-ui-basic', name: '包：vue-ui-basic', path: 'packages/@myorg/vue-ui-basic/README.md' },

  /* 子应用与设计 / 演讲文档 */
  { key: 'proj-vue-app', name: 'Vue 子应用说明', path: 'micro-apps/vue-app/README.md' },
  { key: 'proj-angular-app', name: 'Angular 子应用说明', path: 'micro-apps/angular-app/README.md' },
  { key: 'proj-design-system', name: '设计系统工作台说明', path: 'design-system-workbench/DESIGN-SYSTEM.md' },
  { key: 'proj-agent-ui-talk', name: 'Agent UI 演讲稿设计说明', path: 'pptx/agent-ui-talk/DESIGN.md' },
]))

/**
 * ⑤ 测试报告：原本混在项目文档组末尾，12/14 独立成组。
 * 中文名直给，不新增 i18n 键。
 */
export const REPORT_DOCS = Object.freeze(sortFreshFirst([
  { key: 'report-page-list', name: '测试报告：页面功能清单', path: 'tests/test-reports/页面功能清单.md' },
  { key: 'report-test-data', name: '测试报告：测试数据清单', path: 'tests/test-reports/测试数据清单.md' },
  { key: 'report-result', name: '测试报告：实测结果', path: 'tests/test-reports/实测结果.md' },
  { key: 'report-cases', name: '测试报告：测试方案与用例', path: 'tests/test-reports/测试方案与用例.md' },
]))

/**
 * 一级分组：AI 类在前（general / agent / prod-updates / lexiang），项目类在后（project / report）。
 * 分组顺序即页面 tab 顺序；前两组标签走 i18n，其余中文直给（不新增 i18n 键）。
 *
 * 12/16 合并：原 production（生产实战）组并入 prod-updates（生产项目更新）——
 * 两者都是「别人家生产环境怎么跑」，合成一条 tabbar 后 apm-agent 分支解析 /
 * mobile-old 全链路与两项目完整解析、更新清单同屏可切，不再来回跳组。
 * 12/16 定稿：侧栏「AI 文档」分组的 6 个分类 menu 各带一个 ?doc=<代表文档 key> 深链，
 * 与本文件 6 个一级分类一一对应（点进去按 key 反查分组、切到对应 tab）；
 * key 取自各组代表文档，增删文档不影响分类 menu（只要该组仍在）。逐份文档仍由页面 tab 索引。
 */
export const AI_GUIDE_GROUPS = Object.freeze([
  { value: 'general', labelKey: 'aiGuide.docSwitchGeneral', docs: GENERAL_DOCS },
  { value: 'agent', labelKey: 'aiGuide.docSwitchAgent', docs: AGENT_DOCS },
  { value: 'prod-updates', label: '生产项目更新', docs: PROD_UPDATE_DOCS },
  { value: 'lexiang', label: '乐享知识库', docs: LEXIANG_DOCS },
  { value: 'project', label: '项目工程文档', docs: PROJECT_DOCS },
  { value: 'report', label: '测试报告', docs: REPORT_DOCS },
])

/** 扁平清单：URL ?doc= 定位真源校验用（key 全量且唯一） */
export const AI_GUIDE_DOCS = Object.freeze([
  ...GENERAL_DOCS,
  ...AGENT_DOCS,
  ...PROD_UPDATE_DOCS,
  ...LEXIANG_DOCS,
  ...PROJECT_DOCS,
  ...REPORT_DOCS,
])

/** 页面目录：只发清单，不发 import 路径 —— 静态资源映射留在前端资源层 */
export const AI_GUIDE_CATALOG = Object.freeze({
  scope: 'ai-guide',
  groups: AI_GUIDE_GROUPS.map(({ value, labelKey, label, docs }) => ({
    value,
    ...(labelKey ? { labelKey } : { label }),
    docs: docs.map(({ key, nameKey, name, path, sectionLabelKeys, sourceUrl, updatedAt, raw, fresh }) => ({
      key,
      ...(nameKey ? { nameKey } : { name }),
      path,
      ...(sectionLabelKeys ? { sectionLabelKeys } : {}),
      ...(sourceUrl ? { sourceUrl } : {}),
      /* 时间：本地归档文档取 DOC_TIME_META（git 历史），乐享文档用条目自带 updatedAt。
         与 md 正文顶部时间块同源，页面与正文永远一致。 */
      ...(DOC_TIME_META[path]
        ? { createdAt: DOC_TIME_META[path].createdAt, updatedAt: DOC_TIME_META[path].updatedAt }
        : (updatedAt ? { updatedAt } : {})),
      /* fresh：'upgraded'（升级类）/ 'new'（新加入）—— 渲染层据此挂角标，
         排序已在数据层完成（sortFreshFirst），这里只透传给前端做视觉区分。 */
      ...(fresh ? { fresh } : {}),
      /* 乐享条目正文由服务端下发；本地归档文档正文由前端静态资源层按 path 读取 */
      ...(raw ? { raw } : {}),
    })),
  })),
})
