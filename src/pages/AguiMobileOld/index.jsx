/**
 * AguiMobileOld/index.jsx · mobile-old 的 AG-UI 全链路文档展示页
 * ===============================================================
 * 把 docs/AGUI-MOBILE-OLD-FULLCHAIN.md 作为唯一真源，按二级标题切成章节，
 * 用 PageNav 分页签渲染（与 /ai-guide 同构）。文档正文不在这里另写一份，
 * 改 md 即改页面，避免两处内容对不上。
 *
 * 关键约定：
 *  · 静态 import ?raw 拿到正文（Vite 把 md 当字符串打包，SSR 下也有内容）；
 *  · REMARK_PLUGINS 提到模块级保持引用稳定（防 react-markdown 缓存失效）；
 *  · 中文直给，不新增 i18n 键。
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
import fullChainMd from '@root/docs/AGUI-MOBILE-OLD-FULLCHAIN.md?raw'
import './index.scss'

const { Paragraph, Text } = Typography

/** 插件数组提到模块级，避免每次渲染新建数组让 react-markdown 缓存失效。 */
const REMARK_PLUGINS = [remarkGfm]
const REHYPE_PLUGINS = [rehypeRaw]

/** 章节导航的短标签：去掉「第X章 ·」前缀与括号补充，长标题截断到 18 字。 */
function shortLabel(title) {
  const clean = String(title || '').replace(/^第[一二三四五六七八九十]+章\s*·\s*/, '').replace(/（[^）]*）/g, '')
  return clean.length > 18 ? `${clean.slice(0, 18)}…` : clean || '前言'
}

/** 全链路十个环节的速览卡（数据来自文档第二章，页面只做视觉，不另造事实）。 */
const PIPELINE = [
  { step: '01', label: '抽屉提交', who: '浏览器', detail: '判通道 · 建轮 · 取 threadId' },
  { step: '02', label: '建 turn', who: '浏览器', detail: 'messages + pageContext' },
  { step: '03', label: '发流', who: '浏览器', detail: 'POST /agui/run · SSE' },
  { step: '04', label: '鉴权 + 上下文', who: '服务端', detail: 'Bearer · RuntimeContext' },
  { step: '05', label: '装域上下文', who: '服务端', detail: '路由 · 知识 · 分包' },
  { step: '06', label: '注入提示', who: '服务端', detail: 'PageContextMiddleware' },
  { step: '07', label: '主脑循环', who: '服务端', detail: 'AgentScope · 事件流' },
  { step: '08', label: '收帧执行', who: '浏览器', detail: 'TOOL_CALL → page_*' },
  { step: '09', label: '结果回灌', who: '浏览器', detail: 'tool 消息 · 最多 8 轮' },
  { step: '10', label: '上屏收尾', who: '浏览器', detail: 'paint · detailId · usage' },
]

function AguiMobileOld() {
  const sections = useMemo(() => splitSections(fullChainMd), [])
  // 默认停在最后一章（接入配置清单）：这是读者最关心的落地部分，打开即见。
  const [activeKey, setActiveKey] = useState(sections[sections.length - 1]?.id || '')
  const [keyword, setKeyword] = useState('')

  const kpis = useMemo(() => ({
    sections: sections.length,
    tables: countTableRows(fullChainMd),
    lists: countListItems(fullChainMd),
  }), [sections])

  const navOptions = useMemo(
    () => sections.map((s) => ({
      label: s.index === 0 ? '文档说明' : shortLabel(s.title),
      value: s.id,
    })),
    [sections],
  )

  const active = useMemo(
    () => sections.find((s) => s.id === activeKey) || sections[0],
    [sections, activeKey],
  )

  /** 块级检索：命中关键词的块保留，空词原样返回（与 /ai-guide 同口径）。 */
  const blocks = useMemo(
    () => filterBlocks(splitBlocks(active?.body || ''), keyword),
    [active, keyword],
  )

  const onSearch = useMemo(() => (e) => setKeyword(e.target.value), [])

  return (
    <Page
      eyebrow="实战对照 · AG-UI 生产链路"
      title="mobile-old 的 AG-UI 全链路"
      subtitle="从接入接口到返回前端页面，逐步骤 + 真实代码，并与本项目 vite-react-demo 对比"
      accent="cyan"
      actions={(
        <Space wrap>
          <Tag color="cyan">章节 · {kpis.sections}</Tag>
          <Tag color="geekblue">代码 / 对照表 · {kpis.tables}</Tag>
          <Tag color="purple">步骤条目 · {kpis.lists}</Tag>
          <DocTimeStamp route="/agui-mobile-old" />
        </Space>
      )}
    >
      <Reveal type="fade-up">
        <Section title="全链路十步速览">
          <div className="amo-pipeline">
            {PIPELINE.map((item) => (
              <div className={`amo-pipeline__step amo-pipeline__step--${item.who === '服务端' ? 'server' : 'client'}`} key={item.step}>
                <span className="amo-pipeline__num">{item.step}</span>
                <strong className="amo-pipeline__label">{item.label}</strong>
                <span className="amo-pipeline__detail">{item.detail}</span>
                <span className="amo-pipeline__who">{item.who}</span>
              </div>
            ))}
          </div>
          <Paragraph type="secondary" style={{ marginTop: 10, marginBottom: 0 }}>
            蓝色为浏览器侧、紫色为服务端侧。文档正文按章节展开，每步附真实源码与文件行号。
          </Paragraph>
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.06}>
        <Section title="章节导航">
          <PageNav
            label="按章节阅读"
            options={navOptions}
            value={activeKey}
            onChange={setActiveKey}
            wheelScroll
          />
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <Section title="检索">
          <div className="amo-toolbar">
            <Input.Search
              allowClear
              value={keyword}
              onChange={onSearch}
              placeholder="在正文中检索（如 threadId / TOOL_CALL / PageContextMiddleware）"
              style={{ maxWidth: 460 }}
            />
            <Text type="secondary">只显示命中段落，清空恢复全文</Text>
          </div>
        </Section>
      </Reveal>

      <Reveal type="fade-up" delay={0.18}>
        <Section title={active?.index === 0 ? '文档说明' : active?.title || '正文'}>
          <Card size="small" className="amo-doc-card">
            <div className="amo-doc__meta">
              <Tag>docs/AGUI-MOBILE-OLD-FULLCHAIN.md</Tag>
              <Tag color="green">文档为唯一真源</Tag>
              <Text type="secondary">来源：mobile-old / apm-agent 的 origin/agui 分支逐行取证</Text>
            </div>
            {blocks.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="本章没有命中段落" />
            ) : (
              <div className="amo-doc__md">
                {blocks.map((block, i) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <ReactMarkdown key={`${activeKey}-${i}`} remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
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

export default memo(AguiMobileOld)
