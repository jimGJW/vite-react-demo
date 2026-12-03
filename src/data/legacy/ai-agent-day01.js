/**
 * data/legacy/ai-agent-day01.js · AI Agent Day01 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 AI Agent Day01（Python）。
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
export const AIAGENTDAY01_PROJECT = {
  name: "AI Agent Day01",
  slug: "ai-agent-day01",
  stack: ["Python"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 2,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const AIAGENTDAY01_DOMAINS = [
  {
    "key": "AI Agent Day01::AI_Agent开发环境配置完整指南.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "AI_Agent开发环境配置完整指南.md",
        "label": "AI_Agent开发环境配置完整指南（文档）",
        "dir": "AI_Agent开发环境配置完整指南.md",
        "type": "文档",
        "file": "AI_Agent开发环境配置完整指南.md",
        "lines": 2068,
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
            "AI Agent开发环境配置完整指南",
            "📋 文档概览",
            "🎯 配置流程概述",
            "🎯 配置目标",
            "🏗️ 系统架构概述",
            "⏱️ 预计时间",
            "🖥️ 第一步：Python环境安装",
            "Windows系统安装Python",
            "方法一：官方安装包（推荐）"
          ],
          "entries": [
            "✅ Python 3.7+ 开发环境",
            "✅ Streamlit Web框架",
            "✅ 网络请求库 Requests",
            "✅ 硅基流动API配置",
            "✅ 开发工具和编辑器",
            "Python 3.7+ 核心环境",
            "pip包管理器",
            "Streamlit Web框架",
            "Requests HTTP库",
            "代码编辑器（VS Code/PyCharm）",
            "Python解释器",
            "Git版本控制",
            "终端/命令行工具",
            "硅基流动API服务",
            "API Key认证",
            "环境变量配置",
            "新手用户：30-60分钟",
            "有经验用户：15-30分钟",
            "安装Python环境（Windows/Mac/Linux）",
            "配置pip镜像源"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "ai_poet.py",
        "label": "AI 诗歌生成",
        "dir": "ai_poet.py",
        "type": "脚本",
        "file": "ai_poet.py",
        "lines": 30,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "openai"
          ],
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
    "files": [],
    "confidence": 0,
    "aliases": [
      {
        "key": "AI Agent Day01::ai_poet.py",
        "name": "ai_poet.py",
        "label": "ai_poet.py",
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
export const AIAGENTDAY01_BY_PATTERN = AIAGENTDAY01_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function AIAGENTDAY01_findDomain(key) {
  return AIAGENTDAY01_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: AIAGENTDAY01_PROJECT,
  domains: AIAGENTDAY01_DOMAINS,
  byPattern: AIAGENTDAY01_BY_PATTERN,
}
