/**
 * LegacyFeatures/index.jsx · 功能反向索引（/legacy/features）
 * ===============================================================
 * 做什么：把「功能」提到主体位置，回答「这个能力出现在哪些项目里」。
 *
 * 为什么需要这一页（12/01 用户反馈）：
 *   旧口径按「项目 → 业务域 → 页面」层层平铺，同一个能力（首页工作台 /
 *   登录 / 订单列表 / 表单配置）在几十个项目里各画一遍，看起来全是重复。
 *   反向索引把它翻过来：**每个功能只出现一次**，行内列出出现在哪些项目、
 *   哪些源码目录；点项目名跳到 React 主站里对应的工作台。
 *
 * 数据来源：@lib/legacy/index.js 的 aggregateFeatures(REACT_PROJECTS)（唯一真源），
 *   该函数按模块中文标签聚合，同一项目内同名只记一次。本页不做二次聚合、
 *   不硬编码任何功能清单——页面上的每个数字都能回溯到扫描结果。
 * ⚠ 12/01 用户要求：host='vue' 的子应用项目不在这里出现，只在 Vue 子应用里展示。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给，不新增 locales 键。
 */

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Empty, Input, Segmented, Space, Table, Tag, Typography } from 'antd'
import {
  ApartmentOutlined,
  AppstoreOutlined,
  ClusterOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { REACT_PROJECTS, aggregateFeatures, titleOf, projectSlug } from '@lib/legacy/index.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 范围切换：全部功能 / 仅跨项目（被 2 个以上项目实现） */
const SCOPES = [
  { label: '全部功能', value: 'all' },
  { label: '仅跨项目能力', value: 'shared' },
]

/** 项目数分档（用于 Tag 配色语义，唯一一处定义） */
function countTone(count) {
  if (count >= 10) return 'red'
  if (count >= 4) return 'orange'
  if (count >= 2) return 'blue'
  return 'default'
}

/**
 * 功能反向索引页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyFeatures() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState('all')

  /* 唯一一次取数；只聚合 React 主站项目，筛选不改真源 */
  const features = useMemo(() => aggregateFeatures(REACT_PROJECTS), [])
  const sharedCount = useMemo(() => features.filter((f) => f.count > 1).length, [features])

  /* 关键词同时匹配「功能名」与「项目名」，顺序固定便于推理 */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = scope === 'shared' ? features.filter((f) => f.count > 1) : features
    if (!q) return base
    return base.filter(
      (f) =>
        f.label.toLowerCase().includes(q) ||
        f.projects.some((p) => p.name.toLowerCase().includes(q)),
    )
  }, [features, query, scope])

  const columns = useMemo(
    () => [
      {
        title: '功能',
        dataIndex: 'label',
        key: 'label',
        width: '30%',
        sorter: (a, b) => a.label.localeCompare(b.label, 'zh-Hans-CN'),
        render: (label) => <Text strong>{label}</Text>,
      },
      {
        title: '出现项目数',
        dataIndex: 'count',
        key: 'count',
        width: 130,
        defaultSortOrder: 'descend',
        sorter: (a, b) => a.count - b.count,
        render: (count) => <Tag color={countTone(count)}>{count} 个项目</Tag>,
      },
      {
        title: '出现在哪些项目',
        key: 'projects',
        dataIndex: 'projects',
        render: (projects) => (
          <Space size={[6, 6]} wrap>
            {projects.map((p) => (
              <a
                key={p.id}
                className="legacy-features__project"
                title={`加密代号 · 源码目录：${p.dir}`}
                onClick={() => navigate(`/legacy/${projectSlug(p.id)}`)}
              >
                {titleOf(p)}
              </a>
            ))}
          </Space>
        ),
      },
    ],
    [navigate],
  )

  const kpis = [
    { key: 'features', label: '反向功能条目', icon: <ClusterOutlined />, value: features.length },
    { key: 'shared', label: '跨项目能力', icon: <ApartmentOutlined />, value: sharedCount },
    {
      key: 'projects',
      label: '覆盖项目',
      icon: <AppstoreOutlined />,
      value: new Set(features.flatMap((f) => f.projects.map((p) => p.id))).size,
    },
  ]

  return (
    <div className="legacy-features">
      <div className="legacy-features__header">
        <Title level={3} style={{ margin: 0 }}>
          <ColorIcon name="Cluster" size={20} /> 功能反向索引
        </Title>
        <Paragraph type="secondary" style={{ margin: '8px 0 0' }}>
          按功能聚合存量项目：每个能力只出现一次，直接看出它被哪些项目实现。
          这样避免同一个功能在几十个项目页里反复展示。
        </Paragraph>
        <div className="legacy-features__kpi">
          {kpis.map((k) => (
            <div className="legacy-features__kpi-item" key={k.key}>
              <span className="legacy-features__kpi-icon">{k.icon}</span>
              <span className="legacy-features__kpi-value">{k.value}</span>
              <span className="legacy-features__kpi-label">{k.label}</span>
            </div>
          ))}
        </div>
      </div>

      <Card size="small" className="legacy-features__toolbar">
        <Space size={12} wrap>
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="搜索功能名 / 项目名"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 280 }}
          />
          <Segmented options={SCOPES} value={scope} onChange={setScope} />
          <Text type="secondary">当前筛选 {filtered.length} 条</Text>
        </Space>
      </Card>

      <Table
        className="legacy-features__table"
        rowKey="key"
        columns={columns}
        dataSource={filtered}
        /* 数据里的 projects 是数组但不是 antd 树字段，钉死避免被当 children 递归 */
        childrenColumnName="__legacy_no_tree__"
        pagination={{ pageSize: 20, showSizeChanger: false, showTotal: (t) => `共 ${t} 条` }}
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: <Empty description="没有匹配的功能" /> }}
      />
    </div>
  )
}
