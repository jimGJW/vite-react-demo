/**
 * AgentShortcuts.jsx · Agent 快捷指令条
 * ===============================================================
 * 一键执行示例指令，既是快捷入口也是指令语法示例。
 * 数据来源：lib/actionFormat.js 的 SHORTCUTS 常量（每条都能被 NLP 执行）。
 * 彩色图标用本地 ColorIcon，按快捷指令 id 语义映射（替换 emoji）。
 * 文案/标签走 i18n agent.shortcuts.* 键。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { SHORTCUTS } from '../lib/actionFormat.js'
import { useI18n } from '@i18n/index.js'

/** 快捷指令 label → ColorIcon 图标名 */
const SHORTCUT_ICONS = {
    '分析页面': 'Experiment', '向下滚动': 'Down', '跳到首页': 'Home', '填写表单': 'Form',
    '提交表单': 'CheckCircle', '搜索人工智能': 'Search', '刷新页面': 'Reload', '返回上一页': 'ArrowLeft',
}

/** 一键执行示例：既是快捷入口，也是给用户看的指令语法示例 */
function AgentShortcuts({ onRun }) {
    const { t } = useI18n()
    return (
        <div className="agent-shortcuts">
            <span className="agent-shortcut-label"><ColorIcon name="Thunderbolt" size={14} /> {t('agent.shortcuts.title')}</span>
            {SHORTCUTS.map((s) => (
                <button
                    key={s.label}
                    type="button"
                    className="agent-shortcut"
                    onClick={() => onRun(s.label)}
                    title={t('agent.shortcuts.runTip', { label: s.label })}
                >
                    <span className="agent-shortcut-icon"><ColorIcon name={SHORTCUT_ICONS[s.label] || 'Thunderbolt'} size={14} /></span>
                    <span>{s.label}</span>
                    <span className={`agent-shortcut-tag ${s.cls}`}>{s.tag}</span>
                </button>
            ))}
        </div>
    )
}

export default memo(AgentShortcuts)
