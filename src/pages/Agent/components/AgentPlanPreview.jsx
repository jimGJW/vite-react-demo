/**
 * AgentPlanPreview.jsx · 执行计划预览（HITL 人机确认）
 * ===============================================================
 * 指令解析成动作列表后，先展示「将要做什么」再让用户确认执行，
 * 避免点一下就改动当前页 DOM（跳转/点击/填表）带来的误操作。
 * 中文文案直给——本次升级不新增 i18n 键。
 *
 * 数据来源：nlp.js parseToActions 的真实 action 列表 + formatActionText 文案。
 * 改坏影响：确认执行链路失效，或展示的动作与实际执行的不一致。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { actionColorIcon, formatActionText } from '../lib/actionFormat.js'

/** 执行前计划：列出动作、可取消、可确认 */
function AgentPlanPreview({ task, actions, onConfirm, onCancel }) {
    if (!actions?.length) return null
    return (
        <div className="agent-plan-preview" role="dialog" aria-label="执行计划确认">
            <div className="agent-plan-head">
                <span className="agent-plan-icon"><ColorIcon name="SafetyCertificate" size={17} /></span>
                <div className="agent-plan-title">
                    <strong>执行计划确认</strong>
                    <span>共 {actions.length} 个动作 · 确认后依次执行</span>
                </div>
            </div>
            <div className="agent-plan-task">指令：{task}</div>
            <ol className="agent-plan-list">
                {actions.map((action, i) => (
                    <li key={i} className="agent-plan-step">
                        <span className="agent-plan-step-no">{i + 1}</span>
                        <ColorIcon name={actionColorIcon(action.type)} size={15} />
                        <span>{formatActionText(action)}</span>
                    </li>
                ))}
            </ol>
            <div className="agent-plan-actions">
                <button type="button" className="agent-plan-cancel" onClick={onCancel}>取消</button>
                <button type="button" className="agent-plan-confirm" onClick={onConfirm}>
                    <ColorIcon name="PlayCircle" size={15} /> 确认执行
                </button>
            </div>
        </div>
    )
}

export default memo(AgentPlanPreview)
