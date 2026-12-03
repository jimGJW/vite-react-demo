/**
 * lib/legacy/sources/ · AI Agent Day01 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 AI Agent Day01，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AI_Agent开发环境配置完整指南.md",
    "label": "AI_Agent开发环境配置完整指南（文档）",
    "dir": "AI_Agent开发环境配置完整指南.md",
    "file": "AI_Agent开发环境配置完整指南.md",
    "lang": "text",
    "lines": 2068,
    "code": "# AI Agent开发环境配置完整指南\n\n## 📋 文档概览\n\n本指南将帮助您从零开始搭建AI Agent开发环境，包括Python环境、依赖包安装、API配置等所有必要步骤。无论您使用Windows、Mac还是Linux系统，都能通过本指南完成完整的环境配置。\n\n### 🎯 配置流程概述\n\n环境配置包含以下主要步骤：\n1. 安装Python环境（Windows/Mac/Linux）\n2. 配置pip镜像源\n3. 安装项目依赖（全局安装或虚拟环境）\n4. 注册硅基流动账号\n5. 获取API Key\n6. 配置开发工具（VS Code/PyCharm等）\n7. 配置完成\n\n### 🎯 配置目标\n- ✅ Python 3.7+ 开发环境\n- ✅ Streamlit Web框架\n- ✅ 网络请求库 Requests\n- ✅ 硅基流动API配置\n- ✅ 开发工具和编辑器\n- ✅ 开发工具和编辑器\n\n### 🏗️ 系统架构概述\n\n**开发环境组件：**\n- Python 3.7+ 核心环境\n- pip包管理器\n- Streamlit Web框架\n- Requests HTTP库\n\n**开发工具链：**\n- 代码编辑器（VS Code/PyCharm）\n- Python解释器\n- Git版本控制\n- 终端/命令行工具\n\n**AI服务集成：**\n- 硅基流动API服务\n- API Key认证\n- 环境变量配置\n\n**最终产出：**\n通过Streamlit框架构建Web应用，集成硅基流动API，实现完整的AI Agent应用。\n\n### ⏱️ 预计时间\n- 新手用户：30-60分钟\n- 有经验用户：15-30分钟\n\n---\n\n## 🖥️ 第一步：Python环境安装\n\n### Windows系统安装Python\n\n#### 方法一：官方安装包（推荐）\n\n1. **下载Python安装包**"
  },
  {
    "name": "ai_poet.py",
    "label": "AI 诗歌生成",
    "dir": "ai_poet.py",
    "file": "ai_poet.py",
    "lang": "python",
    "lines": 30,
    "code": "from openai import OpenAI\n\n\nprint('欢迎来到AI诗词作坊')\nprint('请输入您的诗词需求')\ntheme = input('请输入您的诗词主题,例如’边塞‘,’思乡‘')\n\nprint('正在创作,请稍后')\n\nclient = OpenAI(api_key=\"<已脱敏凭据>\", \n                base_url=\"https://api.siliconflow.cn/v1\")\nresponse = client.chat.completions.create(\n    # model='Pro/deepseek-ai/DeepSeek-R1',\n    model=\"Qwen/Qwen2.5-72B-Instruct\",\n    messages=[\n        {'role': 'system', \n        'content': \"你是一位才华横溢的诗人,擅长创作诗词,请根据用户的需求创作诗词\"},\n        {'role': 'user', \n        'content': theme}\n    ],\n    stream=True\n)\n\nfor chunk in response:\n    if not chunk.choices:\n        continue\n    if chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)\n    if chunk.choices[0].delta.reasoning_content:\n        print(chunk.choices[0].delta.reasoning_content, end=\"\", flush=True)"
  }
]

export default PROJECT_SOURCES
