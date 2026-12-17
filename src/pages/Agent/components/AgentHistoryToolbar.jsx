/**
 * AgentHistoryToolbar.jsx · 执行历史工具栏（搜索 / 状态筛选 / 导出）
 * ===============================================================
 * 对历史记录做即时筛选与 JSON 导出，逻辑全在 lib/historyTools.js 纯函数里。
 * 中文文案直给——本次升级不新增 i18n 键。
 *
 * 数据来源：UniversalPageAgent 传入的筛选 state + 回调；导出走 exportHistoryJson。
 * 改坏影响：历史筛选失效、导出按钮点不动或导出内容为空。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'

const STATUS_TABS = [
    { key: 'all', label: '全部' },
    { key: 'success', label: '成功' },
    { key: 'fail', label: '失败' },
    { key: 'error', label: '异常' },
]

/** 历史工具栏：搜索框 + 状态页签 + 导出按钮 */
function AgentHistoryToolbar({ query, onQueryChange, status, onStatusChange, onExport, total, visible }) {
    return (
        <div className="agent-history-toolbar">
            <div className="agent-history-search">
                <ColorIcon name="Search" size={14} />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder="搜索指令 / 动作…"
                    aria-label="搜索执行历史"
                />
            </div>
            <div className="agent-history-tabs" role="tablist" aria-label="按状态筛选">
                {STATUS_TABS.map((tab) => (
                    <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={status === tab.key}
                        className={`agent-history-tab ${status === tab.key ? 'is-active' : ''}`}
                        onClick={() => onStatusChange(tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <span className="agent-history-count">{visible}/{total}</span>
            <button type="button" className="agent-history-export" onClick={onExport} disabled={total === 0} title="导出执行历史为 JSON">
                <ColorIcon name="Save" size={14} /> 导出
            </button>
        </div>
    )
}

export default memo(AgentHistoryToolbar)
