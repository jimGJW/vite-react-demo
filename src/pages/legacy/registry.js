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
  "sample-app": lazy(() => import('./SampleApp/index.jsx')),
  "sample-app-inhouse": lazy(() => import('./SampleAppInhouse/index.jsx')),
  "sample-bi-davinci": lazy(() => import('./SampleBiDavinci/index.jsx')),
  "sample-bi-react": lazy(() => import('./SampleBiReact/index.jsx')),
  "sample-county-dashboard2": lazy(() => import('./SampleCountyDashboard2/index.jsx')),
  "sample-ec-rule": lazy(() => import('./SampleEcRule/index.jsx')),
  "sample-flutter-mobile": lazy(() => import('./SampleFlutterMobile/index.jsx')),
  "sample-geops": lazy(() => import('./SampleGeops/index.jsx')),
  "sample-iconnect": lazy(() => import('./SampleIconnect/index.jsx')),
  "sample-imaging-insights": lazy(() => import('./SampleImagingInsights/index.jsx')),
  "sample-local-admin": lazy(() => import('./SampleLocalAdmin/index.jsx')),
  "mobile": lazy(() => import('./Mobile/index.jsx')),
  "sample-monitor-web": lazy(() => import('./SampleMonitorWeb/index.jsx')),
  "sample-news": lazy(() => import('./SampleNews/index.jsx')),
  "sample-ole": lazy(() => import('./SampleOle/index.jsx')),
  "sample-pad": lazy(() => import('./SamplePad/index.jsx')),
  "sample-pad-ios": lazy(() => import('./SamplePadIos/index.jsx')),
  "sample-pdf": lazy(() => import('./SamplePdf/index.jsx')),
  "sample-quora": lazy(() => import('./SampleQuora/index.jsx')),
  "sample-room-front-monitor": lazy(() => import('./SampleRoomFrontMonitor/index.jsx')),
  "sample-training": lazy(() => import('./SampleTraining/index.jsx')),
  "sample-wechat-menu": lazy(() => import('./SampleWechatMenu/index.jsx')),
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
export const LEGACY_WORKBENCH_SLUGS = ["个人项目基本框架","ai-agent-day01","ai-agent-day02","apm-agent","apm-audit","back-program","code-safety-checker","e-commerce-wap","eds-react","flaskproject2","sample-app","sample-app-inhouse","sample-bi-davinci","sample-bi-react","sample-county-dashboard2","sample-ec-rule","sample-flutter-mobile","sample-geops","sample-iconnect","sample-imaging-insights","sample-local-admin","mobile","sample-monitor-web","sample-news","sample-ole","sample-pad","sample-pad-ios","sample-pdf","sample-quora","sample-room-front-monitor","sample-training","sample-wechat-menu","hc-cpm2-dashboard","hc-mvs-frontend-pc","iot-rcc-dashboard","iws-web","learnnextjs-demo","pdf-js","seo","server","shai-hulud-2-0-detector","skill-knowledge","spec","svg","svw-web","thinkphp5","ueditor"]

/** 组件是否已注册 */
export function hasLegacyWorkbench(slug) {
  return Object.prototype.hasOwnProperty.call(LEGACY_WORKBENCH, slug)
}

export default LEGACY_WORKBENCH
