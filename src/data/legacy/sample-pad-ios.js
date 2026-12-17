/**
 * data/legacy/sample-pad-ios.js · sample-pad-ios 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-pad-ios（iOS）。
 *
 * 这一层只放**数据**：按业务域组织的列 / 表单项 / 动作 / 枚举 / 示例数据行。
 * 页面层（src/pages/legacy/）只负责渲染与交互，不硬编码任何业务字段。
 *
 * 体例对齐手工精修的 VehicleConfig（车型配置中心）：
 * 一个业务域 = 一个可筛选、可增删改的表，域与域之间并列成 Tab。
 *
 * ⚠ 全部为脱敏的通用示例数据（示例中心 / 示例用户 A / 正常 / 待处理…），
 *   不含任何真实客户名、内部域名、人名或凭据。
 *
 * ⚠ 本文件由 scripts/legacy-port-react.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const SAMPLEPADIOS_PROJECT = {
  name: "sample-pad-ios",
  slug: "sample-pad-ios",
  stack: ["iOS"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "某医疗设备集团 资产管理平台 iOS 应用，通过 WebView 加载 https://sample.internal-cloud.cn/web，支持 iPad 单应用模式（ASAM）。",
  domainCount: 1,
  moduleCount: 5,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEPADIOS_DOMAINS = [
  {
    "key": "sample-pad-ios::AppStoreConnect_Metadata.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "AppStoreConnect_Metadata.md",
        "label": "AppStoreConnect_Metadata（文档）",
        "dir": "AppStoreConnect_Metadata.md",
        "type": "文档",
        "file": "AppStoreConnect_Metadata.md",
        "lines": 149,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "App Store Connect 元数据 — 资产智管家",
            "1. App 基本信息",
            "2. 分发方式",
            "3. 描述信息",
            "App 描述 (Description)",
            "App 副标题 (Subtitle)",
            "关键词 (Keywords)",
            "推广文本 (Promotional Text)",
            "4. URL 配置"
          ],
          "entries": [
            "**类型**: Unlisted App Distribution",
            "**申请理由**: Internal enterprise tool for asset management, distributed to authorized field engineers via direct link.",
            "**Apple Unlisted App Distribution 申请页面**: https://developer.apple.com/support/unlisted-app-distribution/"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "AssetManager",
        "label": "AssetManager",
        "dir": "AssetManager",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "AssetManager/PushManager.swift",
              "lines": 297
            },
            {
              "file": "AssetManager/ContentView.swift",
              "lines": 274
            },
            {
              "file": "AssetManager/SidebarView.swift",
              "lines": 255
            },
            {
              "file": "AssetManager/WebView.swift",
              "lines": 246
            },
            {
              "file": "AssetManager/Assets.xcassets/AppIcon.appiconset/icon_1024.png",
              "lines": 111
            },
            {
              "file": "AssetManager/VersionChecker.swift",
              "lines": 102
            },
            {
              "file": "AssetManager/ASAMManager.swift",
              "lines": 98
            },
            {
              "file": "AssetManager/Info.plist",
              "lines": 63
            },
            {
              "file": "AssetManager/CacheManager.swift",
              "lines": 52
            },
            {
              "file": "AssetManager/AppConfiguration.swift",
              "lines": 33
            },
            {
              "file": "AssetManager/Assets.xcassets/AccentColor.colorset/Contents.json",
              "lines": 21
            },
            {
              "file": "AssetManager/AssetManagerApp.swift",
              "lines": 20
            },
            {
              "file": "AssetManager/Assets.xcassets/AppIcon.appiconset/Contents.json",
              "lines": 15
            },
            {
              "file": "AssetManager/AssetManager.entitlements",
              "lines": 9
            },
            {
              "file": "AssetManager/Assets.xcassets/Contents.json",
              "lines": 7
            }
          ]
        }
      },
      {
        "name": "AssetManager.xcodeproj",
        "label": "AssetManager.xcodeproj",
        "dir": "AssetManager.xcodeproj",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "AssetManager.xcodeproj/project.pbxproj",
              "lines": 666
            },
            {
              "file": "AssetManager.xcodeproj/xcuserdata/212688574.xcuserdatad/xcschemes/xcschememanagement.plist",
              "lines": 15
            },
            {
              "file": "AssetManager.xcodeproj/project.xcworkspace/contents.xcworkspacedata",
              "lines": 8
            },
            {
              "file": "AssetManager.xcodeproj/project.xcworkspace/xcshareddata/WorkspaceSettings.xcsettings",
              "lines": 6
            }
          ]
        }
      },
      {
        "name": "Frameworks",
        "label": "Frameworks",
        "dir": "Frameworks",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/UTDID",
              "lines": 521
            },
            {
              "file": "Frameworks/AlicloudELS.xcframework/Info.plist",
              "lines": 45
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/Info.plist",
              "lines": 45
            },
            {
              "file": "Frameworks/UTDID.xcframework/Info.plist",
              "lines": 45
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/PrivacyInfo.xcprivacy",
              "lines": 18
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/PrivacyInfo.xcprivacy",
              "lines": 18
            },
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/PrivacyInfo.xcprivacy",
              "lines": 18
            },
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/PrivacyInfo.xcprivacy",
              "lines": 18
            },
            {
              "file": "Frameworks/AlicloudELS.xcframework/ios-arm64/AlicloudELS.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/AlicloudELS.xcframework/ios-arm64_x86_64-simulator/AlicloudELS.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/Info.plist",
              "lines": 2
            },
            {
              "file": "Frameworks/AlicloudELS.xcframework/ios-arm64/AlicloudELS.framework/AlicloudELS",
              "lines": 0
            },
            {
              "file": "Frameworks/AlicloudELS.xcframework/ios-arm64_x86_64-simulator/AlicloudELS.framework/AlicloudELS",
              "lines": 0
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/CloudPushSDK",
              "lines": 0
            },
            {
              "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/CloudPushSDK",
              "lines": 0
            },
            {
              "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/UTDID",
              "lines": 0
            }
          ]
        }
      },
      {
        "name": "privacy_policy.html",
        "label": "privacy policy",
        "dir": "privacy_policy.html",
        "type": "单页",
        "file": "privacy_policy.html",
        "lines": 50,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [
            "资产智管家 隐私政策"
          ],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "源码档案",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "AssetManager/PushManager.swift",
        "lines": 297
      },
      {
        "file": "AssetManager/ContentView.swift",
        "lines": 274
      },
      {
        "file": "AssetManager/SidebarView.swift",
        "lines": 255
      },
      {
        "file": "AssetManager/WebView.swift",
        "lines": 246
      },
      {
        "file": "AssetManager/Assets.xcassets/AppIcon.appiconset/icon_1024.png",
        "lines": 111
      },
      {
        "file": "AssetManager/VersionChecker.swift",
        "lines": 102
      },
      {
        "file": "AssetManager/ASAMManager.swift",
        "lines": 98
      },
      {
        "file": "AssetManager/Info.plist",
        "lines": 63
      },
      {
        "file": "AssetManager/CacheManager.swift",
        "lines": 52
      },
      {
        "file": "AssetManager/AppConfiguration.swift",
        "lines": 33
      },
      {
        "file": "AssetManager/Assets.xcassets/AccentColor.colorset/Contents.json",
        "lines": 21
      },
      {
        "file": "AssetManager/AssetManagerApp.swift",
        "lines": 20
      },
      {
        "file": "AssetManager/Assets.xcassets/AppIcon.appiconset/Contents.json",
        "lines": 15
      },
      {
        "file": "AssetManager/AssetManager.entitlements",
        "lines": 9
      },
      {
        "file": "AssetManager/Assets.xcassets/Contents.json",
        "lines": 7
      },
      {
        "file": "AssetManager.xcodeproj/project.pbxproj",
        "lines": 666
      },
      {
        "file": "AssetManager.xcodeproj/xcuserdata/212688574.xcuserdatad/xcschemes/xcschememanagement.plist",
        "lines": 15
      },
      {
        "file": "AssetManager.xcodeproj/project.xcworkspace/contents.xcworkspacedata",
        "lines": 8
      },
      {
        "file": "AssetManager.xcodeproj/project.xcworkspace/xcshareddata/WorkspaceSettings.xcsettings",
        "lines": 6
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/UTDID",
        "lines": 521
      },
      {
        "file": "Frameworks/AlicloudELS.xcframework/Info.plist",
        "lines": 45
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/Info.plist",
        "lines": 45
      },
      {
        "file": "Frameworks/UTDID.xcframework/Info.plist",
        "lines": 45
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/PrivacyInfo.xcprivacy",
        "lines": 18
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/PrivacyInfo.xcprivacy",
        "lines": 18
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/PrivacyInfo.xcprivacy",
        "lines": 18
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/PrivacyInfo.xcprivacy",
        "lines": 18
      },
      {
        "file": "Frameworks/AlicloudELS.xcframework/ios-arm64/AlicloudELS.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/AlicloudELS.xcframework/ios-arm64_x86_64-simulator/AlicloudELS.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64/UTDID.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/Info.plist",
        "lines": 2
      },
      {
        "file": "Frameworks/AlicloudELS.xcframework/ios-arm64/AlicloudELS.framework/AlicloudELS",
        "lines": 0
      },
      {
        "file": "Frameworks/AlicloudELS.xcframework/ios-arm64_x86_64-simulator/AlicloudELS.framework/AlicloudELS",
        "lines": 0
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64/CloudPushSDK.framework/CloudPushSDK",
        "lines": 0
      },
      {
        "file": "Frameworks/CloudPushSDK.xcframework/ios-arm64_x86_64-simulator/CloudPushSDK.framework/CloudPushSDK",
        "lines": 0
      },
      {
        "file": "Frameworks/UTDID.xcframework/ios-arm64_x86_64-simulator/UTDID.framework/UTDID",
        "lines": 0
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-pad-ios::AssetManager",
        "name": "AssetManager",
        "label": "AssetManager",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad-ios::AssetManager.xcodeproj",
        "name": "AssetManager.xcodeproj",
        "label": "AssetManager.xcodeproj",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad-ios::Frameworks",
        "name": "Frameworks",
        "label": "Frameworks",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-pad-ios::privacy_policy.html",
        "name": "privacy_policy.html",
        "label": "privacy_policy.html",
        "path": "",
        "dir": "",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEPADIOS_BY_PATTERN = SAMPLEPADIOS_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEPADIOS_findDomain(key) {
  return SAMPLEPADIOS_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEPADIOS_PROJECT,
  domains: SAMPLEPADIOS_DOMAINS,
  byPattern: SAMPLEPADIOS_BY_PATTERN,
}
