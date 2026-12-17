/* =====================================================================
 * workflowPersistence —— 指令宏持久化（localStorage）
 * =======================================================================
 * 与 sessionPersistence.js 的分工：
 *   · sessionStorage（会话级）：执行历史 / 模式 / 输入内容，关标签即清；
 *   · localStorage（长期）：用户保存的宏，关标签、跨会话仍在。
 *
 * 读写都走 importWorkflows 校验，避免外部篡改的脏数据进 UI / 重放链。
 * 所有操作在隐私模式 / 容量满时静默失败，不影响主功能。
 * ===================================================================== */

import { importWorkflows } from './workflow.js'

const WORKFLOW_KEY = 'agent-console-workflows'

/** 读取全部宏；无记录或解析失败返回空数组 */
export function loadWorkflows() {
    if (typeof localStorage === 'undefined') return []
    try {
        const raw = localStorage.getItem(WORKFLOW_KEY)
        if (!raw) return []
        return importWorkflows(raw)
    } catch {
        return []
    }
}

/** 保存宏列表（写入前再过一遍校验，保证落盘数据干净） */
export function saveWorkflows(list) {
    if (typeof localStorage === 'undefined') return
    try {
        const json = importWorkflows(Array.isArray(list) ? JSON.stringify({ items: list }) : '')
        localStorage.setItem(WORKFLOW_KEY, JSON.stringify({ version: 1, count: json.length, items: json }))
    } catch {
        /* 隐私模式 / 容量满：忽略 */
    }
}

/** 清空全部宏 */
export function clearWorkflows() {
    if (typeof localStorage === 'undefined') return
    try {
        localStorage.removeItem(WORKFLOW_KEY)
    } catch {
        /* 忽略 */
    }
}

export default { loadWorkflows, saveWorkflows, clearWorkflows }
