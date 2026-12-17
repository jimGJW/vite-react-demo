/**
 * AiGuide/index.jsx · AI 开发文档中心
 * ===============================================================
 * 阅读器页面：文档清单（分组 / key / 路径 / 章节标签）由 GET /api/catalog 下发，
 * 本地归档文档正文按 path 从静态资源层读取，乐享知识库正文随接口下发。
 * 定位真源是 URL 上的 ?doc=xxx —— 侧边栏直达链接、前进后退、刷新不丢位置都靠它。
 * 关键约定：REMARK_PLUGINS 提到模块级保持引用稳定（防 react-markdown 缓存失效）。
 * 改坏影响：文档阅读、检索与页签切分全部失效。
 */
import { Button, Card, Empty, Input, Space, Spin, Tabs, Tag, Typography } from 'antd'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import { Page, Section } from '@components/PageShell/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { Reveal } from '@/motion/index.jsx'
import { useI18n } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { countListItems, countTableRows, filterBlocks, splitBlocks, splitSections } from '@lib/markdownSections.js'
import { buildDocLoaders, getDocLoader as lookupDocLoader } from './docLoaders.js'
import { buildDocRefMap, remarkAiDocLinks } from './docRefLinks.js'
import './index.scss'

/**
 * 归档文档按需加载：glob 生成的是「path → () => Promise<module>」的 loader 映射，
 * 非 eager —— 每份 md 独立 chunk，只有被打开的那份才下载。
 * 改动前是 18 条 `?raw` 静态 import，整包 680KB 正文全塞进 AiGuide chunk，
 * 改一个字就要重新构建整包、访客也得一次下完所有文档。
 *
 * 覆盖范围不止 docs/：项目里散落的 README / 设计说明 / 测试报告也一并按真实相对路径
 * 收进文档中心，glob 与后端 catalog 的 path 必须逐条对应，否则正文静默全空。
 */
const DOC_LOADERS = buildDocLoaders(
  import.meta.glob(
    [
      '@root/docs/*.md',
      '@root/README.md',
      '@root/src/**/*.md',
      '@root/packages/**/*.md',
      '@root/micro-apps/**/*.md',
      '@root/design-system-workbench/*.md',
      '@root/pptx/**/*.md',
      '@root/tests/test-reports/*.md',
    ],
    { query: '?raw', import: 'default' },
  ),
)

/** 取本地文档的 loader；乐享文档（无匹配 path）返回 null，走 doc.raw 分支 */
const getDocLoader = (path) => lookupDocLoader(DOC_LOADERS, path)

const { Paragraph, Text } = Typography

/* 插件数组是常量，提到模块级避免每次渲染都新建数组（会让 react-markdown 内部缓存失效）。
   rehype-raw 让归档文档里的 <mark> / <span> 等内联 HTML 真正渲染：
   文档用 <mark> 标注本次更新，页面直接高亮，不需要另做一份报告。 */
const REHYPE_PLUGINS = [rehypeRaw]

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
  /* 正文交叉引用插件：按当次目录构建「文件名 → key」映射，引用自动变文档直达链接。
     allDocs 稳定 → 插件数组稳定，不触发 react-markdown 缓存重建。 */
  const remarkPlugins = useMemo(
    () => [remarkGfm, remarkAiDocLinks(buildDocRefMap(allDocs))],
    [allDocs],
  )
  const docKey = useMemo(
    () => (allDocs.some((d) => d.key === requested) ? requested : 'guide'),
    [allDocs, requested],
  )
  const doc = useMemo(() => allDocs.find((d) => d.key === docKey) || allDocs[0], [allDocs, docKey])

  /* 本地文档正文按需拉取：state 存 path + 正文，渲染时按 path 比对隔离旧正文。
     effect 里只做异步 setState（符合 react-hooks v7，与 useCatalog revalidate 同模式），
     stale 标志防止快速切换时旧请求回来覆盖新文档。SSR 下 effect 不跑、保持空串，
     首屏断言只查标题/分组名不查正文，hydration 一致。 */
  const [localDoc, setLocalDoc] = useState({ path: '', raw: '' })
  useEffect(() => {
    const path = doc?.path || ''
    const loader = getDocLoader(path)
    if (!loader) return undefined
    let stale = false
    loader().then((text) => {
      if (!stale) setLocalDoc({ path, raw: String(text || '') })
    })
    return () => { stale = true }
  }, [doc?.path])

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

  /* 本地文档读按需 chunk（path 对上才算命中，防切文档瞬间显示旧正文），
     乐享文档读服务端下发的 raw（页面不维护内容副本） */
  const raw = doc
    ? (getDocLoader(doc.path) ? (localDoc.path === doc.path ? localDoc.raw : '') : (doc.raw || ''))
    : ''
  const loading = Boolean(doc && getDocLoader(doc.path) && localDoc.path !== doc.path)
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
      .map((d) => ({
        value: d.key,
        /* 每个文档 tab 都带自己的生成/升级时间（与顶部、meta、正文时间块同源）。
           title 也挂一份，窄屏隐藏小字时 hover 仍可见完整时间。 */
        label: (
          <span className="ai-guide__doc-tab">
            <span className="ai-guide__doc-tab-name">{d.nameKey ? t(d.nameKey) : (d.name || d.key)}</span>
            {(d.createdAt || d.updatedAt) ? (
              <span className="ai-guide__doc-tab-time" title={`生成 ${d.createdAt || '—'} · 最后升级 ${d.updatedAt || '—'}`}>
                {d.createdAt ? <span className="ai-guide__time-created">{`生成 ${d.createdAt}`}</span> : null}
                {d.createdAt && d.updatedAt ? ' / ' : null}
                {d.updatedAt ? <span className="ai-guide__time-updated">{`修改 ${d.updatedAt}`}</span> : null}
              </span>
            ) : null}
          </span>
        ),
      })),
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
          <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={REHYPE_PLUGINS}>{blocks.join('\n\n')}</ReactMarkdown>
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
          {/* 顶部醒目位置：当前文档生成时间 + 最后升级时间，两处并列直给（与正文时间块、目录数据同源） */}
          {doc?.createdAt ? <Tag color="gold">生成 · {doc.createdAt}</Tag> : null}
          {doc?.updatedAt ? <Tag color="red">最后升级 · {doc.updatedAt}</Tag> : null}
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

      {/* 二级：选具体文档，只有这一条吸顶；标签上同时挂当前文档生成 + 最后修改时间（tabbar 顶部可见） */}
      <Reveal type="fade-up">
        <PageNav
          label={(
            <span className="ai-guide__switch-label">
              {t('aiGuide.docSwitch')}
              {(doc?.createdAt || doc?.updatedAt) ? (
                <span className="ai-guide__switch-time">
                  {doc?.createdAt ? <> · <span className="ai-guide__time-created">生成 {doc.createdAt}</span></> : null}
                  {doc?.updatedAt ? <> / <span className="ai-guide__time-updated">修改 {doc.updatedAt}</span></> : null}
                </span>
              ) : null}
            </span>
          )}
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
              {/* 归档路径 = 文档直达链接：点一下复制/跳转到 /ai-guide?doc=<key> */}
              <Tag>
                {t('aiGuide.docPath')} · {' '}
                <a
                  className="ai-guide__doc-link"
                  href={`/ai-guide?doc=${encodeURIComponent(doc?.key || '')}`}
                  title="点击直达该文档"
                >
                  {doc?.path}
                </a>
              </Tag>
              {doc?.createdAt ? <Tag color="gold">生成 · {doc.createdAt}</Tag> : null}
              {doc?.updatedAt ? <Tag color="red">最后升级 · {doc.updatedAt}</Tag> : null}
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
            {loading ? (
              <div style={{ padding: 24, textAlign: 'center' }}>
                <Spin />
                <div style={{ marginTop: 8, color: 'var(--c-text-muted, #999)' }}>文档加载中…</div>
              </div>
            ) : (
              <Tabs items={items} size="small" destroyOnHidden />
            )}
          </Card>
        </Section>
      </Reveal>
    </Page>
  )
}

export default memo(AiGuide)
