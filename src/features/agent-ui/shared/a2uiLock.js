/**
 * shared/a2uiLock.js · 动作归一化 + 终态锁定（前后端共用）
 * ===============================================================
 * 为什么放在 shared：
 *   · 后端（案例 / 意图 / 通用闭环）要按动作类别决定回执与锁定；
 *   · 前端（协议回放页 / 渲染器）也要判断「这次动作是不是终态」；
 *   两边共用同一套规则，才不会出现「后端认为已提交、前端还留着按钮」。
 *
 * 两条约定：
 *   ① 动作名归一化到有限类别 —— 规则只在后端口径里维护，前端不认识业务词；
 *   ② 终态动作（提交 / 取消）之后界面锁成只读 —— 按钮置灰、表单不可编辑，
 *      否则用户会以为「提交订单」还能再点一次。
 */

import { normalizeComponentDef, denormalizeComponentDef, isFlatComponent } from './a2uiComponent.js'

/**
 * 动作名归一化到有限类别：先匹配具体词，再匹配通用词（顺序有意义） */
const ACTION_RULES = [
  ['save', /(^|_)(save|draft)(_|$)|存草稿|暂存|保存草稿/i],
  ['cancel', /(^|_)(cancel|reject|discard|abandon)(_|$)|取消|驳回|放弃|不做了/i],
  ['revise', /(^|_)(regenerate|retry|revise|change|edit|redo)(_|$)|换一[版个]|重新|修改|重试/i],
  ['detail', /(^|_)(more_detail|detail|expand|view|explain)(_|$)|查看详情|看完整|展开|详情/i],
  ['copy', /(^|_)(copy|copy_text)(_|$)|复制/i],
  ['submit', /(^|_)(submit|confirm|approve|place_order|pay|send|publish|order)(_|$)|下单|提交|确认|批准|发送|发布/i],
]

/** 终态动作类别：做完这一步，界面上不该再有可点的执行按钮 */
export const TERMINAL_KINDS = Object.freeze(['submit', 'cancel'])

/** 终态时需要一起锁成只读的表单控件 */
const LOCK_INPUT_TYPES = Object.freeze(['TextField', 'CheckBox', 'Slider', 'MultipleChoice', 'DateTimeInput'])

/**
 * 动作名 → 类别。未识别的动作归一到 ack —— 保证「任何动作都有回响」。
 * @param {string} action 动作名
 * @returns {string} 类别（submit/save/cancel/revise/detail/copy/ack）
 */
export function classifyAction(action) {
  const name = String(action || '').trim()
  if (!name) return 'ack'
  for (const [kind, re] of ACTION_RULES) if (re.test(name)) return kind
  return 'ack'
}

/**
 * 取组件的动作名 —— 1.0 写在 action.event.name，0.8 直接写 action.name。
 * @param {object} action 动作定义
 * @returns {string} 动作名
 */
export function actionNameOf(action) {
  if (!action || typeof action !== 'object') return ''
  return action.event?.name || action.name || ''
}

/**
 * 取该 surface 当前的组件快照（同一 id 后出现的覆盖先出现的）。
 *
 * 返回的是**归一化**形状 { id, type, props, flat }：
 *   flat=true 是 1.0 扁平写法，false 是 0.8 嵌套写法。
 * 记下 flat 是因为回写时必须用与原 surface 相同的写法 —— 同一个 surface
 * 里混两种写法虽然归约器都认，但读起来是乱的。
 *
 * @param {object} turnCtx 首轮上下文（含 messages）
 * @returns {Map<string, object>} id → { type, props, flat }
 */
export function collectSurfaceComponents(turnCtx = {}) {
  const seen = new Map()
  for (const item of turnCtx.messages || []) {
    const su = item?.msg?.updateComponents || item?.msg?.surfaceUpdate
      || item?.updateComponents || item?.surfaceUpdate
    for (const c of su?.components || []) {
      if (c?.id && c?.component) {
        seen.set(c.id, { ...normalizeComponentDef(c), flat: isFlatComponent(c) })
      }
    }
  }
  return seen
}

/**
 * 终态动作 → 把界面锁成只读的组件补丁（原地替换同 id，不改结构）。
 * - 按钮全部置灰；被点的那个文案换成「已提交 / 已取消」
 * - 表单控件置灰，保证提交后不能再改
 *
 * 补丁形状跟原 surface 一致：1.0 表面出扁平组件，0.8 表面出嵌套组件。
 * @param {object} turnCtx 首轮上下文（含 messages）
 * @param {string} kind 动作类别
 * @param {string} [actionName] 被点的动作名
 * @returns {Array<{id: string, component: object}>} 组件补丁
 */
export function buildLockPatch(turnCtx = {}, kind = 'ack', actionName = '') {
  if (!TERMINAL_KINDS.includes(kind)) return []
  const out = []
  for (const [id, comp] of collectSurfaceComponents(turnCtx)) {
    const { type, props, flat } = comp
    if (type === 'Button') {
      const next = { ...props, disabled: true }
      if (actionName && actionNameOf(props.action) === actionName) {
        /* 字面量写法跟协议版本走：1.0 直接写值，0.8 包一层 literalString */
        const done = kind === 'submit' ? '已提交' : '已取消'
        next.label = flat ? done : { literalString: done }
        next.variant = 'secondary'
      }
      out.push(denormalizeComponentDef(id, type, next, flat))
    } else if (LOCK_INPUT_TYPES.includes(type)) {
      out.push(denormalizeComponentDef(id, type, { ...props, disabled: true }, flat))
    }
  }
  return out
}
