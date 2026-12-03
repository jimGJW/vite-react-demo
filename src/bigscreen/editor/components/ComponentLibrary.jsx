/**
 * ComponentLibrary · 组件库面板（左侧）
 * 30 款大屏以卡片形式列出，点击卡片将对应大屏加入画布。
 * 未组件化的大屏（02~30）以 iframe 原页形式嵌入画布。
 */
import { useState } from 'react'
import { Card, Tag, Typography, Tooltip, Input } from 'antd'
import { DatabaseOutlined, SearchOutlined } from '@ant-design/icons'
import { GALLERY_SCREENS } from '@/bigscreen/gallery/galleryData.js'

const { Title, Text } = Typography

export default function ComponentLibrary({ onAddScreen }) {
  const [keyword, setKeyword] = useState('')

  const items = GALLERY_SCREENS.filter((it) => {
    if (!keyword) return true
    const k = keyword.toLowerCase()
    return it.title.toLowerCase().includes(k) || it.tag.toLowerCase().includes(k)
  })

  return (
    <div className="dve-library">
      <div className="dve-library__head">
        <Title level={4} style={{ margin: 0 }}>
          <DatabaseOutlined /> 大屏组件库
        </Title>
        <Text type="secondary" style={{ margin: 0, fontSize: '0.85rem' }}>
          共 {GALLERY_SCREENS.length} 款
        </Text>
      </div>

      <div className="dve-library__search">
        <Input
          placeholder="搜索大屏标题/标签"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          prefix={<SearchOutlined />}
          allowClear
        />
      </div>

      <div className="dve-library__grid">
        {items.map((item) => {
          const done = item.status === 'done'
          return (
            <Card
              key={item.id}
              className={`dve-card${done ? ' dve-card--done' : ''}`}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', item.id)
                e.dataTransfer.effectAllowed = 'copy'
              }}
              onClick={() => onAddScreen(item.id)}
              title={item.title}
              extra={
                <Tag color={done ? 'green' : 'default'}>
                  {done ? '组件化' : '原页'}
                </Tag>
              }
              actions={[
                <Tooltip key="add" title="加入画布">
                  <span
                    className="dve-card__add"
                    onClick={(e) => {
                      e.stopPropagation()
                      onAddScreen(item.id)
                    }}
                  >
                    + 加入
                  </span>
                </Tooltip>,
              ]}
            >
              <div className="dve-card__meta">
                <span className={`dve-badge dve-badge--${item.status}`}>{item.id}</span>
                <span className="dve-tag">{item.tag}</span>
              </div>
              <Text type="secondary" className="dve-card__desc" ellipsis>
                点击卡片或「+ 加入」将此大屏加入画布
              </Text>
            </Card>
          )
        })}
      </div>

      <div className="dve-library__foot">
        <Text type="secondary" style={{ fontSize: '0.75rem' }}>
          提示：绿色「组件化」大屏走 React 渲染，原页大屏走 iframe；点击卡片或拖入画布均可。
        </Text>
      </div>
    </div>
  )
}
