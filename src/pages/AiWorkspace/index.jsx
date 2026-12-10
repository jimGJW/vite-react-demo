/**
 * AI 工作台（/ai-workspace）· 把真后端的企业场景做成能用的产品界面
 * ===============================================================
 * 市场同类产品在 2026 年已经从「聊天」转向「带知识、能办事、可追溯的工作台」：
 *   · Claude Projects / ChatGPT 记忆  → 企业知识库
 *   · Gemini Deep Research / Agent     → 工作流与任务执行
 *   · Code Interpreter / 问数          → 数据洞察
 *   · 可靠性与问责                     → 工具调用可观测
 * 这四块后端都已有真接口，本页只是把它们接出来。前端零业务数据、零 i18n 键。
 *
 * 「据此提问」跳到 AG-UI 案例页并自动发问（URL 的 ask 参数），形成真闭环。
 */
import { useNavigate } from 'react-router-dom'
import { Button, Card, Tabs, Typography } from 'antd'
import { ArrowRightOutlined, CopyOutlined, LockOutlined, ReadOutlined, SearchOutlined } from '@ant-design/icons'
import { CANARY_DOC_KEY, CANARY_SEARCH_URL, CANARY_TOKEN } from '@/lib/crawlerGuard/canary.js'
import { useWorkspace, WORKSPACE_TABS } from '@/features/agent-ui/frontend/hooks/useWorkspace.js'
import KnowledgePanel from '@/features/agent-ui/frontend/views/workspace/KnowledgePanel.jsx'
import DataInsightPanel from '@/features/agent-ui/frontend/views/workspace/DataInsightPanel.jsx'
import WorkflowPanel from '@/features/agent-ui/frontend/views/workspace/WorkflowPanel.jsx'
import ObservabilityPanel from '@/features/agent-ui/frontend/views/workspace/ObservabilityPanel.jsx'
import './AiWorkspace.scss'

const { Title, Paragraph } = Typography

export default function AiWorkspace() {
  const ws = useWorkspace()
  const navigate = useNavigate()

  /** 把场景里选中的内容送进对话页，URL 参数由案例页在挂载时消费 */
  const askInChat = (text) => {
    if (!text) return
    navigate(`/ag-ui-cases?ask=${encodeURIComponent(text)}`)
  }

  const items = WORKSPACE_TABS.map((tab) => {
    let children
    if (tab.key === 'knowledge') {
      children = (
        <KnowledgePanel
          documents={ws.knowledge.documents}
          groups={ws.knowledge.groups}
          keyword={ws.knowledge.keyword}
          onKeywordChange={(value) => {
            if (!value) ws.knowledge.onClear()
            else ws.knowledge.setKeyword(value)
          }}
          onSearch={ws.knowledge.onSearch}
          results={ws.knowledge.results}
          searching={ws.knowledge.searching}
          loading={ws.knowledge.loading}
          error={ws.knowledge.error}
          onReload={ws.knowledge.reload}
          onAsk={askInChat}
        />
      )
    } else if (tab.key === 'insight') {
      children = (
        <>
          <DataInsightPanel
            options={ws.insight.options}
            selected={ws.insight.selected}
            onSelect={ws.insight.onSelect}
            data={ws.insight.data}
            loading={ws.insight.loading}
            error={ws.insight.error}
            onReload={ws.insight.reload}
            onAsk={askInChat}
          />
          <div className="workspace-page__handoff">
            <Button type="link" icon={<ArrowRightOutlined />} onClick={() => askInChat('帮我分析一下最近的业务数据')}>
              带着这个问题去对话
            </Button>
          </div>
        </>
      )
    } else if (tab.key === 'workflow') {
      children = (
        <>
          <WorkflowPanel
            flows={ws.workflow.flows}
            instances={ws.workflow.instances}
            runResult={ws.workflow.runResult}
            runningId={ws.workflow.runningId}
            loading={ws.workflow.loading}
            error={[ws.workflow.error, ws.workflow.runError].filter(Boolean).join('；')}
            onReload={ws.workflow.reload}
            onRun={ws.workflow.onRun}
          />
          <div className="workspace-page__handoff">
            <Button type="link" icon={<ArrowRightOutlined />} onClick={() => askInChat('帮我看看请假审批流程怎么走')}>
              在对话里追问流程
            </Button>
          </div>
        </>
      )
    } else {
      children = (
        <ObservabilityPanel
          calls={ws.observability.calls}
          loading={ws.observability.loading}
          error={ws.observability.error}
          onReload={ws.observability.reload}
        />
      )
    }
    return { key: tab.key, label: tab.label, children }
  })

  return (
    <div className="workspace-page">
      <div className="workspace-page__head">
        <div>
          <Title level={3}>AI 工作台 · 企业场景</Title>
          <Paragraph type="secondary">
            知识库、问数、工作流、运行记录都来自后端真实接口；页面只负责把结果摆到能用为止。
          </Paragraph>
        </div>
        <div className="workspace-page__head-actions">
          <Button icon={<ReadOutlined />} onClick={() => navigate('/ai-guide?doc=aiworkspace')}>
            学习文档
          </Button>
          <Button icon={<LockOutlined />} onClick={() => navigate(`/ai-guide?doc=${CANARY_DOC_KEY}`)}>
            防抓取手册
          </Button>
        </div>
      </div>

      <Card size="small" className="workspace-page__card">
        <Tabs activeKey={ws.activeTab} onChange={ws.setActiveTab} items={items} />
      </Card>

      <Card size="small" className="workspace-page__canary">
        <div className="workspace-page__canary-row">
          <span className="workspace-page__canary-label">内容溯源标识</span>
          <code className="workspace-page__canary-token">{CANARY_TOKEN}</code>
          <Button
            size="small"
            icon={<CopyOutlined />}
            onClick={() => navigator.clipboard?.writeText(CANARY_TOKEN)}
          >
            复制
          </Button>
          <Button
            size="small"
            type="link"
            href={CANARY_SEARCH_URL}
            target="_blank"
            rel="noreferrer"
            icon={<SearchOutlined />}
          >
            查外泄
          </Button>
        </div>
        <Paragraph type="secondary" className="workspace-page__canary-note">
          这是故意公开的蜜罐串，不阻止抓取，只用来确认内容有没有被抓走；完整用法见防抓取手册。
        </Paragraph>
      </Card>
    </div>
  )
}
