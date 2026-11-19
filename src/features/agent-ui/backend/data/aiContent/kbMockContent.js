/**
 * 后端学习注意点（未编号）：知识库文档与回答脚本属于服务端
 * 现象：三份设备手册、检索命中片段、回答正文、引用与追问，以前写在组件 mock 后端里。
 * 为什么：换一份知识库不该改前端组件；前端拿到的应该是服务端检索结果，不是自己查本地库。
 * 判断标准：文档与脚本只在本文件定义，经 GET /api/catalog 下发；
 *       KnowledgeQA 组件只保留「脚本 → SSE 字节」的通用模拟器，不再内置任何文档。
 * 真项目等价物：知识库检索服务 + 答案编排服务；组件只是流式渲染器。
 */

/**
 * backend/data/aiContent/kbMockContent.js · 知识库问答服务端内容
 * ===============================================================
 * 样本沿用医院设备管理域：输液泵 / 呼吸机 / 输液架三份手册。
 * 正则以字符串下发，前端用通用匹配器执行；不把函数编译进 bundle。
 */

/* ---------------------------------------------------------------- 知识库文档 */

export const KB_DOCS = [
  {
    id: 'doc-infusion',
    title: '输液泵操作与维护手册',
    chunks: [
      {
        id: 'chunk-inf-alarm',
        citationId: 'S1',
        content: '## 4.2 阻塞报警处理\n\n当输液泵出现阻塞报警（OCCLUSION）时：\n1. 立即检查输液管路是否打折、受压或夹闭；\n2. 检查留置针是否堵塞，必要时重新穿刺；\n3. 排除管路问题后按 ALARM SILENCE 键消音并复位；\n4. 若报警持续，停止使用该泵并报修设备科。',
        matchSnippet: '阻塞报警 OCCLUSION 管路 打折 受压 夹闭 留置针 堵塞 复位 报修',
        locators: [{ section: '4.2 阻塞报警处理', page: 23, quote: '立即检查输液管路是否打折、受压或夹闭' }],
      },
      {
        id: 'chunk-inf-maint',
        citationId: 'S2',
        content: '## 3.1 日常维护\n\n每日使用前检查泵体外观与电源线；每周用 75% 酒精擦拭泵体表面，禁止液体渗入机内；每月进行一次流速精度自检，误差超过 ±5% 时送计量校准。',
        matchSnippet: '日常维护 泵体 外观 电源线 酒精 擦拭 流速 精度 自检 校准',
        locators: [{ section: '3.1 日常维护', page: 12 }],
      },
    ],
  },
  {
    id: 'doc-vent',
    title: '呼吸机消毒与灭菌规范',
    chunks: [
      {
        id: 'chunk-vent-freq',
        content: '## 2.1 消毒频次要求\n\n呼吸机外表面每日清洁消毒一次；呼出阀与流量传感器每周消毒一次；内部气路每 30 天或每更换 5 名患者后消毒一次（以先到者为准）；特殊感染患者使用后必须终末消毒。',
        matchSnippet: '消毒频次 外表面 每日 呼出阀 流量传感器 每周 内部气路 终末消毒',
        locators: [
          { section: '2.1 消毒频次要求', page: 5 },
          { quote: '内部气路每 30 天或每更换 5 名患者后消毒一次' },
        ],
      },
      {
        id: 'chunk-vent-flow',
        content: '## 2.4 消毒流程\n\n拆卸可复用部件 → 流动水冲洗 → 含氯消毒液（500mg/L）浸泡 30 分钟 → 无菌水冲净 → 干燥柜 70℃ 干燥 20 分钟 → 密封保存。消毒全程记录于《呼吸机消毒登记本》。',
        matchSnippet: '消毒流程 拆卸 冲洗 含氯消毒液 浸泡 干燥 密封 登记',
        locators: [{ section: '2.4 消毒流程', page: 8 }],
      },
    ],
  },
  {
    id: 'doc-ivpole',
    title: '输液架安全检查指南',
    chunks: [
      {
        id: 'chunk-iv-check',
        citationId: 'S1',
        content: '## IV Pole Safety\n\n输液架每月安全检查要点：\n- 底座脚轮转动灵活、刹车有效；\n- 立杆无锈蚀变形，升降锁止可靠；\n- 挂钩承重 ≥ 2kg 且无裂纹；\n- 高度调节范围 1.2m–2.0m 内全程顺滑。',
        matchSnippet: '输液架 安全检查 底座 脚轮 刹车 立杆 锈蚀 挂钩 承重 升降',
        locators: [{ section: 'IV Pole Safety', page: 2, quote: '挂钩承重 ≥ 2kg 且无裂纹' }],
      },
    ],
  },
]

/* ---------------------------------------------------------------- 回答脚本 */

const refOf = (docId, chunkId, extra = {}) => {
  const doc = KB_DOCS.find(d => d.id === docId)
  const chunk = doc.chunks.find(c => c.id === chunkId)
  return {
    documentId: doc.id,
    documentTitle: doc.title,
    knowledgeBaseId: 'kb-device-manual',
    chunkId: chunk.id,
    content: chunk.content,
    matchSnippet: chunk.matchSnippet,
    locators: chunk.locators,
    ...(chunk.citationId ? { citationId: chunk.citationId } : {}),
    ...extra,
  }
}

/** 精确落点模式：正文自带 <kb citation_id/> 标签（新后端口径） */
const ANSWER_ALARM = {
  pattern: '阻塞|报警|occlusion|alarm',
  flags: 'i',
  text: `### 阻塞报警（OCCLUSION）处理步骤\n\n输液泵出现阻塞报警时，先检查输液管路是否打折、受压或夹闭，再确认留置针是否堵塞。<kb citation_id="S1" doc="输液泵操作与维护手册" chunk_id="chunk-inf-alarm" kb_id="kb-device-manual" />\n\n排除管路问题后按 ALARM SILENCE 键消音复位；报警仍持续则停用该泵并报修设备科。<kb citation_id="S1" />\n\n日常预防：每周用 75% 酒精擦拭泵体，每月做流速精度自检，误差超 ±5% 送计量校准。<kb citation_id="S2" />`,
  references: [
    refOf('doc-infusion', 'chunk-inf-alarm'),
    refOf('doc-infusion', 'chunk-inf-maint'),
  ],
  followUps: ['输液泵流速自检怎么做？', '呼吸机消毒频次是多少？'],
}

/** 关键词匹配模式：老历史正文没有标签，靠 matchSnippet/content 关键词落角标 */
const ANSWER_VENT = {
  pattern: '消毒|呼吸机|灭菌|disinfect|ventilator|steriliz',
  flags: 'i',
  text: `### 呼吸机消毒频次\n\n呼吸机外表面每日清洁消毒一次；呼出阀与流量传感器每周消毒一次。\n\n内部气路每 30 天或每更换 5 名患者后消毒一次，以先到者为准；特殊感染患者使用后必须终末消毒。\n\n消毒流程为：拆卸 → 冲洗 → 含氯消毒液浸泡 30 分钟 → 无菌水冲净 → 70℃ 干燥 20 分钟 → 密封保存，全程登记。`,
  references: [
    refOf('doc-vent', 'chunk-vent-freq'),
    refOf('doc-vent', 'chunk-vent-flow'),
  ],
  followUps: ['含氯消毒液浓度怎么配？', '输液架安全检查要点'],
}

/** 混合模式：一处精确标签 + 一段关键词命中；表格/代码块不标角标 */
const ANSWER_IVPOLE = {
  pattern: '输液架|检查|安全|iv pole|inspect|safety',
  flags: 'i',
  text: `### 输液架月度安全检查\n\n输液架每月检查底座脚轮与刹车、立杆锈蚀变形、挂钩承重（≥ 2kg）与升降锁止。<kb citation_id="S1" doc="输液架安全检查指南" />\n\n检查记录按下表归档：\n\n| 部位 | 要点 | 周期 |\n| --- | --- | --- |\n| 脚轮 | 转动灵活、刹车有效 | 每月 |\n| 立杆 | 无锈蚀变形 | 每月 |\n| 挂钩 | 承重 ≥ 2kg 无裂纹 | 每月 |\n\n配套的输液泵也要每月做流速精度自检，误差超过 ±5% 送计量校准。`,
  references: [
    refOf('doc-ivpole', 'chunk-iv-check'),
    refOf('doc-infusion', 'chunk-inf-maint', { citationId: 'S11' }),
  ],
  followUps: ['输液泵阻塞报警怎么处理？', '呼吸机内部气路多久消毒？'],
}

const ANSWER_FALLBACK = {
  pattern: '.*',
  flags: '',
  text: `这个问题暂时没有在设备手册知识库里找到直接对应的条目。\n\n可以试试这些方向：\n- 输液泵阻塞报警处理\n- 呼吸机消毒频次要求\n- 输液架安全检查要点\n\n也可以换一种问法，我会重新检索知识库。`,
  references: [],
  followUps: ['输液泵阻塞报警怎么处理？', '呼吸机消毒频次是多少？', '输液架安全检查要点'],
}

export const KB_SCRIPTS = Object.freeze([ANSWER_ALARM, ANSWER_VENT, ANSWER_IVPOLE, ANSWER_FALLBACK])

/** 服务端检索匹配（真项目里这一步由知识库检索服务完成，这里只是可复刻的规则数据） */
export function matchKbScript(message) {
  const text = String(message || '')
  return KB_SCRIPTS.find((s) => new RegExp(s.pattern, s.flags).test(text)) || ANSWER_FALLBACK
}
