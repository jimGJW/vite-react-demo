/**
 * PatternPage.jsx · 六个范式独立页的共享薄编排层
 * ===============================================================
 * 每页只传一个 patternId，其余全部来自 GET /api/catalog 的 backend-patterns scope：
 * 标题 / 六维分析 / 工作台数据 / 上下页路由。前端零业务字面量。
 * 关联守卫：tests/unit/backend-patterns.test.mjs
 */
import { Card, Empty, Space, Tag, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { Page, Section } from '@components/PageShell/index.jsx'
import DocTimeStamp from '@components/DocTimeStamp/index.jsx'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n, pickText } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import DemoEngine from './DemoEngine.jsx'
import './index.scss'

const { Text, Paragraph } = Typography
const TONE = { blue: 'blue', purple: 'purple', orange: 'orange', green: 'green', cyan: 'cyan', gold: 'gold' }

export default function PatternPage({ patternId }) {
  const { t, lang } = useI18n()
  const { catalog } = useCatalog('backend-patterns')

  const patterns = useMemo(() => catalog.patterns || [], [catalog.patterns])
  const sections = useMemo(() => catalog.sections || [], [catalog.sections])
  const { pattern, index } = useMemo(() => {
    const at = patterns.findIndex((p) => p.id === patternId)
    return { pattern: at >= 0 ? patterns[at] : null, index: at }
  }, [patterns, patternId])

  const blocks = useMemo(
    () => sections.map((s) => ({
      key: s.key,
      title: pickText(s.title, lang),
      items: Array.isArray(pattern?.[s.key]) ? pattern[s.key] : [],
    })),
    [sections, pattern, lang],
  )

  const prev = index > 0 ? patterns[index - 1] : null
  const next = index >= 0 && index < patterns.length - 1 ? patterns[index + 1] : null

  if (!pattern) {
    return (
      <Page eyebrow={t('backendPatterns.eyebrow')} title={t('backendPatterns.title')} accent="cyan">
        <Empty description={t('backendPatterns.wbNotFound')} />
      </Page>
    )
  }

  return (
    <Page
      className="pw-page"
      eyebrow={t('backendPatterns.eyebrow')}
      title={(
        <>
          {pickText(pattern.name, lang)}
          <NewMark route={`/${pattern.route}`} />
        </>
      )}
      subtitle={pickText(pattern.deliver, lang)}
      accent="cyan"
      actions={<DocTimeStamp route={`/${pattern.route}`} standalone />}
    >
      <Section title={t('backendPatterns.wbWorkbench')} desc={t('backendPatterns.wbWorkbenchDesc')}>
        <Card size="small" className="pw-workbench-card">
          <Space wrap style={{ marginBottom: 12 }}>
            <Tag color={TONE[pattern.tone] || 'default'}>{pickText(pattern.kind, lang)}</Tag>
            <Text type="secondary" style={{ fontSize: 11 }}>{pickText(pattern.origin, lang)}</Text>
          </Space>
          <DemoEngine demo={pattern.demo} />
        </Card>
      </Section>

      <Section title={t('backendPatterns.wbAnalysis')} desc={t('backendPatterns.wbAnalysisDesc')}>
        <div className="pw-grid">
          {blocks.map((b) => (
            <Card key={b.key} size="small" className="pw-block" title={b.title}>
              <ul className="pw-list">
                {b.items.map((item, i) => (
                  <li key={`${i}-${pickText(item, lang)}`}>{pickText(item, lang)}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={t('backendPatterns.wbDecision')}>
        <Card size="small" className="pw-decision">
          <Paragraph style={{ margin: 0 }}>{pickText(pattern.decision, lang)}</Paragraph>
        </Card>
      </Section>

      <div className="pw-nav">
        {prev ? (
          <Link to={`/${prev.route}`}>{`← ${pickText(prev.name, lang)}`}</Link>
        ) : <span />}
        <Link to="/backend-patterns">{t('backendPatterns.wbBackToCompare')}</Link>
        {next ? (
          <Link to={`/${next.route}`}>{`${pickText(next.name, lang)} →`}</Link>
        ) : <span />}
      </div>
    </Page>
  )
}
