/**
 * data/legacy/ai-agent-day02.js · AI Agent Day02 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 AI Agent Day02（Python）。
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
export const AIAGENTDAY02_PROJECT = {
  name: "AI Agent Day02",
  slug: "ai-agent-day02",
  stack: ["Python"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 2,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const AIAGENTDAY02_DOMAINS = [
  {
    "key": "AI Agent Day02::智能简历分析Agent产品文档.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "智能简历分析Agent产品文档.md",
        "label": "智能简历分析Agent产品文档（文档）",
        "dir": "智能简历分析Agent产品文档.md",
        "type": "文档",
        "file": "智能简历分析Agent产品文档.md",
        "lines": 245,
        "fileCount": 1,
        "empty": "",
        "pattern": "detail",
        "patternLabel": "详情页",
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
            "智能简历分析Agent系统 - 产品文档",
            "1. 产品概述",
            "1.1 产品定位",
            "1.2 市场机会",
            "2. 核心功能",
            "2.1 功能模块",
            "智能简历上传",
            "AI智能分析",
            "优化建议生成",
            "2.2 页面详情",
            "3. 核心流程",
            "3.1 用户使用流程",
            "3.2 系统流程图"
          ],
          "entries": [
            "**目标市场**：面向求职者、职业规划师、HR从业者的智能化简历分析工具",
            "**核心价值**：通过AI技术降低简历优化成本，提升求职成功率",
            "**差异化优势**：个性化分析、多岗位适配、即时反馈、成本可控",
            "中国每年有超过900万大学毕业生进入就业市场",
            "职场人士平均每3-5年会考虑跳槽一次",
            "传统简历优化服务成本高昂（单次服务300-1000元）",
            "AI技术的成熟为智能化简历分析提供了技术基础",
            "**多格式支持**：支持TXT、PDF、DOCX等主流简历格式",
            "**灵活输入方式**：支持文件上传和文本直接输入两种方式",
            "**内容提取**：自动提取简历关键信息，支持中英文简历",
            "**专业评估**：基于HR专业视角进行简历评估",
            "**量化评分**：提供0-100分的客观评分系统",
            "**个性化分析**：根据简历内容生成针对性分析报告",
            "**岗位匹配**：针对不同目标岗位提供差异化建议",
            "**结构化建议**：从简历结构、内容、表达等多维度提供改进建议",
            "**实用性指导**：提供具体可操作的优化方案",
            "**职业规划**：基于简历分析提供职业发展建议",
            "**配置准备**：在侧边栏输入API密钥",
            "**岗位选择**：从预设岗位列表中选择目标职位",
            "**简历上传**：通过文件上传或文本输入提供简历内容"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "resume.py",
        "label": "智能简历分析",
        "dir": "resume.py",
        "type": "脚本",
        "file": "resume.py",
        "lines": 177,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [
            "API_BASE_URL",
            "TRAGET_POSITION"
          ],
          "imports": [
            "streamlit",
            "openai",
            "PyPDF2",
            "io"
          ],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "extract_file_content"
          ],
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
        "key": "AI Agent Day02::resume.py",
        "name": "resume.py",
        "label": "resume.py",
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
export const AIAGENTDAY02_BY_PATTERN = AIAGENTDAY02_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function AIAGENTDAY02_findDomain(key) {
  return AIAGENTDAY02_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: AIAGENTDAY02_PROJECT,
  domains: AIAGENTDAY02_DOMAINS,
  byPattern: AIAGENTDAY02_BY_PATTERN,
}
