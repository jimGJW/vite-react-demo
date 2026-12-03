/**
 * AguiCasesDemo/index.jsx · AG-UI 案例对话页（/ag-ui-cases）
 * ===============================================================
 * 从原 /ag-ui 页拆出来的「具体案例 + 对话提问」独立页：
 *   · 业务场景卡（知识库 Agent / 问数 Agent）—— 数据由 GET /api/catalog 下发；
 *   · 实战案例库 —— 岗位案例卡片，同一份数据既能问也能回看协议过程；
 *   · 对话式问答 —— 输入一句话，后端 agent 现场产出事件流。
 *
 * 原 /ag-ui 页只保留知识讲解（官网详解 + 文档页签）与协议流程回放。
 * 案例卡上的「回放协议过程」带 ?case=<id> 跳回原页载入对应脚本，
 * 所以拆分之后两条入口都还在，只是各自待在更合适的页面。
 *
 * 前后端边界：本页不 import backend/，没有关键词表、案例文案与业务数字；
 * 所有内容走目录接口，用户提问走 POST /api/agent/run。
 */
import { useRef, useState } from 'react'
import { Card, Space, Tag, Typography } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { BusinessDemos } from '@/features/agent-ui/frontend/views/BusinessDemos.jsx'
import { WorkCaseGallery } from '@/features/agent-ui/frontend/views/WorkCaseGallery.jsx'
import { Reveal } from '@/motion/index.jsx'
import ChatPanel from './ChatPanel.jsx'
import '../AguiDemo/index.scss'
import '@/features/agent-ui/frontend/views/cases-page.scss'

const { Title, Paragraph } = Typography

/**
 * AG-UI 案例与对话页。
 * @returns {JSX.Element} 页面
 */
export default function AguiCasesDemo() {
  const navigate = useNavigate()
  const { catalog } = useCatalog('agui')
  const businessCases = catalog.businessCases || []
  const workCases = catalog.workCases || []
  /* 案例卡「在对话中提问」的投递口：id 递增保证同一条请求只被消费一次 */
  const [chatRequest, setChatRequest] = useState(null)
  const seqRef = useRef(0)

  /** 把案例的示例问句送进对话面板，走完整多轮链路 */
  const handleAsk = (item) => {
    seqRef.current += 1
    setChatRequest({ id: seqRef.current, text: item.userText })
  }

  /** 回协议流程页看这条脚本逐帧怎么长出来 */
  const handleReplay = (item) => {
    navigate(`/ag-ui?case=${encodeURIComponent(item.id)}`)
  }

  return (
    <div className="agui-demo cases-page">
      <div className="page-hero cases-page__hero">
        <div>
          <Title level={3} style={{ marginBottom: 6 }}>
            AG-UI 案例对话 <NewMark route="/ag-ui-cases" />
          </Title>
          <Paragraph type="secondary" style={{ marginBottom: 10 }}>
            知识库 / 问数两类业务场景与全部实战案例集中在这里：点一句问句直接走对话闭环，
            想看协议本身则跳回流程页逐帧回放。
          </Paragraph>
          <Space wrap size={6}>
            <Tag color="blue">AG-UI 事件流</Tag>
            <Tag color="cyan">知识库 Agent</Tag>
            <Tag color="purple">问数 Agent</Tag>
            <Tag color="geekblue">实战案例库</Tag>
          </Space>
        </div>
        <div className="cases-page__nav">
          <Link to="/ag-ui" className="cases-page__link">
            <ArrowLeftOutlined />回知识与流程页
          </Link>
        </div>
      </div>

      {/* 对话式问答置顶：与 A2UI 案例页一致，进页面就能直接提问 */}
      <Reveal type="fade-up">
        <ChatPanel chatRequest={chatRequest} />
      </Reveal>

      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="agui-demo__card">
          <BusinessDemos cases={businessCases} onAsk={handleAsk} onPick={handleReplay} />
        </Card>
      </Reveal>

      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="agui-demo__card">
          <WorkCaseGallery cases={workCases} onAsk={handleAsk} onPick={handleReplay} />
        </Card>
      </Reveal>

    </div>
  )
}
