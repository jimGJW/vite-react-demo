/**
 * 聊天产品 UI 守卫（AG-UI / A2UI 案例页）
 * ===============================================================
 * 用户反馈「页面看着不太像正常项目」。这里把「像产品」的硬指标钉成断言，
 * 防止以后又被改回「满屏 Tag 的演示面板」：
 *
 *   A. 骨架完整：会话侧栏 + 聊天窗口（头 / 消息区 / 输入区）四段都在；
 *   B. 时间语义在服务端：分组键 bucket 与标签 timeLabel 由后端算好下发，
 *      前端渲染期不碰 Date（react-hooks v7 纯度规则）；
 *   C. 调试控件收进开发者面板：不占主视觉；
 *   D. 示例建议只在空状态出现：有对话后让位给消息流；
 *   E. A2UI 多轮并存：每轮各有自己的 surface，互不覆盖。
 *
 * 零依赖，不起服务、不开浏览器。
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { eq, ok } from './harness.mjs'
import { describeSessionTime, listSessions, resetSessions } from '../../src/features/agent-ui/backend/agent/session.js'
import { runAgent } from '../../src/features/agent-ui/backend/agent/index.js'
import {
  normalizePresetGroups, filterPresetGroups,
} from '../../src/features/agent-ui/frontend/views/chat/chatPresets.js'
import { parseMessageText } from '../../src/features/agent-ui/frontend/views/chat/messageText.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '../..')

/**
 * 读一个源码文件（不存在就返回空串，断言自然失败）。
 * @param {string} rel 相对项目根的路径
 * @returns {string} 文件内容
 */
function readSrc(rel) {
  const abs = resolve(ROOT, rel)
  if (!existsSync(abs)) return ''
  return readFileSync(abs, 'utf8')
}

/** 聊天组件目录 */
const CHAT_DIR = 'src/features/agent-ui/frontend/views/chat'

export default [
  ['骨架完整：会话侧栏 + 聊天窗口四段结构都在', () => {
    const shell = readSrc(`${CHAT_DIR}/ChatShell.jsx`)
    ok(shell.includes('chat-shell__head'), '聊天窗口缺头部')
    ok(shell.includes('chat-shell__body'), '聊天窗口缺消息区')
    ok(shell.includes('chat-shell__foot'), '聊天窗口缺底部输入区')

    /* 两个案例页都必须真的用上这个外壳，而不是各写各的 */
    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    const a2ui = readSrc('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('ChatShell'), 'AG-UI 页没用聊天窗口外壳')
    ok(a2ui.includes('ChatShell'), 'A2UI 页没用聊天窗口外壳')
    ok(agui.includes('ChatBubble'), 'AG-UI 页没用消息气泡')
    ok(a2ui.includes('ChatBubble'), 'A2UI 页没用消息气泡')
    ok(agui.includes('ChatComposer'), 'AG-UI 页没用统一输入区')
    ok(a2ui.includes('ChatComposer'), 'A2UI 页没用统一输入区')
  }],

  ['消息气泡：用户与助手两种形态都要有，且助手可嵌卡片', () => {
    const bubble = readSrc(`${CHAT_DIR}/ChatBubble.jsx`)
    ok(bubble.includes("role === 'user'"), '气泡没区分用户与助手')
    /* 角色类名是模板串拼出来的，断言要认得这两种形态 */
    ok(bubble.includes("'user' : 'assistant'"), '气泡角色类名拼法不对')
    ok(bubble.includes('chat-bubble--'), '气泡缺角色态样式类')
    ok(bubble.includes('children'), '气泡不支持内嵌卡片')

    const scss = readSrc(`${CHAT_DIR}/chat-shell.scss`)
    ok(scss.includes('.chat-bubble'), '气泡样式没写')
    /* 用户气泡右对齐 + 主色底，助手左对齐 + 白底 —— 这是「像聊天」的关键 */
    ok(scss.includes('row-reverse'), '用户气泡没有右对齐')
    ok(scss.includes('flex-end'), '用户气泡没有靠右')
    ok(scss.includes('&--user'), '缺用户态样式')
    ok(scss.includes('&--assistant'), '缺助手态样式')
  }],

  ['输入区：Enter 发送、Shift+Enter 换行、空内容不发', () => {
    const composer = readSrc(`${CHAT_DIR}/ChatComposer.jsx`)
    ok(composer.includes('shiftKey'), '没区分 Shift+Enter 换行')
    ok(composer.includes('preventDefault'), 'Enter 没拦默认行为')
    ok(composer.includes('trim()'), '空内容没拦')
    ok(composer.includes('autoSize'), '输入框不会随内容增高')
  }],

  ['示例建议：收进引导卡，且只在空状态出现', () => {
    const suggest = readSrc(`${CHAT_DIR}/ChatSuggestions.jsx`)
    ok(suggest.includes('chat-suggest'), '建议卡缺样式类')

    /* 两页都必须「没有对话才显示建议」 */
    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    const a2ui = readSrc('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('turns.length === 0'), 'AG-UI 页的建议没有按空状态收')
    ok(a2ui.includes('turns.length === 0'), 'A2UI 页的建议没有按空状态收')

    /* 原来那套「满屏 Tag」必须从页面上消失 */
    ok(!agui.includes('agui-chat__chip'), 'AG-UI 页还留着满屏 Tag 的旧写法')
    ok(!a2ui.includes('a2ui-chat__chip'), 'A2UI 页还留着满屏 Tag 的旧写法')
  }],

  ['调试控件收进开发者面板，不占主视觉', () => {
    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    const a2ui = readSrc('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('chat-dev'), 'AG-UI 页没有开发者面板')
    ok(a2ui.includes('chat-dev'), 'A2UI 页没有开发者面板')
    /* TraceControl（console 开关）只在开发者面板里渲染一次：
       认渲染处 <TraceControl，而不是 import 行 —— import 路径里也含这个词。 */
    eq(agui.split('<TraceControl').length - 1, 1, 'AG-UI 页的 TraceControl 应只在开发者面板里渲染一次')
    eq(a2ui.split('<TraceControl').length - 1, 1, 'A2UI 页的 TraceControl 应只在开发者面板里渲染一次')
    /* 端点选择器同理：从 Select 换成开发者面板里的按钮组 */
    ok(!agui.includes('<Select'), 'AG-UI 页的端点选择器还占着主视觉')
    ok(!a2ui.includes('<Select'), 'A2UI 页的端点选择器还占着主视觉')
  }],

  ['会话侧栏：有标题、搜索、分组三件套', () => {
    const sidebar = readSrc('src/features/agent-ui/frontend/views/ConversationSidebar.jsx')
    ok(sidebar.includes('agent-conv__brand'), '侧栏缺标题栏')
    ok(sidebar.includes('agent-conv__search'), '侧栏缺搜索框')
    ok(sidebar.includes('agent-conv__grouplabel'), '侧栏缺分组标题')
    ok(sidebar.includes("BUCKET_ORDER"), '侧栏没有分组顺序')
    /* 分组键来自服务端：前端只按 bucket 归堆，不自己算日期 */
    ok(sidebar.includes('item.bucket'), '侧栏没读服务端的分组键')
  }],

  ['时间语义在服务端：bucket 与 timeLabel 由后端算好', () => {
    /* 今天 */
    const now = new Date('2026-11-25T14:30:00')
    const today = describeSessionTime('2026-11-25T09:05:00', now)
    eq(today.bucket, 'today', '今天的会话应归到 today 组')
    eq(today.timeLabel, '09:05', '今天的标签应只显示时分')

    /* 昨天 */
    const yesterday = describeSessionTime('2026-11-24T23:50:00', now)
    eq(yesterday.bucket, 'yesterday', '昨天的会话应归到 yesterday 组')
    ok(yesterday.timeLabel.startsWith('昨天'), '昨天的标签应带「昨天」前缀')

    /* 更早 */
    const earlier = describeSessionTime('2026-11-01T08:00:00', now)
    eq(earlier.bucket, 'earlier', '更早的会话应归到 earlier 组')
    ok(earlier.timeLabel.includes('11-01'), '更早的标签应带月日')

    /* 非法时间不许崩，落进「更早」 */
    const broken = describeSessionTime('不是时间', now)
    eq(broken.bucket, 'earlier', '非法时间应落进 earlier')
    eq(broken.timeLabel, '', '非法时间不该显示标签')
  }],

  ['会话列表把时间字段一起下发（前端不必自己算）', () => {
    resetSessions()
    const turn = runAgent('上月各渠道营收怎么样？', { scope: 'agui' })
    const list = listSessions('agui')
    const item = list.find((s) => s.threadId === turn.threadId)
    ok(item, '会话列表里找不到刚建的这段')
    ok(['today', 'yesterday', 'earlier'].includes(item.bucket), `分组键不对：${item.bucket}`)
    ok(typeof item.timeLabel === 'string', '没下发时间标签')
    ok(item.timeLabel.length > 0, '时间标签是空的')
  }],

  ['A2UI 多轮并存：每轮各有自己的 surface，互不覆盖', () => {
    const a2ui = readSrc('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    /* 以前只有「当前轮」有 store，历史界面退化成一行标签；
       现在按轮次各建一份 store，消息流里才能一路翻看每块界面。 */
    ok(a2ui.includes('storesByTurn'), 'A2UI 页没有按轮次存 store')
    ok(a2ui.includes('buildStore'), 'A2UI 页没有逐轮归约')
    ok(a2ui.includes('turn.id === activeId'), 'A2UI 页没标出当前轮次')
  }],

  ['视觉层：聊天骨架样式齐全，且走主题变量', () => {
    const scss = readSrc(`${CHAT_DIR}/chat-shell.scss`)
    ok(scss.includes('.chat-shell'), '缺窗口样式')
    ok(scss.includes('.chat-composer'), '缺输入区样式')
    ok(scss.includes('.chat-empty'), '缺空状态样式')
    /* 配色必须走主题变量，禁写死颜色（暗色主题要能跟随） */
    ok(scss.includes('var(--c-'), '样式没走主题变量')
    ok(!/background:\s*#(fff|ffffff|1677ff)/i.test(scss), '样式里写死了颜色')
  }],

  ['开发者选项：「试试这样问」整套都在里面（对话进行中也能调起）', () => {
    const panel = readSrc(`${CHAT_DIR}/ChatDevPanel.jsx`)
    ok(panel.includes('groups'), '开发者面板没接分组数据')
    ok(panel.includes('onPick'), '开发者面板没有回调入口')

    /* 两个页面都要把它装进开发者选项，且传的是**三组**预置问题 */
    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('ChatDevPanel'), `${page} 的开发者选项没装预置问题面板`)
      ok(src.includes('onPick'), `${page} 没把预置问题接到提问动作上`)
      /* 引导卡与开发者选项共用同一份分组：分类两边必须一致 */
      ok(
        /<ChatDevPanel[\s\S]*?groups=\{suggestionGroups\}/.test(src),
        `${page} 的开发者选项应与引导卡共用 suggestionGroups`,
      )
      ok(
        /<ChatSuggestions[\s\S]*?groups=\{suggestionGroups\}/.test(src),
        `${page} 的引导卡应使用同一份 suggestionGroups`,
      )
      /* 三组都要在：示例问题 / 实战案例 / 随便问 */
      ok(src.includes('catalog.intentExamples'), `${page} 少了「示例问题」这一组`)
      ok(src.includes('catalog.workCases'), `${page} 少了「实战案例」这一组`)
      ok(src.includes('catalog.generalExamples'), `${page} 少了「随便问」这一组`)
    }
  }],

  ['预置问题归一化：字符串与案例对象都能用，两处共用一份', () => {
    /* 「试试这样问」有两类条目：
         字符串 —— 示例问题 / 随便问（「上月各渠道营收怎么样？」）
         对象   —— 实战案例 { id, zh, group, userText }
       引导卡与开发者选项都要渲染它们，所以归一化必须共用一份，
       否则两边分类会走样（用户看到「这边有分类、那边没有」）。 */
    const groups = normalizePresetGroups([
      { label: '示例问题', items: ['上月各渠道营收怎么样？', '  ', ''] },
      {
        label: '实战案例',
        items: [
          { id: 'case-support', zh: '客服 · 签收未收到', group: '客服', userText: '客户说 A-2291 显示已签收但没收到。' },
          { id: 'bad', zh: '空问句', userText: '  ' },
        ],
      },
    ])

    eq(groups.length, 2, '两个分组都该保留')
    eq(groups[0].items.length, 1, '空字符串要被丢掉')
    eq(groups[0].items[0].text, '上月各渠道营收怎么样？', '字符串条目的正文不对')

    /* 案例对象：显示短标题，提问用完整问句 */
    eq(groups[1].items.length, 1, '空问句的案例要被丢掉')
    eq(groups[1].items[0].label, '客服 · 签收未收到', '案例应显示短标题')
    eq(groups[1].items[0].text, '客户说 A-2291 显示已签收但没收到。', '案例应保留完整问句用于提问')
    ok(groups[1].items[0].hint.includes('客服'), '提示里应带短标题')

    /* 搜索：标题与问句都参与匹配 */
    const hit = filterPresetGroups(groups, '签收')
    eq(hit.length, 1, '按问句片段也能搜到')
    eq(hit[0].items.length, 1, '命中数不对')
    const miss = filterPresetGroups(groups, '不存在的词')
    eq(miss.length, 0, '搜不到时应返回空')
  }],

  ['引导卡收敛：每组只露几条 + 展开全部（真实产品不做列表）', () => {
    /* 真实产品（ChatGPT / Claude / 豆包）的空状态只给 4~6 个建议。
       本仓库两组共 23 条，全铺开会把输入区顶到屏幕外 —— 那不是引导，是列表。 */
    const panel = readSrc(`${CHAT_DIR}/ChatSuggestions.jsx`)
    ok(panel.includes('DEFAULT_VISIBLE'), '引导卡没定义默认露出条数')
    ok(panel.includes('visiblePerGroup'), '引导卡没支持配置默认条数')
    ok(panel.includes('展开全部'), '引导卡没有「展开全部」入口')
    ok(panel.includes('slice(0, visiblePerGroup)'), '引导卡没按条数截断')
    /* 案例条目用短标题（完整问句留给悬停提示） */
    ok(panel.includes('useShortLabel'), '引导卡没区分短标题 / 完整问句')
  }],

  ['案例库收敛：卡片多时收起来，不一屏铺 23 张', () => {
    /* A2UI 的原语图谱有 23 张卡，全铺开页面被拉得极长。 */
    const gallery = readSrc('src/features/agent-ui/frontend/views/WorkCaseGallery.jsx')
    ok(gallery.includes('DEFAULT_VISIBLE'), '案例库没定义默认展示张数')
    ok(gallery.includes('展开更多'), '案例库没有「展开更多」入口')
    ok(gallery.includes('visibleCount'), '案例库没支持配置展示张数')
  }],

  ['关键数据 vs 处理过程：默认只给结果，过程细节收在开关后面', () => {
    /* 真实产品里 Agent 只返回**关键数据**（答复正文、Agent 查到了什么、产物、要点的确认按钮）。
       「走了哪几步、事件有几个、命中了哪一层」是给开发者看的。

       ⚠️ 工具调用结果属于「结果」不属于「过程」：
       工具返回的是 Agent 查到的**真实数据**（如「6 张票据合计 ¥2,860」），
       藏起来等于用户看不到 Agent 到底查出了什么 —— 那正是他要的答案。
       真正该收的是「调用的参数原文」与「事件计数」。 */
    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('showProcess'), `${page} 没有「显示过程」开关`)
      ok(
        src.includes('useState(false)'),
        `${page} 的「显示过程」应默认关闭（真实产品只给结果）`,
      )
      /* 开关按钮要有（眼睛图标 + 提示文案） */
      ok(src.includes('EyeOutlined'), `${page} 缺「显示处理过程」按钮图标`)
      ok(src.includes('只看关键结果'), `${page} 缺开关的提示文案`)
    }

    /* AG-UI 页：step 归过程；tool 与 artifact / hitl 归结果 */
    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('stepBlocks'), 'AG-UI 页没把进度步骤单独收起来')
    ok(agui.includes('toolBlocks'), 'AG-UI 页没把工具调用单独拆出来')
    ok(agui.includes('resultBlocks'), 'AG-UI 页没保留结果块')
    ok(agui.includes('agui-process'), 'AG-UI 页的过程区块缺样式类')
    /* 工具结果摘要收敛到共享卡片里（页面只负责把 tool.result 传进去） */
    const toolSummary = readSrc(`${CHAT_DIR}/toolSummary.js`)
    ok(toolSummary.includes('summarizeToolResult'), '工具返回没有转成人话摘要')
  }],

  ['处理中状态：点发送后必须有反馈，不能是空气泡', () => {
    /* 真实产品点完发送到出结果之间有个空窗，这时必须有明确的「正在做什么」。
       气泡空着最容易让用户误判成「按钮没点上」。 */
    const bubble = readSrc(`${CHAT_DIR}/ChatBubble.jsx`)
    ok(bubble.includes('typing'), '气泡没有「正在输入」状态')
    ok(bubble.includes('chat-typing__dot'), '气泡没有打字指示器')

    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('typing='), 'AG-UI 页没把 typing 传给气泡')
    ok(agui.includes('describeWorking'), 'AG-UI 页没说明「正在做什么」')
    /* 说明文字必须来自真实事件（步骤名 / 工具名），不是编的 */
    ok(agui.includes('turn?.run?.steps'), 'AG-UI 页的进行中说明没读真实步骤')
  }],

  ['结果可带走：能复制，也能导出为文件', () => {
    /* 真实产品里答复不只��看，还要能拿走 —— 复制一段纯文本不够。 */
    const bubble = readSrc(`${CHAT_DIR}/ChatBubble.jsx`)
    ok(bubble.includes('copyable'), '气泡没有复制能力')
    ok(bubble.includes('exportable'), '气泡没有导出能力')
    ok(bubble.includes('downloadBlob'), '气泡没接下载实现')
    ok(bubble.includes('CopyButton'), '气泡没用轻量复制按钮')
    const copyButton = readSrc(`${CHAT_DIR}/CopyButton.jsx`)
    ok(copyButton.includes('copyText'), '复制按钮没接复制实现')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('exportable'), `${page} 的答复气泡没开导出`)
    }
  }],

  ['历史回填：切回会话时把当时那场对话渲染出来', () => {
    const turn = readSrc(`${CHAT_DIR}/ChatHistoryTurn.jsx`)
    ok(turn.includes('answerText'), '历史回填没用完整正文')
    ok(turn.includes('历史记录'), '历史轮次没标出「历史记录」')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('historyTurns'), `${page} 没有历史回填状态`)
      ok(src.includes('loadHistory'), `${page} 切回会话时没去取历史`)
      ok(src.includes('ChatHistoryTurn'), `${page} 没渲染历史轮次`)
    }
  }],

  ['气泡：助手答复可复制', () => {
    const bubble = readSrc(`${CHAT_DIR}/ChatBubble.jsx`)
    ok(bubble.includes('copyable'), '气泡没有复制开关')
    ok(bubble.includes('CopyButton'), '气泡没用轻量复制按钮')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('copyable'), `${page} 的助手气泡没开复制`)
    }
  }],

  ['滚动容器只有一个：内容层不再重复挂 ref', () => {
    /* 同一个 ref 挂两个元素时，内层会覆盖外层 ——
       滚动容器（ChatShell 的 body）拿不到引用，「跟随到底部」就失效了。
       注意：① 注释里提到 ref 也会被匹配上；② `bodyRef=` 里的 "ref=" 要排除。 */
    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const raw = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      /* 剥掉块注释与行注释，避免说明文字被当成代码 */
      const code = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
      const bodyRefs = (code.match(/bodyRef=\{streamRef\}/g) || []).length
      eq(bodyRefs, 1, `${page} 的滚动容器引用应挂在 ChatShell 的 bodyRef 上`)
      /* 独立 ref：前面不是字母（排除 bodyRef 这类 prop 名） */
      const plainRefs = (code.match(/[^a-zA-Z]ref=\{streamRef\}/g) || []).length
      eq(plainRefs, 0, `${page} 的内容层不该再挂 ref（会覆盖 bodyRef）`)
    }
  }],

  ['历史提问可复制：抽屉与回填气泡都能把当时那句话带走', () => {
    /* 回看历史时最常见的动作就是把当时的问句 / 答复复制出来再用一次。
       抽屉里的行没有气泡那么大，所以单独抽一个紧凑的可复制文本组件。 */
    const copyable = readSrc(`${CHAT_DIR}/CopyableText.jsx`)
    ok(copyable.includes('CopyButton'), '可复制文本没用轻量复制按钮')
    const copyButton = readSrc(`${CHAT_DIR}/CopyButton.jsx`)
    ok(copyButton.includes('copyText'), '可复制文本没接复制实现')
    ok(copyButton.includes('CopyOutlined'), '可复制文本缺复制图标')

    const history = readSrc(`${CHAT_DIR}/ChatHistoryTurn.jsx`)
    ok(/<ChatBubble[^>]*role="user"[^>]*copyable/.test(history), '历史问句气泡不能复制')
    ok(history.includes('exportable'), '历史答复气泡不能导出')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('CopyableText'), `${page} 的历史抽屉没用可复制文本`)
      ok(src.includes('复制当时的提问'), `${page} 抽屉里的问句没有复制入口`)
      ok(src.includes('复制当时的答复'), `${page} 抽屉里的答复没有复制入口`)
      ok(/<ChatBubble[^>]*role="user"[^>]*copyable/.test(src), `${page} 实时用户提问不能复制`)
    }
  }],

  ['显示选项：过程 / 解释 / surface 三者独立且默认隐藏', () => {
    /* 真实产品默认只给结果。「怎么处理」是过程；「为什么这么回」是解释；
       surface / threadId 是技术标识 —— 三类都要能单独选择显示，默认全关。 */
    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      for (const key of ['showProcess', 'showExplanations', 'showSurface']) {
        ok(
          src.includes(`const [${key}, set${key[0].toUpperCase()}${key.slice(1)}] = useState(false)`),
          `${page} 的 ${key} 开关缺失或默认打开`,
        )
      }
      ok(src.includes('SlidersOutlined'), `${page} 缺「显示选项」入口图标`)
      ok(src.includes('显示选项'), `${page} 缺「显示选项」面板`)
      ok(src.includes('技术解释'), `${page} 缺技术解释开关`)
      ok(src.includes('surface 标识'), `${page} 缺 surface 开关`)
    }

    /* 解释类内容必须真的被开关挡住，不能只是摆个开关 */
    const agui = readSrc('src/pages/AguiCasesDemo/ChatPanel.jsx')
    ok(agui.includes('showExplanations && turn.answer?.context?.followUp'), 'AG-UI 上下文提示没被解释开关挡住')
    ok(agui.includes('showExplanations && turn.remote'), 'AG-UI 协议说明没被解释开关挡住')
    ok(agui.includes('showSurface && turn.surfaceId'), 'AG-UI 的 surface 标识没被开关挡住')

    const a2ui = readSrc('src/pages/A2uiCasesDemo/ChatPanel.jsx')
    ok(a2ui.includes('showExplanations && turn.answer?.context?.followUp'), 'A2UI 上下文提示没被解释开关挡住')
    ok(a2ui.includes('showSurface && turn.messages.length'), 'A2UI 原始消息（含 surface id）没被开关挡住')
    ok(!a2ui.includes('后续动作（闭环）'), 'A2UI 还留着开发术语「闭环」')

    /* 历史回填也守同一套显示选项，不能实时隐藏、回看却漏出来 */
    const history = readSrc(`${CHAT_DIR}/ChatHistoryTurn.jsx`)
    ok(history.includes('showSurface && item.surface'), '历史回看的 surface 没被开关挡住')
    ok(history.includes('showExplanations && isResume'), '历史回看的决策标记没被解释开关挡住')
  }],

  ['主流助手风格：用户气泡中性、复制轻量、工具结果不写 TOOL', () => {
    const scss = readSrc(`${CHAT_DIR}/chat-shell.scss`)
    ok(scss.includes('浅蓝灰圆角块'), '用户气泡没有走浅蓝灰 WorkBuddy 风格')
    ok(scss.includes('正文像普通段落一样铺开'), '助手消息没有去掉白底卡片')
    ok(scss.includes('opacity: 0.72'), '操作图标没有常显')
    ok(scss.includes('.chat-iconbtn'), '轻量图标按钮样式缺失')
    ok(scss.includes('&__points'), '长串要点布局样式缺失')
    ok(scss.includes('.chat-toolcard'), '工具结果卡样式缺失')

    const bubble = readSrc(`${CHAT_DIR}/ChatBubble.jsx`)
    ok(bubble.includes('MessageText'), '气泡正文没有结构化排版')

    const toolCard = readSrc(`${CHAT_DIR}/ToolResultCard.jsx`)
    ok(toolCard.includes('数据查询'), '工具卡没有用户可读的标题')
    ok(!toolCard.includes('TOOL'), '工具卡还把协议字样 TOOL 露给用户')

    for (const page of ['AguiCasesDemo', 'A2uiCasesDemo']) {
      const src = readSrc(`src/pages/${page}/ChatPanel.jsx`)
      ok(src.includes('CopyableText'), `${page} 的历史抽屉没用轻量复制文本`)
    }
    const history = readSrc(`${CHAT_DIR}/ChatHistoryTurn.jsx`)
    ok(history.includes('ToolResultCard'), '历史回看没用统一工具结果卡')
  }],

  ['正文结构化：要点、键值、表格都能从纯文本里解析出来', () => {
    const points = parseMessageText([
      '北京现在 26℃，晴，体感 25℃，湿度 60%。',
      '数据来自 Open-Meteo，观测时间 15:00，获取时间 15:01。',
    ])
    ok(points.some((block) => block.kind === 'points'), '逗号分隔的多字段没有拆成要点')
    ok(points.some((block) => block.source), '数据来源没有被标成来源行')

    const facts = parseMessageText('城市：北京\n温度：26℃')
    eq(facts.length, 1, '连续键值行应并成一块')
    eq(facts[0].kind, 'facts', '键值行没有解析成事实卡')
    eq(facts[0].items.length, 2, '键值条数不对')

    const table = parseMessageText('| 项目 | 数值 |\n| --- | --- |\n| 温度 | 26℃ |')
    ok(table.some((block) => block.kind === 'table'), 'Markdown 表格没有被解析')
    eq(table.find((block) => block.kind === 'table').rows.length, 2, '表格分隔行应被过滤')
  }],
]
