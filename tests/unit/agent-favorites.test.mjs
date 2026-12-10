/**
 * agent-favorites.test.mjs · 历史会话收藏守卫
 * ===============================================================
 * 守住五件事：① 收藏按 scope 隔离、SSR 安全降级；② 切换幂等、删会话清孤儿；
 * ③ 两个案例页都把收藏 props 传给同一个侧栏；④ 视图层只画星标，不自己读存储；
 * ⑤ 历史记录抽屉里也有收藏入口（侧栏星标太小，只在侧栏放等于入口断了）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { ok } from './harness.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')
const stripComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
const HOOK = 'src/features/agent-ui/frontend/hooks/useConversations.js'

export default [
  ['收藏存储：按 scope 隔离，SSR / 隐私模式安全降级', () => {
    const src = read(HOOK)
    ok(/agent-ui-favorites:\$\{scope\}/.test(src), '收藏键没有按 scope 隔离，agui / a2ui 会串台')
    ok(/typeof window === 'undefined'/.test(src), 'SSR 下读收藏没有安全降级')
    ok(/localStorage\?\.getItem/.test(src), '收藏没有读回')
    ok(/localStorage\?\.setItem/.test(src), '收藏没有落盘')
    ok(/catch\s*\{/.test(src), '脏数据 / 隐私模式没有降级')
  }],

  ['收藏切换：幂等切换，删除会话时清掉孤儿 id', () => {
    const src = read(HOOK)
    ok(/toggleFavorite/.test(src), '缺少收藏切换方法')
    ok(/prev\.includes\(threadId\)[\s\S]{0,200}filter/.test(src), '取消收藏没有走过滤')
    ok(/favoritesRef\.current\.includes\(threadId\)/.test(src), '删除会话时没有清理收藏')
    ok(/favorites, toggleFavorite/.test(src), 'Hook 没有把收藏状态与方法交出去')
  }],

  ['两个案例页都把收藏接线传给共用侧栏', () => {
    for (const name of ['A2uiCasesDemo', 'AguiCasesDemo']) {
      const src = read(`src/pages/${name}/ChatPanel.jsx`)
      ok(/favorites=\{conversations\.favorites\}/.test(src), `${name} 没有传收藏列表`)
      ok(/onToggleFavorite=\{conversations\.toggleFavorite\}/.test(src), `${name} 没有传收藏回调`)
    }
  }],

  ['侧栏：星标常驻 + 只看收藏筛选，视图层不自己读存储', () => {
    const src = read('src/features/agent-ui/frontend/views/ConversationSidebar.jsx')
    ok(/StarFilled/.test(src) && /StarOutlined/.test(src), '侧栏没有收藏 / 已收藏两态星标')
    ok(/favoriteOnly/.test(src), '侧栏没有「只看收藏」筛选')
    ok(/onToggleFavorite\(item\.threadId\)/.test(src), '星标没有把切换抛给页面')
    ok(!/localStorage/.test(stripComments(src)), '视图层不该自己读 localStorage')
    const scss = read('src/features/agent-ui/frontend/views/agent-ui.scss')
    ok(/&\.is-favorite/.test(scss), '收藏态没有可见高亮')
    ok(/font-size:\s*0\.95rem/.test(scss), '侧栏星标太小，等于收藏入口看不见')
  }],

  ['历史记录抽屉里能直接收藏当前这段会话', () => {
    for (const name of ['A2uiCasesDemo', 'AguiCasesDemo']) {
      const src = read(`src/pages/${name}/ChatPanel.jsx`)
      ok(/setHistoryThreadId/.test(src), `${name} 没有记住抽屉里正在看哪段会话`)
      ok(/收藏这段会话/.test(src), `${name} 的历史记录抽屉没有收藏按钮`)
      ok(/toggleFavorite\(historyThreadId\)/.test(src), `${name} 抽屉收藏没有接到切换方法`)
    }
  }],
]
