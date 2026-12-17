/**
 * FeatureDemoCard.jsx · 版本功能在案例对话里的能力卡（AG-UI / A2UI 案例页共用）
 * ===============================================================
 * 只吃 props.demo（后端 answer.demo 透传），纯渲染、不 import 任何 client /
 * hook / backend / shared，也不自己 fetch（守住 frontend/views 边界守卫）。
 *
 * 能力卡的数据来自 backend/data/aiContent/featureDemo.js，按 kind 分流：
 *   usage / refs / steps / form / video / watermark / toolcall / table / note。
 * 引用 / 用量 / 表单 / 视频 / 水印 / 工具这六种直接复用 ChatBot 已验证的
 * AnswerEnrichments 子组件 —— 两处视觉与行为完全一致。步骤流与表格对照
 * 在本文件内渲染（这两类 ChatBot 侧没有独立可复用的卡）。
 *
 * 中文直给、不新增 i18n 键，颜色走 --c-* 主题变量；数据缺失的块返回 null，
 * 普通轮次（无 answer.demo）整块不渲染，零副作用。
 */
import { memo } from 'react'
import { Tag, Typography } from 'antd'
import {
  AnswerForm, AnswerReferences, AnswerToolCall, AnswerUsage, AnswerVideo, AnswerWatermark,
} from '@components/ChatBot/AnswerEnrichments.jsx'
import './FeatureDemoCard.scss'

const { Text } = Typography

/** 能力类型 → 徽标（与升级清单分类色一致） */
const KIND_META = {
  usage: { label: 'Token 用量', color: 'geekblue' },
  refs: { label: '引用角标', color: 'magenta' },
  steps: { label: '思考步骤', color: 'purple' },
  form: { label: '表单填充', color: 'gold' },
  video: { label: '视频附件', color: 'blue' },
  watermark: { label: '合规水印', color: 'volcano' },
  toolcall: { label: '工具调用', color: 'green' },
  table: { label: '表格修复', color: 'cyan' },
  note: { label: '功能说明', color: 'blue' },
}

/** 步骤 ✓ / … 状态流 */
const StepsCard = memo(function StepsCard({ steps }) {
  if (!Array.isArray(steps) || !steps.length) return null
  return (
    <div className="fd-steps">
      <div className="fd-steps__head">{'已完成思考'}</div>
      {steps.map((s, i) => (
        <div key={`${s.label}-${i}`} className="fd-steps__row">
          <span className="fd-steps__mark">{s.state === 'done' ? '✓' : '…'}</span>
          <span className="fd-steps__label">{s.label}</span>
          {s.ms != null ? <Text type="secondary" className="fd-steps__ms">{`${s.ms}ms`}</Text> : null}
        </div>
      ))}
    </div>
  )
})

/** 表格粘连修复前后对照 */
const TableCard = memo(function TableCard({ table }) {
  if (!table) return null
  return (
    <div className="fd-table">
      <div className="fd-table__col">
        <div className="fd-table__label">{'修复前（粘连成竖线）'}</div>
        <pre className="fd-table__pre is-before">{table.before}</pre>
      </div>
      <div className="fd-table__col">
        <div className="fd-table__label">{'修复后（GFM 表格）'}</div>
        <pre className="fd-table__pre is-after">{table.after}</pre>
      </div>
      {table.note ? <div className="fd-table__note">{table.note}</div> : null}
    </div>
  )
})

/** 结构化演示要点 */
const PointsCard = memo(function PointsCard({ points }) {
  if (!Array.isArray(points) || !points.length) return null
  return (
    <ul className="fd-points">
      {points.map((p, i) => (
        <li key={`${p}-${i}`} className="fd-points__item">
          <span className="fd-points__idx">{i + 1}</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
})

/**
 * 一次把某条助手消息的演示能力全部渲染出来。
 * @param {object} props
 * @param {object} [props.demo] 后端 answer.demo；为空返回 null
 * @returns {JSX.Element|null} 能力卡
 */
function FeatureDemoCard({ demo }) {
  if (!demo || typeof demo !== 'object') return null
  const meta = KIND_META[demo.kind] || KIND_META.note
  /* 引用角标需要正文里出现 [n]，这里给一段带角标的说明，让来源面板可展开 */
  const citationMessage = Array.isArray(demo.refs) && demo.refs.length
    ? `这项能力的依据见 [${demo.refs.map((r) => r.index).join('] [')}]。`
    : ''

  return (
    <div className={`fd-demo fd-demo--${demo.kind || 'note'}`}>
      <div className="fd-demo__head">
        <Tag color={meta.color}>{meta.label}</Tag>
        <Tag className="fd-demo__ver">{String(demo.version || '').toUpperCase()}</Tag>
        <Text type="secondary" className="fd-demo__date">{demo.date}</Text>
      </div>

      <AnswerWatermark text={demo.watermark} />

      <div className="fd-demo__body">
        <PointsCard points={demo.points} />

        {demo.kind === 'table' ? <TableCard table={demo.table} /> : null}
        {demo.kind === 'steps' ? <StepsCard steps={demo.steps} /> : null}
        {demo.kind === 'usage' ? <StepsCard steps={demo.steps} /> : null}
        {demo.kind === 'toolcall' ? <StepsCard steps={demo.steps} /> : null}

        <AnswerToolCall toolCall={demo.toolCall} />
        <AnswerForm form={demo.form} />
        <AnswerVideo video={demo.video} />
        <AnswerReferences refs={demo.refs} message={citationMessage} />
        <AnswerUsage usage={demo.usage} />
      </div>

      <div className="fd-demo__foot">
        <div className="fd-demo__src"><span>{'来源'}</span>{demo.source}</div>
        <div className="fd-demo__src"><span>{'落点'}</span>{demo.landing}</div>
      </div>
    </div>
  )
}

export default memo(FeatureDemoCard)
