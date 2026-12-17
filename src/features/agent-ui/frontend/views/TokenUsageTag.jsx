/**
 * TokenUsageTag.jsx · 对话气泡的 token 用量标签（AG-UI / A2UI 案例页共用）
 * ===============================================================
 * 只吃 props.usage（后端 answer.usage / 收尾帧 usage 透传），纯渲染、零计算。
 * 权威用量（案例自带）直接显示数值；普通轮次的估算用量标「估算」，
 * 让「普通提问也有 token 消耗」可见，同时如实区分口径，不冒充权威数据。
 */
import { memo } from 'react'
import { Tag } from 'antd'

function TokenUsageTag({ usage }) {
  if (!usage) return null
  const prompt = Number(usage.prompt) || 0
  const completion = Number(usage.completion) || 0
  const total = Number.isFinite(usage.total) ? usage.total : prompt + completion
  const suffix = usage.estimated ? '（估算）' : (usage.partial ? '（部分）' : '')
  return (
    <Tag color="geekblue" className="agui-usage">
      {`token · 输入 ${prompt} / 输出 ${completion} / 合计 ${total}${suffix}`}
    </Tag>
  )
}

export default memo(TokenUsageTag)
