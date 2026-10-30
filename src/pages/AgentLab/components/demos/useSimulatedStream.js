/**
 * 共享演示 Hook：按指定节奏把一段文本「流式」吐出
 * ===============================================================
 * AgentLab 对比演示的公共引擎（与 ChatBot 正式协议解耦，纯演示用）：
 * - mode 'char' 逐字 / 'word' 逐词（按空格与 CJK 边界）/ 'instant' 整段
 * - speed 为每秒字符数（instant 忽略）
 * - 卸载自动清理定时器；stop 保留已输出（AbortController 语义），reset 清空
 */
import { useCallback, useEffect, useRef, useState } from 'react'

/** 逐词切分：连续 CJK 逐字为词，拉丁串按空格聚合成词 */
function toTokens(text) {
  const tokens = []
  const re = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+|\s+/g
  let m
  while ((m = re.exec(text)) !== null) tokens.push(m[0])
  return tokens.length ? tokens : [text]
}

/**
 * 按指定节奏把一段文本「流式」吐出的演示 Hook。
 * @param {object} params
 * @param {string} params.text 待输出的文本
 * @param {'char'|'word'|'instant'} [params.mode='char'] 输出粒度：逐字 / 逐词 / 整段
 * @param {number} [params.speed=60] 每秒字符数（instant 模式忽略）
 * @returns {{out:string, running:boolean, done:boolean, elapsed:number, progress:number, cps:number, start:Function, stop:Function, reset:Function}} 输出内容与控制方法
 */
export function useSimulatedStream({ text, mode = 'char', speed = 60 }) {
  const [out, setOut] = useState('')
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const timerRef = useRef(null)
  const tickRef = useRef(null)
  const startedAtRef = useRef(0)

  // 清掉两个定时器并复位引用（stop / reset / 卸载共用）
  const clearTimers = useCallback(() => {
    clearInterval(timerRef.current)
    clearInterval(tickRef.current)
    timerRef.current = null
    tickRef.current = null
  }, [])

  // 开始输出：instant 模式一次性吐出，其余按 tick 逐步追加并实时统计耗时
  const start = useCallback(() => {
    clearTimers()
    if (!text) return
    if (mode === 'instant') {
      setOut(text)
      setRunning(true)
      setElapsed(0)
      /* 整段渲染也要有「完成」时刻：一个短定时器后停表 */
      tickRef.current = setTimeout(() => setRunning(false), 300)
      return
    }
    const tokens = mode === 'word' ? toTokens(text) : Array.from(text)
    const msPerTick = 30
    const perTick = Math.max(1, (speed * msPerTick) / 1000)
    let i = 0
    setOut('')
    setRunning(true)
    startedAtRef.current = Date.now()
    setElapsed(0)
    tickRef.current = setInterval(() => {
      setElapsed(Date.now() - startedAtRef.current)
    }, 100)
    timerRef.current = setInterval(() => {
      i = Math.min(tokens.length, i + perTick)
      setOut(tokens.slice(0, Math.floor(i)).join(''))
      if (i >= tokens.length) {
        clearTimers()
        setElapsed(Date.now() - startedAtRef.current)
        setRunning(false)
      }
    }, msPerTick)
  }, [text, mode, speed, clearTimers])

  // 暂停：停掉定时器但保留已输出的内容（AbortController 语义）
  const stop = useCallback(() => {
    clearTimers()
    setRunning(false)
  }, [clearTimers])

  // 重置：停表并清空已输出内容与耗时统计
  const reset = useCallback(() => {
    clearTimers()
    setRunning(false)
    setOut('')
    setElapsed(0)
  }, [clearTimers])

  /* 卸载清理（不含 setState，符合 react-hooks 纯度规则） */
  useEffect(() => clearTimers, [clearTimers])

  const done = !running && out.length >= text.length && text.length > 0
  const progress = text.length ? Math.min(1, out.length / text.length) : 0
  const cps = elapsed > 0 ? Math.round((out.length / elapsed) * 1000) : 0

  return { out, running, done, elapsed, progress, cps, start, stop, reset }
}
