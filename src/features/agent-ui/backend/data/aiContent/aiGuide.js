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
])

/**
 * 一级分组。前两组的标签走 i18n，乐享组名称由后端下发（不新增 10 语种键）。
 * 分组顺序即页面 tab 顺序，侧边栏子菜单按 agent 组的 key 生成直接链接。
 */
export const AI_GUIDE_GROUPS = Object.freeze([
  { value: 'general', labelKey: 'aiGuide.docSwitchGeneral', docs: GENERAL_DOCS },
  { value: 'agent', labelKey: 'aiGuide.docSwitchAgent', docs: AGENT_DOCS },
  { value: 'lexiang', label: '乐享知识库', docs: LEXIANG_DOCS },
])

/** 扁平清单：URL ?doc= 定位真源校验用 */
export const AI_GUIDE_DOCS = Object.freeze([...GENERAL_DOCS, ...AGENT_DOCS, ...LEXIANG_DOCS])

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
