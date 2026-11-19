/**
 * 前端学习注意点（未编号，不占用 FE/BE/SH 编号体系）：同一杯咖啡，三种「前端代码量」
 * 现象：老形式要在前端写 switch(contentType) + 一张订单卡组件（认识 id / 杯型 / 甜度）；
 *       AG-UI 前端只写 applyAgUiEvent（归约）+ ArtifactView（通用产物渲染）；
 *       A2UI 前端只写 applyA2uiMessage（归约）+ A2uiSurface（白名单表单渲染）。
 * 为什么：商品名 / 价格 / 杯型从头到尾没在这个文件里出现过 —— 它们由服务端下发，
 *       前端只认协议结构与通用渲染器。三栏界面效果一样，实现路径完全不同。
 * 判断标准：本文件不 import backend/，不写咖啡关键词，不写死任何业务数字；
 *       三栏拿到的是同一份 ORDER_PROTOCOL 派生的字节。
 */
import { Card, Col, Row, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { useI18n } from '@i18n/index.js'
import { applyA2uiMessage, createSurfaceStore } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { applyAgUiEvent, createRunState } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'

const { Paragraph, Text } = Typography

/* ── 通用机器（一次写好，与业务无关）──────────────────────────────── */

/** AG-UI：事件帧折叠成运行状态，取出 artifact.render 产物（纯归约，零业务判断） */
function useAguiArtifact(frames = []) {
  return useMemo(() => {
    const state = frames.reduce((acc, frame) => applyAgUiEvent(acc, frame.event), createRunState())
    return state.custom.find((c) => c.name === 'artifact.render')?.value || null
  }, [frames])
}

/** A2UI：声明式消息逐条归约成 surface（纯归约，零业务判断） */
function useA2uiStore(messages = []) {
  return useMemo(() => messages.reduce(
    (acc, item) => applyA2uiMessage(acc, item.msg),
    createSurfaceStore(),
  ), [messages])
}

/* ── 老形式的渲染（这份 switch + 订单卡，协议版里完全不需要写）─────── */

/** 老形式：前端拿 contentType 自己 switch 决定画什么卡片（业务耦合点）。
 *  这份卡片认识订单的每个字段 —— 新增一种卡片就得改这里并发版。 */
function LegacyOrderCard({ answer }) {
  const p = answer?.payload || {}
  return (
    <Card size="small" className="agent-lab__order-card">
      <div className="agent-lab__order-item">
        <Text strong>{p.size}{p.item}</Text>
        <Tag color="orange">{p.sweetness}</Tag>
      </div>
      <div className="agent-lab__order-meta">
        <div><Text type="secondary">{answer?.sub}</Text></div>
        <div><Text type="secondary">{p.cup} · {p.id}</Text></div>
        <div className="agent-lab__order-price">¥{p.price}<Text type="secondary"> · {p.etaMinutes} 分钟可取</Text></div>
      </div>
    </Card>
  )
}

/* ── 三栏对照 ─────────────────────────────────────────────────────── */

const codeChip = (text) => <code style={{ fontSize: 11 }}>{text}</code>

/**
 * 点咖啡下单 · 三形态对照：同一份数据，三种下发形态并排还原。
 * @param {{ protocol: object }} props 服务端 GET /api/catalog 下发的 orderProtocol
 */
export default function OrderProtocolCompare({ protocol }) {
  const { t } = useI18n()
  const legacy = protocol?.legacy || {}
  const frames = protocol?.aguiFrames || []
  const messages = protocol?.a2uiMessages || []
  const stats = protocol?.stats || {}
  const ds = protocol?.dataset || {}

  const artifact = useAguiArtifact(frames)
  const store = useA2uiStore(messages)

  const legacyCode = useMemo(() => [
    '// 前端：自己判断类型 + 认识订单每个字段',
    "switch (msg.contentType) {",
    "  case 'order':",
    '    return <OrderCard data={msg.payload} />  // 改字段要发版',
    '}',
  ].join('\n'), [])

  const aguiCode = useMemo(() => [
    '// 前端：只有通用归约 + 通用产物渲染',
    'const s = frames.reduce(applyAgUiEvent, createRunState())',
    '<ArtifactView artifact={s.custom[0].value} />',
  ].join('\n'), [])

  const a2uiCode = useMemo(() => [
    '// 前端：只有通用归约 + 白名单渲染',
    'const st = msgs.reduce(applyA2uiMessage, createSurfaceStore())',
    '<A2uiSurface store={st} />  // 改杯型只写回 dataModel',
  ].join('\n'), [])

  return (
    <div className="agent-lab__protocol">
      <Paragraph type="secondary" style={{ marginBottom: 12 }}>
        {t('agent.orderIntro', { item: ds.item, price: ds.price, eta: ds.etaMinutes })}
      </Paragraph>

      <Row gutter={[12, 12]}>
        <Col xs={24} lg={8}>
          <Card size="small" title={t('agent.orderLegacyTitle')} extra={<Tag color="default">{t('agent.orderLegacyTag')}</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              {t('agent.orderLegacyDesc')}
            </Paragraph>
            <pre className="agent-lab__code">{legacyCode}</pre>
            <LegacyOrderCard answer={legacy} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.legacyBytes ?? 0} B · ${t('agent.orderLegacyFoot')}`)}</div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card size="small" title={t('agent.orderAguiTitle')} extra={<Tag color="blue">{t('agent.orderProtocolTag')}</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              {t('agent.orderAguiDesc', { n: stats.aguiFrames ?? 0 })}
            </Paragraph>
            <pre className="agent-lab__code">{aguiCode}</pre>
            <ArtifactView artifact={artifact} height={210} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.aguiBytes ?? 0} B · ${t('agent.orderAguiFoot')}`)}</div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card size="small" title={t('agent.orderA2uiTitle')} extra={<Tag color="green">{t('agent.orderProtocolTag')}</Tag>}>
            <Paragraph type="secondary" style={{ marginBottom: 8 }}>
              {t('agent.orderA2uiDesc', { n: stats.a2uiMessages ?? 0, c: stats.a2uiComponents ?? 0 })}
            </Paragraph>
            <pre className="agent-lab__code">{a2uiCode}</pre>
            <A2uiSurface store={store} emptyHint={t('agent.orderA2uiEmpty')} />
            <div style={{ marginTop: 8 }}>{codeChip(`${stats.a2uiBytes ?? 0} B · ${t('agent.orderA2uiFoot')}`)}</div>
          </Card>
        </Col>
      </Row>

      <Paragraph type="secondary" style={{ marginTop: 12, marginBottom: 0 }}>
        {t('agent.orderConclusion')}
      </Paragraph>
    </div>
  )
}
