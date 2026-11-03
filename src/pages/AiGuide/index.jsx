/**
 * AiGuide/index.jsx · AI 开发文档中心
 * ===============================================================
 * 阅读器页面：docs/ 下 5 份归档文档（?raw 导入，唯一真源）+ 顶部切换器 + 块级检索。
 * 数据来源：@root/docs/*.md 经 Vite ?raw 导入，按二级标题自动分页签，文档更新页面自动跟随。
 * 关键约定：REMARK_PLUGINS/SEGMENT_OPTIONS 提到模块级保持引用稳定（防 react-markdown 缓存失效）。
 * 改坏影响：文档阅读、检索与页签切分全部失效。
 * 依赖/插件：antd（UI）、react-markdown + remark-gfm（GFM 渲染 markdown，插件数组必须引用稳定）。
 */
import { Button, Card, Empty, Input, Space, Tabs, Tag, Typography } from 'antd'
import { memo, useCallback, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Page, Section } from '@components/PageShell/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { Reveal } from '@/motion/index.jsx'
import { useI18n } from '@i18n/index.js'
import { countListItems, countTableRows, filterBlocks, splitBlocks, splitSections } from '@lib/markdownSections.js'
import rawGuide from '@root/docs/FRONTEND-AI-GUIDE.md?raw'
import rawFeatures from '@root/docs/FEATURES.md?raw'
import rawKnowledge from '@root/docs/AI-KNOWLEDGE-BASE.md?raw'
import rawPitfalls from '@root/docs/AI-PITFALLS.md?raw'
import rawTriage from '@root/docs/AI-FAQ-TRIAGE.md?raw'
import './index.scss'

const { Paragraph, Text } = Typography

/* 插件数组是常量，提到模块级避免每次渲染都新建数组（会让 react-markdown 内部缓存失效） */
const REMARK_PLUGINS = [remarkGfm]

/** FRONTEND-AI-GUIDE 章节标签的多语键（按 md 中二级标题顺序；缺失时回落原文标题） */
const GUIDE_SECTION_LABEL_KEYS = [
  'aiGuide.secIntro',
  'aiGuide.secHowTo',
  'aiGuide.secMap',
  'aiGuide.secLearn',
  'aiGuide.secUse',
  'aiGuide.secPick',
  'aiGuide.secProto',
  'aiGuide.secAnti',
  'aiGuide.secIndex',
  'aiGuide.secMaintain',
]

/**
 * 文档清单（Vite ?raw 导入）—— docs/ 归档文档是唯一真源，页面自动跟随。
 * sectionLabelKeys：该文档各章节的多语标签键（按二级标题顺序）；缺省回落原文标题。
 */
const DOCS = [
  {
    key: 'guide',
    nameKey: 'aiGuide.docNameGuide',
    path: 'docs/FRONTEND-AI-GUIDE.md',
    raw: String(rawGuide || ''),
    sectionLabelKeys: GUIDE_SECTION_LABEL_KEYS,
  },
  {
    key: 'features',
    nameKey: 'aiGuide.docNameFeatures',
    path: 'docs/FEATURES.md',
    raw: String(rawFeatures || ''),
  },
  {
    key: 'knowledge',
    nameKey: 'aiGuide.docNameKnowledge',
    path: 'docs/AI-KNOWLEDGE-BASE.md',
    raw: String(rawKnowledge || ''),
  },
  {
    key: 'pitfalls',
    nameKey: 'aiGuide.docNamePitfalls',
    path: 'docs/AI-PITFALLS.md',
    raw: String(rawPitfalls || ''),
  },
  {
    key: 'triage',
    nameKey: 'aiGuide.docNameTriage',
    path: 'docs/AI-FAQ-TRIAGE.md',
    raw: String(rawTriage || ''),
  },
]

/** 分段选择器 options 是静态派生，提到模块级保持引用稳定 */
const SEGMENT_OPTIONS = DOCS.map((d) => ({ value: d.key, labelKey: d.nameKey }))

/**
 * AI 开发文档中心 · 分类展示页（/ai-guide）
 * ===============================================================
 * 数据源：docs/ 下 5 份归档文档（唯一真源，?raw 导入，顶部切换器选择）
 * 分类：按 md 的二级标题自动切分成分页签，文档新增章节 → 页面自动多一个页签
 * 检索：块级过滤（命中才显示），命中数实时统计
 */
function AiGuide() {
  const { t } = useI18n()
  const [docKey, setDocKey] = useState('guide')
  const [keyword, setKeyword] = useState('')

  const doc = useMemo(() => DOCS.find((d) => d.key === docKey) || DOCS[0], [docKey])

  const onDocChange = useCallback((key) => {
    setDocKey(key)
    setKeyword('')
  }, [])

  const onSearch = useCallback((e) => setKeyword(e.target.value), [])

  const sections = useMemo(() => splitSections(doc.raw), [doc])
  const kpis = useMemo(() => ({
    sections: sections.length,
    tables: countTableRows(doc.raw),
    lists: countListItems(doc.raw),
    chars: doc.raw.length,
  }), [doc, sections])

  const segmentOptions = useMemo(
    () => SEGMENT_OPTIONS.map((o) => ({ value: o.value, label: t(o.labelKey) })),
    [t],
  )

  const items = useMemo(() => sections.map((s) => {
    const blocks = filterBlocks(splitBlocks(s.body), keyword)
    const labelKey = doc.sectionLabelKeys?.[s.index]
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
      <Reveal type="fade-up">
        <PageNav
          label={t('aiGuide.docSwitch')}
          options={segmentOptions}
          value={docKey}
          onChange={onDocChange}
          sticky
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
              <Tag>{t('aiGuide.docPath')} · {doc.path}</Tag>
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
