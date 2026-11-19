/**
 * 前端学习注意点（未编号，不占用 FE/BE/SH 编号体系）：同一张表，三种「前端代码量」
 * 现象：老形式要在前端写 switch(contentType) + 一张业务卡片组件；
 *       AG-UI 前端只写 applyAgUiEvent（归约）+ ArtifactView（通用产物渲染）；
 *       A2UI 前端只写 applyA2uiMessage（归约）+ A2uiSurface（白名单渲染）。
 * 为什么：业务字段（框架名 / 定位 / 亮点）从头到尾没在这个文件里出现过 ——
 *       它们由服务端下发，前端只认协议结构与通用渲染器。
 * 判断标准：本文件不 import backend/，不写框架字段名，不写关键词表；
 *       三栏拿到的是同一份数据，删掉任一栏另外两栏照常工作。
 */
import { Card, Col, Row, Table, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { applyA2uiMessage, createSurfaceStore } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { applyAgUiEvent, createRunState } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'

const { Paragraph } = Typography

/* ── 通用机器（一次写好，与业务无关）──────────────────────────────── */

/** AG-UI：把事件帧表折叠成运行状态，取出 artifact.render 产物（纯归约，零业务判断） */
function useAguiArtifact(frames = []) {
  return useMemo(() => {
    const state = frames.reduce((acc, frame) => applyAgUiEvent(acc, frame.event), createRunState())
    return state.custom.find((c) => c.name === 'artifact.render')?.value || null
  }, [frames])
}

/** A2UI：把声明式消息逐条归约成 surface（纯归约，零业务判断） */
function useA2uiStore(messages = []) {
  return useMemo(() => messages.reduce(
    (acc, item) => applyA2uiMessage(acc, item.msg),
    createSurfaceStore(),
  ), [messages])
}

/* ── 老形式的渲染（这份 switch + 卡片，协议版里完全不需要写）────────── */

/** 老形式：前端拿 contentType 自己 switch 决定画什么（业务耦合点，约 30 行） */
function LegacyTable({ answer }) {
  const { lang } = useI18n()
  const columns = useMemo(() => [
    { title: '框架', dataIndex: '框架', key: '框架', width: 150 },
    { title: '定位', dataIndex: '定位', key: '定位', render: (v) => pickText(v, lang) },
    { title: '语言', dataIndex: '语言', key: '语言', width: 100 },
    { title: '核心亮点', dataIndex: '核心亮点', key: '核心亮点' },
    { title: '适用场景', dataIndex: '适用场景', key: '适用场景', width: 140 },
  ], [lang])
  return (
    <Table
      size="small"
      className="agent-lab__fw"
      pagination={false}
      dataSource={answer?.payload || []}
      rowKey="框架"
      columns={columns}
      scroll={{ x: 540, y: 300 }}
    />
  )
}

/* ── 三栏对照 ─────────────────────────────────────────────────────── */

const codeChip = (text) => <code style={{ fontSize: 11 }}>{text}</code>

/**
 * 协议对照：同一份框架数据，三种下发形态并排还原。
 * @param {{ protocol: object }} props 服务端 GET /api/catalog 下发的 frameworkProtocol
 */
export default function ProtocolCompare({ protocol }) {
  const { t } = useI18n()
  const legacy = protocol?.legacy || {}
  const frames = protocol?.aguiFrames || []
  const messages = protocol?.a2uiMessages || []
  const stats = protocol?.stats || {}

  const artifact = useAguiArtifact(frames)
  const store = useA2uiStore(messages)

  const legacyCode = useMemo(() => [
    "// 前端：自己判断类型 + 自己画卡片",
    "switch (msg.contentType) {",
    "  case 'table':",
    "    return <DataTable data={msg.payload} />",
    "}",
  ].join('\n'), [])

  const aguiCode = useMemo(() => [
    "// 前端：只有通用归约 + 通用产物渲染",
    "const s = frames.reduce(applyAgUiEvent, createRunState())",
    "<ArtifactView artifact={s.custom[0].value} />",
  ].join('\n'), [])

  const a2uiCode = useMemo(() => [
    "// 前端：只有通用归约 + 白名单渲染",
    "const st = msgs.reduce(applyA2uiMessage, createSurfaceStore())",
    "<A2uiSurface store={st} />",
  ].join('\n'), [])

  return (
    <div className="agent-lab__protocol">
      <Paragraph type="secondary" style={{ marginBottom: 12 }}>
        同一份框架数据（{stats.frameworks ?? '—'} 款），三种下发形态 —— 前端代码量差在哪，一眼看清。
        下面三栏表格内容完全相同，业务字段全部来自服务端，本组件不含任何框架关键词。
      </Paragraph>

      <Row gutter={[12, 12]}>
        <Col xs={24} lg={8}>
          <Card size="small" title="① 以前的 AI Agent 形式" extra={<Tag color="default">前端懂业务</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              后端给 <code>{'{ contentType, payload }'}</code>，前端 switch 决定画哪张卡片。
              新增一种卡片 = 写组件 + 改 switch + 发版。
            </Paragraph>
            <pre className="agent-lab__code">{legacyCode}</pre>
            <LegacyTable answer={legacy} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.legacyBytes ?? 0} B · 业务数据已编译进前端渲染逻辑`)}</div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card size="small" title="② AG-UI 事件帧" extra={<Tag color="blue">前端只认协议</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              后端把同一 answer 编成 <b>{stats.aguiFrames ?? 0}</b> 帧事件流，前端通用归约 +
              产物渲染，不认识「框架」二字。
            </Paragraph>
            <pre className="agent-lab__code">{aguiCode}</pre>
            <ArtifactView artifact={artifact} height={300} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.aguiBytes ?? 0} B · 新增界面只改后端帧`)}</div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card size="small" title="③ A2UI 界面消息" extra={<Tag color="green">前端只认协议</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              后端下发 <b>{stats.a2uiMessages ?? 0}</b> 条消息 / <b>{stats.a2uiComponents ?? 0}</b> 个组件，
              前端白名单渲染，结构与数据分离。
            </Paragraph>
            <pre className="agent-lab__code">{a2uiCode}</pre>
            <A2uiSurface store={store} emptyHint={t('agent.tabFrameworks')} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.a2uiBytes ?? 0} B · 换数据只重发 dataModel`)}</div>
          </Card>
        </Col>
      </Row>

      <Paragraph type="secondary" style={{ marginTop: 12, marginBottom: 0 }}>
        判据：新增业务能用现有白名单原语拼出来 → 只改后端 JSON、前端不发版（② ③）；
        回答形态固定就两三种卡片 → 老形式（①）反而更省；需要全新界面形态 → 两种都要动前端。
      </Paragraph>
    </div>
  )
}
