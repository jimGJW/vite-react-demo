/**
 * Agent/index.jsx · Agent 执行控制台页
 * ===============================================================
 * 包裹 UniversalPageAgent（direct 模式），记录并展示每次任务执行历史与次数。
 * 数据来源：UniversalPageAgent 的执行回调（task/result），文案走 i18n agent.* 键。
 * 使用方式：路由 /agent；App.jsx 会再透传一层 onAgentExecute 供外部日志。
 * 改坏影响：Agent 页执行历史与执行次数统计失效（Agent 本体在子组件）。
 */
import { useState } from 'react'
import { Card } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import UniversalPageAgent from './UniversalPageAgent'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { openAssistant } from '@components/Assistants/index.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/**
 * Agent 执行控制台页组件。
 * @param {{onAgentExecute?: Function}} props 任务执行完成后的对外回调（App.jsx 透传）
 * @returns {JSX.Element} Agent 控制台页面
 */
function Agent({ onAgentExecute }) {
    const { t } = useI18n()
    const navigate = useNavigate()
    const [executeHistory, setExecuteHistory] = useState([])

    // 记录一次任务执行历史并向上层（App.jsx）透传
    const handleAgentExecute = (task, result) => {
        setExecuteHistory((prev) => [
            { task, result, timestamp: new Date().toLocaleTimeString() },
            ...prev,
        ])
        onAgentExecute?.(task, result)
    }

    return (
        <div className="agent-container">
            <div className="agent-page-header">
                <h2>{t('agent.console.title')}</h2>
                <p className="agent-page-desc">
                    {t('agent.page.desc')}
                </p>
                <div className="agent-page-actions">
                    <div className="agent-execute-count">
                        {t('agent.page.execPre')}<strong>{executeHistory.length}</strong>{t('agent.page.execPost')}
                    </div>
                    <button
                        type="button"
                        className="agent-wake-global-btn"
                        onClick={() => openAssistant('agent')}
                        title="唤起全局 AI Agent 浮层（也可按 Ctrl+Shift+A）"
                    >
                        <ColorIcon name="Robot" size={15} /> 唤起全局 Agent
                        <kbd>Ctrl+Shift+A</kbd>
                    </button>
                </div>
            </div>
            <div className="agent-page-body">
                <UniversalPageAgent mode="direct" router={{ navigate }} onAgentExecute={handleAgentExecute} />
            </div>

            {/* 与 /chatbot 体验升级说明同一批能力：控制台侧只讲会话恢复这一项 */}
            <Card size="small" className="agent-page-note" title="会话与上下文（体验升级）">
                <ul className="agent-page-note__list">
                    <li><strong>重挂恢复</strong>：跳去其它页面再回来，执行历史、输入内容与当前模式从 sessionStorage 恢复，不再是一片空白。</li>
                    <li><strong>跳页标记</strong>：Agent 执行 navigate 动作后只记一次标记，回到本页即消费并提示「上下文已恢复」；用户自己点进来不会误弹。</li>
                </ul>
                <span className="agent-page-note__more">
                    详细说明见 <Link to="/ai-guide?doc=chatbot-features">聊天能力移植说明</Link>。
                </span>
            </Card>
        </div>
    )
}

export default Agent