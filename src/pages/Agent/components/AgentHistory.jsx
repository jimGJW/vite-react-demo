/**
 * AgentHistory.jsx · Agent 执行历史列表
 * ===============================================================
 * 展示每条指令的执行结果：动作链（成功/失败标记）、汇总徽标、时间；
 * 支持复制指令、重新执行（onRedo）、仅重试失败项（onRetryFailed）、移除单条（onDismiss）；
 * 每个动作的执行结果由 AgentResultDetail 直接展示（结果优先，不展示协议事件流）。空态给出指令语法示例。
 * 数据来源：UniversalPageAgent 传入的 history 数组（已经筛选后的）。
 * 文案走 i18n agent.history.* 键；新增的升级文案直给不新增 i18n 键。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { actionColorIcon, formatActionText } from '../lib/actionFormat.js'
import AgentResultDetail from './AgentResultDetail.jsx'
import { useI18n } from '@i18n/index.js'

/** 单条历史：指令 + 每个动作的成功/失败标记 */
const HistoryItem = memo(function HistoryItem({ item, onCopy, onRedo, onRetryFailed, onDismiss }) {
    const { t } = useI18n()
    const successCount = item.results?.filter((r) => r.result?.ok).length || 0
    const failCount = (item.results?.length || 0) - successCount
    const badgeCls = item.error ? 'all-fail' : failCount === 0 && successCount > 0 ? 'all-ok' : 'partial'
    const badgeText =
        item.error ? t('agent.history.failBadge') : failCount === 0 && successCount > 0 ? `✓ ${successCount}` : `${successCount}/${successCount + failCount}`

    return (
        <div
            className={`agent-history-item ${item.error ? 'has-error' : ''} ${item.fromVoice ? 'is-voice' : ''}`}
        >
            <div className="agent-history-actions">
                <button type="button" className="agent-history-action-btn" title={t('agent.history.copyTitle')} onClick={() => onCopy(item.task)}>
                    <ColorIcon name="Copy" size={14} />
                </button>
                <button type="button" className="agent-history-action-btn" title={t('agent.history.redoTitle')} onClick={() => onRedo(item.task)}>
                    <ColorIcon name="Redo" size={14} />
                </button>
                {failCount > 0 && !item.error && (
                    <button type="button" className="agent-history-action-btn is-retry" title="仅重试失败的动作" onClick={() => onRetryFailed(item)}>
                        <ColorIcon name="Reload" size={14} />
                    </button>
                )}
                <button type="button" className="agent-history-action-btn is-dismiss" title="移除这条记录" onClick={() => onDismiss(item)}>
                    <ColorIcon name="Delete" size={14} />
                </button>
            </div>
            <div className="agent-history-head">
                <span className="agent-history-task"><ColorIcon name="Edit" size={14} /> {item.task}</span>
                <div className="agent-history-meta">
                    <span className={`agent-history-badge ${badgeCls}`}>{badgeText}</span>
                    <span className="agent-history-time">{item.timestamp}</span>
                </div>
            </div>
            {item.error ? (
                <div className="agent-error-msg"><ColorIcon name="Warning" size={14} /> {item.error}</div>
            ) : (
                <>
                    <div className="agent-history-summary">{item.summary}</div>
                    <div className="agent-action-list">
                        {item.actions?.map((a, i) => (
                            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                <span
                                    className={`agent-action ${item.results[i]?.result?.ok ? 'ok' : 'fail'}`}
                                    title={item.results[i]?.result?.ok ? t('agent.history.success') : item.results[i]?.result?.error || t('agent.history.failBadge')}
                                >
                                    <span className="agent-action-dot" />
                                    <span className="agent-action-icon"><ColorIcon name={actionColorIcon(a.type)} size={14} /></span>
                                    <span className="agent-action-text">{formatActionText(a)}</span>
                                    {!item.results[i]?.result?.ok && (
                                        <span className="agent-action-fail-reason">
                                            {item.results[i]?.result?.error || t('agent.history.failBadge')}
                                        </span>
                                    )}
                                </span>
                                {i < item.actions.length - 1 && <span className="agent-action-arrow">→</span>}
                            </span>
                        ))}
                    </div>
                    {/* 结果详情为主：直接展示 analyze/find/form 等的真实 result.data */}
                    {item.actions?.map((a, i) => (
                        <AgentResultDetail key={`result-${i}`} action={a} result={item.results?.[i]?.result} />
                    ))}
                </>
            )}
        </div>
    )
})

/** 历史记录列表（新在前） */
function AgentHistory({ items, onCopy, onRedo, onRetryFailed, onDismiss, emptyLabel }) {
    const { t } = useI18n()
    const isFiltered = !!emptyLabel
    return (
        <div className="agent-history">
            {items.length === 0 && (
                <div className="agent-empty-hint">
                    <div className="agent-empty-icon"><ColorIcon name="Experiment" size={48} /></div>
                    <div className="agent-empty-title">{isFiltered ? emptyLabel : t('agent.history.emptyTitle')}</div>
                    {!isFiltered && (
                        <div className="agent-empty-sub">
                            {t('agent.history.emptyLine1')}<br />
                            {t('agent.history.emptyLine2')}<br />
                            {t('agent.history.emptyLine3')}
                        </div>
                    )}
                </div>
            )}
            {items.map((item) => (
                <HistoryItem key={item.id || item.timestamp} item={item} onCopy={onCopy} onRedo={onRedo} onRetryFailed={onRetryFailed} onDismiss={onDismiss} />
            ))}
        </div>
    )
}

export default memo(AgentHistory)
