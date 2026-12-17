/**
 * commandPalette.js · 斜杠命令面板数据源（纯函数 · 零 React · 可单测）
 * ===============================================================
 * 做什么：给控制台输入框提供「/」唤起的能力面板数据，并支持按关键字筛选。
 *
 * 数据来源：每条命令的 prompt 都是 nlp.js 里 NLP_RULES 真实支持的指令文本，
 *        即「面板里点什么，就能执行什么」，不编造 agent 做不到的能力。
 *        图标名取 ColorIcon 已收录的 antd 图标（见 components/ColorIcon/icons.js）。
 *
 * 改坏影响：命令面板出现点了却无法执行的假入口；图标名不存在回退成默认图标。
 */

/** 命令目录：id 稳定唯一，prompt 即填入输入框并执行的真实指令 */
export const COMMANDS = Object.freeze([
  { id: 'analyze', title: '分析当前页面', hint: '扫描按钮 / 输入框 / 链接 / 表格', icon: 'Experiment', prompt: '分析页面', keywords: '分析 扫描 页面 fenxi' },
  { id: 'scroll-down', title: '向下滚动', hint: '下滚一屏，翻看后续内容', icon: 'Down', prompt: '向下滚动', keywords: '滚动 下滚 翻页 scroll' },
  { id: 'scroll-top', title: '回到顶部', hint: '平滑滚动到页面顶端', icon: 'Up', prompt: '滚动到顶部', keywords: '顶部 回到顶部 scroll top' },
  { id: 'scroll-bottom', title: '跳到底部', hint: '平滑滚动到页面底端', icon: 'Down', prompt: '滚动到底部', keywords: '底部 跳到底部 scroll bottom' },
  { id: 'go-home', title: '跳转到首页', hint: '站内路由跳转', icon: 'Home', prompt: '跳到首页', keywords: '首页 跳转 导航 home' },
  { id: 'fill-form', title: '填写表单', hint: '先检测字段，再按字段名填写', icon: 'Form', prompt: '填写表单', keywords: '表单 填写 输入 form' },
  { id: 'detect-form', title: '检测表单字段', hint: '列出当前页所有可填字段', icon: 'FileSearch', prompt: '检测表单字段', keywords: '表单 检测 字段 form' },
  { id: 'submit-form', title: '提交表单', hint: '触发当前表单的提交', icon: 'CheckCircle', prompt: '提交表单', keywords: '表单 提交 submit' },
  { id: 'search', title: '搜索关键字', hint: '定位搜索框并回车（示例词，可改）', icon: 'Search', prompt: '搜索人工智能', keywords: '搜索 查找 search' },
  { id: 'refresh', title: '刷新页面', hint: '重新加载当前页', icon: 'Reload', prompt: '刷新页面', keywords: '刷新 重载 reload' },
  { id: 'back', title: '返回上一页', hint: '浏览器后退', icon: 'ArrowLeft', prompt: '返回上一页', keywords: '返回 后退 back' },
  { id: 'press-enter', title: '按下回车', hint: '向当前焦点元素发送 Enter', icon: 'Thunderbolt', prompt: '按下回车', keywords: '回车 按键 enter' },
])

/**
 * 按关键字筛选命令（命中标题 / 提示 / prompt / keywords，大小写不敏感）。
 * 空关键字返回全量；keyword 非字符串时按空处理，SSR 安全。
 * @param {string} keyword 过滤词
 * @returns {Array} 命令数组（原顺序，不改源数组）
 */
export function filterCommands(keyword) {
  const kw = typeof keyword === 'string' ? keyword.trim().toLowerCase() : ''
  if (!kw) return COMMANDS.slice()
  return COMMANDS.filter((c) =>
    [c.title, c.hint, c.prompt, c.keywords].join(' ').toLowerCase().includes(kw),
  )
}

/**
 * 判断输入框内容是否处于「命令模式」（以 / 开头，且后面没有空格）。
 * @param {string} value 输入框当前值
 * @returns {boolean}
 */
export function isCommandMode(value) {
  return typeof value === 'string' && /^\/[^\s]*$/.test(value)
}

/**
 * 从输入框值里取出命令面板的筛选词（去掉开头的 /）。
 * @param {string} value 输入框当前值
 * @returns {string}
 */
export function commandQuery(value) {
  return isCommandMode(value) ? value.slice(1) : ''
}
