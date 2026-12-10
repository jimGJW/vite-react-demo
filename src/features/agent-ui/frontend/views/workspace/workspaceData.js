/**
 * workspaceData.js · AI 工作台场景数据归一（纯函数，零请求、零状态）
 * ===============================================================
 * 输入一律来自真后端响应，这里只做「后端字段 → 视图字段」的形状转换：
 * 分类分组、指标选项、趋势点、流程节点、调用记录。
 * ⛔ 不写死任何文档名 / 指标数值 / 流程节点 / 业务结论。
 */

/** 知识库文档按 category 分组，保持后端原始顺序 */
export function groupKbDocuments(documents = []) {
  const buckets = new Map()
  for (const doc of Array.isArray(documents) ? documents : []) {
    if (!doc || !doc.id) continue
    const key = doc.category || '未分类'
    if (!buckets.has(key)) buckets.set(key, [])
    buckets.get(key).push({
      id: doc.id,
      title: doc.title || doc.id,
      category: key,
      tags: Array.isArray(doc.tags) ? doc.tags : [],
      content: doc.content || '',
      updatedAt: doc.updated_at || '',
    })
  }
  return [...buckets.entries()].map(([category, items]) => ({
    category,
    items,
    count: items.length,
  }))
}

/**
 * 由知识库文档构造一句可发问的自然语言问句。
 * 只拼标题 / 标签（后端下发的真字段），不写任何业务结论；
 * 用首个标签作关键词，保证问题能被后端 kb 意图命中。
 */
export function buildKbQuestion(doc = {}) {
  const term = (Array.isArray(doc.tags) && doc.tags[0]) || doc.title || ''
  return term ? `${term}的规定是什么？` : ''
}

/** 从 /api/data/metrics 的指标字典派生可选项；question 是发给后端的自然语言问句 */
export function metricOptions(metrics = {}) {
  return Object.entries(metrics || {}).map(([key, meta]) => ({
    key,
    name: meta?.name || key,
    unit: meta?.unit || '',
    question: String(meta?.name || key),
  }))
}

/** 趋势序列归一：{month, value} → {label, value}，过滤非法值 */
export function normalizeSeries(series = []) {
  return (Array.isArray(series) ? series : [])
    .map((point) => ({
      label: String(point?.month ?? point?.label ?? ''),
      value: Number(point?.value),
    }))
    .filter((point) => point.label && Number.isFinite(point.value))
}

/**
 * 把数值序列映射成 SVG polyline 的点串（视图直接画，无需图表库）。
 * 全部值相等时压在中线，不会除零。
 */
export function sparklinePoints(values = [], width = 320, height = 84, pad = 6) {
  const nums = (Array.isArray(values) ? values : [])
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v))
  if (!nums.length) return ''
  const min = Math.min(...nums)
  const max = Math.max(...nums)
  const span = max - min || 1
  const step = nums.length > 1 ? (width - pad * 2) / (nums.length - 1) : 0
  return nums.map((value, index) => {
    const x = pad + step * index
    const y = height - pad - ((value - min) / span) * (height - pad * 2)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
}

/** 工作流目录与在途实例归一 */
export function normalizeWorkflows(payload = {}) {
  const flows = (Array.isArray(payload?.workflows) ? payload.workflows : []).map((flow) => ({
    id: flow.id || '',
    name: flow.name || flow.id || '',
    description: flow.description || '',
    status: flow.status || '',
    nodes: (Array.isArray(flow.nodes) ? flow.nodes : []).map((node) => ({
      id: node.id || '',
      name: node.name || node.id || '',
      type: node.type || '',
      handler: node.handler || '',
    })),
  }))
  const instances = (Array.isArray(payload?.instances) ? payload.instances : []).map((item) => ({
    id: item.id || '',
    workflowId: item.workflow_id || '',
    title: item.title || item.id || '',
    currentNode: item.current_node || '',
    status: item.status || '',
    createdAt: item.created_at || '',
  }))
  return { flows, instances }
}

/** 一次流程发起结果归一成步骤进度条 */
export function normalizeRunResult(payload = {}) {
  return {
    instanceId: payload.instance_id || '',
    workflowId: payload.workflow_id || '',
    workflowName: payload.workflow_name || '',
    status: payload.status || '',
    summary: payload.summary || '',
    steps: (Array.isArray(payload.steps) ? payload.steps : []).map((step) => ({
      order: Number(step.order) || 0,
      name: step.name || step.node_id || '',
      handler: step.handler || '',
      status: step.status || '',
    })),
  }
}

/** 工具调用留痕归一；时间只在有值时格式化，不编造 */
export function normalizeToolCalls(calls = []) {
  return (Array.isArray(calls) ? calls : []).map((call) => ({
    id: call.call_id || '',
    tool: call.tool_name || call.tool_id || '未知工具',
    threadId: call.thread_id || '',
    status: call.status || '',
    latencyMs: Number(call.latency_ms) || 0,
    args: typeof call.args_json === 'string' ? call.args_json : '',
    result: typeof call.result_json === 'string' ? call.result_json : '',
    error: call.error || '',
    createdAt: Number(call.created_at) || 0,
  }))
}
