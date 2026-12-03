/**
 * AiGuide/index.jsx · AI 开发文档中心
 * ===============================================================
 * 阅读器页面：文档清单（分组 / key / 路径 / 章节标签）由 GET /api/catalog 下发，
 * 本地归档文档正文按 path 从静态资源层读取，乐享知识库正文随接口下发。
 * 定位真源是 URL 上的 ?doc=xxx —— 侧边栏直达链接、前进后退、刷新不丢位置都靠它。
 * 关键约定：REMARK_PLUGINS 提到模块级保持引用稳定（防 react-markdown 缓存失效）。
 * 改坏影响：文档阅读、检索与页签切分全部失效。
 */
import { Button, Card, Empty, Input, Space, Tabs, Tag, Typography } from 'antd'
import { memo, useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Page, Section } from '@components/PageShell/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { Reveal } from '@/motion/index.jsx'
import { useI18n } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { countListItems, countTableRows, filterBlocks, splitBlocks, splitSections } from '@lib/markdownSections.js'
import rawGuide from '@root/docs/FRONTEND-AI-GUIDE.md?raw'
import rawFeatures from '@root/docs/FEATURES.md?raw'
import rawKnowledge from '@root/docs/AI-KNOWLEDGE-BASE.md?raw'
import rawPitfalls from '@root/docs/AI-PITFALLS.md?raw'
import rawTriage from '@root/docs/AI-FAQ-TRIAGE.md?raw'
import rawAgentUi from '@root/docs/AG-UI-A2UI-GUIDE.md?raw'
import rawAgentUiCases from '@root/docs/AG-UI-A2UI-CASES.md?raw'
import rawAgentUiLayers from '@root/docs/AG-UI-A2UI-LAYERS.md?raw'
import rawAgentUiLearning from '@root/docs/AG-UI-A2UI-LEARNING.md?raw'
import rawAgentUiPipeline from '@root/docs/A2UI-AGUI-PIPELINE.md?raw'
import rawAgentUiSessionCase from '@root/docs/AG-UI-A2UI-SESSION-CASE.md?raw'
import rawAgentUiCompare from '@root/docs/AGUI-A2UI-VS-LEGACY-COMPARE.md?raw'
import rawAgentUiFileMap from '@root/docs/AGUI-A2UI-AGENTLAB-FILE-MAP.md?raw'
import rawAgentUiThreeLists from '@root/docs/AGUI-A2UI-THREE-LISTS.md?raw'
import rawA2uiFrontendDataFlow from '@root/docs/A2UI-FRONTEND-DATA-FLOW.md?raw'
import rawKbQaFromOldRepo from '@root/docs/KB-QA-KNOWLEDGE-FROM-OLD-REPO.md?raw'
import './index.scss'

const { Paragraph, Text } = Typography

/* 插件数组是常量，提到模块级避免每次渲染都新建数组（会让 react-markdown 内部缓存失效） */
const REMARK_PLUGINS = [remarkGfm]

/**
 * 静态资源层：14 份本地归档文档的正文按后端下发的 path 查表。
 * 这里只有「路径 → 正文」映射，不含 key / 分组 / 名称 / 顺序 —— 那些都是内容配置，走接口。
 */
const RAW_DOCS = {
  'docs/FRONTEND-AI-GUIDE.md': String(rawGuide || ''),
  'docs/FEATURES.md': String(rawFeatures || ''),
  'docs/AI-KNOWLEDGE-BASE.md': String(rawKnowledge || ''),
  'docs/AI-PITFALLS.md': String(rawPitfalls || ''),
  'docs/AI-FAQ-TRIAGE.md': String(rawTriage || ''),
  'docs/AG-UI-A2UI-GUIDE.md': String(rawAgentUi || ''),
  'docs/AG-UI-A2UI-CASES.md': String(rawAgentUiCases || ''),
  'docs/AG-UI-A2UI-LAYERS.md': String(rawAgentUiLayers || ''),
  'docs/AG-UI-A2UI-LEARNING.md': String(rawAgentUiLearning || ''),
  'docs/A2UI-AGUI-PIPELINE.md': String(rawAgentUiPipeline || ''),
  'docs/AG-UI-A2UI-SESSION-CASE.md': String(rawAgentUiSessionCase || ''),
  'docs/AGUI-A2UI-VS-LEGACY-COMPARE.md': String(rawAgentUiCompare || ''),
  'docs/AGUI-A2UI-AGENTLAB-FILE-MAP.md': String(rawAgentUiFileMap || ''),
  'docs/AGUI-A2UI-THREE-LISTS.md': String(rawAgentUiThreeLists || ''),
  'docs/A2UI-FRONTEND-DATA-FLOW.md': String(rawA2uiFrontendDataFlow || ''),
  'docs/KB-QA-KNOWLEDGE-FROM-OLD-REPO.md': String(rawKbQaFromOldRepo || ''),
}

/**
 * AI 开发文档中心 · 分类展示页（/ai-guide）
 * ===============================================================
 * 数据源：GET /api/catalog → catalogs['ai-guide'].groups（服务端内容库）
 * 分类：一级选分类（弱化、不吸顶），二级选文档（唯一吸顶）
 * 切分：按 md 的二级标题自动分页签；检索：块级过滤（命中才显示）
 */
function AiGuide() {
  const { t } = useI18n()
  const { catalog } = useCatalog('ai-guide')
  /* URL 即真源：?doc=xxx 直接定位到某一份文档，切文档也同步改 URL */
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('doc') || ''
  const [keyword, setKeyword] = useState('')

  const groups = useMemo(() => catalog.groups || [], [catalog.groups])
  const allDocs = useMemo(() => groups.flatMap((g) => g.docs || []), [groups])
  const docKey = useMemo(
    () => (allDocs.some((d) => d.key === requested) ? requested : 'guide'),
    [allDocs, requested],
  )
  const doc = useMemo(() => allDocs.find((d) => d.key === docKey) || allDocs[0], [allDocs, docKey])

  /* 当前分组由文档 key 派生，不另存一份状态，避免和 ?doc= 两处状态打架 */
  const group = useMemo(
    () => groups.find((g) => (g.docs || []).some((d) => d.key === docKey))?.value || groups[0]?.value || 'general',
    [docKey, groups],
  )

  const onDocChange = useCallback((key) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('doc', key)
      return next
    }, { replace: true })
    setKeyword('')
  }, [setSearchParams])

  /* 切一级分组 = 跳到该组第一份文档 */
  const onGroupChange = useCallback((value) => {
    const first = groups.find((g) => g.value === value)?.docs?.[0]
    if (first) onDocChange(first.key)
  }, [groups, onDocChange])

  const onSearch = useCallback((e) => setKeyword(e.target.value), [])

  /* 本地文档读静态资源，乐享文档读服务端下发的 raw（页面不维护内容副本） */
  const raw = doc ? (RAW_DOCS[doc.path] || doc.raw || '') : ''
  const sections = useMemo(() => splitSections(raw), [raw])
  const kpis = useMemo(() => ({
    sections: sections.length,
    tables: countTableRows(raw),
    lists: countListItems(raw),
  }), [raw, sections])

  const groupOptions = useMemo(
    () => groups.map((g) => ({ value: g.value, label: g.labelKey ? t(g.labelKey) : (g.label || g.value) })),
    [groups, t],
  )
  const docOptions = useMemo(
    () => (groups.find((g) => g.value === group)?.docs || [])
      .map((d) => ({ value: d.key, label: d.nameKey ? t(d.nameKey) : (d.name || d.key) })),
    [group, groups, t],
  )

  const items = useMemo(() => sections.map((s) => {
    const blocks = filterBlocks(splitBlocks(s.body), keyword)
    const labelKey = doc?.sectionLabelKeys?.[s.index]
    const label = labelKey ? t(labelKey) : s.title
    const hit = keyword.trim() ? blocks.length : null
    return {
      key: s.id,
      label: hit == null ? label : `${label} (${hit})`,
      children: blocks.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('aiGuide.noHit')} />
      ) : (
        <div className="ai-guide__md">
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS}>{blocks.join('\n\n')}</ReactMarkdown>
        </div>
      ),
    }
  }), [doc, keyword, sections, t])

  return (
    <Page
      eyebrow={t('aiGuide.eyebrow')}
      title={t('aiGuide.title')}
      subtitle={t('aiGuide.subtitle')}
      accent="cyan"
      actions={(
        <Space wrap>
          <Tag color="cyan">{t('aiGuide.kpiSections')} · {kpis.sections}</Tag>
          <Tag color="geekblue">{t('aiGuide.kpiTables')} · {kpis.tables}</Tag>
          <Tag color="purple">{t('aiGuide.kpiLists')} · {kpis.lists}</Tag>
        </Space>
      )}
    >
      {/* 一级：选分类（不吸顶、弱化样式，见 index.scss 的 .ai-guide__group-nav） */}
      <Reveal type="fade-up">
        <PageNav
          className="ai-guide__group-nav"
          label={t('aiGuide.docGroupLabel')}
          options={groupOptions}
          value={group}
          onChange={onGroupChange}
          wheelScroll
        />
      </Reveal>

      {/* 二级：选具体文档，只有这一条吸顶 */}
      <Reveal type="fade-up">
        <PageNav
          label={t('aiGuide.docSwitch')}
          options={docOptions}
          value={docKey}
          onChange={onDocChange}
          sticky
          wheelScroll
        />
      </Reveal>

      <Reveal type="fade-up" delay={0.06}>
        <Section title={t('aiGuide.searchTitle')}>
          <div className="ai-guide__toolbar">
            <Input.Search
              allowClear
              value={keyword}
              onChange={onSearch}
              placeholder={t('aiGuide.searchPlaceholder')}
              style={{ maxWidth: 420 }}
            />
            <Text type="secondary" className="ai-guide__hint">{t('aiGuide.searchHint')}</Text>
          </div>
          <div className="ai-guide__meta">
            <Paragraph type="secondary" style={{ marginBottom: 4 }}>{t('aiGuide.sourceNote')}</Paragraph>
            <Space size={8} wrap>
              <Tag>{t('aiGuide.docPath')} · {doc?.path}</Tag>
              <Tag color="green">{t('aiGuide.cloudTag')}</Tag>
              <Button
                size="small"
                type="link"
                href="https://www.workbuddy.cn/space/d/raWWCkyihtVX5kMUt4O8op"
                target="_blank"
                rel="noreferrer"
              >
                {t('aiGuide.cloudLink')}
              </Button>
              {doc?.sourceUrl ? (
                <Button size="small" type="link" href={doc.sourceUrl} target="_blank" rel="noreferrer">
                  {t('aiGuide.cloudLink')} · 乐享
                </Button>
              ) : null}
            </Space>
          </div>
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <Section title={t('aiGuide.contentTitle')}>
          <Card size="small" className="ai-guide__card">
            <Tabs items={items} size="small" destroyOnHidden />
          </Card>
        </Section>
      </Reveal>
    </Page>
  )
}

export default memo(AiGuide)
