/**
 * WorkflowPanel.jsx · 工作流 / 任务执行场景（纯视图）
 * ===============================================================
 * 流程定义、在途实例、每步执行结果全部来自真后端：
 * GET /api/workflows + POST /api/workflows/{id}/run。
 * 前端不编排节点、不伪造执行状态，点「发起」只回传 id 给页面层。
 */
import { Button, Empty, Space, Spin, Steps, Tag, Typography } from 'antd'
import { BranchesOutlined, PlayCircleOutlined, ReloadOutlined } from '@ant-design/icons'
import { normalizeRunResult } from './workspaceData.js'

const { Text, Paragraph } = Typography

export default function WorkflowPanel({
  flows = [],
  instances = [],
  runResult = null,
  runningId = '',
  loading = false,
  error = '',
  onReload,
  onRun,
}) {
  const result = normalizeRunResult(runResult || {})

  return (
    <div className="workspace-panel">
      <div className="workspace-panel__toolbar">
        <Text type="secondary">{`${flows.length} 套流程 · ${instances.length} 个在途实例`}</Text>
        {onReload ? <Button icon={<ReloadOutlined />} onClick={onReload}>重载</Button> : null}
      </div>

      {error ? <div className="workspace-panel__error">工作流加载失败：{error}</div> : null}
      {loading ? <div className="workspace-panel__loading"><Spin tip="读取工作流…" /></div> : null}

      {!loading && !flows.length ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="后端未提供工作流" />
      ) : null}

      <div className="workspace-flows">
        {flows.map((flow) => (
          <article key={flow.id} className="workspace-flow">
            <div className="workspace-flow__head">
              <div>
                <Text strong><BranchesOutlined /> {flow.name}</Text>
                <Paragraph type="secondary" className="workspace-flow__desc">{flow.description}</Paragraph>
              </div>
              <Space size={6}>
                <Tag color={flow.status === 'active' ? 'green' : 'default'}>{flow.status || '未知状态'}</Tag>
                <Button
                  type="primary"
                  size="small"
                  icon={<PlayCircleOutlined />}
                  loading={runningId === flow.id}
                  onClick={() => onRun?.(flow)}
                >
                  发起流程
                </Button>
              </Space>
            </div>

            <div className="workspace-flow__nodes">
              {flow.nodes.map((node, index) => (
                <div key={node.id || index} className="workspace-flow__node">
                  <span className="workspace-flow__node-index">{index + 1}</span>
                  <span className="workspace-flow__node-name">{node.name}</span>
                  <Text type="secondary" className="workspace-flow__node-handler">{node.handler || node.type}</Text>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {instances.length ? (
        <section className="workspace-flow__instances">
          <Text strong>在途实例</Text>
          <div className="workspace-flow__instance-grid">
            {instances.map((item) => (
              <div key={item.id} className="workspace-flow__instance">
                <Text strong>{item.title}</Text>
                <Text type="secondary">{`当前节点：${item.currentNode || '—'}`}</Text>
                <Tag color={item.status === 'running' ? 'processing' : 'default'}>{item.status}</Tag>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {result.steps.length ? (
        <section className="workspace-flow__result">
          <div className="workspace-flow__result-head">
            <Text strong>{`执行结果 · ${result.workflowName || result.workflowId}`}</Text>
            <Tag color={result.status === 'finished' ? 'success' : 'default'}>{result.status}</Tag>
          </div>
          <Steps
            size="small"
            direction="vertical"
            current={result.steps.filter((step) => step.status === 'done').length}
            items={result.steps.map((step) => ({
              title: step.name,
              description: step.handler || `第 ${step.order} 步`,
              status: step.status === 'done' ? 'finish' : 'wait',
            }))}
          />
          {result.summary ? <Paragraph className="workspace-flow__summary">{result.summary}</Paragraph> : null}
        </section>
      ) : null}
    </div>
  )
}
