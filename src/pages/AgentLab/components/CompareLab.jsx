import { Card, Tabs } from 'antd'
import { memo } from 'react'
import { useI18n } from '@i18n/index.js'
import StreamChannelDemo from './demos/StreamChannelDemo.jsx'
import RenderModeDemo from './demos/RenderModeDemo.jsx'
import ThinkingDemo from './demos/ThinkingDemo.jsx'
import SmoothDemo from './demos/SmoothDemo.jsx'
import RetryDemo from './demos/RetryDemo.jsx'
import LongListDemo from './demos/LongListDemo.jsx'
import ErrorIsolationDemo from './demos/ErrorIsolationDemo.jsx'
import ContextDemo from './demos/ContextDemo.jsx'
import AbortDemo from './demos/AbortDemo.jsx'
import OptimisticDemo from './demos/OptimisticDemo.jsx'
import ToolCallDemo from './demos/ToolCallDemo.jsx'
import DebounceDemo from './demos/DebounceDemo.jsx'
import CacheDemo from './demos/CacheDemo.jsx'

/**
 * 对比实验室：同一能力 × 多种主流实现方式的并排真机演示。
 * 只负责页签编排；每个 demo 自管状态（挂载才运行，切走即销毁，不留后台定时器）。
 * 页签受控（activeKey / onTabChange）：通用规则页签跳「某个 demo」时由页面层直接指页。
 */
function CompareLab({ stream = { channels: [], matrix: [], text: {} }, activeKey, onTabChange }) {
  const { t } = useI18n()

  const items = [
    { key: 'stream', label: t('agent.demoStream'), children: <StreamChannelDemo stream={stream} /> },
    { key: 'render', label: t('agent.demoRender'), children: <RenderModeDemo streamText={stream.text} /> },
    { key: 'smooth', label: t('agent.demoSmooth'), children: <SmoothDemo streamText={stream.text} /> },
    { key: 'thinking', label: t('agent.demoThinking'), children: <ThinkingDemo /> },
    { key: 'retry', label: t('agent.demoRetry'), children: <RetryDemo /> },
    { key: 'longlist', label: t('agent.demoLongList'), children: <LongListDemo /> },
    { key: 'erriso', label: t('agent.demoErrIso'), children: <ErrorIsolationDemo /> },
    { key: 'context', label: t('agent.demoContext'), children: <ContextDemo /> },
    { key: 'abort', label: t('agent.demoAbort'), children: <AbortDemo /> },
    { key: 'optimistic', label: t('agent.demoOptimistic'), children: <OptimisticDemo /> },
    { key: 'toolcall', label: t('agent.demoToolCall'), children: <ToolCallDemo /> },
    { key: 'debounce', label: t('agent.demoDebounce'), children: <DebounceDemo /> },
    { key: 'cache', label: t('agent.demoCache'), children: <CacheDemo /> },
  ]

  return (
    <Card size="small" className="agent-lab__compare">
      <Tabs
        items={items}
        activeKey={activeKey}
        onChange={onTabChange}
        size="small"
        destroyOnHidden
      />
    </Card>
  )
}

export default memo(CompareLab)
