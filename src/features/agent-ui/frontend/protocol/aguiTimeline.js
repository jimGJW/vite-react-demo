/**
 * aguiTimeline.js · 把 AG-UI 事件日志还原成「时间轴块」
 * ===============================================================
 * 同层纯函数，只依赖事件日志本身：不读时钟、不发请求、不 import backend/。
 * 之前 /ag-ui 的 index.jsx 与 ChatPanel.jsx 各写了一份 buildBlocks，
 * 而且两份产物形状不同（一处存 artifactKind/title，一处存完整 artifact），
 * 新增一类 CUSTOM 块时很容易只改一处。这里统一成一份超集，两边各取所需。
 *
 * 为什么要按「到达顺序」遍历而不是按类型分组：
 * 事件流的信息恰在交错处 —— 工具调用夹在两条文本中间、图片先到文案后到，
 * 分组渲染会把这层时序抹掉。
 *
 * 边界：本文件属于 frontend/protocol，与 aguiEvents.js 的归约器同层，
 * 只负责「展示顺序」的整理，不改动任何事件与状态。
 */

/**
 * 从事件日志还原时间轴块（消息 / 工具 / 步骤 / 产物 / 人工确认）。
 *
 * 统一产物形状（各字段按块类型可选）：
 *   { kind, id, name?, artifact?, artifactKind?, title?, value? }
 *     text     → id = messageId
 *     tool     → id = toolCallId
 *     step     → id = step-N，name = stepName
 *     artifact → id = art-N，artifact = CUSTOM 完整 value；
 *                artifactKind / title 是给「只显示一个 chip」的页面用的快捷字段
 *     hitl     → id = hitl-N，value = CUSTOM 完整 value
 *
 * 产物是两页消费端的超集：运行台只画一个产物 chip，对话面板要把完整产物
 * 交给 ArtifactView 渲染。以前两份 buildBlocks 各自定义字段，容易漏改；
 * 现在两边各取所需，不再维护第二份形状。
 *
 * @param {Array} log 事件日志
 * @returns {Array<object>} 块列表
 */
export function buildTimelineBlocks(log) {
  const out = []
  for (const e of log) {
    if (e.type === 'TEXT_MESSAGE_START') out.push({ kind: 'text', id: e.messageId })
    else if (e.type === 'TOOL_CALL_START') out.push({ kind: 'tool', id: e.toolCallId })
    else if (e.type === 'STEP_STARTED') out.push({ kind: 'step', id: `step-${out.length}`, name: e.stepName })
    else if (e.type === 'CUSTOM' && e.name === 'artifact.render') {
      out.push({
        kind: 'artifact',
        id: `art-${out.length}`,
        artifact: e.value || null,
        artifactKind: e.value?.kind,
        title: e.value?.title,
      })
    } else if (e.type === 'CUSTOM' && e.name === 'hitl.interrupt') {
      out.push({ kind: 'hitl', id: `hitl-${out.length}`, value: e.value || null })
    }
  }
  return out
}
