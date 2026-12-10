/**
 * frontend/views/chat/ChatHistoryTurn.jsx · 历史轮次回填气泡
 * ===============================================================
 * 【真实产品里这是什么】
 * 切回一段历史会话时，你看到的是**当时那场对话** —— 不是一句摘要，
 * 也不是空白。真实产品的会话列表点进去就是完整回放。
 *
 * 【为什么以前是空的】
 * 服务端只把每轮的「第一段摘要」存进历史表，回看时最多看到一行字；
 * 切回会话时前端更是直接清空消息区 —— 于是「历史里没有记录」。
 *
 * 【这个组件做什么】
 * 把服务端存下来的那一轮，渲染成和实时对话**长得一样**的气泡：
 * 用户问句在右、Agent 答复在左、工具与产物作为内嵌卡片。
 * 区别只有一处：历史轮次是「已经发生过的」，不能点后续动作
 * （那需要当时的运行上下文），所以标成只读。
 *
 * 【显示选项（11/26）】
 * 回看和实时聊天是同一个产品，默认也只给结果：
 *   · 过程（layer / intent / 工具参数原文）收在 showProcess 后；
 *   · 解释（HITL 决策标记）收在 showExplanations 后；
 *   · surface（界面单元 id / 组件名）收在 showSurface 后。
 * 问句与答复始终可复制 —— 用户回看时最常做的就是拿走当时那句话。
 *
 * 【边界】
 * 纯渲染：内容全部来自服务端下发的 history 记录，本文件不造任何文案。
 */
import { Tag, Typography } from 'antd'
import { ChatBubble } from './ChatBubble.jsx'
import { ToolResultCard } from './ToolResultCard.jsx'
import { ArtifactView } from '../ArtifactView.jsx'
import { pickRouteArtifact } from './projectTurn.js'
import './chat-shell.scss'

const { Text } = Typography

/**
 * 历史轮次回填气泡。
 *
 * @param {object} props
 * @param {object} props.item 服务端存的那一轮
 *   { question, answer, answerText, layer, caseId, intent, tool, artifacts, surface, decision, at }
 * @param {string} [props.timeLabel] 服务端算好的时间标签（避免前端在渲染期取当前时间）
 * @param {boolean} [props.showProcess=false] 是否显示过程标签与工具原文
 * @param {boolean} [props.showExplanations=false] 是否显示决策等解释性标记
 * @param {boolean} [props.showSurface=false] 是否显示界面单元标识
 * @param {Array<object>} [props.routeModules=[]] 项目路由真源（目录下发）；历史缺产物时据此回退
 * @returns {JSX.Element} 一轮历史
 */
export function ChatHistoryTurn({
  item,
  timeLabel = '',
  showProcess = false,
  showExplanations = false,
  showSurface = false,
  routeModules = [],
}) {
  if (!item) return null
  /* 正文优先用完整分段；老数据只有摘要时退回摘要 */
  const segments = Array.isArray(item.answerText) && item.answerText.length
    ? item.answerText
    : (item.answer ? [item.answer] : [])
  /* HITL 续跑那一轮：问句是「【确认执行】」这种标记 */
  const isResume = item.layer === 'resume'
  /* 项目导览轮次：优先显示历史自带的完整产物，老数据回退到目录真源 */
  const routeArtifact = pickRouteArtifact(item, routeModules)
  const hasRoutes = Boolean(routeArtifact)

  return (
    <div className="chat-history">
      <ChatBubble role="user" text={item.question || ''} copyable />

      <ChatBubble
        role="assistant"
        copyable
        exportable
        exportName={`history-${item.threadId || 'turn'}`}
        text={segments.join('\n')}
        meta={(
          <>
            <Tag color="default">{'历史记录'}</Tag>
            {showProcess && item.layer && !isResume ? <Tag color="blue">{`layer · ${item.layer}`}</Tag> : null}
            {showProcess && item.intent ? <Tag color="cyan">{item.intent}</Tag> : null}
            {showProcess && item.caseId ? <Tag color="geekblue">{item.caseId}</Tag> : null}
            {showExplanations && isResume && item.decision ? (
              <Tag color="orange">{`决策 · ${item.decision}`}</Tag>
            ) : null}
            {timeLabel ? (
              <Text type="secondary" className="agui-demo__hint">{timeLabel}</Text>
            ) : null}
          </>
        )}
      >
        {item.tool ? (
          <ToolResultCard name={item.tool.name} result={item.tool.result} showProcess={showProcess} />
        ) : null}

        {Array.isArray(item.artifacts) && item.artifacts.length ? (
          <div className="chat-history__artifacts">
            {item.artifacts.map((a, i) => (
              <Tag key={a.id || i} color="geekblue">{a.kind || 'artifact'}{a.title ? ` · ${a.title}` : ''}</Tag>
            ))}
          </div>
        ) : null}

        {hasRoutes ? (
          <ArtifactView artifact={{ ...routeArtifact, kind: 'routes' }} />
        ) : null}

        {showSurface && item.surface ? (
          <div className="chat-history__surface">
            <Tag color="cyan">{`界面 · ${item.surface.surfaceId || '—'}`}</Tag>
            {item.surface.title ? (
              <Text strong>{item.surface.title}</Text>
            ) : null}
            {Array.isArray(item.surface.components) && item.surface.components.length ? (
              <div className="chat-history__components">
                {item.surface.components.map((c) => (
                  <Tag key={c}>{c}</Tag>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </ChatBubble>
    </div>
  )
}

export default ChatHistoryTurn
