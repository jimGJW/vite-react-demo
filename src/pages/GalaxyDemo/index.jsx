/**
 * GalaxyDemo/index.jsx · Uiverse Galaxy 组件展厅（/galaxy-demo）
 * ===============================================================
 * 12 个从 uiverse-io/galaxy @ adbd2ad 原样复制的真实组件，覆盖全部 11 个分类。
 * 每个组件用 iframe srcdoc 渲染：作者写的裸标签 / 通用类名（button、.container…）
 * 关在独立文档里，不会污染主站样式；hover、checkbox、CSS 动画都能真实交互。
 *
 * 本页只负责「怎么看」：分类筛选、搜索、看源码、复制源码、跳原页面、重播动画。
 * 使用方法与踩坑清单在 /galaxy，两页职责分开。
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Empty, Input, Tag, Typography } from 'antd'
import { LinkOutlined, ReloadOutlined, RightOutlined } from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { copyText } from '@components/Utils/download.js'
import {
  GALAXY_REPO, GALAXY_SAMPLES, CATEGORY_LABEL, buildSrcDoc, repoFileUrl, uiverseUrl,
} from '@/lib/galaxy/samples.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 筛选条图标：目录名 → 本地彩色图标名 */
const CATEGORY_ICON = {
  Buttons: 'Thunderbolt', Cards: 'Appstore', Checkboxes: 'CheckCircle',
  Forms: 'Form', Inputs: 'Edit', Notifications: 'Bell', Patterns: 'BgColors',
  'Radio-buttons': 'Aim', 'Toggle-switches': 'Interaction', Tooltips: 'InfoCircle',
  loaders: 'Reload',
}

/** 展品表：srcDoc 预生成一次，避免每次筛选都重拼 12 份 HTML 字符串 */
const EXHIBITS = GALAXY_SAMPLES.map((sample) => ({ ...sample, srcDoc: buildSrcDoc(sample) }))

/** 分类 → 展品数：模块级算一次，筛选条渲染时直接查表，不再每次输入都重扫展品表 */
const CATEGORY_COUNTS = Object.fromEntries(
  GALAXY_REPO.categories.map((item) => [item.dir, EXHIBITS.filter((s) => s.category === item.dir).length]),
)

/** 单张展品卡：iframe 舞台 + 源码抽屉 */
function ExhibitCard({ sample, replayKey, expanded, onToggle }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await copyText(sample.source)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article className="gx-card">
      <header className="gx-card__head">
        <div className="gx-card__heading">
          <Tag className="gx-card__cat" color="blue">
            <ColorIcon name={CATEGORY_ICON[sample.category] || 'Appstore'} />
            {CATEGORY_LABEL[sample.category] || sample.category}
          </Tag>
          <h3>{sample.title}</h3>
        </div>
        <a className="gx-card__author" href={uiverseUrl(sample)} target="_blank" rel="noreferrer">
          by {sample.author} <LinkOutlined />
        </a>
      </header>

      <div className="gx-card__stage" style={{ background: sample.bg }}>
        <iframe
          key={`${sample.id}-${replayKey}`}
          title={`${sample.title} · Uiverse 组件预览`}
          srcDoc={sample.srcDoc}
          sandbox="allow-forms"
          width="100%"
          height={sample.height}
          loading="lazy"
        />
      </div>

      <div className="gx-card__body">
        <p className="gx-card__hint">{sample.hint}</p>
        <div className="gx-card__tags">
          {sample.tags.slice(0, 4).map((tag) => <Tag key={tag}>{tag}</Tag>)}
          {sample.tags.length > 4 ? <Tag>+{sample.tags.length - 4}</Tag> : null}
        </div>
      </div>

      <footer className="gx-card__foot">
        <Button type="link" size="small" onClick={onToggle}>
          {expanded ? '收起源码' : '查看源码'} <RightOutlined rotate={expanded ? -90 : 90} />
        </Button>
        <Button type="link" size="small" onClick={handleCopy}>
          {copied ? '已复制' : '复制 HTML'}
        </Button>
        <a className="gx-card__repo" href={repoFileUrl(sample)} target="_blank" rel="noreferrer">
          仓库文件 <LinkOutlined />
        </a>
      </footer>

      {expanded ? (
        <pre className="gx-card__source"><code>{sample.source}</code></pre>
      ) : null}
    </article>
  )
}

export default function GalaxyDemo() {
  const [category, setCategory] = useState('ALL')
  const [query, setQuery] = useState('')
  const [replayKey, setReplayKey] = useState(0)
  const [expandedIds, setExpandedIds] = useState([])
  const filterRef = useRef(null)

  /* 分类条在窄屏横向滚动：macOS 纵向滚轮默认不驱动 overflow-x，这里转一下；
     滑到两端不拦事件，把纵向滚动交还给页面。 */
  useEffect(() => {
    const el = filterRef.current
    if (!el) return undefined
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const next = el.scrollLeft + event.deltaY
      if (next <= 0 || next >= max) return
      event.preventDefault()
      el.scrollLeft = next
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EXHIBITS.filter((sample) => {
      if (category !== 'ALL' && sample.category !== category) return false
      if (!q) return true
      return [sample.title, sample.author, sample.slug, sample.category, ...sample.tags]
        .join(' ').toLowerCase().includes(q)
    })
  }, [category, query])

  function toggleExpanded(id) {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <div className="gx-demo">
      <header className="gx-hero">
        <div className="gx-hero__eyebrow">
          <ColorIcon name="Appstore" />
          <span>Galaxy 组件展厅</span>
          <Tag color="blue">clone @ {GALAXY_REPO.commit}</Tag>
          <Tag>{EXHIBITS.length} 个真实展品 / {GALAXY_REPO.categories.length} 类</Tag>
        </div>
        <Title level={1}>看得见、点得动、拿得走的 Uiverse 组件</Title>
        <Paragraph className="gx-hero__lead">
          每张卡片都是 <Text code>src/lib/galaxy/raw/</Text> 里的一份原始 HTML，样式内联、作者署名完整。
          舞台用 iframe 隔离，鼠标悬停、开关勾选、加载动画都能直接试；想接进自己的项目，点「查看源码」拷走即可。
        </Paragraph>
        <div className="gx-hero__actions">
          <Button icon={<ReloadOutlined />} onClick={() => setReplayKey((k) => k + 1)}>
            重播全部动画
          </Button>
          <Button type="primary" icon={<RightOutlined />}>
            <Link to="/galaxy">看使用方法与踩坑清单</Link>
          </Button>
        </div>
      </header>

      <div className="gx-toolbar">
        <div className="gx-toolbar__filters" ref={filterRef}>
          <button
            type="button"
            className={`gx-chip${category === 'ALL' ? ' is-active' : ''}`}
            onClick={() => setCategory('ALL')}
          >
            全部 <span>{EXHIBITS.length}</span>
          </button>
          {GALAXY_REPO.categories.map((item) => (
            <button
              type="button"
              key={item.dir}
              className={`gx-chip${category === item.dir ? ' is-active' : ''}`}
              onClick={() => setCategory(item.dir)}
            >
              <ColorIcon name={CATEGORY_ICON[item.dir] || 'Appstore'} />
              {item.label} <span>{CATEGORY_COUNTS[item.dir]}</span>
            </button>
          ))}
        </div>
        <Input.Search
          className="gx-toolbar__search"
          allowClear
          placeholder="搜标题 / 作者 / 标签"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {filtered.length ? (
        <div className="gx-grid">
          {filtered.map((sample) => (
            <ExhibitCard
              key={sample.id}
              sample={sample}
              replayKey={replayKey}
              expanded={expandedIds.includes(sample.id)}
              onToggle={() => toggleExpanded(sample.id)}
            />
          ))}
        </div>
      ) : (
        <div className="gx-empty"><Empty description="没有匹配的组件，换个分类或关键词试试" /></div>
      )}

      <footer className="gx-footnote">
        <ColorIcon name="SafetyCertificate" />
        <span>
          素材来自 <a href={GALAXY_REPO.url} target="_blank" rel="noreferrer">uiverse-io/galaxy</a>（MIT），
          版权归各原作者所有；点击卡片上的作者名可回到 Uiverse 原页面。
        </span>
      </footer>
    </div>
  )
}
