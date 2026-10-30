/**
 * Agent/index.jsx · Agent 执行控制台页
 * ===============================================================
 * 包裹 UniversalPageAgent（direct 模式），记录并展示每次任务执行历史与次数。
 * 数据来源：UniversalPageAgent 的执行回调（task/result），文案走 i18n agent.* 键。
 * 使用方式：路由 /agent；App.jsx 会再透传一层 onAgentExecute 供外部日志。
 * 改坏影响：Agent 页执行历史与执行次数统计失效（Agent 本体在子组件）。
 */
import { useState } from 'react'
import UniversalPageAgent from './UniversalPageAgent'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/**
 * Agent 执行控制台页组件。
 * @param {{onAgentExecute?: Function}} props 任务执行完成后的对外回调（App.jsx 透传）
 * @returns {JSX.Element} Agent 控制台页面
 */
function Agent({ onAgentExecute }) {
    const { t } = useI18n()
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
                <div className="agent-execute-count">
                    {t('agent.page.execPre')}<strong>{executeHistory.length}</strong>{t('agent.page.execPost')}
                </div>
            </div>
            <div className="agent-page-body">
                <UniversalPageAgent mode="direct" onAgentExecute={handleAgentExecute} />
            </div>
        </div>
    )
}

export default Agent