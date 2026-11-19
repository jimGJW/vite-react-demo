/**
 * KnowledgeQA 模块统一出口
 * ===============================================================
 * 组件：KnowledgeQA（知识库问答容器：SSE 流式 + 引用溯源 + 会话缓存）
 * 协议：sse.js（标准 SSE 解析 / content 累积去重 / error 解释，纯函数零依赖）
 * 引用：citations.js（角标标注 / 关键词匹配 / 来源归组，纯函数零依赖）
 * 缓存：sessionCache.js（TTL / 主人判据 / 出生标记 / 空闲分段 / 一页纸摘要）
 * 适配：createKbHttpApi（真实 /chat/stream）/ createKbMockApi（本地 SSE 字节流模拟）
 */

export { default as KnowledgeQA } from './KnowledgeQA.jsx'

export {
  readSse,
  contentAccumulator,
  parseError,
  authError,
  isAuthFailure,
  newSessionId,
  createKbHttpApi,
} from './sse.js'

export {
  CITE_HREF_PREFIX,
  citationNumber,
  extractCiteKeywords,
  referenceLocations,
  chunkTitle,
  buildCitationIndex,
  normalizeChunkMarkdown,
  annotateCitations,
  groupReferences,
} from './citations.js'

export { createSessionCache } from './sessionCache.js'

/* 知识库文档与回答脚本由服务端下发，组件出口不再导出任何业务数据（KB_DOCS） */
export { createKbMockApi, matchKbAnswer } from './mockKbBackend.js'