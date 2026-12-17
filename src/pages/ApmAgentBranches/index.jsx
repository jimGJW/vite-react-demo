/**
 * ApmAgentBranches/index.jsx · apm-agent 两分支解析文档展示页
 * ==========================================================
 * 把三份文档作为唯一真源 ?raw 静态导入：
 *   · APM-AGENT-BRANCHES-COMPARE.md  两分支关系与差异总览
 *   · APM-AGENT-AGUI-BRANCH.md       agui 分支功能作用/使用方式
 *   · APM-AGENT-MASTER-BRANCH.md     master 分支功能作用/使用方式
 * 顶层 PageNav 选文档，文档内再按 ## 切章节；改 md 即改页面，不另存副本。
 * 中文直给，不新增 i18n 键。
 */
import { memo, useMemo, useState } from 'react'
import { Card, Empty, Input, Space, Tag, Typography } from 'antd'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import { Page, Section } from '@components/PageShell/index.jsx'
import DocTimeStamp from '@components/DocTimeStamp/index.jsx'
import PageNav from '@components/PageNav/index.jsx'
import { Reveal } from '@/motion/index.jsx'
import { countListItems, countTableRows, filterBlocks, splitBlocks, splitSections } from '@lib/markdownSections.js'
import compareMd from '@root/docs/APM-AGENT-BRANCHES-COMPARE.md?raw'
import aguiMd from '@root/docs/APM-AGENT-AGUI-BRANCH.md?raw'
import masterMd from '@root/docs/APM-AGENT-MASTER-BRANCH.md?raw'
import './index.scss'

const { Paragraph, Text } = Typography

const REMARK_PLUGINS = [remarkGfm]
const REHYPE_PLUGINS = [rehypeRaw]

/** 顶层三份文档；默认打开 master（生产主线，读者最该看的）。 */
const DOCS = [
  { key: 'master', label: 'master 分支（主线）', file: 'APM-AGENT-MASTER-BRANCH.md', head: '20f1b8a', md: masterMd, color: 'geekblue' },
  { key: 'agui', label: 'agui 分支', file: 'APM-AGENT-AGUI-BRANCH.md', head: '9eba9a5', md: aguiMd, color: 'cyan' },
  { key: 'compare', label: '两分支对照', file: 'APM-AGENT-BRANCHES-COMPARE.md', head: '—', md: compareMd, color: 'purple' },
]

/** 章节短标签：去「第X章 ·」与括号补充，长标题截断。 */
function shortLabel(title) {
  const clean = String(title || '')
    .replace(/^第[一二三四五六七八九十]+章\s*·\s*/, '')
    .replace(/（[^）]*）/g, '')
  return clean.length > 16 ? `${clean.slice(0, 16)}…` : clean || '前言'
}

function ApmAgentBranches() {
  const [docKey, setDocKey] = useState('master')
  const [activeKey, setActiveKey] = useState('')
  const [keyword, setKeyword] = useState('')

  /** 文档切换时章节重置到第一章（目录）。用 key 关联，避免 effect 里 setState。 */
  const doc = useMemo(() => DOCS.find((d) => d.key === docKey) || DOCS[0], [docKey])
  const sections = useMemo(() => splitSections(doc.md), [doc])
  const resolvedKey = sections.some((s) => s.id === activeKey) ? activeKey : sections[0]?.id || ''

  const kpis = useMemo(() => ({
    docs: DOCS.length,
    sections: sections.length,
    tables: countTableRows(doc.md),
    lists: countListItems(doc.md),
  }), [doc, sections])

  const sectionOptions = useMemo(
    () => sections.map((s) => ({
      label: s.index === 0 ? '文档说明' : shortLabel(s.title),
      value: s.id,
    })),
    [sections],
  )

  const active = useMemo(
    () => sections.find((s) => s.id === resolvedKey) || sections[0],
    [sections, resolvedKey],
  )

  const blocks = useMemo(
    () => filterBlocks(splitBlocks(active?.body || ''), keyword),
    [active, keyword],
  )

  const onDocChange = useMemo(() => (key) => {
    setDocKey(key)
    setActiveKey('') // 切文档后回落到第一章
    setKeyword('')
  }, [])

  const onSectionChange = useMemo(() => (key) => setActiveKey(key), [])
  const onSearch = useMemo(() => (e) => setKeyword(e.target.value), [])

  return (
    <Page
      eyebrow="后端解析 · apm-agent 双分支"
      title="apm-agent 分支代码解析"
      subtitle="agui 与 master 两条分支的功能作用、使用方式与差异，逐文件取证"
      accent="geekblue"
      actions={(
        <Space wrap>
          <Tag color="geekblue">文档 · {kpis.docs}</Tag>
          <Tag color="cyan">章节 · {kpis.sections}</Tag>
          <Tag color="purple">表格行 · {kpis.tables}</Tag>
          <Tag>条目 · {kpis.lists}</Tag>
          <DocTimeStamp route="/apm-agent-branches" />
        </Space>
      )}
    >
      <Reveal type="fade-up">
        <Section title="分支关系速览">
          <div className="abb-heads">
            <div className="abb-head abb-head--master">
              <span className="abb-head__tag">主线</span>
              <strong>master</strong>
              <code>20f1b8a</code>
              <span>184 主类 / 127 测试类 · AG-UI 全集 + 6 个增强类</span>
            </div>
            <div className="abb-arrow">◀ 祖先</div>
            <div className="abb-head abb-head--agui">
              <span className="abb-head__tag">快照</span>
              <strong>agui</strong>
              <code>9eba9a5</code>
              <span>178 主类 / 118 测试类 · AG-UI 刚接入的干净形态</span>
            </div>
          </div>
          <Paragraph type="secondary" style={{ marginTop: 10, marginBottom: 0 }}>
            <code>git merge-base master agui = 9eba9a5 = agui HEAD</code>：agui 被 master 完整包含，不是更新的分支。要部署/二开一律 master；研究通道接入过程看 agui。
          </Paragraph>
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.06}>
        <Section title="选择文档">
          <PageNav
            label="按文档阅读"
            options={DOCS.map((d) => ({ label: d.label, value: d.key }))}
            value={docKey}
            onChange={onDocChange}
            wheelScroll
          />
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <Section title="章节导航">
          <PageNav
            label="按章节阅读"
            options={sectionOptions}
            value={resolvedKey}
            onChange={onSectionChange}
            wheelScroll
          />
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.18}>
        <Section title="检索">
          <div className="abb-toolbar">
            <Input.Search
              allowClear
              value={keyword}
              onChange={onSearch}
              placeholder="在正文中检索（如 ToolSurfaceMiddleware / LLM_API_KEY / merge-base）"
              style={{ maxWidth: 520 }}
            />
            <Text type="secondary">只显示命中段落，清空恢复全文</Text>
          </div>
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.24}>
        <Section title={active?.index === 0 ? '文档说明' : active?.title || '正文'}>
          <Card size="small" className="abb-doc-card">
            <div className="abb-doc__meta">
              <Tag color={doc.color}>docs/{doc.file}</Tag>
              <Tag>HEAD {doc.head}</Tag>
              <Tag color="green">文档为唯一真源</Tag>
              <Text type="secondary">来源：apm-agent 仓库 agui / master 分支逐行取证</Text>
            </div>
            {blocks.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="本章没有命中段落" />
            ) : (
              <div className="abb-doc__md">
                {blocks.map((block, i) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <ReactMarkdown key={`${docKey}-${resolvedKey}-${i}`} remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
                    {block}
                  </ReactMarkdown>
                ))}
              </div>
            )}
          </Card>
        </Section>
      </Reveal>
    </Page>
  )
}

export default memo(ApmAgentBranches)
