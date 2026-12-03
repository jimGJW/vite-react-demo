/**
 * lib/legacy/sources/registry.js · 存量项目源码索引注册表（生成物，勿手改）
 * ===============================================================
 * slug → 该项目源码索引文件的懒加载函数。
 *
 * 为什么要注册表而不是一条动态路由直接 import：
 *   「按 slug 拼出来的 import 路径」是变量路径，Vite 静态分析不到，
 *   构建期不会生成 chunk，运行时必然 404。这里每条都是字面量 import，
 *   构建期就能切出独立 chunk。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成，勿手改。
 */

/** slug → 懒加载函数 */
export const LEGACY_SOURCE_LOADERS = {
  "个人项目基本框架": () => import('./project-0.js'),
  "ai-agent-day01": () => import('./ai-agent-day01.js'),
  "ai-agent-day02": () => import('./ai-agent-day02.js'),
  "apm-agent": () => import('./apm-agent.js'),
  "apm-audit": () => import('./apm-audit.js'),
  "asunrabbit": () => import('./asunrabbit.js'),
  "back-program": () => import('./back-program.js'),
  "cdp-admin-portal": () => import('./cdp-admin-portal.js'),
  "code-safety-checker": () => import('./code-safety-checker.js'),
  "e-commerce-wap": () => import('./e-commerce-wap.js'),
  "eds-react": () => import('./eds-react.js'),
  "erp-supervise": () => import('./erp-supervise.js'),
  "flaskproject2": () => import('./flaskproject2.js'),
  "fyhwechat": () => import('./fyhwechat.js'),
  "hbulider": () => import('./hbulider.js'),
  "hc-apm-app": () => import('./hc-apm-app.js'),
  "hc-apm-app-inhouse": () => import('./hc-apm-app-inhouse.js'),
  "hc-apm-bi-davinci": () => import('./hc-apm-bi-davinci.js'),
  "hc-apm-bi-react": () => import('./hc-apm-bi-react.js'),
  "hc-apm-county-dashboard2": () => import('./hc-apm-county-dashboard2.js'),
  "hc-apm-ec-rule": () => import('./hc-apm-ec-rule.js'),
  "hc-apm-flutter-mobile": () => import('./hc-apm-flutter-mobile.js'),
  "hc-apm-geops": () => import('./hc-apm-geops.js'),
  "hc-apm-getc-system": () => import('./hc-apm-getc-system.js'),
  "hc-apm-iconnect": () => import('./hc-apm-iconnect.js'),
  "hc-apm-imaging-insights": () => import('./hc-apm-imaging-insights.js'),
  "hc-apm-local-admin": () => import('./hc-apm-local-admin.js'),
  "hc-apm-mobile": () => import('./hc-apm-mobile.js'),
  "hc-apm-monitor-web": () => import('./hc-apm-monitor-web.js'),
  "hc-apm-news": () => import('./hc-apm-news.js'),
  "hc-apm-ole": () => import('./hc-apm-ole.js'),
  "hc-apm-pad": () => import('./hc-apm-pad.js'),
  "hc-apm-pad-ios": () => import('./hc-apm-pad-ios.js'),
  "hc-apm-pdf": () => import('./hc-apm-pdf.js'),
  "hc-apm-quora": () => import('./hc-apm-quora.js'),
  "hc-apm-room-front-monitor": () => import('./hc-apm-room-front-monitor.js'),
  "hc-apm-training": () => import('./hc-apm-training.js'),
  "hc-apm-wechat-menu": () => import('./hc-apm-wechat-menu.js'),
  "hc-cpm2-dashboard": () => import('./hc-cpm2-dashboard.js'),
  "hc-mvs-frontend-pc": () => import('./hc-mvs-frontend-pc.js'),
  "iot-rcc-dashboard": () => import('./iot-rcc-dashboard.js'),
  "iws-web": () => import('./iws-web.js'),
  "learnnextjs-demo": () => import('./learnnextjs-demo.js'),
  "mobvue-git": () => import('./mobvue-git.js'),
  "pdf-js": () => import('./pdf-js.js'),
  "saic-backend": () => import('./saic-backend.js'),
  "volks-saic-backend": () => import('./volks-saic-backend.js'),
  "seo": () => import('./seo.js'),
  "server": () => import('./server.js'),
  "shai-hulud-2-0-detector": () => import('./shai-hulud-2-0-detector.js'),
  "skill-knowledge": () => import('./skill-knowledge.js'),
  "spec": () => import('./spec.js'),
  "starzs-web-v2的副本": () => import('./starzs-web-v2.js'),
  "svg": () => import('./svg.js'),
  "svw-web": () => import('./svw-web.js'),
  "thinkphp5": () => import('./thinkphp5.js'),
  "ueditor": () => import('./ueditor.js'),
  "vue-3-0": () => import('./vue-3-0.js'),
  "vue-cli-pc": () => import('./vue-cli-pc.js'),
  "vue-element": () => import('./vue-element.js'),
  "vue-typescript-admin-template": () => import('./vue-typescript-admin-template.js'),
  "web-carpool": () => import('./web-carpool.js'),
  "webpool": () => import('./webpool.js'),
}

/** 全部可查看源码的项目 slug */
export const LEGACY_SOURCE_SLUGS = Object.keys(LEGACY_SOURCE_LOADERS)

/**
 * 该 slug 是否有源码索引。
 * @param {string} slug
 * @returns {boolean}
 */
export function hasLegacySource(slug) {
  return Boolean(slug) && Object.prototype.hasOwnProperty.call(LEGACY_SOURCE_LOADERS, slug)
}

export default LEGACY_SOURCE_LOADERS
