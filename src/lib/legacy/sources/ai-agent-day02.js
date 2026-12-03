/**
 * lib/legacy/sources/ · AI Agent Day02 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 AI Agent Day02，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "resume.py",
    "label": "智能简历分析",
    "dir": "resume.py",
    "file": "resume.py",
    "lang": "python",
    "lines": 177,
    "code": "#! /usr/bin/env python3\n###\n# 简历分析智能体\n###\n\nimport streamlit as st\nfrom openai import OpenAI\nimport PyPDF2\n\n# client = OpenAI(api_key=\"<已脱敏凭据>\", \n#                 base_url=\"https://api.siliconflow.cn/v1\")\n# response = client.chat.completions.create(\n#     # model='Pro/deepseek-ai/DeepSeek-R1',\n#     model=\"Qwen/Qwen2.5-72B-Instruct\",\n#     messages=[\n#         {'role': 'system', \n#         'content': \"你是一位才华横溢的诗人,擅长创作诗词,请根据用户的需求创作诗词\"},\n#         {'role': 'user', \n#         'content': theme}\n#     ],\n#     stream=True\n# )\n\n# for chunk in response:\n#     if not chunk.choices:\n#         continue\n#     if chunk.choices[0].delta.content:\n#         print(chunk.choices[0].delta.content, end=\"\", flush=True)\n#     if chunk.choices[0].delta.reasoning_content:\n#         print(chunk.choices[0].delta.reasoning_content, end=\"\", flush=True)\n\nAPI_BASE_URL = \"https://api.siliconflow.cn/v1\"\nTRAGET_POSITION = [\"前端开发\",'后端开发','全栈开发']\n\ndef extract_file_content(upload_file):\n    \"\"\"\n    从上传的文件中提取内容\n    \"\"\"\n    if upload_file is None:\n        return \"\"\n    \n    try:\n        # 针对文本文件\n        if upload_file.type == \"text/plain\":\n            file_content = upload_file.read()\n            return file_content.decode(\"utf-8\")\n        \n        # 针对PDF文件\n        elif upload_file.type == \"application/pdf\":\n            from io import BytesIO\n            file_content = upload_file.read()\n            pdf_file = BytesIO(file_content)\n            pdf_reader = PyPDF2.PdfReader(pdf_file)\n            \n            text_content = \"\"\n            for page_num in range(len(pdf_reader.pages)):\n                page = pdf_reader.pages[page_num]\n                text_content += page.extract_text() or \"\"\n            \n            if not text_content.strip():"
  },
  {
    "name": "智能简历分析Agent产品文档.md",
    "label": "智能简历分析Agent产品文档（文档）",
    "dir": "智能简历分析Agent产品文档.md",
    "file": "智能简历分析Agent产品文档.md",
    "lang": "text",
    "lines": 245,
    "code": "# 智能简历分析Agent系统 - 产品文档\n\n## 1. 产品概述\n\n智能简历分析Agent系统是一款基于人工智能技术的专业简历分析与职业指导平台。系统通过先进的AI算法，为求职者提供个性化的简历评估、优化建议和职业规划指导，帮助用户提升求职竞争力，实现职业发展目标。\n\n### 1.1 产品定位\n- **目标市场**：面向求职者、职业规划师、HR从业者的智能化简历分析工具\n- **核心价值**：通过AI技术降低简历优化成本，提升求职成功率\n- **差异化优势**：个性化分析、多岗位适配、即时反馈、成本可控\n\n### 1.2 市场机会\n- 中国每年有超过900万大学毕业生进入就业市场\n- 职场人士平均每3-5年会考虑跳槽一次\n- 传统简历优化服务成本高昂（单次服务300-1000元）\n- AI技术的成熟为智能化简历分析提供了技术基础\n\n## 2. 核心功能\n\n### 2.1 功能模块\n\n#### 智能简历上传\n- **多格式支持**：支持TXT、PDF、DOCX等主流简历格式\n- **灵活输入方式**：支持文件上传和文本直接输入两种方式\n- **内容提取**：自动提取简历关键信息，支持中英文简历\n\n#### AI智能分析\n- **专业评估**：基于HR专业视角进行简历评估\n- **量化评分**：提供0-100分的客观评分系统\n- **个性化分析**：根据简历内容生成针对性分析报告\n- **岗位匹配**：针对不同目标岗位提供差异化建议\n\n#### 优化建议生成\n- **结构化建议**：从简历结构、内容、表达等多维度提供改进建议\n- **实用性指导**：提供具体可操作的优化方案\n- **职业规划**：基于简历分析提供职业发展建议\n\n### 2.2 页面详情\n\n| 页面名称 | 模块名称 | 功能描述 |\n|---------|---------|----------|\n| 主页面 | 简历上传区 | 支持文件上传和文本输入，提供岗位选择功能 |\n| 主页面 | 分析结果区 | 展示AI分析结果，包括评分和详细建议 |\n| 侧边栏 | API配置区 | 用户输入API密钥，系统状态显示 |\n| 侧边栏 | 功能介绍区 | 展示系统核心功能和使用指导 |\n\n## 3. 核心流程\n\n### 3.1 用户使用流程\n\n用户通过以下步骤完成简历分析：\n1. **配置准备**：在侧边栏输入API密钥\n2. **岗位选择**：从预设岗位列表中选择目标职位\n3. **简历上传**：通过文件上传或文本输入提供简历内容\n4. **AI分析**：点击分析按钮，系统调用AI进行智能分析\n5. **结果查看**：查看评分结果和详细的优化建议\n6. **结果操作**：复制分析结果或重新进行分析\n\n### 3.2 系统流程图\n"
  }
]

export default PROJECT_SOURCES
