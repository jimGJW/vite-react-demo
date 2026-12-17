/* =====================================================================
 * workflow.js · 指令宏 / 工作流（纯函数真源 · 零 React · 零 DOM · 可单测）
 * ---------------------------------------------------------------------
 * 做什么：把一条多步自然语言指令（如「跳到首页，分析页面，向下滚动」）
 *        存成有名字的宏，一键重放；支持按名查找、去重、导入导出。
 *
 * 数据来源：宏内容全部来自用户输入的真实指令，拆步直接复用 nlp.parseToActions，
 *        即「重放什么，就是当初能执行的什么」，不编造任何能力。
 * 关键约定：
 *   · 纯函数：不读 Date.now / localStorage，时间由调用方在事件里传入；
 *   · 同名覆盖（按 name 去重），保证命令式调用语义稳定；
 *   · 导出 JSON 带 version/count，与 historyTools.exportHistoryJson 同风格。
 * 改坏影响：宏保存/重放/导入失效，或重放出无法执行的动作。
 * ===================================================================== */

import { parseToActions } from './nlp.js'

/** 导出格式版本（结构变更时 bump） */
export const WORKFLOW_EXPORT_VERSION = 1
/** 单个宏名称最大长度 */
export const MAX_NAME_LENGTH = 24
/** 单个宏脚本最大长度 */
export const MAX_SCRIPT_LENGTH = 500
/** 宏数量上限（防止 localStorage 被写爆） */
export const MAX_WORKFLOWS = 30

/** 清理名称：去首尾空白与引号，压缩内部空白 */
export const normalizeName = (name) =>
    String(name ?? '')
        .trim()
        .replace(/^[「『"'“”]+|[」』"'“”]+$/g, '')
        .replace(/\s+/g, ' ')

/**
 * 清理脚本：逐行去首尾空白、压缩行内空格，但保留换行作为步骤分隔符。
 * 关键：nlp.parseToActions 按「换行/中文标点」拆步，绝不能把 \n 压成空格，
 * 否则用户用换行写的多步宏会被合并成一条指令。
 */
export const normalizeScript = (script) =>
    String(script ?? '')
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((line) => line.trim().replace(/[ \t]+/g, ' '))
        .filter(Boolean)
        .join('\n')

/**
 * 校验宏输入是否合法。
 * @returns {{ok: boolean, error?: string, name?: string, script?: string}}
 */
export function validateWorkflowInput(name, script) {
    const cleanName = normalizeName(name)
    if (!cleanName) return { ok: false, error: '请输入宏名称' }
    if (cleanName.length > MAX_NAME_LENGTH) {
        return { ok: false, error: `宏名称不能超过 ${MAX_NAME_LENGTH} 个字` }
    }
    const cleanScript = normalizeScript(script)
    if (!cleanScript) return { ok: false, error: '请输入要保存的指令' }
    if (cleanScript.length > MAX_SCRIPT_LENGTH) {
        return { ok: false, error: `指令不能超过 ${MAX_SCRIPT_LENGTH} 个字` }
    }
    const actions = parseToActions(cleanScript)
    if (!actions.length || actions.every((a) => a.type === 'unknown')) {
        return { ok: false, error: '这段指令没有可执行的动作，无法保存为宏' }
    }
    return { ok: true, name: cleanName, script: cleanScript, actions }
}

/**
 * 创建一个宏对象。时间/id 由调用方传入，保证本函数纯、可逐字断言。
 * @param {{name: string, script: string, id: string, createdAt: string}} input
 */
export function createWorkflow({ name, script, id, createdAt }) {
    return {
        id: String(id ?? ''),
        name: normalizeName(name),
        script: normalizeScript(script),
        createdAt: String(createdAt ?? ''),
    }
}

/** 按名称查找宏（大小写不敏感），找不到返回 undefined */
export function findWorkflowByName(list, name) {
    const target = normalizeName(name).toLowerCase()
    if (!target) return undefined
    return (Array.isArray(list) ? list : []).find((w) => normalizeName(w?.name).toLowerCase() === target)
}

/** 按 id 查找宏 */
export function findWorkflowById(list, id) {
    return (Array.isArray(list) ? list : []).find((w) => w?.id === id)
}

/**
 * 保存宏：同名覆盖（更新内容并保留原 id/createdAt），新宏插到最前。
 * 超出上限时丢弃最旧的一条。输入始终是新数组，不改原数组。
 */
export function saveWorkflow(list, workflow) {
    if (!workflow?.name || !workflow?.script) return Array.isArray(list) ? list.slice() : []
    const current = Array.isArray(list) ? list.slice() : []
    const idx = current.findIndex(
        (w) => normalizeName(w?.name).toLowerCase() === normalizeName(workflow.name).toLowerCase(),
    )
    if (idx >= 0) {
        current[idx] = { ...current[idx], name: normalizeName(workflow.name), script: normalizeScript(workflow.script) }
        return current
    }
    return [workflow, ...current].slice(0, MAX_WORKFLOWS)
}

/** 删除宏（按 id），返回新数组 */
export function removeWorkflow(list, id) {
    return (Array.isArray(list) ? list : []).filter((w) => w?.id !== id)
}

/**
 * 宏脚本 → 可执行动作列表（直接复用 nlp 解析器，保证与手动执行同口径）。
 */
export function workflowActions(workflow) {
    return parseToActions(normalizeScript(workflow?.script))
}

/** 宏的一行摘要（动作数 + 前两个动作文案），供列表副标题显示 */
export function describeWorkflow(workflow) {
    const actions = workflowActions(workflow)
    return `${actions.length} 步 · ${actions.slice(0, 2).map((a) => a.type).join(' → ')}`
}

/** 导出为 JSON 字符串（结构：version / count / items） */
export function exportWorkflows(list) {
    const items = (Array.isArray(list) ? list : []).map((w) => ({
        name: normalizeName(w?.name),
        script: normalizeScript(w?.script),
        createdAt: String(w?.createdAt ?? ''),
    }))
    return JSON.stringify({ version: WORKFLOW_EXPORT_VERSION, count: items.length, items }, null, 2)
}

/**
 * 从 JSON 字符串导入宏：逐条校验、同名去重、超上限截断，全部无效返回空数组。
 * @returns {Array} 可安全保存的宏数组
 */
export function importWorkflows(json) {
    let data
    try {
        data = JSON.parse(String(json ?? ''))
    } catch {
        return []
    }
    const raw = Array.isArray(data) ? data : Array.isArray(data?.items) ? data.items : []
    const result = []
    for (const item of raw) {
        if (!item || typeof item !== 'object') continue
        const check = validateWorkflowInput(item.name, item.script)
        if (!check.ok) continue
        if (findWorkflowByName(result, check.name)) continue
        result.push(createWorkflow({
            name: check.name,
            script: check.script,
            id: `wf-import-${result.length}-${check.name}`,
            createdAt: String(item.createdAt ?? ''),
        }))
        if (result.length >= MAX_WORKFLOWS) break
    }
    return result
}
