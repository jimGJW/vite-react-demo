/**
 * AgentShortcuts.jsx · Agent 快捷指令条
 * ===============================================================
 * 一键执行示例指令，既是快捷入口也是指令语法示例。
 * 数据来源：lib/actionFormat.js 的 SHORTCUTS 常量。
 * 文案/标签走 i18n agent.shortcuts.* 键（新增键走 scripts/i18n-set.mjs）。
 */
import { memo } from 'react'
import { SHORTCUTS } from '../lib/actionFormat.js'
import { useI18n } from '@i18n/index.js'

/** 一键执行示例：既是快捷入口，也是给用户看的指令语法示例 */
function AgentShortcuts({ onRun }) {
    const { t } = useI18n()
    return (
        <div className="agent-shortcuts">
            <span className="agent-shortcut-label">{t('agent.shortcuts.title')}</span>
            {SHORTCUTS.map((s) => (
                <button
                    key={s.label}
                    type="button"
                    className="agent-shortcut"
                    onClick={() => onRun(s.label)}
                    title={t('agent.shortcuts.runTip', { label: s.label })}
                >
                    <span className="agent-shortcut-emoji">{s.emoji}</span>
                    <span>{s.label}</span>
                    <span className={`agent-shortcut-tag ${s.cls}`}>{s.tag}</span>
                </button>
            ))}
        </div>
    )
}

export default memo(AgentShortcuts)
