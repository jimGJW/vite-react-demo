/**
 * lib/legacy/sources/ · sample-pad-ios 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-pad-ios，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AppStoreConnect_Metadata.md",
    "label": "AppStoreConnect_Metadata（文档）",
    "dir": "AppStoreConnect_Metadata.md",
    "file": "AppStoreConnect_Metadata.md",
    "lang": "text",
    "lines": 149,
    "code": "# App Store Connect 元数据 — 资产智管家\n\n## 1. App 基本信息\n\n| 字段 | 值 |\n|------|------|\n| App Name | 资产智管家 |\n| Subtitle | 某医疗设备集团 资产管理平台 |\n| Bundle ID | cn.internal-cloud.sample.ib.webapp |\n| Primary Language | 简体中文 |\n| SKU | assetmanager |\n| Primary Category | Business |\n| Secondary Category | Productivity |\n\n## 2. 分发方式\n\n- **类型**: Unlisted App Distribution\n- **申请理由**: Internal enterprise tool for asset management, distributed to authorized field engineers via direct link.\n- **Apple Unlisted App Distribution 申请页面**: https://developer.apple.com/support/unlisted-app-distribution/\n\n## 3. 描述信息\n\n### App 描述 (Description)\n```\n资产智管家是 某医疗设备集团 资产管理平台的企业端应用。\n\n功能包括：\n• 设备资产总览与统计\n• 设备巡检与维护记录\n• 资产状态实时跟踪\n• 数据概览与报表\n\n本应用通过安全的 WebView 加载 某医疗设备集团 资产管理平台，为企业用户提供便捷的移动端访问体验。\n\n支持自主单应用模式（ASAM），可将 iPad 配置为专用终端设备。\n```\n\n### App 副标题 (Subtitle)\n```\n某医疗设备集团 资产管理平台\n```\n\n### 关键词 (Keywords)\n```\n资产管理,GE,Healthcare,医疗设备,巡检,维护,设备管理\n```\n\n### 推广文本 (Promotional Text)\n```\n某医疗设备集团 企业资产管理工具，支持 iPad 专用终端模式。\n```\n\n## 4. URL 配置\n\n| 字段 | 值 |\n|------|------|\n| Support URL | https://sample-ib-stg.internal-cloud.cn |\n| Privacy Policy URL | https://sample-ib-stg.internal-cloud.cn/privacy_policy.html |\n| Marketing URL | （可选，留空） |\n"
  },
  {
    "name": "privacy_policy.html",
    "label": "privacy policy",
    "dir": "privacy_policy.html",
    "file": "privacy_policy.html",
    "lang": "html",
    "lines": 50,
    "code": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>资产智管家 隐私政策</title>\n    <style>\n        body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6; }\n        h1 { color: #0A50A0; }\n        h2 { color: #0A50A0; margin-top: 30px; }\n        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 0.9em; color: #666; }\n    </style>\n</head>\n<body>\n    <h1>资产智管家 隐私政策</h1>\n    <p>最后更新日期：2026年7月18日</p>\n\n    <h2>1. 概述</h2>\n    <p>资产智管家（以下简称\"本应用\"）由 某医疗设备集团 开发，用于企业内部资产管理。本应用通过 WebView 加载 某医疗设备集团 资产管理平台网页，本隐私政策说明应用如何处理用户数据。</p>\n\n    <h2>2. 数据收集</h2>\n    <p>本应用本身不直接收集或存储用户的个人数据。所有用户数据和业务数据均由后端服务器（sample-ib-stg.internal-cloud.cn）处理和存储，遵循 某医疗设备集团 的数据安全政策。</p>\n\n    <h2>3. 网络访问</h2>\n    <p>本应用需要网络连接以加载资产管理平台网页。应用仅与以下域名通信：</p>\n    <ul>\n        <li>sample-ib-stg.internal-cloud.cn</li>\n    </ul>\n\n    <h2>4. 本地存储</h2>\n    <p>本应用使用 WKWebView 加载网页，网页可能使用 Cookie 和本地存储（LocalStorage）来保持登录状态和用户体验。这些数据存储在设备本地，不会上传到第三方。</p>\n\n    <h2>5. 权限使用</h2>\n    <p>本应用不请求摄像头、麦克风、定位等设备权限。仅需要网络访问权限。</p>\n\n    <h2>6. 第三方服务</h2>\n    <p>本应用不集成任何第三方分析或广告 SDK。</p>\n\n    <h2>7. 数据安全</h2>\n    <p>所有数据传输通过 HTTPS 加密。用户认证和数据处理均在 某医疗设备集团 安全服务器上完成。</p>\n\n    <h2>8. 联系方式</h2>\n    <p>如有隐私相关问题，请联系：某医疗设备集团 IT 支持</p>\n\n    <div class=\"footer\">\n        <p>Copyright © 2026 某医疗设备集团. All rights reserved.</p>\n    </div>\n</body>\n</html>\n"
  }
]

export default PROJECT_SOURCES
