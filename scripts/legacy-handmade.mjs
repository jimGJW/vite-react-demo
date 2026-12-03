/**
 * scripts/legacy-handmade.mjs · 手工精修页对照表（唯一真源）
 * ===============================================================
 * 背景：
 *   存量项目里有两页是**手工精修**的样板（体例由人精修，不是生成器产出）：
 *     - 车型配置中心（来自 cdp-admin-portal）
 *     - 经销商订单工作台（来自 saic-backend）
 *   它们在 qiankun 子应用里的路由路径是**业务名**（vehicle-config / dealer-workbench），
 *   而不是项目 slug —— 这是当初手工精修时定下的 URL，保留它才能延续既有链接。
 *
 * 为什么要有这张表：
 *   主站菜单点 Vue 系项目时，定位用的是 manifest.hostRoute；
 *   子应用里真实存在的路由用的是生成器产出的 route。
 *   两边必须指向同一个路径，否则菜单点了会跳到子应用的 404。
 *   扫描器与 Vue 生成器都从这里取值，避免两处各写一份而跑偏。
 *
 * ⚠ 改这一处后要重跑：
 *   node scripts/legacy-scan.mjs && node scripts/legacy-port-vue.mjs
 */

/** slug → 子应用里的真实路由片段 */
export const HANDCRAFTED_VUE_ROUTES = {
  'cdp-admin-portal': 'vehicle-config',
  'saic-backend': 'dealer-workbench',
}

/** slug → 页面目录名（micro-apps/vue-app/src/pages/legacy/<dir>/index.vue） */
export const HANDCRAFTED_VUE_DIRS = {
  'cdp-admin-portal': 'VehicleConfig',
  'saic-backend': 'DealerWorkbench',
}

/** slug → 菜单标题 */
export const HANDCRAFTED_VUE_TITLES = {
  'cdp-admin-portal': '车型配置中心',
  'saic-backend': '经销商订单工作台',
}

/** 手工精修页的 slug 集合 */
export const HANDCRAFTED_VUE_SLUGS = new Set(Object.keys(HANDCRAFTED_VUE_ROUTES))

/**
 * 取某个 Vue 系项目的子应用路由片段。
 * @param {string} slug 项目 slug
 * @param {string} fallbackSlug 默认规则算出来的片段
 * @returns {string}
 */
export function vueRouteOf(slug, fallbackSlug) {
  return HANDCRAFTED_VUE_ROUTES[slug] || fallbackSlug
}
