/** 事件溯源 / CQRS 范式页 · 内容与工作台全部由共享层按 patternId 从 catalog 取 */
import PatternPage from '@/pages/PatternShared/PatternPage.jsx'

export default function PatternEventSourcing() {
  return <PatternPage patternId="event-sourcing" />
}
