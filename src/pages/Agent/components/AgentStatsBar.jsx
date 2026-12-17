/**
 * AgentStatsBar.jsx · Agent 执行统计条
 * ===============================================================
 * 展示执行次数、成功/失败动作数、语音次数与成功率（按阈值着色），
 * 有历史时提供清空按钮。彩色图标用本地 ColorIcon，成功率颜色改 CSS 类（去掉内联硬编码色）。
 * 数据来自 UniversalPageAgent 的 summarizeHistory 统计。
 * 文案走 i18n agent.stats.* 键。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { useI18n } from '@i18n/index.js'

/** 执行统计条：成功/失败动作数、语音次数、成功率 */
function AgentStatsBar({ stats, onClear }) {
    const { t } = useI18n()
    const rateCls = stats.successRate == null ? '' : stats.successRate >= 90 ? 'is-good' : stats.successRate >= 60 ? 'is-mid' : 'is-low'
    return (
        <div className="agent-stats-bar">
            <span className="agent-stat-chip total">
                <ColorIcon name="History" size={13} /> {t('agent.stats.execPre')}<strong>{stats.total}</strong>{t('agent.stats.execPost')}
            </span>
            <span className="agent-stat-chip success">
                <ColorIcon name="CheckCircle" size={13} /> {t('agent.stats.successPre')}<strong>{stats.successActions}</strong>
            </span>
            {stats.failActions > 0 && (
                <span className="agent-stat-chip fail">
                    <ColorIcon name="CloseCircle" size={13} /> {t('agent.stats.failPre')}<strong>{stats.failActions}</strong>
                </span>
            )}
            {stats.voiceCount > 0 && (
                <span className="agent-stat-chip voice">
                    <ColorIcon name="Audio" size={13} /> {t('agent.stats.voicePre')}<strong>{stats.voiceCount}</strong>
                </span>
            )}
            {stats.successRate != null && (
                <span className={`agent-stat-chip rate ${rateCls}`}>
                    <ColorIcon name="Dashboard" size={13} /> {t('agent.stats.ratePre')}<strong>{stats.successRate}{t('agent.stats.ratePost')}</strong>
                </span>
            )}
            <span className="agent-stat-spacer" />
            {stats.total > 0 && (
                <button type="button" className="agent-clear-btn" onClick={onClear} title={t('agent.stats.clearTitle')}>
                    <ColorIcon name="Delete" size={13} /> {t('agent.stats.clear')}
                </button>
            )}
        </div>
    )
}

export default memo(AgentStatsBar)
