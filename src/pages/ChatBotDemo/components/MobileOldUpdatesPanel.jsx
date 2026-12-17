/**
 * MobileOldUpdatesPanel.jsx · ChatBot 演示页内的「旧版更新」面板
 * ===============================================================
 * 展示 mobile-old 在 2026-12-08 ~ 12-14 更新的 20 项功能，逐项可交互演示。
 * 与「聊天体验升级（上批 8 项）」同属 mobile-old 移植，故并入本页而不是单开路由。
 * 数据来源：@lib/mobileOld/updates.js（清单唯一真源），算法内核 @lib/mobileOld/text.js。
 * 文案中文直给，不新增 i18n 键（遵循项目默认不做 i18n 的约定）。
 *
 * 三组：渲染与 Markdown / AGUI 通道与交互 / 业务与表单修复。
 */
import { useState } from 'react'
import { Alert, Button, Col, Row, Segmented, Space, Tag, Typography } from 'antd'
import { groupUpdates, UPDATE_ITEMS, UPDATE_CATEGORIES, UPDATE_BASELINE } from '@lib/mobileOld/updates.js'
import { DemoCard, MiniLabel } from './common.jsx'
import { TableRepairDemo, MarkdownBlockDemo } from './RenderDemos.jsx'
import {
  EmptyTurnDemo, AbortDemo, TokenTimelineDemo, CitationDemo, QuotaModalDemo,
  VideoAttachmentDemo, FormFeedbackDemo, InteractionDemo, WatermarkDemo,
  NewChatResetDemo, RoundFlowDemo, ToolScopeDemo, NativeAssistantDemo, PricePreviewDemo,
} from './AguiDemos.jsx'
import {
  DualAcceptanceDemo, OcrEmptyDemo, ScanOcrDemo, PartModelDemo,
} from './BusinessDemos.jsx'

const { Paragraph, Text } = Typography

/** 每项 id → 演示组件（渲染期只做查表，不 new、不读 ref/Date） */
const DEMO_MAP = {
  'markdown-table-repair': <TableRepairDemo />,
  'markdown-block-render': <MarkdownBlockDemo />,
  'empty-turn-loading': <EmptyTurnDemo />,
  'abort-and-authoritative-id': <AbortDemo />,
  'token-usage-timeline': <TokenTimelineDemo />,
  'knowledge-citations-restore': <CitationDemo />,
  'quota-exhausted-modal': <QuotaModalDemo />,
  'video-attachment': <VideoAttachmentDemo />,
  'form-fill-feedback': <FormFeedbackDemo />,
  'assistant-interaction': <InteractionDemo />,
  'no-avatar-watermark': <WatermarkDemo />,
  'new-chat-timeline-reset': <NewChatResetDemo />,
  'agui-channel-access': <RoundFlowDemo />,
  'agui-channel-default-on': <ToolScopeDemo />,
  'native-assistant-restore': <NativeAssistantDemo />,
  'pm-dual-acceptance': <DualAcceptanceDemo />,
  'closed-price-two-decimals': <PricePreviewDemo />,
  'ocr-empty-guard': <OcrEmptyDemo />,
  'scan-ocr': <ScanOcrDemo />,
  'part-model-field': <PartModelDemo />,
}

const PORT_LABEL = { logic: '算法已移植', demo: '可交互演示', note: '说明卡' }
const PORT_COLOR = { logic: 'green', demo: 'blue', note: 'default' }
const VIEW_OPTIONS = [
  { label: '概览 + 三组演示', value: 'all' },
  { label: '只看渲染', value: 'render' },
  { label: '只看 AGUI', value: 'agui' },
  { label: '只看业务', value: 'business' },
]

/** 一个分类的演示卡列表 */
function CategoryColumn({ category, items }) {
  const meta = UPDATE_CATEGORIES[category]
  return (
    <div className="mo-col">
      <div className="mo-col__head">
        <Tag color={meta.color}>{meta.label}</Tag>
        <Text type="secondary">{items.length} 项</Text>
      </div>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {items.map((item) => {
          const globalIndex = UPDATE_ITEMS.findIndex((x) => x.id === item.id) + 1
          return (
            <DemoCard
              key={item.id}
              index={globalIndex}
              title={item.title}
              commit={item.commit}
              category={item.category}
              detail={item.detail}
            >
              {DEMO_MAP[item.id] || <MiniLabel tone="muted">演示见文档说明</MiniLabel>}
              <div className="mo-card__foot">
                <Tag color={PORT_COLOR[item.port]}>{PORT_LABEL[item.port]}</Tag>
                <Text type="secondary" className="mo-card__landing">{item.landing}</Text>
              </div>
            </DemoCard>
          )
        })}
      </Space>
    </div>
  )
}

/**
 * 旧版更新面板：默认折叠，点开才渲染 20 张演示卡，避免淹没 ChatBot 主对话。
 * @returns {JSX.Element} 面板
 */
export default function MobileOldUpdatesPanel() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('all')
  const grouped = groupUpdates()
  const logicCount = UPDATE_ITEMS.filter((x) => x.port === 'logic').length
  const demoCount = UPDATE_ITEMS.filter((x) => x.port === 'demo').length
  const cols = view === 'all'
    ? ['render', 'agui', 'business']
    : [view]

  return (
    <div className="mo-page">
      {!open && (
        <Space wrap>
          <Text type="secondary">
            最近更新（{UPDATE_BASELINE.fromDate} → {UPDATE_BASELINE.toDate}）：20 个提交，覆盖渲染修复、AGUI 通道交互与业务表单
          </Text>
          <Button size="small" type="primary" ghost onClick={() => setOpen(true)}>展开逐项演示</Button>
        </Space>
      )}

      {open && (
        <>
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <Row gutter={[12, 12]}>
              <Col xs={12} md={6}><div className="mo-kpi"><span>更新总数</span><strong>{UPDATE_ITEMS.length}</strong></div></Col>
              <Col xs={12} md={6}><div className="mo-kpi"><span>AGUI 通道</span><strong>{grouped.agui.length}</strong></div></Col>
              <Col xs={12} md={6}><div className="mo-kpi"><span>算法已移植</span><strong>{logicCount}</strong></div></Col>
              <Col xs={12} md={6}><div className="mo-kpi"><span>交互演示</span><strong>{demoCount}</strong></div></Col>
            </Row>
            <Alert
              type="info"
              showIcon
              message="这批更新做了什么"
              description="每项都做成了可点、可切、可试的交互演示。标「算法已移植」的卡片，其纯函数与文档、单测共用同一份真源（src/lib/mobileOld/）。完整两批更新清单见 /ai-guide 的「聊天能力移植说明」。"
            />
            <Segmented options={VIEW_OPTIONS} value={view} onChange={setView} />
          </Space>

          <div className="mo-columns">
            <Row gutter={[16, 16]} align="top">
              {cols.map((category) => (
                <Col xs={24} xl={8} key={category}>
                  <CategoryColumn category={category} items={grouped[category]} />
                </Col>
              ))}
            </Row>
          </div>
          <Paragraph type="secondary" style={{ marginTop: 12, marginBottom: 0 }}>
            <Button type="link" size="small" onClick={() => { setOpen(false); setView('all') }}>收起演示</Button>
          </Paragraph>
        </>
      )}
    </div>
  )
}
