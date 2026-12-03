/**
 * LegacySource/index.jsx · 存量项目脱敏原始源码（/legacy/source/:slug）
 * ===============================================================
 * 用户诉求里「代码内容，具体效果」是一对：
 *   - 「效果」在 /legacy/<slug> 的业务域工作台里（可筛选、可增删改的表）；
 *   - 「代码内容」在本页——旧项目里真实的源码文件路径与正文。
 *
 * 体例：
 *   左侧模块清单（可按模块名 / 路径 / 源码正文检索），
 *   右侧选中模块的脱敏源码，带行号。
 *
 * 数据来源：src/lib/legacy/sources/<file>.js（由 scripts/legacy-sources.mjs 生成），
 * 内容在扫描阶段已脱敏——不含真实机构名、内部域名、人名与凭据。
 * 按项目分片，点开谁才加载谁，不进主 chunk。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { Suspense, useEffect, useMemo, useState } from 'react'
import { Card, Empty, Input, Space, Spin, Tag, Typography } from 'antd'
import { ArrowLeftOutlined, CodeOutlined, SearchOutlined } from '@ant-design/icons'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { REACT_MANIFEST } from '@lib/legacy/index.js'
import { LEGACY_SOURCE_LOADERS, hasLegacySource } from '@lib/legacy/sources/registry.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/**
 * 源码正文渲染：带行号的纯文本块。
 * @param {object} props.item 源码条目
 * @returns {JSX.Element}
 */
function SourceCode({ item }) {
  const lines = useMemo(() => String(item.code || '').split('\n'), [item.code])
  return (
    <pre className="ls-code">
      <code>
        {lines.map((line, i) => (
          <span className="ls-code__line" key={i}>
            <span className="ls-code__no">{i + 1}</span>
            <span className="ls-code__text">{line || ' '}</span>
          </span>
        ))}
      </code>
    </pre>
  )
}

/**
 * 存量项目脱敏原始源码页。
 * @returns {JSX.Element} 页面
 */
export default function LegacySource() {
  const { slug } = useParams()
  const navigate = useNavigate()
  /* ⚠ 12/02 升级：模块总览的「查看源码」会带 ?file=<路径> 过来，
     这里按路径直接选中对应模块，不再每次都停在第 0 条。 */
  const [searchParams] = useSearchParams()
  const fileParam = searchParams.get('file') || ''
  const [keyword, setKeyword] = useState('')
  const [active, setActive] = useState(0)
  /* 已加载的源码索引按 slug 缓存：
     setState 不在 effect 主体里同步调用（react-hooks/set-state-in-effect），
     改为在 Promise 回调里写入缓存，切 slug 时自然切到另一份数据。 */
  const [cache, setCache] = useState({})

  const entry = useMemo(
    () => REACT_MANIFEST.find((p) => p.slug === slug) || null,
    [slug],
  )

  /* 按项目分片加载：懒加载函数在注册表里，点开谁才拉谁 */
  useEffect(() => {
    let alive = true
    if (!hasLegacySource(slug)) return undefined
    LEGACY_SOURCE_LOADERS[slug]().then((mod) => {
      if (!alive) return
      const list = mod.default || mod.PROJECT_SOURCES || []
      setCache((c) => (c[slug] === list ? c : { ...c, [slug]: list }))
    })
    return () => {
      alive = false
    }
  }, [slug])

  const sources = cache[slug] ?? null

  /* 检索：模块名 / 目录 / 源码正文三路匹配 */
  const filtered = useMemo(() => {
    const list = sources || []
    const kw = keyword.trim().toLowerCase()
    if (!kw) return list
    return list.filter(
      (s) =>
        String(s.name).toLowerCase().includes(kw) ||
        String(s.label || '').toLowerCase().includes(kw) ||
        String(s.dir || '').toLowerCase().includes(kw) ||
        String(s.file || '').toLowerCase().includes(kw) ||
        String(s.code || '').toLowerCase().includes(kw),
    )
  }, [sources, keyword])

  /* 命中 ?file= 的条目优先；用户手动点选时清掉 URL 参数，交回本地 active。 */
  const fileIndex = fileParam
    ? filtered.findIndex((s) => String(s.file || '') === fileParam
        || String(s.file || '').endsWith(fileParam))
    : -1
  const activeIndex = fileIndex >= 0 ? fileIndex : Math.min(active, Math.max(filtered.length - 1, 0))
  const current = filtered[activeIndex] || null

  if (!entry) {
    return (
      <div className="legacy-source">
        <Card>
          <Empty description="未找到该存量项目" />
          <Paragraph style={{ textAlign: 'center' }}>
            <a onClick={() => navigate('/legacy')}>← 返回存量项目总览</a>
          </Paragraph>
        </Card>
      </div>
    )
  }

  return (
    <div className="legacy-source">
      <div className="page-hero">
        <a className="ls-back" onClick={() => navigate(`/legacy/${entry.slug}`)}>
          <ArrowLeftOutlined /> 返回该项目的功能工作台
        </a>
        <Title level={3} style={{ marginBottom: 4 }}>
          <CodeOutlined /> {entry.name} · 脱敏原始源码
        </Title>
        <Space size={[6, 8]} wrap style={{ marginBottom: 10 }}>
          <Tag color="blue">来源：{entry.source === 'volks' ? 'Volks 素材库' : '前端项目库'}</Tag>
          <Tag>模块 {entry.modules}</Tag>
          <Tag color="green">已脱敏</Tag>
        </Space>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          正文取自旧项目真实源码，采集阶段已替换机构名、内部域名、凭据类字段；
          左侧可按模块名、路径甚至源码正文检索。
        </Paragraph>
      </div>

      <Card size="small" className="ls-card">
        <div className="ls-toolbar">
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="检索模块名 / 路径 / 源码正文"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value)
              setActive(0)
            }}
            style={{ width: 320 }}
          />
          <Text type="secondary">
            共 <b>{filtered.length}</b> / {(sources || []).length} 个模块
          </Text>
        </div>

        {sources === null ? (
          <div className="ls-loading">
            <Spin tip="正在载入源码…" />
          </div>
        ) : (
          <div className="ls-body">
            <div className="ls-list">
              {filtered.length === 0 && <Empty description="没有匹配的模块" image={Empty.PRESENTED_IMAGE_SIMPLE} />}
              {filtered.map((s, i) => (
                <button
                  type="button"
                  key={`${s.dir}-${s.name}-${i}`}
                  className={`ls-item${i === activeIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    setActive(i)
                    if (fileParam) navigate(`/legacy/source/${slug}`, { replace: true })
                  }}
                >
                  <span className="ls-item__name">{s.label || s.name}</span>
                  <span className="ls-item__path">{s.file}</span>
                </button>
              ))}
            </div>

            <div className="ls-detail">
              {current ? (
                <>
                  <div className="ls-detail__head">
                    <Text strong>{current.label || current.name}</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {current.file} · {current.lang} · {current.lines} 行
                    </Text>
                  </div>
                  <Suspense fallback={<Spin tip="正在载入源码…" />}>
                    <SourceCode item={current} />
                  </Suspense>
                </>
              ) : (
                <Empty description="左侧选择一个模块查看源码" />
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
