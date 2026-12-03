/**
 * legacy/projectCode.js · 项目名称的加密展示 title（展示层唯一真源）
 * ===============================================================
 * 用户 12/02 要求：项目 title 一律加密展示，不要把真实项目名直接摆到界面上；
 * 追加要求：加密时用「哈希 + 项目中文翻译」组成 title。
 *
 * 展示形态：`P-BF14 · 电商移动端`（哈希代号 + 中文语义译名）。
 *
 * 约束：
 *   - 路由 slug（/legacy/<slug>）必须保留真实值，否则页面打不开；
 *     数据真源 projects.js / manifest.js 也不动，只有「展示文案」走这里。
 *   - 哈希代号确定性、唯一（47 项目零撞号），SSR 与浏览器一致。
 *   - 中文译名是语义翻译（电商 / 监控 / 看板…），不是真实目录名的逐字复刻；
 *     英文原名不出现在界面上。
 *
 * 算法：FNV-1a 32 位哈希 → 大写十六进制，前缀 P-（展示脱敏，非鉴权加密）。
 *
 * ⚠ 不做 i18n（用户约定）：译名中文直给，不涉及多语键。
 */

/** FNV-1a 32 位（无符号） */
function fnv1a32(input) {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash >>> 0
}

/**
 * 项目 id → 中文语义译名。
 * 键是扫描器的项目 id（稳定），值是给人看的中文类别 + 用途，不是目录名原文。
 */
const CN_NAMES = {
  /* —— React 主站 47 项 —— */
  '个人项目基本框架': '通用前端脚手架',
  'AI Agent Day01': '智能体演示（一）',
  'AI Agent Day02': '智能体演示（二）',
  'apm-agent': '性能监测探针',
  'apm-audit': '性能审计平台',
  'Back Program': '后端服务示例',
  'code-safety-checker': '代码安全检测工具',
  'e-commerce-wap': '电商移动端',
  'eds-react': '文档系统前台',
  flaskProject2: 'Python 服务示例',
  'hc-apm-app': '设备性能应用',
  'hc-apm-app-inhouse': '设备性能内部版',
  'hc-apm-bi-davinci': '数据大屏（达芬奇）',
  'hc-apm-bi-react': '数据大屏（React）',
  'hc-apm-county-dashboard2': '县域数据看板',
  'hc-apm-ec-rule': '电商规则中心',
  'hc-apm-flutter-mobile': 'Flutter 移动端',
  'hc-apm-geops': '地理运维平台',
  'hc-apm-iconnect': '互联服务台',
  'hc-apm-imaging-insights': '影像洞察平台',
  'hc-apm-local-admin': '本地管理后台',
  'hc-apm-mobile': '设备性能移动端',
  'hc-apm-monitor-web': '设备监控工作台',
  'hc-apm-news': '资讯内容平台',
  'hc-apm-ole': '运维流程平台',
  'hc-apm-pad': '设备性能平板端',
  'hc-apm-pad-ios': '设备性能平板（iOS）',
  'hc-apm-pdf': '文档预览服务',
  'hc-apm-quora': '问答知识社区',
  'hc-apm-room-front-monitor': '房间监控前端',
  'hc-apm-training': '培训管理平台',
  'hc-apm-wechat-menu': '微信菜单管理',
  'hc-cpm2-dashboard': '运营指标看板',
  'hc-mvs-frontend-pc': '制造执行前台',
  'iot-rcc-dashboard': '物联网调度看板',
  'iws-web': '智能工作台',
  'learnnextjs-demo': 'Next.js 演示',
  'pdf.js': 'PDF 阅读器',
  SEO: '搜索优化平台',
  server: '服务端工程',
  'Shai-Hulud-2.0-Detector': '依赖风险检测器',
  'Skill knowledge': '技能知识库',
  SPEC: '规范示例集',
  svg: '矢量图形工具',
  'SVW-WEB': '品牌门户',
  ThinkPHP5: 'PHP 服务框架',
  ueditor: '富文本编辑器',

  /* —— Vue 子应用 16 项 —— */
  asunrabbit: '内容聚合应用',
  'cdp-admin-portal': '客户数据管理台',
  'erp-supervise': '企业资源监管台',
  fyhwechat: '微信服务应用',
  HBulider: '移动端开发工具',
  'hc-apm-getc-system': '设备巡检系统',
  'mobvue.git': '移动组件示例',
  'saic-backend': '车载服务后台',
  'volks-saic-backend': '车载服务后台（企业版）',
  'starzs_web_v2的副本': '星链管理平台',
  'vue-3.0': 'Vue 3 应用示例',
  'vue-cli-pc': '后台管理模板',
  'vue-element': 'Element 管理台',
  'vue-typescript-admin-template': 'TypeScript 管理模板',
  'web-carpool': '出行拼车应用',
  webpool: '人才管理平台',
}

/** 项目名 → 展示代号，如 e-commerce-wap → P-BF14 */
export function projectCode(name) {
  const text = String(name || '')
  if (!text) return 'P-0000'
  return `P-${fnv1a32(text).toString(16).toUpperCase().padStart(8, '0').slice(0, 4)}`
}

/**
 * 项目对象 / id / 字符串 → 展示代号。
 * 优先用 id（稳定，不受显示名变化影响），没有则退回 slug / name。
 */
export function codeOf(project) {
  if (!project) return 'P-0000'
  if (typeof project === 'string') return projectCode(project)
  return projectCode(project.id || project.slug || project.name || '')
}

/**
 * 项目对象 → 加密展示 title：`P-XXXX · 中文译名`。
 * @param {object|string} project 项目对象或标识
 * @returns {string} 形如「P-BF14 · 电商移动端」
 */
export function titleOf(project) {
  const id = typeof project === 'string' ? project : project?.id || project?.slug || project?.name || ''
  const cn = CN_NAMES[id] || CN_NAMES[String(project?.name || '')] || '项目'
  return `${codeOf(project)} · ${cn}`
}
