/**
 * agent-history-modal.test.mjs · 历史会话弹框 + 空会话过滤守卫
 * =============================================================
 * 钉死三件事：
 *   ① 会话列表不再常驻侧栏，改成顶部图标 + Modal（与工具清单同一逻辑）；
 *   ② 回放组件复用原侧栏，页面把全部会话动作透传进去；
 *   ③ 没发过消息的新会话（messageCount=0）不进历史列表。
 */
import fs from 'node:fs'
import path from 'node:path'
import { ok, eq } from './harness.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['历史会话弹框：两页都从常驻侧栏换成顶部图标 + Modal', () => {
    const modal = read('src/features/agent-ui/frontend/views/HistoryModal.jsx')
    ok(/<Modal[\s\S]{0,200}open=\{open\}/.test(modal), 'HistoryModal 没有包 Modal')
    ok(/<ConversationSidebar \{\.\.\.sidebarProps\} \/>/.test(modal), '弹框没有复用原会话侧栏')
    ok(/zIndex=\{1200\}/.test(modal), '弹框层级没抬过气泡，入口在右上角会被遮')

    for (const rel of [
      'src/pages/AguiCasesDemo/ChatPanel.jsx',
      'src/pages/A2uiCasesDemo/ChatPanel.jsx',
    ]) {
      const src = read(rel)
      ok(!/<ConversationSidebar[\s\S]{0,400}\/>/.test(src), `${rel} 还留着常驻侧栏`)
      /* 窗口从 600 放宽到 900：弹框新增了置顶 / 导出两个透传 props（约 80 字符），
         仍限定在紧邻的一次 JSX 调用内，不是放宽成「全文任意位置」。 */
      ok(/<HistoryModal[\s\S]{0,900}\/>/.test(src), `${rel} 没挂历史会话弹框`)
      ok(/icon=\{<HistoryOutlined \/>\}/.test(src), `${rel} 顶部没加历史会话图标`)
      ok(/setHistoryModalOpen\(true\)/.test(src), `${rel} 图标没打开弹框`)
      ok(/setHistoryModalOpen\(false\)/.test(src), `${rel} 切换会话后没关弹框`)
      ok(/zIndex=\{1300\}/.test(src), `${rel} 历史抽屉层级没高于会话弹框，会被 Modal 盖住`)
      for (const prop of ['sessions', 'onSelect', 'onCreate', 'onRename', 'onRemove', 'onOpenHistory', 'onToggleFavorite']) {
        ok(new RegExp(`${prop}=\\{`).test(src), `${rel} 没透传 ${prop}`)
      }
    }
  }],

  ['空会话不进历史：两处列表出口都按 messageCount 过滤', () => {
    const hook = read('src/features/agent-ui/frontend/hooks/useConversations.js')
    ok(/const hasMessages = \(s\) => Number\(s\?\.messageCount\) > 0/.test(hook), '缺空会话判定')
    eq((hook.match(/visibleSessions\(res\.data\?\.sessions, favoritesRef\.current\)/g) || []).length, 2,
      'refresh 与挂载 effect 两处列表出口都要过滤空会话并保留收藏')
  }],

  ['加载态：初始就是 loading，刷新时也进 loading（不能把冷启动误报成空列表）', () => {
    const hook = read('src/features/agent-ui/frontend/hooks/useConversations.js')
    ok(/useState\(true\)\s*\n\s*const \[error/.test(hook)
      || /const \[loading, setLoading\] = useState\(true\)/.test(hook),
    'loading 初始值必须是 true：挂载后要迁移历史 + 拉列表，这期间应显示加载中')
    /* refresh 里 setLoading(true)：手动刷新期间同样不能闪空态 */
    const refreshBody = hook.slice(hook.indexOf('const refresh'), hook.indexOf('/* 挂载即拉一次'))
    ok(/setLoading\(true\)/.test(refreshBody), 'refresh 开头要 setLoading(true)')
  }],

  ['错误态：error 与重试入口必须透传到弹框，侧栏显示错误而不是空列表', () => {
    const sidebar = read('src/features/agent-ui/frontend/views/ConversationSidebar.jsx')
    ok(/error = null,/.test(sidebar), '侧栏没有接收 error prop')
    ok(/onRetry,/.test(sidebar), '侧栏没有接收 onRetry prop')
    ok(/加载失败：\$\{error\}/.test(sidebar), '侧栏没有显示加载失败原因')
    ok(/onRetry \? \([\s\S]{0,120}重新加载/.test(sidebar), '错误态没有重新加载按钮')
    ok(/!loading && !error && sessions\.length === 0/.test(sidebar), '空态判定没有排除 error，会把失败误报成空')

    for (const rel of [
      'src/pages/AguiCasesDemo/ChatPanel.jsx',
      'src/pages/A2uiCasesDemo/ChatPanel.jsx',
    ]) {
      const src = read(rel)
      ok(/error=\{conversations\.error\}/.test(src), `${rel} 没把 error 透传进历史弹框`)
      ok(/onRetry=\{conversations\.markDirty\}/.test(src), `${rel} 没把重试入口透传进历史弹框`)
    }
  }],

  ['确认动作失败要回滚乐观状态：不能显示「已处理」却什么都没发生', () => {
    const hook = read('src/features/agent-ui/frontend/hooks/useAgUiChat.js')
    const resolveBody = hook.slice(hook.indexOf('const resolve'), hook.indexOf('/* 调度'))
    ok(/if \(!res\.ok\)/.test(resolveBody), 'resolve 没有处理失败响应')
    ok(/decision: null/.test(resolveBody), 'resolve 失败时没回滚 decision')
    ok(/\.catch\(/.test(resolveBody), 'resolve 没有 catch，网络抛错会变成未捕获 Promise')
    ok(/error: res\.error/.test(resolveBody), 'resolve 失败没把原因写到轮次 error')
  }],

  ['弹框只做容器：不碰 client / hooks / backend', () => {
    const modal = read('src/features/agent-ui/frontend/views/HistoryModal.jsx')
    for (const banned of ['backend/', 'frontend/client', 'frontend/hooks', 'shared/']) {
      ok(!modal.includes(banned), `弹框视图越界引用了 ${banned}`)
    }
  }],
]
