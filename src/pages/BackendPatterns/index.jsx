/**
 * BackendPatterns/index.jsx · 六范式集中比较页
 * ===============================================================
 * 独立的六个范式页见 /pattern-* 路由；本页只做集中比较：
 * 全景观照表 / 优缺点并排 / 决策速查 / 逐页跳转。
 * 所有内容来自 GET /api/catalog → catalogs['backend-patterns']，前端零业务字面量。
 * 关联守卫：tests/unit/backend-patterns.test.mjs
 */
import { Card } from 'antd'
import { useMemo } from 'react'
import { Page, Section } from '@components/PageShell/index.jsx'
import DocTimeStamp from '@components/DocTimeStamp/index.jsx'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import Overview from './components/Overview.jsx'
import ComparisonView from './components/ComparisonView.jsx'
import './index.scss'

export default function BackendPatterns() {
  const { t } = useI18n()
  const { catalog } = useCatalog('backend-patterns')

  const patterns = useMemo(() => catalog.patterns || [], [catalog.patterns])
  const columns = useMemo(() => catalog.columns || [], [catalog.columns])
  const stats = useMemo(() => catalog.stats || {}, [catalog.stats])

  return (
    <Page
      className="backend-patterns"
      eyebrow={t('backendPatterns.eyebrow')}
      title={<>{t('backendPatterns.title')} <NewMark route="/backend-patterns" /></>}
      subtitle={t('backendPatterns.subtitle')}
      accent="cyan"
      actions={<DocTimeStamp route="/backend-patterns" standalone />}
    >
      <Section title={t('backendPatterns.tabOverview')} desc={t('backendPatterns.sectionMapDesc')}>
        <Card size="small" className="bp-shell">
          <Overview patterns={patterns} columns={columns} stats={stats} />
        </Card>
      </Section>

      <Section title={t('backendPatterns.wbCompareTitle')} desc={t('backendPatterns.wbCompareDesc')}>
        <Card size="small" className="bp-shell bp-shell--compare">
          <ComparisonView patterns={patterns} />
        </Card>
      </Section>
    </Page>
  )
}
