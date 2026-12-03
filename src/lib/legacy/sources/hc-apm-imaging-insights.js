/**
 * lib/legacy/sources/ · hc-apm-imaging-insights 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-imaging-insights，正文已在扫描阶段完成脱敏。
 * 共 4 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "SpecialCheck",
    "label": "测试",
    "dir": "src/content/clinicEffective/components/SpecialCheck.js",
    "file": "src/content/clinicEffective/components/SpecialCheck.js",
    "lang": "js",
    "lines": 208,
    "code": "import React, { useEffect, useState } from \"react\"\nimport \"../index.less\"\nimport locale from \"antd/es/date-picker/locale/zh_CN\"\nimport moment from \"moment\"\nimport { DatePicker } from \"antd\"\nimport EchartsItem from \"../echartsItem\"\nimport { getSpecialcheck } from \"../constants\"\n\nconst { RangePicker } = DatePicker\n\nfunction SpecialCheck(props) {\n  const { query } = props\n  const [loading, setLoading] = useState(false)\n  const [nodata, setNodata] = useState(false)\n  const [data, setData] = useState(null)\n  const [date, setDate] = useState([\n    moment().subtract(1, \"months\").format(\"YYYY-MM\"),\n    moment().format(\"YYYY-MM\"),\n  ])\n\n  useEffect(() => {\n    if (\n      query.deviceType &&\n      (query.deviceType == \"MR\" || query.deviceType == \"CT\")\n    ) {\n      setLoading(true)\n      getSpecialcheck(\n        {\n          examMonth1: date[0],\n          examMonth2: date[1],\n        },\n        query.deviceType\n      )\n        .then((res) => {\n          if (res && res.data && Array.isArray(res.data)) {\n            setData(res.data)\n            if (res.data.length <= 0) {\n              setNodata(true)\n            } else {\n              setNodata(false)\n            }\n          } else {\n            setNodata(true)\n          }\n          setLoading(false)\n        })\n        .catch((err) => {\n          // setLoading(false)\n        })\n    }\n  }, [query.deviceType, date])\n\n  const getSeries = () => {\n    if (!data) return []\n    let parts = []\n    const series = data.map((v) => {\n      let name = v[0]\n      parts.push(v[0])\n      return {\n        name,"
  },
  {
    "name": "CHANGELOG.md",
    "label": "CHANGELOG（文档）",
    "dir": "CHANGELOG.md",
    "file": "CHANGELOG.md",
    "lang": "text",
    "lines": 7,
    "code": "# Changelog for imaging-insights\n\n\n\n## 1.0.0\n\n"
  },
  {
    "name": "CODE_OF_CONDUCT.md",
    "label": "CODE_OF_CONDUCT（文档）",
    "dir": "CODE_OF_CONDUCT.md",
    "file": "CODE_OF_CONDUCT.md",
    "lang": "text",
    "lines": 77,
    "code": "# Contributor Covenant Code of Conduct\n\n## Our Pledge\n\nIn the interest of fostering an open and welcoming environment, we as\ncontributors and maintainers pledge to making participation in our project and\nour community a harassment-free experience for everyone, regardless of age, body\nsize, disability, ethnicity, sex characteristics, gender identity and expression,\nlevel of experience, education, socio-economic status, nationality, personal\nappearance, race, religion, or sexual identity and orientation.\n\n## Our Standards\n\nExamples of behavior that contributes to creating a positive environment\ninclude:\n\n* Using welcoming and inclusive language\n* Being respectful of differing viewpoints and experiences\n* Gracefully accepting constructive criticism\n* Focusing on what is best for the community\n* Showing empathy towards other community members\n\nExamples of unacceptable behavior by participants include:\n\n* The use of sexualized language or imagery and unwelcome sexual attention or\n advances\n* Trolling, insulting/derogatory comments, and personal or political attacks\n* Public or private harassment\n* Publishing others' private information, such as a physical or electronic\n address, without explicit permission\n* Other conduct which could reasonably be considered inappropriate in a\n professional setting\n\n## Our Responsibilities\n\nProject maintainers are responsible for clarifying the standards of acceptable\nbehavior and are expected to take appropriate and fair corrective action in\nresponse to any instances of unacceptable behavior.\n\nProject maintainers have the right and responsibility to remove, edit, or\nreject comments, commits, code, wiki edits, issues, and other contributions\nthat are not aligned to this Code of Conduct, or to ban temporarily or\npermanently any contributor for other behaviors that they deem inappropriate,\nthreatening, offensive, or harmful.\n\n## Scope\n\nThis Code of Conduct applies both within project spaces and in public spaces\nwhen an individual is representing the project or its community. Examples of\nrepresenting a project or community include using an official project e-mail\naddress, posting via an official social media account, or acting as an appointed\nrepresentative at an online or offline event. Representation of a project may be\nfurther defined and clarified by project maintainers.\n\n## Enforcement\n\nInstances of abusive, harassing, or otherwise unacceptable behavior may be\nreported by contacting the project team at jinjilin@hotmail.com. All\ncomplaints will be reviewed and investigated and will result in a response that\nis deemed necessary and appropriate to the circumstances. The project team is"
  },
  {
    "name": "CONTRIBUTING.md",
    "label": "CONTRIBUTING（文档）",
    "dir": "CONTRIBUTING.md",
    "file": "CONTRIBUTING.md",
    "lang": "text",
    "lines": 34,
    "code": "# Contributing to dva-react-hook\nWe want to make contributing to this project as easy and transparent as\npossible.\n\n## Our Development Process\nAll development is done in the open on GitHub.\n\n## Pull Requests\nWe actively welcome your pull requests.\n\n1. Fork the repo and create your branch from `master`.\n2. If you've added code that should be tested, add tests.\n3. If you've changed APIs, update the documentation.\n4. Ensure the test suite passes.\n5. Make sure your code lints.\n6. If you haven't already, complete the Contributor License Agreement (\"CLA\").\n\n## Contributor License Agreement (\"CLA\")\nIn order to accept your pull request, we need you to submit a CLA. You only need\nto do this once to work on any of Facebook's open source projects.\n\nComplete your CLA here: <https://code.facebook.com/cla>\n\n## Issues\nWe use GitHub issues to track public bugs. Please ensure your description is\nclear and has sufficient instructions to be able to reproduce the issue.\n\n## Coding Style  \nFormat your code with Prettier -- it is also enforced by a git hook.\n\n## License\nBy contributing to dva-react-hook, you agree that your contributions will be licensed\nunder the LICENSE file in the root directory of this source tree.\n"
  }
]

export default PROJECT_SOURCES
