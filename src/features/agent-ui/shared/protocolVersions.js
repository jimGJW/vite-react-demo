/**
 * protocolVersions.js · 协议版本真源（纯常量 · 前后端共用）
 * ===============================================================
 * 【为什么单独放一个文件】
 * AG-UI 与 A2UI 都在 2026 年下半年出了新版本，两边都把「版本」变成了
 * 线上字节的一部分：
 *   · AG-UI 1.0 —— 生产者必须在 RUN_STARTED.protocolVersion 声明自己说的版本
 *     （取值 MAJOR.MINOR 字符串，如 '1.0'）；消费方在 RunAgentInput.protocolVersion
 *     声明自己说的版本。两者合起来才是完整的协商，缺一个都能被看见。
 *   · A2UI 1.0 —— 组件目录必须在根上写 "protocolVersion": "1.0"，
 *     不写会静默回退到 0.9 兼容模式（这正是官方迁移指南点名要改的坑）；
 *     消息信封的 version 字段也统一写成 '1.0'，MIME 改成 application/a2ui+json。
 *
 * 版本号散落在各处早晚会对不上：后端声明 1.0、前端还按 0.9 解析，
 * 排查起来极难。所以这里做唯一真源，前后端都从这里取。
 *
 * 【口径说明】
 * AG-UI 1.1 目前只是 draft（官方原文：no SDK implements it yet），
 * 所以本项目对外声明的是已冻结的 1.0；1.1 新增的字段
 * （TOOL_CALL_RESULT.error / encryptedValueType）属于「向前兼容地接受」，
 * 不对外声明版本 —— 声明一个没冻结的版本会让对端按不存在的规范来解析。
 */

export const AGUI_PROTOCOL_VERSION = '1.0'

/**
 * AG-UI 1.1 草稿（未冻结）里新增、但 1.0 消费方读到也只是「多一个可选字段」的项。
 * 这里只做标记，不对外声明版本 —— 见到就收下，声明还是 1.0。
 */
export const AGUI_DRAFT_FEATURES = Object.freeze({
  /** TOOL_CALL_RESULT 可带 error —— 工具失败可以在流里就说，不用等快照 */
  TOOL_CALL_RESULT_ERROR: true,
  /** 加密推理产物可带 encryptedValueType —— 生产者自己定义，客户端存回不读 */
  ENCRYPTED_VALUE_TYPE: true,
})

export const A2UI_PROTOCOL_VERSION = '1.0'

/**
 * 客户端组件目录的 id（A2UI 1.0 的 Catalog schema 必填）。
 *
 * 放这里而不是目录定义文件里，是因为**两边都要写它**：
 * 前端目录定义用它声明自己是谁，后端生成的 createSurface 消息用它指明
 * 「这些组件出自哪个目录」。shared/ 不能 import frontend/，所以真源必须在这。
 */
export const A2UI_CATALOG_ID = 'demo-catalog'

/** A2UI 官方 MIME（IANA 规范写法）。旧的 application/json+a2ui 是 0.9 的写法。 */
export const A2UI_MIME = 'application/a2ui+json'

/** 0.9 时期的 MIME（保留常量用于识别旧载荷，不再对外产出）。 */
export const A2UI_MIME_LEGACY = 'application/json+a2ui'

/**
 * A2UI 消息信封 version 字段的取值集合。
 * v0.8 / v0.9 是历史信封（项目仍兼容），1.0 是现行版本。
 */
export const A2UI_ENVELOPE_VERSIONS = Object.freeze(['0.8', '0.9', '1.0'])

/**
 * 判断 A2UI 载荷是不是 1.0 口径。
 * @param {any} payload A2UI 消息或 surface 对象
 * @returns {boolean} 是否为 1.0 口径
 */
export function isA2uiV1(payload) {
  if (!payload || typeof payload !== 'object') return false
  const version = typeof payload.version === 'string' ? payload.version : ''
  return version.replace(/^v/, '') === '1.0'
}

/**
 * 比较两个 MAJOR.MINOR 版本号（缺省段按 0 处理）。
 * 用于「对端声明的版本比我新」的判断 —— 新 minor 必须能服务，旧 major 可拒绝。
 * @param {string} a 版本号
 * @param {string} b 版本号
 * @returns {number} a>b 返回正数，a<b 返回负数，相等返回 0
 */
export function compareVersions(a, b) {
  const parse = (v) => {
    const [maj, min] = String(v || '0').replace(/^v/, '').split('.')
    return [Number(maj) || 0, Number(min) || 0]
  }
  const [aMaj, aMin] = parse(a)
  const [bMaj, bMin] = parse(b)
  if (aMaj !== bMaj) return aMaj - bMaj
  return aMin - bMin
}
