/**
 * data/legacy/skill-knowledge.js · Skill knowledge 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 Skill knowledge（其他）。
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
export const SKILLKNOWLEDGE_PROJECT = {
  name: "Skill knowledge",
  slug: "skill-knowledge",
  stack: ["其他"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 9,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SKILLKNOWLEDGE_DOMAINS = [
  {
    "key": "Skill knowledge::常用Skill示例与讲解.md",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "commit-msg",
        "label": "提交信息生成",
        "dir": ".workbuddy/skills/commit-msg",
        "type": "技能包",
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
              "file": ".workbuddy/skills/commit-msg/SKILL.md",
              "lines": 47
            }
          ]
        }
      },
      {
        "name": "explain-concept",
        "label": "概念讲解",
        "dir": ".workbuddy/skills/explain-concept",
        "type": "技能包",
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
              "file": ".workbuddy/skills/explain-concept/SKILL.md",
              "lines": 44
            }
          ]
        }
      },
      {
        "name": "meeting-notes",
        "label": "会议纪要",
        "dir": ".workbuddy/skills/meeting-notes",
        "type": "技能包",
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
              "file": ".workbuddy/skills/meeting-notes/SKILL.md",
              "lines": 46
            }
          ]
        }
      },
      {
        "name": "quick-digest",
        "label": "快速摘要",
        "dir": ".workbuddy/skills/quick-digest",
        "type": "技能包",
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
              "file": ".workbuddy/skills/quick-digest/SKILL.md",
              "lines": 57
            }
          ]
        }
      },
      {
        "name": "readme-gen",
        "label": "README 生成",
        "dir": ".workbuddy/skills/readme-gen",
        "type": "技能包",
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
              "file": ".workbuddy/skills/readme-gen/SKILL.md",
              "lines": 45
            }
          ]
        }
      },
      {
        "name": "常用Skill示例与讲解.md",
        "label": "常用Skill示例与讲解（文档）",
        "dir": "常用Skill示例与讲解.md",
        "type": "文档",
        "file": "常用Skill示例与讲解.md",
        "lines": 106,
        "fileCount": 1,
        "empty": "",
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
          "sections": [
            "常用 Skill 示例与讲解",
            "先说结论：Skill 不是只有一种写法",
            "示例 1：`commit-msg`（Git 提交信息生成）",
            "示例 2：`meeting-notes`（会议纪要整理）",
            "示例 3：`explain-concept`（概念分层讲解）"
          ],
          "entries": [
            "输入用可选参数 `type` / `scope` / `lang` 让结果可控，但默认「自动判断」，降低使用门槛。",
            "输出给「可复制的文本」，贴合开发者真实动作。",
            "`allowed-tools` 只放开需要的工具（Bash/Read/Grep/Glob），不做权限泛滥。",
            "明确区分「已决定」与「待确认」，避免把猜测当结论（这是会议纪最容易翻车的地方）。",
            "用表格作为输出骨架，比自由段落更可执行。",
            "步骤 5 的「校验」专门兜底缺失信息，体现 Skill 的可靠性设计。",
            "`level` 决定用词深度；`analogy` 控制是否用比喻（小白档强制用）。"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "什么是Skill.md",
        "label": "什么是Skill（文档）",
        "dir": "什么是Skill.md",
        "type": "文档",
        "file": "什么是Skill.md",
        "lines": 225,
        "fileCount": 1,
        "empty": "",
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
          "sections": [
            "什么是 Skill（技能）—— 一份系统讲解",
            "一、Skill 是什么",
            "Skill 与普通提示词（Prompt）的区别",
            "二、Skill 是怎么来的",
            "三、Skill 的原理",
            "1. 存在：文件系统即数据库"
          ],
          "entries": [
            "**可读、可改**：你打开 `SKILL.md` 就能看懂、就能改，不需要编译。",
            "**轻量**：一个最小可用 Skill 只要一个文件，零依赖。",
            "**贴近人话**：说明书式的写法，人和智能体都能直接消费。",
            "**外置**：把某领域的经验（命令、API 用法、约定、踩坑点）写成一份结构化文档。",
            "**注入**：任务相关时，把这份文档临时加载进智能体的上下文。",
            "**执行**：智能体不再凭空推理，而是「照说明书办事」。"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "SKILL模板.md",
        "label": "SKILL模板（文档）",
        "dir": "SKILL模板.md",
        "type": "文档",
        "file": "SKILL模板.md",
        "lines": 88,
        "fileCount": 1,
        "empty": "",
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
          "sections": [
            "SKILL 模板（含参数说明）",
            "一、参数说明",
            "1. frontmatter（文件头部的 `---` 之间）",
            "2. `allowed-tools` 常用取值及含义",
            "二、模板骨架（复制即用）",
            "- Bash    # 需要跑命令（git/脚本/CLI）时取消注释",
            "- Glob    # 需要按文件名扫项目时取消注释",
            "- Grep    # 需要搜文件内容时取消注释",
            "- AskUserQuestion  # 需要向用户提问/收集选择时取消注释",
            "- WebSearch       # 需要联网查实时信息时取消注释",
            "- WebFetch        # 需要抓取网页/接口时取消注释"
          ],
          "entries": [
            "Read      # 读文件",
            "Write     # 写文件",
            "Edit      # 改文件"
          ],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      },
      {
        "name": "Skill使用指南.md",
        "label": "Skill使用指南（文档）",
        "dir": "Skill使用指南.md",
        "type": "文档",
        "file": "Skill使用指南.md",
        "lines": 118,
        "fileCount": 1,
        "empty": "",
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
          "sections": [
            "Skill 使用指南（现有技能 · 使用方式 · 注意事项）",
            "一、当前已有的 Skill（项目级，本工作区）",
            "二、使用方式",
            "1. 自然说话（自动触发，推荐）",
            "2. 明确点名 / 斜杠命令（手动指定）",
            "3. 作用域（务必注意）",
            "三、注意事项",
            "四、快速自查"
          ],
          "entries": [
            "例：「帮我生成提交信息」→ 自动触发 `commit-msg`，它会先跑 `git diff` 再出信息。",
            "输入 `/commit-msg`，或说「用 commit-msg 技能帮我处理」。",
            "这是「绕过自动猜测」的指定通道。",
            "当前这些 Skill 在**项目级**目录（本工作区 `.workbuddy/skills/`）。",
            "因此**只在打开这个工作区时会被自动触发**；切到其他项目/工作区不会生效。",
            "若要所有项目都能用，需将来提升到用户级 `~/.workbuddy/skills/`（本次按你的要求暂不处理）。",
            "**想用但没触发？** → 先确认是否在本工作区；再看表述是否靠近 `description` 里的信号词；或直接 `/技能名` 点名强制调用。",
            "**想在所有项目用？** → 本次暂不提升（按你的要求）；后续可复制到用户级 `~/.workbuddy/skills/`。",
            "**不用背关键字**：`description` 才是触发依据，用大白话描述需求即可；你写的信号词越贴近描述，触发越稳。",
            "**不是「启动」**：Skill 是被动驻留的，没有单独的启动步骤——你一对话、命中即加载，无需手动开。",
            "**作用域限制**：目前仅本工作区可用（项目级）；其他工作区看不到也触发不了。",
            "**怎么确认触发了**：回复开始按技能结构输出（如先出「结论+要点」、或先跑 `git diff`、或产出文件），即说明已加载；不确定就直接 `/技能名` 点名。",
            "**`quick-digest` 与已有 `text-digest` 撞车**：用户级 `~/.workbuddy/skills/` 里已有一个功能相近的 `text-digest`。将来若提升到用户级，两个「总结」类技能会同时匹配，可能重复触发——建议二选一保留。",
            "**改了 `SKILL.md` 立即生效**：保存后下一次触发即用新版本，无需重启客户端。",
            "**`allowed-tools` 是权限边界**：Skill 只能用声明过的工具。例如 `commit-msg` 声明了 `Bash` 才能跑 git 命令；纯文本类技能则不会拿到 Bash 权限。",
            "**输出有契约，输入要给足**：Skill 追求稳定格式（结论+要点 / 表格 / 文档）。若结果「不完整」，多半是输入缺项——比如 `meeting-notes` 发现某待办没负责人，会标红请你补，这不是 bug，是质量兜底。",
            "**别什么都写成 Skill**：一次性、临时性的小任务不必固化成技能，反而增加维护负担。适合固化的是「有固定套路、值得复用、容易出错」的任务。"
          ],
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
        "file": ".workbuddy/skills/commit-msg/SKILL.md",
        "lines": 47
      },
      {
        "file": ".workbuddy/skills/explain-concept/SKILL.md",
        "lines": 44
      },
      {
        "file": ".workbuddy/skills/meeting-notes/SKILL.md",
        "lines": 46
      },
      {
        "file": ".workbuddy/skills/quick-digest/SKILL.md",
        "lines": 57
      },
      {
        "file": ".workbuddy/skills/readme-gen/SKILL.md",
        "lines": 45
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "Skill knowledge::常用Skill示例与讲解.md",
        "name": "源码与文档",
        "label": "源码与文档",
        "path": "",
        "dir": "",
        "modules": 4
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SKILLKNOWLEDGE_BY_PATTERN = SKILLKNOWLEDGE_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SKILLKNOWLEDGE_findDomain(key) {
  return SKILLKNOWLEDGE_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SKILLKNOWLEDGE_PROJECT,
  domains: SKILLKNOWLEDGE_DOMAINS,
  byPattern: SKILLKNOWLEDGE_BY_PATTERN,
}
