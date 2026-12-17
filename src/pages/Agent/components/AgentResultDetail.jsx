/**
 * AgentResultDetail.jsx · 动作执行结果详情（结果优先展示）
 * ===============================================================
 * 把每个动作 result.data 里的真实字段渲染成可读的结果卡片，
 * 让「分析页面」直接看到按钮/输入框/链接等统计，而不是只看到折叠的 AG-UI 事件流。
 *
 * 设计原则：
 *   · 全部来自 executeActions 的真实 result.data，零编造、零占位数字。
 *   · 按 action.type 选择渲染形态；无 data 的动作不渲染（避免空卡片）。
 *   · AG-UI 事件流退到次要位置，由调用方折叠展示。
 *
 * 数据来源：UniversalPageAgent → AgentHistory 传入的 { action, result }。
 * 改坏影响：分析结果不可见 / 结果卡片白屏。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'

/** 统计 Chip：label + 真实数值 */
function StatChip({ label, value, icon }) {
    return (
        <span className="agent-result-chip">
            {icon && <ColorIcon name={icon} size={13} />}
            <span className="agent-result-chip-label">{label}</span>
            <strong className="agent-result-chip-value">{value}</strong>
        </span>
    )
}

/** 文本列表（最多 n 条，超出计数） */
function TextList({ label, items, max = 6 }) {
    if (!Array.isArray(items) || !items.length) return null
    const shown = items.slice(0, max).map((x, i) => {
        const text = typeof x === 'string' ? x : x?.text || x?.name || x?.placeholder || x?.type || ''
        return text ? <span key={i} className="agent-result-list-item">{text}</span> : null
    }).filter(Boolean)
    if (!shown.length) return null
    return (
        <div className="agent-result-list">
            <span className="agent-result-list-label">{label}（{items.length}）：</span>
            <div className="agent-result-list-items">
                {shown}
                {items.length > max && <span className="agent-result-list-more">…另 {items.length - max} 项</span>}
            </div>
        </div>
    )
}

/** analyze 结果：页面结构统计 */
function AnalyzeResult({ data }) {
    const buttons = data.buttons || []
    const inputs = data.inputs || []
    const links = data.links || []
    const selects = data.selects || []
    const forms = data.forms || []
    const tables = data.tables || []
    return (
        <div className="agent-result-detail is-analyze">
            <div className="agent-result-head">
                <ColorIcon name="Experiment" size={14} /> <strong>页面分析结果</strong>
                {data.title ? <span className="agent-result-source" title={data.url || ''}>{data.title}</span> : null}
            </div>
            <div className="agent-result-chips">
                <StatChip label="按钮" value={buttons.length} icon="Aim" />
                <StatChip label="输入框" value={inputs.length} icon="Edit" />
                <StatChip label="链接" value={links.length} icon="Link" />
                <StatChip label="下拉框" value={selects.length} icon="CheckCircle" />
                <StatChip label="表单" value={forms.length} icon="Form" />
                <StatChip label="表格" value={tables.length} icon="Table" />
            </div>
            <TextList label="按钮" items={buttons.map((b) => b.text).filter(Boolean)} />
            <TextList label="输入框" items={inputs.map((i) => i.placeholder || i.name || i.type).filter(Boolean)} />
            <TextList label="链接" items={links.map((a) => a.text).filter(Boolean)} />
        </div>
    )
}

/** find / findAndHover 结果：找到的元素 */
function FindResult({ data }) {
    const found = Array.isArray(data) ? data : data?.found || []
    return (
        <div className="agent-result-detail">
            <div className="agent-result-head"><ColorIcon name="FileSearch" size={14} /> <strong>找到 {found.length} 个元素</strong></div>
            <TextList label="元素" items={found.map((f) => f.text || f.tag || f)} />
        </div>
    )
}

/** form-fill / detectForm 结果 */
function FormResult({ data, type }) {
    const fields = data.fields || []
    const isFill = type === 'form-fill'
    return (
        <div className="agent-result-detail">
            <div className="agent-result-head">
                <ColorIcon name="Form" size={14} />
                <strong>{isFill ? `已填 ${data.filled?.length ?? 0} 个字段` : `检测到 ${data.fieldCount ?? fields.length} 个字段`}</strong>
            </div>
            <TextList label="字段" items={fields.map((f) => f.name || f.names?.[0] || f.placeholder)} />
            {data.hint && <div className="agent-result-hint">{data.hint}</div>}
        </div>
    )
}

/** 通用结果：把 data 里的标量字段列出来 */
function GenericResult({ data }) {
    const pairs = Object.entries(data || {}).filter(([, v]) =>
        v !== null && v !== undefined && typeof v !== 'object' && String(v).length < 80,
    )
    if (!pairs.length) return null
    return (
        <div className="agent-result-detail">
            <div className="agent-result-head"><ColorIcon name="CheckCircle" size={14} /> <strong>执行结果</strong></div>
            <div className="agent-result-kv">
                {pairs.map(([k, v], i) => (
                    <span key={i} className="agent-result-kv-item"><b>{k}</b>：{String(v)}</span>
                ))}
            </div>
        </div>
    )
}

/** 单个动作的结果详情；失败动作显示错误原因，不渲染 data */
function AgentResultDetail({ action, result }) {
    if (!result) return null
    if (!result.ok) {
        return (
            <div className="agent-result-detail is-error">
                <ColorIcon name="Warning" size={14} /> <span>{result.error || '执行失败'}</span>
            </div>
        )
    }
    const data = result.data
    if (!data || (typeof data === 'object' && !Array.isArray(data) && !Object.keys(data).length)) return null

    switch (action?.type) {
        case 'analyze': return <AnalyzeResult data={data} />
        case 'find': return <FindResult data={data} />
        case 'form-fill':
        case 'form-detect': return <FormResult data={data} type={action.type} />
        case 'click':
        case 'navigate':
        case 'type':
        case 'search':
        case 'scroll':
        case 'press':
        case 'reload':
        case 'back':
        case 'forward':
        case 'wait':
        case 'form-submit':
        case 'form-clear': return <GenericResult data={data} />
        default: return null
    }
}

export default memo(AgentResultDetail)
