/**
 * A2uiCasesDemo/index.jsx · A2UI 案例对话页（/a2ui-cases）
 * ===============================================================
 * 从原 /a2ui 页拆出来的「具体案例 + 对话提问」独立页：
 *   · 业务场景卡（知识库 Agent / 问数 Agent）—— 数据由 GET /api/catalog 下发；
 *   · 实战案例库 + 原语图谱 —— 组件清单与问句全部来自目录接口；
 *   · 对话式生成 —— 输入一句话，后端决定界面由哪些白名单组件组成。
 *
 * 原 /a2ui 页只保留知识讲解（官网详解 + 文档页签）与消息流回放。
 * 案例卡上的「回放协议过程」带 ?case=<id> 跳回原页载入对应脚本。
 *
 * 前后端边界：本页不 import backend/，没有关键词表、组件树与业务数字；
 * 所有内容走目录接口，用户提问与按钮动作走 POST /api/agent/run。
 */
import { useRef, useState } from 'react'
import { Card, Space, Tag, Typography } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useProductionCases } from '@/features/agent-ui/frontend/hooks/useProductionCases.js'
import { BusinessDemos } from '@/features/agent-ui/frontend/views/BusinessDemos.jsx'
import ProductionCaseGallery from '@/features/agent-ui/frontend/views/ProductionCaseGallery.jsx'
import { WorkCaseGallery } from '@/features/agent-ui/frontend/views/WorkCaseGallery.jsx'
import { ReleaseTimeline } from '@/features/agent-ui/frontend/views/ReleaseTimeline.jsx'
import { Reveal } from '@/motion/index.jsx'
import ChatPanel from './ChatPanel.jsx'
import '../A2uiDemo/index.scss'
import '@/features/agent-ui/frontend/views/cases-page.scss'

const { Title, Paragraph } = Typography

/**
 * A2UI 案例与对话页。
 * @returns {JSX.Element} 页面
 */
export default function A2uiCasesDemo() {
  const navigate = useNavigate()
  const { catalog } = useCatalog('a2ui')
  const businessCases = catalog.businessCases || []
  const workCases = catalog.workCases || []
  const projectCases = catalog.projectCases || []
  const primitiveCases = catalog.primitiveCases || []
  /* 二期版本迭代：目录下发，本页只负责渲染与投递问句 */
  const releaseNotes = catalog.releaseNotes || null
  /* 生产案例：与 AG-UI 同一份真后端工具目录，离线时如实提示 */
  const production = useProductionCases()
  /* 案例卡「在对话中提问」的投递口：id 递增保证同一条请求只被消费一次 */
  const [chatRequest, setChatRequest] = useState(null)
  const seqRef = useRef(0)

  /** 把案例的示例问句送进对话面板，现场生成一块界面 */
  const handleAsk = (item) => {
    seqRef.current += 1
    setChatRequest({ id: seqRef.current, text: item.userText })
  }

  /** 回协议流程页看这条消息流逐帧怎么长出来 */
  const handleReplay = (item) => {
    navigate(`/a2ui?case=${encodeURIComponent(item.id)}`)
  }

  /** 版本迭代卡「进案例提问」：能力项自带案例问句（后端从案例真源取的） */
  const handleReleaseAsk = (item) => {
    if (item?.ask) handleAsk({ userText: item.ask })
  }

  return (
    <div className="a2ui-demo cases-page">
      <div className="page-hero cases-page__hero">
        <div>
          <Title level={3} style={{ marginBottom: 6 }}>
            A2UI 案例对话 <NewMark route="/a2ui-cases" />
          </Title>
          <Paragraph type="secondary" style={{ marginBottom: 10 }}>
            知识库 / 问数两类业务场景、实战案例与 20 种原语图谱集中在这里：点一句问句现场生成界面，
            想看消息协议本身则跳回流程页逐帧回放。
          </Paragraph>
          <Space wrap size={6}>
            <Tag color="purple">A2UI 声明式界面</Tag>
            <Tag color="blue">知识库 Agent</Tag>
            <Tag color="cyan">问数 Agent</Tag>
            <Tag color="geekblue">原语图谱</Tag>
          </Space>
        </div>
        <div className="cases-page__nav">
          <Link to="/a2ui" className="cases-page__link">
            <ArrowLeftOutlined />回知识与流程页
          </Link>
        </div>
      </div>

      {/* 对话式生成置顶：进页面第一屏就能输入一句话看界面，案例卡在下方作示例入口 */}
      <Reveal type="fade-up">
        <ChatPanel chatRequest={chatRequest} />
      </Reveal>

      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="a2ui-demo__card">
          <BusinessDemos cases={businessCases} onAsk={handleAsk} onPick={handleReplay} />
        </Card>
      </Reveal>

      {/* 生产案例：真工具、真数据；与预录的实战案例库定位不同 */}
      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="a2ui-demo__card">
          <ProductionCaseGallery
            cases={production.cases}
            groups={production.groups}
            loading={production.loading}
            error={production.error}
            onReload={production.reload}
            onAsk={handleAsk}
          />
        </Card>
      </Reveal>

      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="a2ui-demo__card">
          <WorkCaseGallery cases={workCases} onAsk={handleAsk} onPick={handleReplay} />
        </Card>
      </Reveal>

      {/* 二期版本迭代：有选择性接入本页案例的协议能力，点能力项直接提问 */}
      <Reveal type="fade-up" delay={0.04}>
        <Card size="small" className="a2ui-demo__card">
          <ReleaseTimeline notes={releaseNotes} scope="a2ui" onAsk={handleReleaseAsk} />
        </Card>
      </Reveal>

      {/* 项目导览：与 AG-UI 同一份路由真源，问一句拿到可点击的功能地图 */}
      <Reveal type="fade-up" delay={0.04}>
        <Card size="small" className="a2ui-demo__card">
          <WorkCaseGallery
            cases={projectCases}
            onAsk={handleAsk}
            onPick={handleReplay}
            visibleCount={0}
          />
        </Card>
      </Reveal>

      {/* 原语图谱是零件教学脚本，不是业务问句，因此不给「在对话中提问」 */}
      <Reveal type="fade-up" delay={0.05}>
        <Card size="small" className="a2ui-demo__card">
          <WorkCaseGallery
            cases={primitiveCases}
            onPick={handleReplay}
            titleKey="agentUi.primitive.title"
            descKey="agentUi.primitive.desc"
          />
        </Card>
      </Reveal>

    </div>
  )
}
