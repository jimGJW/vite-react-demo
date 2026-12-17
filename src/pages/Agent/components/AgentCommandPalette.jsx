/**
 * AgentCommandPalette.jsx · 斜杠命令面板（React 19 交互组件）
 * ===============================================================
 * 输入框以 / 开头时浮出，键盘 ↑↓ 选择、Enter/Tab 采纳、Esc 关闭；
 * 命令数据来自 lib/commandPalette.js（每条都是 nlp.js 真能执行的指令）。
 * 中文文案直给——本次升级不新增任何 i18n 键（遵循用户约定）。
 *
 * 数据来源：filterCommands(query) 的返回值；activeIndex 由父级受控。
 * 改坏影响：命令面板选不中 / 点了执行不了的假命令。
 */
import { memo } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'

/** 命令面板：受控的候选列表 + 键盘高亮项 */
function AgentCommandPalette({ items, activeIndex, onPick, onHover }) {
    if (!items.length) {
        return (
            <div className="agent-cmd-palette" role="listbox" aria-label="命令候选">
                <div className="agent-cmd-empty">没有匹配的命令，直接回车执行你输入的指令</div>
            </div>
        )
    }
    return (
        <div className="agent-cmd-palette" role="listbox" aria-label="命令候选">
            <div className="agent-cmd-head">
                <ColorIcon name="Thunderbolt" size={13} />
                <span>快捷命令 · ↑↓ 选择 · Enter 采纳</span>
            </div>
            {items.map((cmd, i) => (
                <button
                    type="button"
                    key={cmd.id}
                    role="option"
                    aria-selected={i === activeIndex}
                    className={`agent-cmd-item ${i === activeIndex ? 'is-active' : ''}`}
                    onMouseEnter={() => onHover?.(i)}
                    onMouseDown={(e) => { e.preventDefault(); onPick(cmd) }}
                >
                    <span className="agent-cmd-icon"><ColorIcon name={cmd.icon} size={17} /></span>
                    <span className="agent-cmd-text">
                        <span className="agent-cmd-title">{cmd.title}</span>
                        <span className="agent-cmd-hint">{cmd.hint}</span>
                    </span>
                    <span className="agent-cmd-prompt">{cmd.prompt}</span>
                </button>
            ))}
        </div>
    )
}

export default memo(AgentCommandPalette)
