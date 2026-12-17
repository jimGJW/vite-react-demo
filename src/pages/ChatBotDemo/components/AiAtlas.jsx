/**
 * AiAtlas.jsx · /chatbot 页「AI 能力全景」
 * ===============================================================
 * mobile-old 的 AI 是一整套 8 大域、62 项能力的完整体系（不只最近两批更新）。
 * 本组件把它按域分组完整展示：顶部搜索 + 域筛选，每个域可折叠，
 * 每项显示能力名、说明、mobile-old 来源模块、本项目落点。
 *
 * 唯一真源 @lib/mobileOld/aiAtlas.js（AI_DOMAINS / AI_CAPABILITIES / searchAiCapabilities）。
 * 文案中文直给，不新增 i18n 键；无浏览器 API（SSR 安全）。
 */
import { useMemo, useRef, useState } from 'react'
import { Collapse, Empty, Input, Segmented, Space, Tag, Typography } from 'antd'
import ColorIcon from '@/components/ColorIcon/index.jsx'
import { AI_DOMAINS, AI_CAPABILITIES, groupByDomain, searchAiCapabilities } from '@lib/mobileOld/aiAtlas.js'
import './AiAtlas.scss'

const { Text, Paragraph } = Typography

/** 域筛选项（模块级常量，避免渲染期重算；含总数） */
const DOMAIN_FILTERS = [
  { label: `全部域（${AI_CAPABILITIES.length}）`, value: 'all' },
  ...AI_DOMAINS.map((d) => ({
    label: `${d.label}（${AI_CAPABILITIES.filter((c) => c.domain === d.id).length}）`,
    value: d.id,
  })),
]

/**
 * AI 能力全景：可搜索、按域折叠分组。
 * @returns {JSX.Element} 全景组件
 */
export default function AiAtlas() {
  const [query, setQuery] = useState('')
  const [domain, setDomain] = useState('all')
  const filtersRef = useRef(null)

  /* 域筛选条横向滚动：macOS 纵向滚轮不驱动 overflow-x，这里把 deltaY 转成 scrollLeft；
     到两端就放行，不把页面纵向滚动困住。横向手势交给浏览器自己处理。 */
  const onFilterWheel = (e) => {
    const el = filtersRef.current
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
    const max = el.scrollWidth - el.clientWidth
    if (max <= 0) return
    const next = el.scrollLeft + e.deltaY
    if (next <= 0 || next >= max) return
    e.preventDefault()
    el.scrollLeft = next
  }

  const groups = useMemo(() => {
    const hit = searchAiCapabilities(query, domain)
    const hitIds = new Set(hit.map((x) => x.id))
    // 保留域顺序与域内顺序，只留命中项；搜索时默认展开所有命中的域。
    return groupByDomain()
      .map((g) => ({ ...g, items: g.items.filter((i) => hitIds.has(i.id)) }))
      .filter((g) => g.items.length > 0)
  }, [query, domain])

  const searching = Boolean(query.trim()) || domain !== 'all'
  // 有搜索/筛选时默认全部展开，否则全部收起（不抢对话首屏）。
  const defaultActive = searching ? groups.map((g) => g.id) : []

  return (
    <div className="ai-atlas">
      <Paragraph type="secondary" className="ai-atlas__intro">
        mobile-old 的 AI 助手是一整套 <Text strong>{AI_DOMAINS.length} 大域 · {AI_CAPABILITIES.length} 项能力</Text>，
        远超「最近两批更新」。按子系统完整展开，每项标注 mobile-old 真实来源模块与本项目落点。
      </Paragraph>

      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {/* 第一行：域筛选独占整行，可横向滚动，不与搜索抢宽度 */}
        <div className="ai-atlas__filters" ref={filtersRef} onWheel={onFilterWheel}>
          <Segmented
            options={DOMAIN_FILTERS}
            value={domain}
            onChange={setDomain}
            size="small"
          />
        </div>
        {/* 第二行：搜索为主（弹性宽度），命中计数收敛到右侧 */}
        <div className="ai-atlas__searchrow">
          <Input.Search
            allowClear
            placeholder="搜索能力 / 说明 / 来源模块 / 落点"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="ai-atlas__search"
          />
          <Text type="secondary" className="ai-atlas__count">
            命中 <Text strong>{groups.reduce((n, g) => n + g.items.length, 0)}</Text> / {AI_CAPABILITIES.length} 项
          </Text>
        </div>

        {groups.length === 0 ? (
          <Empty description="没有匹配的能力，换个关键词试试" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <Collapse
            key={`${domain}-${query}`}
            defaultActiveKey={defaultActive}
            size="small"
            items={groups.map((g) => ({
              key: g.id,
              label: (
                <span className="ai-atlas__group-label">
                  <ColorIcon name={g.icon} size={18} />
                  <Text strong>{g.label}</Text>
                  <Tag color={g.color} style={{ marginInlineEnd: 0 }}>{g.items.length} 项</Tag>
                  <Text type="secondary" className="ai-atlas__group-desc">{g.desc}</Text>
                </span>
              ),
              children: (
                <div className="ai-atlas__items">
                  {g.items.map((item) => (
                    <div className="ai-atlas__item" key={item.id}>
                      <div className="ai-atlas__item-head">
                        <Text strong>{item.title}</Text>
                        <Tag bordered={false} color={g.color} style={{ marginInlineEnd: 0 }}>{g.label}</Tag>
                      </div>
                      <Paragraph type="secondary" className="ai-atlas__detail">{item.detail}</Paragraph>
                      <div className="ai-atlas__meta">
                        <Text type="secondary" className="ai-atlas__meta-item">
                          来源 <Text code>{item.source}</Text>
                        </Text>
                        <Text type="secondary" className="ai-atlas__meta-item">
                          落点 <Text code>{item.landing}</Text>
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              ),
            }))}
          />
        )}
      </Space>
    </div>
  )
}
