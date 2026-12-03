/**
 * LegacyEntry/index.jsx · 存量项目入口分发（/legacy/:slug）
 * ===============================================================
 * 一个 slug 进来后走哪条路：
 *
 *   React 主站项目 → 有原生重实现的工作台（src/pages/legacy/<Name>/）
 *   其它           → 没有重实现能力时，回落到「项目信息 + 源码索引」
 *
 * ⚠ 12/01 用户要求：host='vue' 的子应用项目不在 React 主站显示，
 *   它们由 qiankun Vue 子应用自己的入口承载；这里只认 REACT_MANIFEST。
 *   manifest.js 仍是扫描器全量真源，本页只在展示层过滤。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { Suspense, useMemo } from 'react'
import { Button, Card, Empty, Space, Spin, Typography } from 'antd'
import { ArrowLeftOutlined, CodeOutlined } from '@ant-design/icons'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { REACT_MANIFEST } from '@lib/legacy/index.js'
import { LEGACY_WORKBENCH, hasLegacyWorkbench } from '../legacy/registry.js'
import './index.scss'

const { Title, Paragraph } = Typography

/**
 * 存量项目入口分发页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyEntry() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const entry = useMemo(
    () => REACT_MANIFEST.find((p) => p.slug === slug) || null,
    [slug],
  )

  if (!entry) {
    return (
      <div className="legacy-entry">
        <Card>
          <Empty description="未找到该存量项目" />
          <Paragraph style={{ textAlign: 'center' }}>
            <Link to="/legacy/intro">← 返回存量工作台</Link>
          </Paragraph>
        </Card>
      </div>
    )
  }

  /* React 主站项目：有原生重实现的工作台 */
  if (hasLegacyWorkbench(slug)) {
    const Workbench = LEGACY_WORKBENCH[slug]
    return (
      <div className="legacy-entry">
        <Suspense
          fallback={
            <div className="legacy-entry__loading">
              <Spin />
              <span>正在载入功能工作台…</span>
            </div>
          }
        >
          <Workbench />
        </Suspense>
      </div>
    )
  }

  /* 兜底：没有重实现能力时给项目信息页 */
  return (
    <div className="legacy-entry">
      <div className="page-hero">
        <Link className="legacy-entry__back" to="/legacy/intro">
          <ArrowLeftOutlined /> 返回存量工作台
        </Link>
        <Title level={3} style={{ marginBottom: 4 }}>
          {entry.name}
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 12 }}>
          该项目暂未生成业务域工作台（模块数 {entry.modules}），可先看它的脱敏原始源码。
        </Paragraph>
      </div>
      <Card>
        <Space wrap>
          <Button type="primary" icon={<CodeOutlined />} onClick={() => navigate(`/legacy/source/${entry.slug}`)}>
            查看脱敏原始源码
          </Button>
        </Space>
      </Card>
    </div>
  )
}
