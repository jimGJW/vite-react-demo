/**
 * projectTurn.js · 判定一条历史轮次是不是「项目导览」问答
 * ========================================================
 * 两种模式写历史的 caseId 口径不同，必须都认：
 *   · mock（frontend backend）：命中导览案例，caseId = 'proj-agui-features' / 'proj-a2ui-features'；
 *   · 真后端（back-AI）：命中 projectFeatures 意图，caseId = 'projectFeatures'（db.py 用 intent_id 填的）。
 * 认不出来的后果是历史里只剩一段读文字、没有可点清单 —— 用户对此有明确反馈。
 *
 * 纯函数、无副作用：views 层可以安全引用，不碰 client / hooks / backend。
 */

/** 导览轮次的 caseId 白名单：mock 的 proj-* 与真后端的 projectFeatures。
 *  真后端 run 回包里的 caseId 可能带 ctx_ 前缀，但写进历史时 db.py 会规范化成
 *  纯 intent_id，所以历史判定只认这两种，不要放宽到前缀 —— 否则普通轮次会被误判成导览。 */
const PROJECT_CASE_ID = /^(proj-|projectFeatures$)/

/**
 * 这条历史轮次是不是项目导览问答。
 * @param {object} item 服务端存下来的历史轮次
 * @returns {boolean}
 */
export function isProjectTurn(item) {
  if (!item || typeof item !== 'object') return false
  const caseId = item.caseId
  return typeof caseId === 'string' && PROJECT_CASE_ID.test(caseId)
}

/**
 * 取这条历史轮次要渲染的 routes 产物。
 * 真后端历史自带完整 modules（当时那轮的原始数据），优先用它；
 * mock / 老数据只留元信息，用目录真源 routeModules 回退重建。
 * @param {object} item 历史轮次
 * @param {Array<object>} [routeModules] 目录里的当前路由真源
 * @returns {object|null} 可直接交给 ArtifactView 的 routes 产物
 */
export function pickRouteArtifact(item, routeModules = []) {
  if (!isProjectTurn(item)) return null
  const artifacts = Array.isArray(item.artifacts) ? item.artifacts : []
  const stored = artifacts.find((a) => a?.kind === 'routes' && Array.isArray(a.modules) && a.modules.length)
  if (stored) return stored
  if (Array.isArray(routeModules) && routeModules.length) {
    return { kind: 'routes', modules: routeModules }
  }
  return null
}
