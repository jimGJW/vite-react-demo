import { Card, Col, Row, Space, Spin, Tag, Typography } from 'antd'
import { Tabs } from 'antd'
import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChatBot, createMockApi } from '@components/ChatBot/index.js'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n } from '@i18n/index.js'
import GuideModal from './components/GuideModal.jsx'
import { Reveal } from '@/motion/index.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { createCatalogAnswerResolver } from '@/features/agent-ui/frontend/client/catalogAnswer.js'
import './index.scss'

/* 知识点 / 框架 / 提示词三页签与对比实验室各自独立成块，按需懒加载——
   首屏只进当前页签 + ChatBot，把 20+ demo 组件挡在初始 chunk 之外（资源优化） */
const KnowledgeTab = lazy(() => import('./components/KnowledgeTab.jsx'))
const FrameworkTab = lazy(() => import('./components/FrameworkTab.jsx'))
const PromptTab = lazy(() => import('./components/PromptTab.jsx'))
const ProtocolCompare = lazy(() => import('./components/ProtocolCompare.jsx'))
const OrderProtocolCompare = lazy(() => import('./components/OrderProtocolCompare.jsx'))
const RulesTab = lazy(() => import('./components/RulesTab.jsx'))
const CompareLab = lazy(() => import('./components/CompareLab.jsx'))

/* 懒加载占位：模块级常量，引用稳定，避免每次渲染重建触发 hook 依赖告警 */
const TAB_FALLBACK = <div style={{ padding: 24, textAlign: 'center' }}><Spin /></div>

const { Title, Paragraph } = Typography

/**
 * AI Agent 实验室（薄编排层）
 * ===============================================================
 * - 左侧：ChatBot（注入 Agent 主题 mock 后端，api 引用 useMemo 固定）
 * - 右上：知识点 / 框架对比 / 提示词模板三页签（组件各自内聚状态）
 * - 下方：对比实验室（流式通道 × 渲染形态 × 思考链，多方案并排真机演示）
 * 所有区块解耦：本文件只做组合与 KPI 汇总，不含任何业务状态。
 */
export default function AgentLab() {
  const { t } = useI18n()
  const navigate = useNavigate()
  /* 知识点 / 框架 / 提示词 / 回答规则全部由 GET /api/catalog 下发 */
  const { catalog } = useCatalog('agent-lab')

  /* 规则页签的跳转编排：主页签受控 + 对比实验室页签受控 + 滚动定位 */
  const [mainTab, setMainTab] = useState('knowledge')
  const [demoTab, setDemoTab] = useState('stream')
  const compareRef = useRef(null)

  /** 规则条目的演示入口统一走这里：lab 切主页签 / demo 切对比页签并滚动 / page 路由跳转 */
  const handleRuleNavigate = useCallback((entry) => {
    if (!entry || !entry.type) return
    if (entry.type === 'lab') {
      setMainTab(entry.key)
      return
    }
    if (entry.type === 'demo') {
      setDemoTab(entry.key)
      /* 等 CompareLab 切完页签再滚动过去，视觉上一次到位 */
      setTimeout(() => {
        compareRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
      }, 60)
      return
    }
    if (entry.type === 'page' && (entry.key === 'agui' || entry.key === 'a2ui')) {
      navigate(`/${entry.key === 'agui' ? 'ag-ui' : 'a2ui'}`)
    }
  }, [navigate])

  /* ChatBot 的 mock api 引用必须稳定，否则每次渲染重建会话；规则来自后端，执行器是通用代码 */
  const answers = useMemo(
    () => createCatalogAnswerResolver({ rules: catalog.answerRules, steps: catalog.answerSteps }),
    [catalog.answerRules, catalog.answerSteps],
  )
  const api = useMemo(() => createMockApi({ answers }), [answers])

  /* 推荐追问 = 后端下发的业务案例入口（可直接点击命中案例回答）+ 知识类引导。
     业务问句来自 catalog，前端不写任何业务词；知识类走 i18n。 */
  const recommend = useMemo(
    () => [
      ...(catalog.caseEntries || []).map((e) => e.question),
      t('agent.rec1'), t('agent.rec2'), t('agent.rec3'), t('agent.rec4'),
    ],
    [catalog.caseEntries, t],
  )

  const kpis = useMemo(() => [
    { n: catalog.knowledge.length, label: t('agent.kpiKnowledge') },
    { n: catalog.knowledge.filter((k) => k.cat === 'protocol').length, label: t('agent.kpiProtocol') },
    { n: catalog.frameworks.length, label: t('agent.kpiFramework') },
    { n: catalog.prompts.length, label: t('agent.kpiPrompt') },
  ], [catalog.frameworks.length, catalog.knowledge, catalog.prompts.length, t])

  const tabItems = useMemo(() => [
    { key: 'knowledge', label: t('agent.tabKnowledge'), children: <Suspense fallback={TAB_FALLBACK}><KnowledgeTab knowledge={catalog.knowledge} /></Suspense> },
    { key: 'frameworks', label: t('agent.tabFrameworks'), children: <Suspense fallback={TAB_FALLBACK}><FrameworkTab frameworks={catalog.frameworks} /></Suspense> },
    { key: 'prompts', label: t('agent.tabPrompts'), children: <Suspense fallback={TAB_FALLBACK}><PromptTab prompts={catalog.prompts} /></Suspense> },
    { key: 'protocol', label: t('agent.tabProtocol'), children: <Suspense fallback={TAB_FALLBACK}><ProtocolCompare protocol={catalog.frameworkProtocol} /></Suspense> },
    { key: 'order', label: t('agent.tabOrder'), children: <Suspense fallback={TAB_FALLBACK}><OrderProtocolCompare protocol={catalog.orderProtocol} /></Suspense> },
    { key: 'rules', label: t('agent.tabRules'), children: <Suspense fallback={TAB_FALLBACK}><RulesTab rules={catalog.rules18} onNavigate={handleRuleNavigate} /></Suspense> },
  ], [catalog.frameworkProtocol, catalog.orderProtocol, catalog.frameworks, catalog.knowledge, catalog.prompts, catalog.rules18, handleRuleNavigate, t])

  const stream = useMemo(() => ({
    channels: catalog.streamChannels, matrix: catalog.streamMatrix, text: catalog.streamText,
  }), [catalog.streamChannels, catalog.streamMatrix, catalog.streamText])

  return (
    <div className="agent-lab">
      <Reveal type="fade-up">
        <div className="agent-lab__head page-hero">
          <Title level={3} style={{ marginBottom: 6 }}>
            {t('agent.title')} <NewMark route="/agent-lab" />
          </Title>
          <Paragraph type="secondary" style={{ marginBottom: 10 }}>{t('agent.desc')}</Paragraph>
          <Space wrap size={6} style={{ marginBottom: 4 }}>
            {kpis.map((k) => (
              <Tag key={k.label} color="geekblue">{`${k.label} · ${k.n}`}</Tag>
            ))}
            <GuideModal />
          </Space>
        </div>
      </Reveal>

      <Reveal type="fade-up" delay={0.06}>
        <Row gutter={[16, 16]}>
          <Col xs={24} xl={13}>
            <ChatBot
              api={api}
              title={t('agent.chatTitle')}
              subtitle={t('agent.chatSubtitle')}
              height={680}
              recommend={recommend}
            />
          </Col>
          <Col xs={24} xl={11}>
            <Card size="small" className="agent-lab__panel">
              <Tabs items={tabItems} activeKey={mainTab} onChange={setMainTab} size="small" destroyOnHidden />
            </Card>
          </Col>
        </Row>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <div ref={compareRef}>
          <Suspense fallback={<div style={{ padding: 32, textAlign: 'center' }}><Spin /></div>}>
            <CompareLab stream={stream} activeKey={demoTab} onTabChange={setDemoTab} />
          </Suspense>
        </div>
      </Reveal>
    </div>
  )
}
