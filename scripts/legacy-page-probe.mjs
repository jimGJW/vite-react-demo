/**
 * legacy-page-probe.mjs · 存量页面全量渲染探针
 * ===============================================================
 * 用户诉求：「完整输出各个相关项目的相关页面，多轮测试，保证页面不报错」。
 *
 * build 只做静态编译，SSR 冒烟只覆盖固定几页；这里把**全部**业务域逐个
 * 交给 LegacyDomainView（含带 page 的页面原型 + 无 page 的形态视图）
 * 做 renderToString，能抓到：
 *   - 派发不到组件导致空白
 *   - 推导返回空数据后页面只剩页头、正文全空（12/02 用户实际反馈的问题）
 *   - 渲染期访问浏览器 API / Hook 误用导致的抛错
 *
 * ⚠ 12/02 四轮修正（重要）：
 *   旧版判定用 `html.length >= 100`，但 ProtoShell 的页头外壳就超过 100 字符，
 *   于是 169 个「只有页头、正文全空」的域被误判为非空 → 报告 364/364 假阳性。
 *   现改为：渲染完整 LegacyDomainView（覆盖无 page 域），并用**正文内容标记**
 *   判定——只有页头（lp-head）而无任何 body 内容组件（Card/Table/Empty/
 *   Statistic/档案卡…）才算空白。这样「去重后纯留白」会被真实检出。
 *
 * 跑法：node scripts/legacy-page-probe.mjs
 * ⚠ 只读探针，不修改任何文件。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const server = await createServer({
  root: ROOT,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const { default: LegacyDomainView } = await server.ssrLoadModule(
  '/src/components/LegacyDomainView/index.jsx',
)

/* 正文内容标记：ProtoShell 页头用的是 div + ant-tag + ant-typography，
   这些不算正文。下面任意一种出现，说明域真的渲染出了业务内容 / 真实档案。 */
const BODY_MARKERS = [
  /* antd 内容组件（有真实业务内容时几乎必出其一） */
  'ant-card',
  'ant-table',
  'ant-statistic',
  'ant-empty',       // 明确的空态提示（不是纯留白）
  'ant-descriptions',
  'ant-list',
  'ant-timeline',
  'ant-steps',
  'ant-progress',
  'ant-form',
  'ant-collapse',
  /* PageProto 自绘的正文块（纯 div，不带 antd 类名，容易漏判） */
  'lp-facts',        // 真实源码档案兜底
  'lp-card',         // 商品 / 条目卡
  'lp-toolbar',      // 列表筛选条
  'lp-grid',         // 首页宫格
  'lp-section',      // 文档 / 详情板块
  'lp-timeline',
]

function hasBody(html) {
  /* 要排除「只有页头」：lp-shell 里除 lp-head 外还应出现真实正文块。
     直接找标记即可——lp-head 自身不含以上任何类名（它只有 ant-tag / ant-typography）。 */
  return BODY_MARKERS.some((m) => html.includes(m))
}

const files = fs
  .readdirSync(path.join(ROOT, 'src/data/legacy'))
  .filter((f) => f.endsWith('.js'))
  .sort()

const stat = { files: files.length, total: 0, ok: 0, empty: 0, fail: 0 }
const kinds = {}
const emptyPages = []
const failures = []

for (const file of files) {
  const mod = await server.ssrLoadModule(`/src/data/legacy/${file}`)
  const domains = mod.default?.domains || []
  for (const domain of domains) {
    stat.total += 1
    const kind = domain.page?.kind || domain.pattern || 'unknown'
    kinds[kind] = (kinds[kind] || 0) + 1
    const id = `${file}::${domain.key}`
    try {
      const html = renderToString(createElement(LegacyDomainView, { domain }))
      if (!html || !hasBody(html)) {
        stat.empty += 1
        emptyPages.push(id)
      } else {
        stat.ok += 1
      }
    } catch (error) {
      stat.fail += 1
      failures.push(`${id} :: ${error?.message || error}`)
    }
  }
}

console.log(JSON.stringify({ ...stat, kinds }, null, 2))
if (emptyPages.length) console.log('空白页:', emptyPages.slice(0, 30))
if (failures.length) console.log('报错页:', failures.slice(0, 30))

await server.close()
process.exit(stat.fail || stat.empty ? 1 : 0)
