/**
 * frontend/views/chat/ToolResultCard.jsx · 工具结果卡
 * ===============================================================
 * 【为什么没有协议事件字样】
 * 工具事件是 AG-UI 协议里的内部类型，不是给用户看的产品文案。
 * 用户关心的是「Agent 查到了什么」，所以卡片说清结果本身：
 * 天气出温度卡、汇率出换算卡、二维码出可下载图片、行情出涨跌卡 —— 更像产品而不是演示。
 *
 * 【边界】
 * 纯渲染：所有显示值都由 toolVisual.js 从工具真实返回里取出，不造数值；
 * 工具名、参数、返回原文这些协议痕迹收进「处理过程」开关。
 */
import { CheckOutlined, CloseCircleOutlined, DownloadOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { Button, Tooltip } from 'antd'
import { useMemo } from 'react'
import { buildToolVisual } from './toolVisual.js'
import './chat-shell.scss'

/** 原文展示：字符串原样，对象缩进 JSON */
function formatRaw(value) {
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

/** 涨跌趋势 → class（红涨绿跌，遵循 A 股习惯） */
function trendClass(trend) {
  if (trend === 'up') return 'is-up'
  if (trend === 'down') return 'is-down'
  return ''
}

/** 结构化字段网格 */
function FieldGrid({ fields }) {
  if (!fields?.length) return null
  return (
    <div className="chat-toolvis__fields">
      {fields.map((field, i) => (
        <div className="chat-toolvis__field" key={`${field.label}_${i}`}>
          <span className="chat-toolvis__label">{field.label}</span>
          <span className={`chat-toolvis__value ${trendClass(field.trend)}`}>{field.value}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * 工具结果卡。
 *
 * @param {object} props
 * @param {string} [props.name=''] 工具名（仅处理过程里展示）
 * @param {string|object} [props.result=null] 工具返回
 * @param {boolean} [props.showProcess=false] 是否显示工具名与原始返回
 * @returns {JSX.Element} 卡片
 */
export function ToolResultCard({ name = '', result = null, showProcess = false }) {
  const visual = useMemo(() => buildToolVisual(result), [result])
  const done = result !== null && result !== undefined && result !== ''

  const failed = visual?.kind === 'error'
  const empty = visual?.empty === true
  /* 仿后端的 analyze_input 是「输入解析」，不是真实数据查询。
     明确标注离线演示，免得用户把「识别为盘点类」误当成查到了真天气 / 真汇率。
     真后端返回的 query_weather / query_exchange_rate 等真实工具卡不受影响。 */
  const offline = name === 'analyze_input'

  return (
    <div className={`chat-toolcard${failed ? ' is-error' : ''}${offline ? ' is-offline' : ''}`.trim()}>
      <div className="chat-toolcard__head">
        <span className="chat-toolcard__icon">
          {failed ? <CloseCircleOutlined /> : <ThunderboltOutlined />}
        </span>
        <span className="chat-toolcard__title">{visual?.title || '数据查询'}</span>
        <span className={`chat-toolcard__state ${failed ? 'is-error' : offline ? '' : done ? 'is-done' : ''}`.trim()}>
          {failed ? <><CloseCircleOutlined /> 未成功</> : offline ? '离线演示' : done ? <><CheckOutlined /> 已返回</> : '查询中…'}
        </span>
      </div>
      {offline ? (
        <div className="chat-toolcard__offline">本地演示模式：此项是输入解析结果，不是真实工具数据。连接 back-AI 后端后会调用真实工具。</div>
      ) : null}

      {/* 结构化结果：普通用户看到的就是这一块（结果，不是过程） */}
      {empty ? (
        <div className="chat-toolcard__summary">这次没有返回可展示的数据</div>
      ) : visual ? (
        <div className={`chat-toolvis chat-toolvis--${visual.kind}`}>
          {visual.image ? (
            <div className="chat-toolvis__imagewrap">
              <img className="chat-toolvis__image" src={visual.image} alt={visual.imageLabel || '工具生成图片'} />
              <Tooltip title="下载图片">
                <Button
                  size="small"
                  type="text"
                  icon={<DownloadOutlined />}
                  className="chat-toolvis__download"
                  href={visual.image}
                  download={`${visual.title || 'image'}.png`}
                  aria-label="下载图片"
                />
              </Tooltip>
            </div>
          ) : null}
          <FieldGrid fields={visual.fields} />
          {visual.summary && visual.summary !== visual.fields?.map((f) => f.value).join(' · ') ? (
            <div className="chat-toolcard__summary">{visual.summary}</div>
          ) : null}
          {visual.hint ? <div className="chat-toolvis__hint">{visual.hint}</div> : null}
        </div>
      ) : (done ? <div className="chat-toolcard__summary">{String(result)}</div> : null)}

      {showProcess ? (
        <div className="chat-toolcard__raw">
          {name ? <div className="chat-toolcard__rawline"><span>工具</span><code>{name}</code></div> : null}
          {done ? <pre className="chat-toolcard__code">{formatRaw(result)}</pre> : null}
        </div>
      ) : null}
    </div>
  )
}

export default ToolResultCard
