/**
 * pages/legacy/registry.js · 存量项目功能页注册表（生成物，勿手改）
 * ===============================================================
 * 项目 slug → 页面目录 / 路由路径 / 菜单标题，供 router.js 生成路由与菜单。
 *
 * handmade=true 的条目是手工精修页（不参与自动生成，但要在菜单里出现）。
 *
 * ⚠ 由 scripts/legacy-port-vue.mjs 生成；新增项目请重跑生成器。
 */
export const LEGACY_PROJECTS = [
  {
    "slug": "cdp-admin-portal",
    "dir": "VehicleConfig",
    "name": "cdp-admin-portal",
    "route": "vehicle-config",
    "features": null,
    "handmade": true,
    "title": "车型配置中心"
  },
  {
    "slug": "saic-backend",
    "dir": "DealerWorkbench",
    "name": "saic-backend",
    "route": "dealer-workbench",
    "features": null,
    "handmade": true,
    "title": "saic-backend（dealer-workbench）"
  },
  {
    "slug": "asunrabbit",
    "dir": "Asunrabbit",
    "name": "asunrabbit",
    "route": "asunrabbit",
    "features": 2,
    "handmade": false,
    "title": "P-52AF · 内容聚合应用"
  },
  {
    "slug": "erp-supervise",
    "dir": "ErpSupervise",
    "name": "erp-supervise",
    "route": "erp-supervise",
    "features": 11,
    "handmade": false,
    "title": "P-F2EA · 企业资源监管台"
  },
  {
    "slug": "fyhwechat",
    "dir": "Fyhwechat",
    "name": "fyhwechat",
    "route": "fyhwechat",
    "features": 25,
    "handmade": false,
    "title": "P-6CC4 · 微信服务应用"
  },
  {
    "slug": "hbulider",
    "dir": "HBulider",
    "name": "HBulider",
    "route": "hbulider",
    "features": 4,
    "handmade": false,
    "title": "P-D86F · 移动端开发工具"
  },
  {
    "slug": "sample-getc-system",
    "dir": "SampleGetcSystem",
    "name": "sample-getc-system",
    "route": "sample-getc-system",
    "features": 1,
    "handmade": false,
    "title": "P-D73A · 设备巡检系统"
  },
  {
    "slug": "mobvue-git",
    "dir": "MobvueGit",
    "name": "mobvue.git",
    "route": "mobvue-git",
    "features": 3,
    "handmade": false,
    "title": "P-4BDF · 移动组件示例"
  },
  {
    "slug": "volks-saic-backend",
    "dir": "SaicBackendVolks-saic-backend",
    "name": "saic-backend",
    "route": "volks-saic-backend",
    "features": 3,
    "handmade": false,
    "title": "saic-backend（volks-saic-backend）"
  },
  {
    "slug": "starzs-web-v2的副本",
    "dir": "StarzsWebV2的副本",
    "name": "starzs_web_v2的副本",
    "route": "starzs-web-v2的副本",
    "features": 25,
    "handmade": false,
    "title": "P-F662 · 星链管理平台"
  },
  {
    "slug": "vue-3-0",
    "dir": "Vue30",
    "name": "vue-3.0",
    "route": "vue-3-0",
    "features": 1,
    "handmade": false,
    "title": "P-8B78 · Vue 3 应用示例"
  },
  {
    "slug": "vue-cli-pc",
    "dir": "VueCliPc",
    "name": "vue-cli-pc",
    "route": "vue-cli-pc",
    "features": 6,
    "handmade": false,
    "title": "P-1409 · 后台管理模板"
  },
  {
    "slug": "vue-element",
    "dir": "VueElement",
    "name": "vue-element",
    "route": "vue-element",
    "features": 9,
    "handmade": false,
    "title": "P-3377 · Element 管理台"
  },
  {
    "slug": "vue-typescript-admin-template",
    "dir": "VueTypescriptAdminTemplate",
    "name": "vue-typescript-admin-template",
    "route": "vue-typescript-admin-template",
    "features": 6,
    "handmade": false,
    "title": "P-B39E · TypeScript 管理模板"
  },
  {
    "slug": "web-carpool",
    "dir": "WebCarpool",
    "name": "web-carpool",
    "route": "web-carpool",
    "features": 5,
    "handmade": false,
    "title": "P-9257 · 出行拼车应用"
  },
  {
    "slug": "webpool",
    "dir": "Webpool",
    "name": "webpool",
    "route": "webpool",
    "features": 5,
    "handmade": false,
    "title": "P-7251 · 人才管理平台"
  }
]

/**
 * 路由定义：path / name / 组件懒加载 / 菜单标题。
 *
 * ⚠ 组件路径必须是**字面量**：写成「按目录变量拼出来的 import 路径」
 *   这类变量路径的话，Vite 在打包时无法静态分析，chunk 拆不出来，
 *   生产构建会直接报错。所以这里把每条路由的 import 写成字面量。
 *
 * ⚠ 相对路径是相对本文件（src/pages/legacy/registry.js）算的，
 *   所以页面目录要写 `../legacy/<Dir>/index.vue`。
 */
export const LEGACY_ROUTES = [
  {
    path: '/legacy/asunrabbit',
    name: 'legacy-asunrabbit',
    component: () => import('../legacy/Asunrabbit/index.vue'),
    meta: { title: "P-52AF · 内容聚合应用", group: '存量移植' },
  },
  {
    path: '/legacy/erp-supervise',
    name: 'legacy-erp-supervise',
    component: () => import('../legacy/ErpSupervise/index.vue'),
    meta: { title: "P-F2EA · 企业资源监管台", group: '存量移植' },
  },
  {
    path: '/legacy/fyhwechat',
    name: 'legacy-fyhwechat',
    component: () => import('../legacy/Fyhwechat/index.vue'),
    meta: { title: "P-6CC4 · 微信服务应用", group: '存量移植' },
  },
  {
    path: '/legacy/hbulider',
    name: 'legacy-hbulider',
    component: () => import('../legacy/HBulider/index.vue'),
    meta: { title: "P-D86F · 移动端开发工具", group: '存量移植' },
  },
  {
    path: '/legacy/sample-getc-system',
    name: 'legacy-sample-getc-system',
    component: () => import('../legacy/SampleGetcSystem/index.vue'),
    meta: { title: "P-D73A · 设备巡检系统", group: '存量移植' },
  },
  {
    path: '/legacy/mobvue-git',
    name: 'legacy-mobvue-git',
    component: () => import('../legacy/MobvueGit/index.vue'),
    meta: { title: "P-4BDF · 移动组件示例", group: '存量移植' },
  },
  {
    path: '/legacy/volks-saic-backend',
    name: 'legacy-volks-saic-backend',
    component: () => import('../legacy/SaicBackendVolks-saic-backend/index.vue'),
    meta: { title: "saic-backend（volks-saic-backend）", group: '存量移植' },
  },
  {
    path: '/legacy/starzs-web-v2的副本',
    name: 'legacy-starzs-web-v2的副本',
    component: () => import('../legacy/StarzsWebV2的副本/index.vue'),
    meta: { title: "P-F662 · 星链管理平台", group: '存量移植' },
  },
  {
    path: '/legacy/vue-3-0',
    name: 'legacy-vue-3-0',
    component: () => import('../legacy/Vue30/index.vue'),
    meta: { title: "P-8B78 · Vue 3 应用示例", group: '存量移植' },
  },
  {
    path: '/legacy/vue-cli-pc',
    name: 'legacy-vue-cli-pc',
    component: () => import('../legacy/VueCliPc/index.vue'),
    meta: { title: "P-1409 · 后台管理模板", group: '存量移植' },
  },
  {
    path: '/legacy/vue-element',
    name: 'legacy-vue-element',
    component: () => import('../legacy/VueElement/index.vue'),
    meta: { title: "P-3377 · Element 管理台", group: '存量移植' },
  },
  {
    path: '/legacy/vue-typescript-admin-template',
    name: 'legacy-vue-typescript-admin-template',
    component: () => import('../legacy/VueTypescriptAdminTemplate/index.vue'),
    meta: { title: "P-B39E · TypeScript 管理模板", group: '存量移植' },
  },
  {
    path: '/legacy/web-carpool',
    name: 'legacy-web-carpool',
    component: () => import('../legacy/WebCarpool/index.vue'),
    meta: { title: "P-9257 · 出行拼车应用", group: '存量移植' },
  },
  {
    path: '/legacy/webpool',
    name: 'legacy-webpool',
    component: () => import('../legacy/Webpool/index.vue'),
    meta: { title: "P-7251 · 人才管理平台", group: '存量移植' },
  },
]

export default LEGACY_PROJECTS
