/**
 * AgentInputRow.jsx · Agent 指令输入行（含斜杠命令面板）
 * ===============================================================
 * 麦克风按钮（useWhisperRecorder 录音/识别）+ 多行输入框 + 执行按钮 + 预览按钮。
 * 关键约定：
 *   · Enter 执行（命令面板打开时先采纳命令）、Shift+Enter 换行；
 *   · 输入以 / 开头弹出命令面板，↑↓ 选择、Tab/Enter 采纳、Esc 关闭；
 *   · 键盘逻辑只做事件派发，命令筛选数据由父级（UniversalPageAgent）真源派生。
 * 彩色图标用本地 ColorIcon。文案走 i18n agent.input.* 键；新增文案直给。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import AgentCommandPalette from './AgentCommandPalette.jsx'
import { useI18n } from '@i18n/index.js'

/**
 * 指令输入行：麦克风 + 多行输入 + 预览 + 执行 + 命令面板。
 * Enter 执行、Shift+Enter 换行；命令面板打开时方向键 / Tab / Enter 用于选择。
 */
function AgentInputRow({
    value, onChange, onExecute, onKeyDown, isLoading, whisper,
    commands = [], activeCommand = -1, onPickCommand, onHoverCommand, onPreview,
    compact = false,
}) {
    const { t } = useI18n()
    const micDisabled = isLoading || !whisper.supported || whisper.recognizing
    const paletteOpen = commands.length > 0 || value === '/'

    return (
        <div className={`agent-input-wrap ${compact ? 'is-compact' : ''}`}>
            {paletteOpen && (
                <AgentCommandPalette
                    items={commands}
                    activeIndex={activeCommand}
                    onPick={onPickCommand}
                    onHover={onHoverCommand}
                />
            )}
            <div className="agent-input-row">
                <button
                    type="button"
                    className={`agent-mic-btn ${whisper.recording ? 'recording' : ''} ${whisper.recognizing ? 'recognizing' : ''}`}
                    onClick={whisper.recording ? whisper.stop : whisper.start}
                    disabled={micDisabled}
                    title={
                        !whisper.supported
                            ? t('agent.input.micUnsupported')
                            : whisper.recording
                              ? t('agent.input.micStopTip')
                              : t('agent.input.micTip')
                    }
                >
                    {whisper.recognizing ? <ColorIcon name="FieldTime" size={18} /> : whisper.recording ? <ColorIcon name="Block" size={18} /> : <ColorIcon name="Audio" size={18} />}
                </button>
                <textarea
                    value={value}
                    onChange={onChange}
                    onKeyDown={onKeyDown}
                    placeholder={t('agent.input.placeholder')}
                    disabled={isLoading}
                    rows={1}
                    className="agent-input"
                    aria-label="指令输入"
                />
                <button
                    type="button"
                    onClick={onPreview}
                    disabled={isLoading || !value.trim()}
                    className="agent-preview-btn"
                    title="预览执行计划（确认后再执行）"
                >
                    <ColorIcon name="Eye" size={15} /> 预览
                </button>
                <button
                    type="button"
                    onClick={onExecute}
                    disabled={isLoading || !value.trim()}
                    className="agent-exec-btn"
                >
                    {isLoading ? (
                        <>
                            <span className="agent-exec-spinner" />
                            {t('agent.input.executing')}
                        </>
                    ) : (
                        <><ColorIcon name="Thunderbolt" size={15} /> {t('agent.input.execute')}</>
                    )}
                </button>
            </div>
        </div>
    )
}

export default memo(AgentInputRow)
