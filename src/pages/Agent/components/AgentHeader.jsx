/**
 * AgentHeader.jsx · Agent 控制台顶部标题栏
 * ===============================================================
 * 显示标题、在线脉冲点与当前模式徽标，提供 direct/iframe 模式切换
 * 以及「远端 AG-UI 通道」显隐切换。彩色图标用本地 ColorIcon。
 * 使用方式：仅被 UniversalPageAgent 组装使用；memo 化避免无关重渲染。
 * 文案走 i18n agent.console.* 键；新增的「远端通道」文案直给不新增 i18n 键。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { useI18n } from '@i18n/index.js'

/**
 * 顶部标题栏：显示当前模式并可切换、可展开远端 AG-UI 通道。
 * 直接模式操作当前页 DOM，iframe 模式通过 postMessage 操作内嵌页。
 */
function AgentHeader({ mode, onToggleMode, remoteOpen, onToggleRemote, compact = false }) {
    const { t } = useI18n()
    return (
        <div className="agent-header">
            <div className="agent-title">
                <ColorIcon name="Robot" size={19} className="agent-title-icon" />
                <span>{t('agent.console.title')}</span>
                <span className="agent-title-pulse" title={t('agent.console.online')} />
            </div>
            <div className="agent-header-actions">
                {!compact && (
                    <>
                        <span className={`agent-mode-badge ${mode}`}>{mode === 'direct' ? t('agent.console.modeDirect') : t('agent.console.modeIframe')}</span>
                        <button type="button" className={`agent-remote-toggle ${remoteOpen ? 'is-active' : ''}`} onClick={onToggleRemote} title="切换 AG-UI 远端通道">
                            <ColorIcon name="Global" size={14} /> 远端通道
                        </button>
                        <button type="button" className="agent-mode-toggle" onClick={onToggleMode}>
                            <ColorIcon name="Reload" size={14} /> {t('agent.console.toggleMode')}
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default memo(AgentHeader)
