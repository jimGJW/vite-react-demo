/**
 * Assistants · 助手中心组合件（对外统一出口）
 * ===============================================================
 * 谁在它：Layout 挂 <Assistants />；页面层用 useAssistants() / openAssistant()。
 * 改坏影响：AI Agent 与语音助手两个全局面板整体不可用。
 * 结构：AssistantHost 渲染 GlobalAgent + VoiceAssistantPanel + QuickAssistant 三件套；
 * 外层无 AssistantProvider 时会自建一个，保证单独使用也能跑。
 * 依赖/插件：react（Hooks）；本目录内 AssistantContext / GlobalAgent / VoiceAssistantPanel / QuickAssistant。
 *
 * 性能约定（2026-11-11 批次）：两个重面板一律 React.lazy 按需加载。
 * 它们静态可达会把 echarts（ChatBot 图表卡）与 transformers（Whisper 语音）
 * 拖进每个路由的首屏（实测首屏 JS 基线 ~958K gz，其中约 231K 是 echarts）。
 * QuickAssistant（悬浮键）保持静态——它是常驻入口且只依赖已在基线内的 Utils/i18n。
 * 页面层需要单独用某个面板时，请直接 import 子路径（如 ./VoiceAssistantPanel.jsx），
 * 不要从本文件 re-export——那会把模块拉回静态依赖图，懒加载即失效。
 */
import { lazy, Suspense, useCallback } from 'react'
import { AssistantProvider, useAssistants, TARGET } from './AssistantContext.jsx'

import QuickAssistant from './QuickAssistant.jsx'

/* 按需加载：用户点开面板前只下载壳；GlobalAgent 链（UniversalPageAgent → ChatBot →
   echarts vendor）与 VoiceAssistantPanel 链合计 600K+ gz，不应压在首屏 */
const GlobalAgent = lazy(() => import('../GlobalAgent/index.jsx'))
const VoiceAssistantPanel = lazy(() => import('./VoiceAssistantPanel.jsx'))

/**
 * 内部宿主：消费助手中心上下文，把状态接到两个面板与快捷键上。
 * @param {object} props
 * @param {Array<{to:string,label?:string,icon?:string}>} [props.pages] 快捷助手键的跳转页面列表
 * @param {Array<object>} [props.quickItems] 完全自定义快捷助手键菜单项
 * @param {object} [props.voiceProps] 透传给 VoiceAssistantPanel 的额外属性
 * @returns {JSX.Element}
 */
function AssistantHost({ pages, quickItems, voiceProps }) {
  const { active, close, toggle, agentTask, consumeAgentTask, sendToAgent, visible } = useAssistants()

  // Agent 面板开关变化：同步到助手中心上下文
  const handleAgentOpenChange = useCallback(
    (next) => {
      if (next) toggle(TARGET.AGENT)
      else close(TARGET.AGENT)
    },
    [toggle, close],
  )

  // 语音面板也要传 onOpenChange，否则其内置快捷键（Ctrl+Shift+V）在受控模式下无效
  const handleVoiceOpenChange = useCallback(
    (next) => {
      if (next) toggle(TARGET.VOICE)
      else close(TARGET.VOICE)
    },
    [toggle, close],
  )

  return (
    <>
      {/* AI Agent：受控模式，保留自带🤖悬浮气泡作为全局唤醒入口（与⚡快捷键并存）。
          气泡默认停靠右上偏中、⚡键在右下，两者不重叠；开合状态与助手中心同步。
          fallback 用 null：面板打开前无 DOM，打开瞬间由 Suspense 兜底 */}
      <Suspense fallback={null}>
        <GlobalAgent
          open={active === TARGET.AGENT}
          onOpenChange={handleAgentOpenChange}
          hideBubble={!visible}
          pendingTask={agentTask}
          onPendingTaskConsumed={consumeAgentTask}
        />

        {/* 语音助手：受控模式，识别结果可一键转交 AI Agent */}
        <VoiceAssistantPanel
          open={active === TARGET.VOICE}
          onOpenChange={handleVoiceOpenChange}
          onSendToAgent={sendToAgent}
          enableShortcut
          {...voiceProps}
        />
      </Suspense>

      {/* 可拖动快捷助手键：开关上面两个面板 + 页面快捷跳转（常驻，保持静态导入）。
          顶栏「助手」开关可整体隐藏入口（面板仍可被快捷键/命令式唤起） */}
      {visible && <QuickAssistant pages={pages} items={quickItems} />}
    </>
  )
}

/**
 * 助手中心组合件 —— 渲染两个助手面板 + 可拖动快捷助手键。
 *
 * 通常两处配合：
 *   // App.jsx：Provider 放在路由外层，任意页面都能 useAssistants()
 *   <AssistantProvider><Routes>...<Routes></AssistantProvider>
 *
 *   // Layout.jsx：面板与快捷助手键挂在这里
 *   <Assistants />
 *
 * 若外层没有 Provider，<Assistants /> 会自建一个，保证单独使用也能跑起来。
 *
 * props:
 * - pages        快捷助手键里的跳转页面列表 [{ to, label, icon }]
 * - quickItems   完全自定义快捷助手键的菜单项
 * - voiceProps   透传给 VoiceAssistantPanel 的额外属性
 */
export default function Assistants(props) {
  const ctx = useAssistants()
  // 外层已有 Provider 时直接复用，保证页面与面板共享同一份状态
  if (ctx) return <AssistantHost {...props} />
  return (
    <AssistantProvider>
      <AssistantHost {...props} />
    </AssistantProvider>
  )
}

export { AssistantProvider, useAssistants, TARGET } from './AssistantContext.jsx'
export { openAssistant, closeAssistant, toggleAssistant, controlAssistant } from './AssistantContext.jsx'
/* 注意：不在此 re-export VoiceAssistantPanel / QuickAssistant / GlobalAgent。
   懒加载的所有权归本文件的 lazy()，re-export 会把模块拉回静态图、首屏瘦身失效。
   需要单独用面板的页面请 import 子路径，例如：
   import VoiceAssistantPanel from '@components/Assistants/VoiceAssistantPanel.jsx' */
