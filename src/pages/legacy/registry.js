/**
 * pages/legacy/registry.js · 存量项目功能页注册表（生成物，勿手改）
 * ===============================================================
 * 把项目 slug 映射到对应的功能工作台组件（懒加载）。
 *
 * ⚠ 由 scripts/legacy-port-react.mjs 生成；新增项目请重跑生成器。
 */
import { lazy } from 'react'

/** slug → 懒加载组件 */
export const LEGACY_WORKBENCH = {
  "个人项目基本框架": lazy(() => import('./个人项目基本框架/index.jsx')),
  "ai-agent-day01": lazy(() => import('./AIAgentDay01/index.jsx')),
  "ai-agent-day02": lazy(() => import('./AIAgentDay02/index.jsx')),
  "apm-agent": lazy(() => import('./ApmAgent/index.jsx')),
  "apm-audit": lazy(() => import('./ApmAudit/index.jsx')),
  "back-program": lazy(() => import('./BackProgram/index.jsx')),
  "code-safety-checker": lazy(() => import('./CodeSafetyChecker/index.jsx')),
  "e-commerce-wap": lazy(() => import('./ECommerceWap/index.jsx')),
  "eds-react": lazy(() => import('./EdsReact/index.jsx')),
  "flaskproject2": lazy(() => import('./FlaskProject2/index.jsx')),
  "hc-apm-app": lazy(() => import('./HcApmApp/index.jsx')),
  "hc-apm-app-inhouse": lazy(() => import('./HcApmAppInhouse/index.jsx')),
  "hc-apm-bi-davinci": lazy(() => import('./HcApmBiDavinci/index.jsx')),
  "hc-apm-bi-react": lazy(() => import('./HcApmBiReact/index.jsx')),
  "hc-apm-county-dashboard2": lazy(() => import('./HcApmCountyDashboard2/index.jsx')),
  "hc-apm-ec-rule": lazy(() => import('./HcApmEcRule/index.jsx')),
  "hc-apm-flutter-mobile": lazy(() => import('./HcApmFlutterMobile/index.jsx')),
  "hc-apm-geops": lazy(() => import('./HcApmGeops/index.jsx')),
  "hc-apm-iconnect": lazy(() => import('./HcApmIconnect/index.jsx')),
  "hc-apm-imaging-insights": lazy(() => import('./HcApmImagingInsights/index.jsx')),
  "hc-apm-local-admin": lazy(() => import('./HcApmLocalAdmin/index.jsx')),
  "hc-apm-mobile": lazy(() => import('./HcApmMobile/index.jsx')),
  "hc-apm-monitor-web": lazy(() => import('./HcApmMonitorWeb/index.jsx')),
  "hc-apm-news": lazy(() => import('./HcApmNews/index.jsx')),
  "hc-apm-ole": lazy(() => import('./HcApmOle/index.jsx')),
  "hc-apm-pad": lazy(() => import('./HcApmPad/index.jsx')),
  "hc-apm-pad-ios": lazy(() => import('./HcApmPadIos/index.jsx')),
  "hc-apm-pdf": lazy(() => import('./HcApmPdf/index.jsx')),
  "hc-apm-quora": lazy(() => import('./HcApmQuora/index.jsx')),
  "hc-apm-room-front-monitor": lazy(() => import('./HcApmRoomFrontMonitor/index.jsx')),
  "hc-apm-training": lazy(() => import('./HcApmTraining/index.jsx')),
  "hc-apm-wechat-menu": lazy(() => import('./HcApmWechatMenu/index.jsx')),
  "hc-cpm2-dashboard": lazy(() => import('./HcCpm2Dashboard/index.jsx')),
  "hc-mvs-frontend-pc": lazy(() => import('./HcMvsFrontendPc/index.jsx')),
  "iot-rcc-dashboard": lazy(() => import('./IotRccDashboard/index.jsx')),
  "iws-web": lazy(() => import('./IwsWeb/index.jsx')),
  "learnnextjs-demo": lazy(() => import('./LearnnextjsDemo/index.jsx')),
  "pdf-js": lazy(() => import('./PdfJs/index.jsx')),
  "seo": lazy(() => import('./SEO/index.jsx')),
  "server": lazy(() => import('./Server/index.jsx')),
  "shai-hulud-2-0-detector": lazy(() => import('./ShaiHulud20Detector/index.jsx')),
  "skill-knowledge": lazy(() => import('./SkillKnowledge/index.jsx')),
  "spec": lazy(() => import('./SPEC/index.jsx')),
  "svg": lazy(() => import('./Svg/index.jsx')),
  "svw-web": lazy(() => import('./SVWWEB/index.jsx')),
  "thinkphp5": lazy(() => import('./ThinkPHP5/index.jsx')),
  "ueditor": lazy(() => import('./Ueditor/index.jsx')),
}

/** 全部 slug（用于预热） */
export const LEGACY_WORKBENCH_SLUGS = ["个人项目基本框架","ai-agent-day01","ai-agent-day02","apm-agent","apm-audit","back-program","code-safety-checker","e-commerce-wap","eds-react","flaskproject2","hc-apm-app","hc-apm-app-inhouse","hc-apm-bi-davinci","hc-apm-bi-react","hc-apm-county-dashboard2","hc-apm-ec-rule","hc-apm-flutter-mobile","hc-apm-geops","hc-apm-iconnect","hc-apm-imaging-insights","hc-apm-local-admin","hc-apm-mobile","hc-apm-monitor-web","hc-apm-news","hc-apm-ole","hc-apm-pad","hc-apm-pad-ios","hc-apm-pdf","hc-apm-quora","hc-apm-room-front-monitor","hc-apm-training","hc-apm-wechat-menu","hc-cpm2-dashboard","hc-mvs-frontend-pc","iot-rcc-dashboard","iws-web","learnnextjs-demo","pdf-js","seo","server","shai-hulud-2-0-detector","skill-knowledge","spec","svg","svw-web","thinkphp5","ueditor"]

/** 组件是否已注册 */
export function hasLegacyWorkbench(slug) {
  return Object.prototype.hasOwnProperty.call(LEGACY_WORKBENCH, slug)
}

export default LEGACY_WORKBENCH
