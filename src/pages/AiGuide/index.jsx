import { Button, Card, Empty, Input, Space, Tabs, Tag, Typography } from 'antd'
import { memo, useCallback, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Page, Section } from '@components/PageShell/index.jsx'
import { useI18n } from '@i18n/index.js'
import { countListItems, countTableRows, filterBlocks, splitBlocks, splitSections } from '@lib/markdownSections.js'
import rawDoc from '@root/docs/FRONTEND-AI-GUIDE.md?raw'
import './index.scss'

const { Paragraph, Text } = Typography

/* 插件数组是常量，提到模块级避免每次渲染都新建数组（会让 react-markdown 内部缓存失效） */
const REMARK_PLUGINS = [remarkGfm]

/** 归档原文（Vite ?raw 导入）—— 文档是唯一真源，页面自动跟随 */
const DOC = String(rawDoc || '')

/** 章节标签的多语键（按 md 中二级标题顺序；缺失时回落原文标题） */
const SECTION_LABEL_KEYS = [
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
 * 前端 AI 开发指南 · 分类展示页
 * ===============================================================
 * 数据源：docs/FRONTEND-AI-GUIDE.md（唯一真源，?raw 导入）
 * 分类：按 md 的二级标题自动切分成分页签，文档新增章节 → 页面自动多一个页签
 * 检索：块级过滤（命中才显示），命中数实时统计
 */
function AiGuide() {
  const { t } = useI18n()
  const [keyword, setKeyword] = useState('')

  const sections = useMemo(() => splitSections(DOC), [])
  const kpis = useMemo(() => ({
    sections: sections.length,
    tables: countTableRows(DOC),
    lists: countListItems(DOC),
    chars: DOC.length,
  }), [sections])

  const onSearch = useCallback((e) => setKeyword(e.target.value), [])

  const items = useMemo(() => sections.map((s) => {
    const blocks = filterBlocks(splitBlocks(s.body), keyword)
    const labelKey = SECTION_LABEL_KEYS[s.index]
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
  }), [keyword, sections, t])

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
            <Tag>{t('aiGuide.docPath')} · docs/FRONTEND-AI-GUIDE.md</Tag>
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

      <Section title={t('aiGuide.contentTitle')}>
        <Card size="small" className="ai-guide__card">
          <Tabs items={items} size="small" destroyOnHidden />
        </Card>
      </Section>
    </Page>
  )
}

export default memo(AiGuide)
