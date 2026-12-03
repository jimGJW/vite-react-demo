/**
 * catalog.js · Uiverse Galaxy 纯数据层（Node / Vite 都能直接 import）
 * ===============================================================
 * 只放统计、元信息、链接与 srcdoc 装配函数；原始 HTML 由 samples.js 用 ?raw 注入。
 * 这样单测可以在 Node 里校验真源，不必走 Vite 的资源加载管线。
 *
 * 统计来源：https://github.com/uiverse-io/galaxy @ adbd2ad（2026-12-03 clone 后逐类计数）。
 */
export const GALAXY_REPO = {
  name: 'Galaxy',
  url: 'https://github.com/uiverse-io/galaxy',
  site: 'https://uiverse.io/',
  license: 'MIT',
  commit: 'adbd2ad',
  countedAt: '2026-12-03',
  total: 3802,
  categories: [
    { dir: 'Buttons', label: '按钮', count: 1231 },
    { dir: 'Cards', label: '卡片', count: 726 },
    { dir: 'Checkboxes', label: '复选框', count: 171 },
    { dir: 'Forms', label: '表单', count: 180 },
    { dir: 'Inputs', label: '输入框', count: 226 },
    { dir: 'Notifications', label: '通知', count: 23 },
    { dir: 'Patterns', label: '图案', count: 103 },
    { dir: 'Radio-buttons', label: '单选框', count: 102 },
    { dir: 'Toggle-switches', label: '开关', count: 260 },
    { dir: 'Tooltips', label: '提示', count: 62 },
    { dir: 'loaders', label: '加载动画', count: 718 },
  ],
}

/**
 * 展品元信息（不含源码）。height / bg / padding 只是演示舞台参数，不属于组件本体。
 * file 与 raw/ 下的文件名一一对应；新增展品先复制原文件，再在此登记。
 */
export const GALAXY_CATALOG = [
  {
    id: 'btn-3d', category: 'Buttons', title: '3D 渐变按钮',
    author: 'aryansagar2405', slug: 'cowardly-treefrog-50',
    file: 'aryansagar2405_cowardly-treefrog-50.html',
    tags: ['button'],
    hint: '透视旋转 + 悬停抬升，整块效果都在一个 CSS 类里。',
    height: 200, bg: '#f5f0ff', padding: '24px',
  },
  {
    id: 'btn-jelly', category: 'Buttons', title: '果冻挤压按钮',
    author: 'Shoh2008', slug: 'hungry-treefrog-88',
    file: 'Shoh2008_hungry-treefrog-88.html',
    tags: ['button', 'jelly'],
    hint: 'hover 触发 @keyframes，五帧做出挤压回弹。',
    height: 190, bg: '#f6f7f9', padding: '24px',
  },
  {
    id: 'card-terminal', category: 'Cards', title: '终端窗口卡片',
    author: 'Kemboi-Dun', slug: 'spotty-squid-30',
    file: 'Kemboi-Dun_spotty-squid-30.html',
    tags: ['card'],
    hint: '纯 div 拼出的终端，光标闪烁也是 CSS 动画。',
    height: 300, bg: '#eef1f5', padding: '24px',
  },
  {
    id: 'input-3d', category: 'Inputs', title: '3D 位移输入框',
    author: 'anniekoop', slug: 'nasty-impala-89',
    file: 'anniekoop_nasty-impala-89.html',
    tags: ['login', 'email', '3d', 'action', 'form', 'active', 'input', 'box-shadow'],
    hint: '聚焦时 box-shadow 位移放大，不用 JS 也能做按压反馈。',
    height: 170, bg: '#f6f7f9', padding: '24px',
  },
  {
    id: 'switch-green', category: 'Toggle-switches', title: '绿色对勾开关',
    author: 'Nawsome', slug: 'green-turkey-32',
    file: 'Nawsome_green-turkey-32.html',
    tags: ['switch'],
    hint: '原生 checkbox + :checked 兄弟选择器，自带键盘可达性。',
    height: 190, bg: '#f2f2f2', padding: '24px',
  },
  {
    id: 'check-lock', category: 'Checkboxes', title: '锁形复选框',
    author: 'mobinkakei', slug: 'strange-frog-14',
    file: 'mobinkakei_strange-frog-14.html',
    tags: ['checkbox', 'lock'],
    hint: 'SVG 描边动画，勾选瞬间锁扣闭合、亮片闪一下。',
    height: 200, bg: '#f6f7f9', padding: '24px',
  },
  {
    id: 'radio-cards', category: 'Radio-buttons', title: '卡片式单选组',
    author: 'coding-masala', slug: 'polite-monkey-88',
    file: 'coding-masala_polite-monkey-88.html',
    tags: ['radio', 'advanced'],
    hint: 'radio 隐藏后靠 + label 上色，选中态与 focus 描边都有。',
    height: 260, bg: '#f1f1f1', padding: '24px',
  },
  {
    id: 'loader-coin', category: 'loaders', title: '翻转金币加载',
    author: 'MiniJohan', slug: 'sweet-warthog-36',
    file: 'MiniJohan_sweet-warthog-36.html',
    tags: ['animation', 'loader', 'flip', 'gold'],
    hint: 'rotateY 无限循环，注意低配设备上的 3D 合成开销。',
    height: 220, bg: '#f0f0f0', padding: '24px',
  },
  {
    id: 'tooltip-glass', category: 'Tooltips', title: '玻璃拟态提示',
    author: 'original-lotfy', slug: 'jolly-turkey-16',
    file: 'original-lotfy_jolly-turkey-16.html',
    tags: ['simple', 'material design', 'glassmorphism', 'flashy', 'tooltip', 'action', 'purple', 'pink'],
    hint: '鼠标移上去看气泡上浮；纯 hover 触发，触屏设备要另配焦点态。',
    height: 220, bg: '#f6f7f9', padding: '68px 24px 24px',
  },
  {
    id: 'notice-level', category: 'Notifications', title: '升级通知条',
    author: 'WittyHydra', slug: 'nervous-zebra-0',
    file: 'WittyHydra_nervous-zebra-0.html',
    tags: ['notification'],
    hint: '入场动画 + CSS 变量主题色，注释里还带了一段 prefers-color-scheme。',
    height: 200, bg: '#eef3f8', padding: '24px',
  },
  {
    id: 'form-modal', category: 'Forms', title: '新建项目弹窗表单',
    author: 'Admin12121', slug: 'shy-gecko-42',
    file: 'Admin12121_shy-gecko-42.html',
    tags: ['form', 'contacts form', 'coolform'],
    hint: '带标签、说明文字和 focus 光环的完整表单，可直接改成业务弹窗。',
    height: 400, bg: '#eef3f8', padding: '16px',
  },
  {
    id: 'pattern-grid', category: 'Patterns', title: '滚动棋盘格背景',
    author: 'jeremyssocial', slug: 'afraid-sheep-52',
    file: 'jeremyssocial_afraid-sheep-52.html',
    tags: ['dark', 'animated', 'pattern'],
    hint: '背景位置动画做无限滚动，整页铺底时记得关掉重复动画层。',
    height: 220, bg: '#121212', padding: '0',
  },
]

/** 分类中文名（目录名 → 中文），展厅筛选与指南统计共用 */
export const CATEGORY_LABEL = Object.fromEntries(
  GALAXY_REPO.categories.map(({ dir, label }) => [dir, label]),
)

/** 单个组件在 uiverse.io 的原始页面；仓库文件名 = 作者_slug.html */
export function uiverseUrl(sample) {
  return `${GALAXY_REPO.site}${sample.author}/${sample.slug}`
}

/** 仓库文件直链（固定到拉取时的 commit，避免远端更新后链接对不上本地样本） */
export function repoFileUrl(sample) {
  return `${GALAXY_REPO.url}/blob/${GALAXY_REPO.commit}/${sample.category}/${sample.file}`
}

/**
 * 把原始组件文件装进隔离舞台。
 * 注入的只有舞台样式：背景、居中、padding；组件 <style> 原封不动放在舞台里，
 * 因此作者写的 body 背景 / 居中规则仍会生效（这正是原组件的设计意图）。
 */
export function buildSrcDoc(sample) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  html, body { margin: 0; padding: 0; min-height: 100%; }
  body { font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: ${sample.bg}; }
  #stage { height: 100vh; box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: ${sample.padding}; overflow: hidden; }
</style>
</head>
<body>
<div id="stage">
${sample.source}
</div>
</body>
</html>`
}
