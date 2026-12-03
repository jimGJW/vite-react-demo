/**
 * aguiEncoder.js · 协议序列化工具（帧表 → JSONL）
 * ===============================================================
 * 对应 React 端 shared/encoder.js 里的 framesToJsonl：把「帧表」拍平成
 * 一行一个事件的 JSON 文本，方便粘到终端 / 后端脚本 / 抓包工具里复现。
 *
 * 为什么单独成文件而不是塞进 aguiTransport.js：
 *   传输层负责「把事件送出去」，序列化负责「把事件抄成文本」，
 *   两者关注点不同，混在一起会让传输层背上展示层的包袱。
 */

/**
 * 帧表 → 事件流 JSONL 文本（每行一个事件 JSON）。
 * @param {Array<{event: object}>} frames 帧表
 * @returns {string} JSONL 文本
 */
export function framesToJsonl(frames = []) {
  return (Array.isArray(frames) ? frames : [])
    .map((f) => JSON.stringify(f && f.event ? f.event : f))
    .join('\n')
}
