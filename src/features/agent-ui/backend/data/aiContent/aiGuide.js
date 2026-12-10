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
 */
import { LEXIANG_DOCS } from './lexiang.js'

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

/** 通用 AI 文档：与 AG-UI / A2UI 无关 */
export const GENERAL_DOCS = Object.freeze([
  { key: 'guide', nameKey: 'aiGuide.docNameGuide', path: 'docs/FRONTEND-AI-GUIDE.md', sectionLabelKeys: GUIDE_SECTION_LABEL_KEYS },
  { key: 'features', nameKey: 'aiGuide.docNameFeatures', path: 'docs/FEATURES.md' },
  { key: 'knowledge', nameKey: 'aiGuide.docNameKnowledge', path: 'docs/AI-KNOWLEDGE-BASE.md' },
  { key: 'pitfalls', nameKey: 'aiGuide.docNamePitfalls', path: 'docs/AI-PITFALLS.md' },
  { key: 'triage', nameKey: 'aiGuide.docNameTriage', path: 'docs/AI-FAQ-TRIAGE.md' },
  { key: 'a2ui-frontend-data-flow', name: '🔄 A2UI 前端数据处理与渲染逻辑', path: 'docs/A2UI-FRONTEND-DATA-FLOW.md' },
  { key: 'kb-qa-from-old-repo', name: '🏥 hc-apm-mobile-old 知识库问答知识点', path: 'docs/KB-QA-KNOWLEDGE-FROM-OLD-REPO.md' },
  { key: 'chatbot-features', name: '💬 聊天能力移植说明与复用指南（8 项）', path: 'docs/CHATBOT-FEATURES-REUSE.md' },
  { key: 'ai-frontend-patterns', name: '🧩 前端 AI 六范式全景对照', path: 'docs/AI-FRONTEND-PATTERNS-FULL-COMPARE.md' },
])

/** AG-UI / A2UI 专属文档：与「AI Agent 实验场」菜单配套 */
export const AGENT_DOCS = Object.freeze([
  /* 三张清单速查（13 能力 / 26 事件 / 20 原语）排首位：与文件地图同理走字面量名，不新增 i18n 键 */
  { key: 'agentuithreelists', name: '📋 三张清单速查（13 / 26 / 20）', path: 'docs/AGUI-A2UI-THREE-LISTS.md' },
  { key: 'agentui', nameKey: 'aiGuide.docNameAgentUi', path: 'docs/AG-UI-A2UI-GUIDE.md' },
  { key: 'agentuicases', nameKey: 'aiGuide.docNameAgentUiCases', path: 'docs/AG-UI-A2UI-CASES.md' },
  { key: 'agentuilayers', nameKey: 'aiGuide.docNameAgentUiLayers', path: 'docs/AG-UI-A2UI-LAYERS.md' },
  { key: 'agentuilearning', nameKey: 'aiGuide.docNameAgentUiLearning', path: 'docs/AG-UI-A2UI-LEARNING.md' },
  { key: 'agentuipipeline', nameKey: 'aiGuide.docNameAgentUiPipeline', path: 'docs/A2UI-AGUI-PIPELINE.md' },
  { key: 'agentuisessioncase', nameKey: 'aiGuide.docNameAgentUiSessionCase', path: 'docs/AG-UI-A2UI-SESSION-CASE.md' },
  { key: 'agentuicompare', nameKey: 'aiGuide.docNameAgentUiCompare', path: 'docs/AGUI-A2UI-VS-LEGACY-COMPARE.md' },
  { key: 'agentuifilemap', name: '🗺️ 三页面文件地图（查找用）', path: 'docs/AGUI-A2UI-AGENTLAB-FILE-MAP.md' },
  /* 企业场景工作台的学习手册：中文名直给，不新增 i18n 键 */
  { key: 'aiworkspace', name: '🧰 AI 工作台学习手册（四场景接真接口）', path: 'docs/AI-WORKSPACE.md' },
  /* 内容防抓取与 canary 溯源手册：同样中文名直给 */
  { key: 'crawlerguard', name: '项目内容防抓取手册（含 canary 溯源）', path: 'docs/PROJECT-CRAWLER-GUARD.md' },
])

/**
 * 项目内散落文档：README / 设计说明 / 测试报告。
 * 它们原本散在 src / packages / micro-apps / tests 里，统一收进文档中心，
 * 避免「文档中心只有 docs/ 那一撮」的错觉。path 是相对仓库根的真实路径。
 * 中文名直给，不新增 i18n 键。
 */
export const PROJECT_DOCS = Object.freeze([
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

  /* 测试报告 */
  { key: 'report-page-list', name: '测试报告：页面功能清单', path: 'tests/test-reports/页面功能清单.md' },
  { key: 'report-test-data', name: '测试报告：测试数据清单', path: 'tests/test-reports/测试数据清单.md' },
  { key: 'report-result', name: '测试报告：实测结果', path: 'tests/test-reports/实测结果.md' },
  { key: 'report-cases', name: '测试报告：测试方案与用例', path: 'tests/test-reports/测试方案与用例.md' },
])

/**
 * 一级分组。前两组的标签走 i18n，乐享组名称由后端下发（不新增 10 语种键）。
 * 分组顺序即页面 tab 顺序；侧边栏「协议文档」子菜单在 `src/layouts/Layout.jsx` 里
 * 硬编码 `?doc=<key>` 直达链接（不是按本文件自动生成），新增 / 改名文档需两边同步。
 */
export const AI_GUIDE_GROUPS = Object.freeze([
  { value: 'general', labelKey: 'aiGuide.docSwitchGeneral', docs: GENERAL_DOCS },
  { value: 'agent', labelKey: 'aiGuide.docSwitchAgent', docs: AGENT_DOCS },
  { value: 'project', label: '项目文档', docs: PROJECT_DOCS },
  { value: 'lexiang', label: '乐享知识库', docs: LEXIANG_DOCS },
])

/** 扁平清单：URL ?doc= 定位真源校验用 */
export const AI_GUIDE_DOCS = Object.freeze([...GENERAL_DOCS, ...AGENT_DOCS, ...PROJECT_DOCS, ...LEXIANG_DOCS])

/** 页面目录：只发清单，不发 import 路径 —— 静态资源映射留在前端资源层 */
export const AI_GUIDE_CATALOG = Object.freeze({
  scope: 'ai-guide',
  groups: AI_GUIDE_GROUPS.map(({ value, labelKey, label, docs }) => ({
    value,
    ...(labelKey ? { labelKey } : { label }),
    docs: docs.map(({ key, nameKey, name, path, sectionLabelKeys, sourceUrl, updatedAt, raw }) => ({
      key,
      ...(nameKey ? { nameKey } : { name }),
      path,
      ...(sectionLabelKeys ? { sectionLabelKeys } : {}),
      ...(sourceUrl ? { sourceUrl } : {}),
      ...(updatedAt ? { updatedAt } : {}),
      /* 乐享条目正文由服务端下发；本地归档文档正文由前端静态资源层按 path 读取 */
      ...(raw ? { raw } : {}),
    })),
  })),
})
