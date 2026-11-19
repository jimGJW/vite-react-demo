/**
 * CitationPlayground · 引用角标实验台
 * 把 citations.js 的纯函数管线搬到台面上：改正文 / 改 references，
 * 实时看 buildCitationIndex → annotateCitations → groupReferences 的产物。
 */
import { Alert, Col, Input, Row, Segmented, Space, Switch, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useI18n, pickText } from '@i18n/index.js'
import {
  CITE_HREF_PREFIX,
  annotateCitations,
  buildCitationIndex,
  groupReferences,
} from '@components/KnowledgeQA/citations.js'

const { Paragraph, Text } = Typography

export default function CitationPlayground({ playgroundPresets = [] }) {
  const { lang, t } = useI18n()
  const [presetId, setPresetId] = useState(playgroundPresets[0]?.id || '')
  const preset = playgroundPresets.find(p => p.id === presetId) || playgroundPresets[0] || { answer: '', references: [] }
  const [answer, setAnswer] = useState(preset.answer || '')
  const [refsText, setRefsText] = useState(JSON.stringify(preset.references || [], null, 2))
  const [showRaw, setShowRaw] = useState(false)

  const pickPreset = id => {
    const p = playgroundPresets.find(x => x.id === id)
    if (!p) return
    setPresetId(id)
    setAnswer(p.answer)
    setRefsText(JSON.stringify(p.references, null, 2))
  }

  const parsed = useMemo(() => {
    try {
      const refs = JSON.parse(refsText)
      if (!Array.isArray(refs)) return { error: t('kbqa.play.notArray') }
      return { refs }
    } catch (e) {
      return { error: `${t('kbqa.play.invalidJson')}：${e.message}` }
    }
  }, [refsText, t])

  const cites = useMemo(() => buildCitationIndex(parsed.refs), [parsed.refs])
  const annotated = useMemo(() => annotateCitations(answer, cites), [answer, cites])
  const groups = useMemo(() => groupReferences(parsed.refs), [parsed.refs])
  const placedCount = useMemo(
    () => (annotated.match(new RegExp(CITE_HREF_PREFIX.replace('#', '\\#'), 'g')) || []).length,
    [annotated],
  )

  const mdComponents = useMemo(() => ({
    a: ({ node, href, children, ...rest }) => { // eslint-disable-line no-unused-vars
      if (href && href.indexOf(CITE_HREF_PREFIX) === 0) {
        const n = Number(href.slice(CITE_HREF_PREFIX.length))
        const cite = cites.find(c => c.n === n)
        return <sup className="kqa-cite" title={cite?.docTitle}>#{n}</sup>
      }
      return <a {...rest}>{children}</a>
    },
    table: ({ node, ...rest }) => ( // eslint-disable-line no-unused-vars
      <div className="kqa-table-wrap"><table {...rest} /></div>
    ),
  }), [cites])

  const presetOptions = useMemo(
    () => playgroundPresets.map(p => ({ label: pickText(p.name, lang), value: p.id })),
    [lang, playgroundPresets],
  )

  return (
    <div className="kbqa-play">
      <Space wrap style={{ marginBottom: 10 }}>
        <Segmented size="small" options={presetOptions} value={presetId} onChange={pickPreset} />
        <Tag color="cyan">{t('kbqa.play.statCites', { n: cites.length })}</Tag>
        <Tag color="blue">{t('kbqa.play.statPlaced', { n: placedCount })}</Tag>
        <Tag color="purple">{t('kbqa.play.statDocs', { n: groups.length })}</Tag>
        <Space size={6}>
          <Text type="secondary" style={{ fontSize: 12 }}>{t('kbqa.play.showRaw')}</Text>
          <Switch size="small" checked={showRaw} onChange={setShowRaw} />
        </Space>
      </Space>

      {parsed.error && <Alert type="error" showIcon message={parsed.error} style={{ marginBottom: 10 }} />}

      <Row gutter={[12, 12]}>
        <Col xs={24} lg={12}>
          <Paragraph strong style={{ fontSize: 12, marginBottom: 4 }}>{t('kbqa.play.answerLabel')}</Paragraph>
          <Input.TextArea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            autoSize={{ minRows: 8, maxRows: 14 }}
            style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12, marginBottom: 10 }}
          />
          <Paragraph strong style={{ fontSize: 12, marginBottom: 4 }}>{t('kbqa.play.refsLabel')}</Paragraph>
          <Input.TextArea
            value={refsText}
            onChange={e => setRefsText(e.target.value)}
            autoSize={{ minRows: 6, maxRows: 12 }}
            status={parsed.error ? 'error' : undefined}
            style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12 }}
          />
        </Col>
        <Col xs={24} lg={12}>
          <Paragraph strong style={{ fontSize: 12, marginBottom: 4 }}>{t('kbqa.play.outputLabel')}</Paragraph>
          <div className="kbqa-play__output kqa-md">
            {showRaw ? (
              <pre className="kbqa-raw" style={{ margin: 0 }}>{annotated}</pre>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>{annotated}</ReactMarkdown>
            )}
          </div>
          <Paragraph strong style={{ fontSize: 12, margin: '10px 0 4px' }}>{t('kbqa.play.sourcesLabel')}</Paragraph>
          <div className="kbqa-play__sources">
            {groups.length === 0 ? (
              <Text type="secondary" style={{ fontSize: 12 }}>{t('kbqa.play.noSources')}</Text>
            ) : groups.map(g => (
              <div key={g.key} className="kbqa-play__doc">
                <Text strong style={{ fontSize: 12 }}>{g.title}</Text>
                {g.rows.map(row => (
                  <div key={row.n} style={{ fontSize: 12 }}>
                    <span className="kqa-ref-index">#{row.n}</span>{' '}
                    <Text type="secondary">{row.locations.map(l => l.section || l.quote).filter(Boolean).join(' · ') || row.title}</Text>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  )
}