/**
 * 知识库问答实验室（/kb-qa）· 薄编排层
 * ===============================================================
 * 把 hc-apm-mobile-old 的知识库问答链路整理成可复用组件 KnowledgeQA 后的演示页：
 * - 左侧：KnowledgeQA（注入本地 SSE 模拟知识库，启用会话缓存）
 * - 右上：知识点 / 帧协议 / 复用指南三页签
 * - 下方：引用角标实验台（citations.js 纯函数管线的交互式演示）
 * 本文件只做组合与 KPI 汇总，不含业务状态。
 */
import { Card, Col, Row, Space, Spin, Tabs, Tag, Typography } from 'antd'
import { lazy, Suspense, useMemo } from 'react'
import { KnowledgeQA, createKbMockApi } from '@components/KnowledgeQA/index.js'
import * as citations from '@components/KnowledgeQA/citations.js'
import * as sse from '@components/KnowledgeQA/sse.js'
import { useI18n } from '@i18n/index.js'
import { Reveal } from '@/motion/index.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import './index.scss'

const KnowledgeTab = lazy(() => import('./components/KnowledgeTab.jsx'))
const ProtocolTab = lazy(() => import('./components/ProtocolTab.jsx'))
const ReuseTab = lazy(() => import('./components/ReuseTab.jsx'))
const CitationPlayground = lazy(() => import('./components/CitationPlayground.jsx'))

const TAB_FALLBACK = <div style={{ padding: 24, textAlign: 'center' }}><Spin /></div>

const { Title, Paragraph } = Typography

export default function KbQaLab() {
  const { t } = useI18n()
  /* 知识点 / 帧协议 / 文档 / 回答脚本全部由 GET /api/catalog 下发 */
  const { catalog } = useCatalog('kb-qa')

  /* mock api 引用必须稳定；文档与脚本是服务端内容，组件只负责流式模拟 */
  const api = useMemo(
    () => createKbMockApi({ docs: catalog.docs, scripts: catalog.scripts }),
    [catalog.docs, catalog.scripts],
  )

  const recommend = useMemo(
    () => [t('kbqa.rec1'), t('kbqa.rec2'), t('kbqa.rec3'), t('kbqa.rec4')],
    [t],
  )

  const kpis = useMemo(() => {
    const pureFns = [...Object.values(citations), ...Object.values(sse)].filter(v => typeof v === 'function').length
    const chunks = catalog.docs.reduce((n, d) => n + d.chunks.length, 0)
    return [
      { n: catalog.knowledge.length, label: t('kbqa.kpiKnowledge') },
      { n: catalog.docs.length, label: t('kbqa.kpiDocs') },
      { n: chunks, label: t('kbqa.kpiChunks') },
      { n: pureFns, label: t('kbqa.kpiPureFn') },
    ]
  }, [catalog.docs, catalog.knowledge.length, t])

  const tabItems = useMemo(() => [
    { key: 'knowledge', label: t('kbqa.tabKnowledge'), children: <Suspense fallback={TAB_FALLBACK}><KnowledgeTab knowledge={catalog.knowledge} /></Suspense> },
    { key: 'protocol', label: t('kbqa.tabProtocol'), children: <Suspense fallback={TAB_FALLBACK}><ProtocolTab frames={catalog.frames} /></Suspense> },
    { key: 'reuse', label: t('kbqa.tabReuse'), children: <Suspense fallback={TAB_FALLBACK}><ReuseTab portMap={catalog.portMap} props={catalog.props} usageSnippet={catalog.usageSnippet} /></Suspense> },
  ], [catalog.frames, catalog.knowledge, catalog.portMap, catalog.props, catalog.usageSnippet, t])

  return (
    <div className="kbqa-lab">
      <Reveal type="fade-up">
        <div className="kbqa-lab__head page-hero">
          <Title level={3} style={{ marginBottom: 6 }}>{t('kbqa.title')}</Title>
          <Paragraph type="secondary" style={{ marginBottom: 10 }}>{t('kbqa.desc')}</Paragraph>
          <Space wrap size={6} style={{ marginBottom: 4 }}>
            {kpis.map(k => (
              <Tag key={k.label} color="geekblue">{`${k.label} · ${k.n}`}</Tag>
            ))}
          </Space>
        </div>
      </Reveal>

      <Reveal type="fade-up" delay={0.06}>
        <Row gutter={[16, 16]}>
          <Col xs={24} xl={13}>
            <KnowledgeQA
              api={api}
              title={t('kbqa.chatTitle')}
              subtitle={t('kbqa.chatSubtitle')}
              height={680}
              recommend={recommend}
              cacheKey="kbqa-lab-session"
            />
          </Col>
          <Col xs={24} xl={11}>
            <Card size="small" className="kbqa-lab__panel">
              <Tabs items={tabItems} size="small" destroyOnHidden />
            </Card>
          </Col>
        </Row>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <Card size="small" className="kbqa-lab__panel" title={t('kbqa.playTitle')}>
          <Paragraph type="secondary" style={{ fontSize: 12 }}>{t('kbqa.playDesc')}</Paragraph>
          <Suspense fallback={TAB_FALLBACK}>
            <CitationPlayground playgroundPresets={catalog.playgroundPresets} />
          </Suspense>
        </Card>
      </Reveal>
    </div>
  )
}