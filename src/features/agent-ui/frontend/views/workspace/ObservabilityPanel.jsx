/**
 * ObservabilityPanel.jsx · 工具调用可观测场景（纯视图）
 * ===============================================================
 * 市场同类产品把「可追溯 / 敢交付」当成核心指标；这里展示真后端
 * GET /api/observability/tools/list 的调用留痕：工具、状态、耗时、参数与结果。
 * 组件不重放请求、不改记录，只把后端已有的事实列出来。
 */
import { Button, Collapse, Empty, Spin, Tag, Typography } from 'antd'
import { ReloadOutlined, ToolOutlined } from '@ant-design/icons'
import { normalizeToolCalls } from './workspaceData.js'

const { Text, Paragraph } = Typography

export default function ObservabilityPanel({
  calls = [],
  loading = false,
  error = '',
  onReload,
}) {
  const rows = normalizeToolCalls(calls)

  return (
    <div className="workspace-panel">
      <div className="workspace-panel__toolbar">
        <Text type="secondary">{`最近 ${rows.length} 次工具调用`}</Text>
        {onReload ? <Button icon={<ReloadOutlined />} onClick={onReload}>重载</Button> : null}
      </div>

      {error ? <div className="workspace-panel__error">调用记录加载失败：{error}</div> : null}
      {loading ? <div className="workspace-panel__loading"><Spin tip="读取调用记录…" /></div> : null}

      {!loading && !rows.length ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="后端还没有工具调用记录" />
      ) : null}

      {!loading && rows.length ? (
        <Collapse
          className="workspace-observability"
          items={rows.map((row) => ({
            key: row.id || row.tool,
            label: (
              <div className="workspace-observability__label">
                <ToolOutlined />
                <Text strong>{row.tool}</Text>
                <Tag color={row.status === 'success' ? 'green' : 'error'}>{row.status || '未知状态'}</Tag>
                <Text type="secondary">{`${row.latencyMs} ms`}</Text>
                <Text type="secondary" className="workspace-observability__thread">{row.threadId}</Text>
              </div>
            ),
            children: (
              <div className="workspace-observability__detail">
                <Paragraph><Text type="secondary">参数：</Text>{row.args || '—'}</Paragraph>
                <Paragraph><Text type="secondary">结果：</Text>{row.result || row.error || '—'}</Paragraph>
              </div>
            ),
          }))}
        />
      ) : null}
    </div>
  )
}
