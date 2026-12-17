/**
 * AgentWorkflows.jsx · 指令宏面板（保存 / 重放 / 删除 / 导入导出）
 * ===============================================================
 * 把当前输入的多步指令存成有名字的宏，下次一键重放。
 * 逻辑全在 lib/workflow.js + workflowPersistence.js 纯函数 / 持久化层里，
 * 本组件只负责交互与展示，不碰任何业务判断。
 *
 * 关键约定：
 *   · 名称输入、导入文本是组件局部态，不进父级编排；
 *   · 所有按钮回调由父级 useCallback 传入（react-hooks v7 禁止传 useEffectEvent）；
 *   · 文案中文直给，不新增 i18n 键；彩色图标用本地 ColorIcon。
 * 改坏影响：宏保存 / 重放 / 导入导出入口失效。
 */
import { memo, useState, useCallback } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { describeWorkflow, MAX_NAME_LENGTH } from '../lib/workflow.js'

/** 指令宏面板：一行操作条 + 按需展开的宏列表 + 按需展开的导入框 */
function AgentWorkflows({
    workflows = [],
    currentScript = '',
    collapsed = false,
    onToggleCollapsed,
    onSave,
    onRun,
    onRemove,
    onExport,
    onImport,
}) {
    const [name, setName] = useState('')
    const [importOpen, setImportOpen] = useState(false)
    const [importText, setImportText] = useState('')

    const canSave = !!name.trim() && !!currentScript.trim()

    const handleNameChange = useCallback((e) => setName(e.target.value), [])
    const handleImportOpen = useCallback(() => setImportOpen((v) => !v), [])
    const handleImportText = useCallback((e) => setImportText(e.target.value), [])

    const handleSave = useCallback(() => {
        if (!canSave) return
        onSave?.(name.trim())
        setName('')
    }, [canSave, name, onSave])

    const handleImport = useCallback(() => {
        if (!importText.trim()) return
        onImport?.(importText)
        setImportText('')
        setImportOpen(false)
    }, [importText, onImport])

    return (
        <section className="agent-workflows">
            <div className="agent-workflows-bar">
                <button
                    type="button"
                    className="agent-workflows-toggle"
                    onClick={onToggleCollapsed}
                    title={collapsed ? '展开指令宏' : '收起指令宏'}
                >
                    <ColorIcon name="Branches" size={15} />
                    <strong>指令宏</strong>
                    <span className="agent-workflows-count">{workflows.length}</span>
                    <ColorIcon name={collapsed ? 'Down' : 'Up'} size={12} />
                </button>

                <div className="agent-workflows-save">
                    <input
                        type="text"
                        value={name}
                        onChange={handleNameChange}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleSave() }}
                        placeholder={`宏名称（≤${MAX_NAME_LENGTH}字）`}
                        aria-label="宏名称"
                        maxLength={MAX_NAME_LENGTH}
                    />
                    <button type="button" className="agent-workflows-save-btn" onClick={handleSave} disabled={!canSave} title="把当前输入框的指令存为宏">
                        <ColorIcon name="Save" size={13} /> 存当前指令
                    </button>
                </div>

                <button type="button" className="agent-workflows-icon-btn" onClick={onExport} disabled={workflows.length === 0} title="导出全部宏为 JSON">
                    <ColorIcon name="Link" size={14} />
                </button>
                <button type="button" className={`agent-workflows-icon-btn ${importOpen ? 'is-active' : ''}`} onClick={handleImportOpen} title="从 JSON 导入宏">
                    <ColorIcon name="Form" size={14} />
                </button>
            </div>

            {importOpen && (
                <div className="agent-workflows-import">
                    <textarea
                        value={importText}
                        onChange={handleImportText}
                        placeholder="粘贴从「导出」得到的 JSON…"
                        aria-label="导入宏 JSON"
                        rows={3}
                    />
                    <button type="button" onClick={handleImport} disabled={!importText.trim()}>导入</button>
                </div>
            )}

            {!collapsed && (
                workflows.length > 0 ? (
                    <div className="agent-workflow-list">
                        {workflows.map((wf) => (
                            <div className="agent-workflow-item" key={wf.id}>
                                <span className="agent-workflow-name" title={wf.script}>{wf.name}</span>
                                <span className="agent-workflow-desc">{describeWorkflow(wf)}</span>
                                <button type="button" className="agent-workflow-run" onClick={() => onRun?.(wf)} title="一键重放该宏">
                                    <ColorIcon name="Thunderbolt" size={13} /> 运行
                                </button>
                                <button type="button" className="agent-workflow-remove" onClick={() => onRemove?.(wf.id)} title="删除该宏">
                                    <ColorIcon name="Delete" size={13} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="agent-workflow-empty">还没有保存的宏。输入指令后填写名称，点「存当前指令」即可创建。</div>
                )
            )}
        </section>
    )
}

export default memo(AgentWorkflows)
