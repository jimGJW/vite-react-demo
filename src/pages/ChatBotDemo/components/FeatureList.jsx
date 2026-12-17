/**
 * FeatureList.jsx · ChatBot 演示页下方的「已实现功能清单」
 * ===============================================================
 * 按上一次的列表口径，把两批从 mobile-old 移植的功能逐条列在页面下方：
 * 每条带版本号（v1 / v2）、更新时间、来源提交、本项目落点；顶部可搜索、可按版本筛选。
 * 唯一真源 @lib/mobileOld/updates.js（V1_ITEMS + UPDATE_ITEMS + searchFeatures）。
 * 文案中文直给，不新增 i18n 键。
 */
import { useMemo, useState } from 'react'
import { Empty, Input, Segmented, Space, Table, Tag, Typography } from 'antd'
import { ALL_FEATURE_ITEMS, searchFeatures } from '@lib/mobileOld/updates.js'

const { Text, Paragraph } = Typography

const VERSION_FILTERS = [
  { label: '全部版本（28）', value: 'all' },
  { label: 'v1 · 首批（8）', value: 'v1' },
  { label: 'v2 · 本批（20）', value: 'v2' },
]

const VERSION_COLOR = { v1: 'purple', v2: 'blue' }
const CATEGORY_LABEL = { render: '渲染', agui: 'AGUI', business: '业务' }

/**
 * 可搜索的两批功能清单表。
 * @returns {JSX.Element} 清单
 */
export default function FeatureList() {
  const [query, setQuery] = useState('')
  const [version, setVersion] = useState('all')

  const rows = useMemo(() => searchFeatures(query, version), [query, version])

  const columns = useMemo(() => [
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
      width: 72,
      render: (v) => <Tag color={VERSION_COLOR[v]}>{v}</Tag>,
    },
    {
      title: '更新时间',
      dataIndex: 'date',
      key: 'date',
      width: 112,
      sorter: (a, b) => a.date.localeCompare(b.date),
      render: (d) => <Text style={{ fontSize: 12 }}>{d}</Text>,
    },
    {
      title: '功能',
      dataIndex: 'title',
      key: 'title',
      render: (title, row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{title}</div>
          <Paragraph type="secondary" style={{ margin: '4px 0 0', fontSize: 12 }}>
            {row.detail}
          </Paragraph>
          <Space size={4} wrap style={{ marginTop: 4 }}>
            <Tag color={row.category === 'agui' ? 'blue' : row.category === 'render' ? 'purple' : 'gold'} style={{ marginInlineEnd: 0 }}>
              {CATEGORY_LABEL[row.category] || row.category}
            </Tag>
            <Text code style={{ fontSize: 11 }}>{row.commit}</Text>
          </Space>
        </div>
      ),
    },
    {
      title: '本项目落点',
      dataIndex: 'landing',
      key: 'landing',
      width: '32%',
      render: (landing) => <Text type="secondary" style={{ fontSize: 12 }}>{landing}</Text>,
    },
  ], [])

  return (
    <div>
      <Paragraph type="secondary" className="feature-list__intro">
        从 mobile-old 移植并已实现的功能共 {ALL_FEATURE_ITEMS.length} 项（v1 首批 8 + v2 本批 20）。
        可按关键词搜索，点列头「更新时间」排序。
      </Paragraph>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <div className="feature-list__searchrow">
          <Segmented options={VERSION_FILTERS} value={version} onChange={setVersion} size="small" />
          <Input.Search
            allowClear
            placeholder="搜索功能 / 说明 / 提交号 / 落点"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="feature-list__search"
          />
          <Text type="secondary" className="feature-list__count">命中 {rows.length} / {ALL_FEATURE_ITEMS.length} 项</Text>
        </div>
        <Table
          rowKey="id"
          size="small"
          columns={columns}
          dataSource={rows}
          pagination={{ pageSize: 8, showSizeChanger: false, showTotal: (t) => `共 ${t} 项` }}
          locale={{ emptyText: <Empty description="没有匹配的功能，换个关键词试试" image={Empty.PRESENTED_IMAGE_SIMPLE} /> }}
          childrenColumnName="__feature_no_tree__"
          scroll={{ x: 'max-content' }}
        />
      </Space>
    </div>
  )
}
