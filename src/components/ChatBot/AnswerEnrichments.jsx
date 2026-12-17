/**
 * AnswerEnrichments.jsx · 助手回答的增强渲染层（opt-in，只由带 answers 解析器的 mock 触发）
 * ===============================================================
 * 把 mobile-old 的几项「答案不只是纯文本」能力真正接进对话气泡：
 *   ① 合规水印 —— 回答上方淡显，用 visibility/opacity 切换不重挂子树
 *   ② 引用角标 —— 正文里的 [n] 角标 + 可点开的来源面板（最多 3 个）
 *   ③ 工具调用卡 —— 识别「关注/不关注」后展示工具执行结果
 *   ④ 表单填充卡 —— 可编辑字段 + 确认回填（代填不代交）
 *   ⑤ 视频附件卡 —— 富媒体附件（accept video 的对话侧对应渲染）
 *   ⑥ token 用量条 —— 本次 prompt / completion 用量，随答案落地
 *
 * 组件全部 React.memo：流式期间正文每帧变，但这些增强字段只在 stop 帧落地一次，
 * memo 保证它们不随正文重渲染。数据缺失时对应块返回 null，普通业务页零影响。
 * 文案中文直给，不新增 i18n 键；颜色走 --c-* 主题变量。
 */

import { memo, useState } from 'react'
import { Button, Input, Tag, Typography } from 'antd'
import {
  CheckCircleFilled,
  LinkOutlined,
  PlayCircleOutlined,
  RightOutlined,
} from '@ant-design/icons'
import { formatUsage } from '@lib/mobileOld/assistantCaps.js'
import './AnswerEnrichments.scss'

const { Text } = Typography

/* ---------------------------------------------------------- ① 合规水印 */
export const AnswerWatermark = memo(function AnswerWatermark({ text }) {
  if (!text) return null
  return <div className="cb-enrich__watermark" aria-label={text}>{text}</div>
})

/* ---------------------------------------------------------- ② 引用角标 + 来源面板 */
export const AnswerReferences = memo(function AnswerReferences({ refs = [], message = '' }) {
  const [open, setOpen] = useState(false)
  // 只认正文里真实出现的角标序号，且最多 3 个（移植自 mobile-old 的引用上限口径）
  const cited = (Array.isArray(refs) ? refs : [])
    .filter((r) => message.includes(`[${r.index}]`))
    .slice(0, 3)
  if (!cited.length) return null

  return (
    <div className="cb-refs">
      <button type="button" className="cb-refs__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <LinkOutlined />
        <span>参考来源 {cited.length}</span>
        <RightOutlined className={`cb-refs__caret ${open ? 'is-open' : ''}`} />
      </button>
      {open && (
        <ul className="cb-refs__list">
          {cited.map((r) => (
            <li key={r.index} className="cb-refs__item">
              <span className="cb-refs__idx">[{r.index}]</span>
              <div className="cb-refs__body">
                <div className="cb-refs__title">{r.title}</div>
                <div className="cb-refs__snippet">{r.snippet}</div>
                <Text className="cb-refs__source" copyable={{ text: r.source }}>{r.source}</Text>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
})

/* ---------------------------------------------------------- ③ 工具调用卡 */
export const AnswerToolCall = memo(function AnswerToolCall({ toolCall }) {
  if (!toolCall) return null
  const done = toolCall.state === 'done'
  return (
    <div className="cb-toolcall">
      <div className="cb-toolcall__head">
        <CheckCircleFilled className={done ? 'is-done' : 'is-run'} />
        <span className="cb-toolcall__label">工具调用 · {toolCall.label}</span>
        <Tag color={done ? 'success' : 'processing'} className="cb-toolcall__tag">{done ? '已执行' : '执行中'}</Tag>
      </div>
      <div className="cb-toolcall__result">{toolCall.result}</div>
    </div>
  )
})

/* ---------------------------------------------------------- ④ 表单填充卡 */
export const AnswerForm = memo(function AnswerForm({ form }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries((form?.fields ?? []).map((f) => [f.key, f.value ?? ''])),
  )
  const [submitted, setSubmitted] = useState(false)
  if (!form) return null

  return (
    <div className="cb-formcard">
      <div className="cb-formcard__head">
        <span>{form.title}</span>
        <Tag color="gold">待确认</Tag>
      </div>
      <div className="cb-formcard__fields">
        {(form.fields ?? []).map((f) => (
          <label key={f.key} className="cb-formcard__field">
            <span>{f.label}</span>
            <Input
              size="small"
              value={values[f.key] ?? ''}
              disabled={submitted}
              onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      <div className="cb-formcard__foot">
        {submitted ? (
          <Text type="success">✓ 已回填，等待人工确认提交</Text>
        ) : (
          <Button size="small" type="primary" onClick={() => setSubmitted(true)}>
            {form.submitLabel || '确认回填'}
          </Button>
        )}
      </div>
    </div>
  )
})

/* ---------------------------------------------------------- ⑤ 视频附件卡 */
export const AnswerVideo = memo(function AnswerVideo({ video }) {
  if (!video) return null
  return (
    <div className="cb-video">
      <div className="cb-video__poster">
        <PlayCircleOutlined />
        <span className="cb-video__duration">{video.duration}</span>
      </div>
      <div className="cb-video__meta">
        <div className="cb-video__title">{video.title}</div>
        <Text type="secondary">{video.size}</Text>
      </div>
    </div>
  )
})

/* ---------------------------------------------------------- ⑥ token 用量条 */
export const AnswerUsage = memo(function AnswerUsage({ usage }) {
  if (!usage) return null
  return <div className="cb-usage">{formatUsage(usage)}</div>
})

/**
 * 一次把某条消息的全部增强渲染出来。放在正文气泡之后、工具栏之前。
 * @param {object} data 助手消息（含 refs/usage/toolCall/form/video/watermark）
 */
export default function AnswerEnrichments({ data }) {
  return (
    <>
      <AnswerToolCall toolCall={data.toolCall} />
      <AnswerForm form={data.form} />
      <AnswerVideo video={data.video} />
      <AnswerReferences refs={data.refs} message={data.message} />
      <AnswerUsage usage={data.usage} />
    </>
  )
}
