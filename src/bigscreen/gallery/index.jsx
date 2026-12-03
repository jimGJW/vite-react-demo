/**
 * DataVizGallery · 数据可视化大屏展厅
 * ===================================================================
 * 把「Downloads/30个数据可视化大屏资料/可视化大屏」下的 30 个大屏项目
 * 组件化整理后的展厅入口。
 *
 * 路由：/data-viz-gallery（展厅列表） /data-viz-gallery/:id（大屏详情）
 * 菜单：顶级分组「数据大屏」，单入口，进展厅再选具体大屏。
 *
 * 设计约定（与项目一致）：
 *   - 不新增 i18n 键，中文文案直写（见用户 2026-11-17 i18n 约定）
 *   - 所有大屏组件放在 components/ScreenNN/，图片资源放 public/data-viz-gallery/NN/
 *   - 大屏画布固定 1920×1080，经 ScreenShell 按容器宽高比等比缩放，保持原稿比例
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Tag, Typography, Space, Button, Tooltip } from 'antd'
import { DatabaseOutlined, AppstoreOutlined, CheckCircleOutlined, ClockCircleOutlined, ArrowRightOutlined } from '@ant-design/icons'
import './index.scss'
import { GALLERY_SCREENS, GALLERY_COUNT } from './galleryData.js'

const { Title, Text } = Typography

const STATUS_LABEL = {
  done: { text: '已组件化', icon: <CheckCircleOutlined style={{ color: '#52c41a' }} /> },
  legacy: { text: '原页资源已归入', icon: <ClockCircleOutlined style={{ color: '#faad14' }} /> },
}

export default function DataVizGallery() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')

  const items = filter === 'all'
    ? GALLERY_SCREENS
    : GALLERY_SCREENS.filter((it) => it.status === filter)

  const handleEnter = (id) => {
    navigate(`/data-viz-gallery/${id}`)
  }

  return (
    <div className="dvg-page">
      <header className="dvg-hero">
        <Title level={2}>数据可视化大屏展厅</Title>
        <Text type="secondary">
          共 {GALLERY_COUNT} 款大屏项目，来自「30个数据可视化大屏资料」· 已整理入项目并组件化 ·
          点击任一卡片进入全屏预览（Esc 退出全屏）
        </Text>
      </header>

      <div className="dvg-toolbar">
        <Space size="middle">
          <Button
            type={filter === 'all' ? 'primary' : 'default'}
            onClick={() => setFilter('all')}
            icon={<AppstoreOutlined />}
          >
            全部 ({GALLERY_COUNT})
          </Button>
          <Button
            type={filter === 'done' ? 'primary' : 'default'}
            onClick={() => setFilter('done')}
            icon={<CheckCircleOutlined />}
          >
            已组件化
          </Button>
          <Button
            type={filter === 'legacy' ? 'primary' : 'default'}
            onClick={() => setFilter('legacy')}
            icon={<ClockCircleOutlined />}
          >
            组件化待续
          </Button>
        </Space>
        <div className="dvg-source">
          <DatabaseOutlined /> 源目录：Downloads/30个数据可视化大屏资料/可视化大屏
        </div>
      </div>

      <div className="dvg-grid">
        {items.map((item) => {
          const st = STATUS_LABEL[item.status]
          return (
            <Card
              key={item.id}
              className="dvg-card"
              onClick={() => handleEnter(item.id)}
              hoverable
              title={item.title}
              extra={
                <Space size="small">
                  <Tag color={item.status === 'done' ? 'green' : 'default'}>
                    {st.text}
                  </Tag>
                </Space>
              }
              actions={[
                <Tooltip key="enter" title="进入大屏">
                  <Button
                    key="enter"
                    type="text"
                    icon={<ArrowRightOutlined />}
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleEnter(item.id)
                    }}
                  >
                    预览
                  </Button>
                </Tooltip>,
              ]}
            >
              <div className="dvg-card__meta">
                <span className={`dvg-badge dvg-badge--${item.status}`}>{item.id}</span>
                <span className="dvg-tag">{item.tag}</span>
                <span className="dvg-source">源：{item.source}</span>
              </div>
              <Text type="secondary" className="dvg-card__desc">
                点击卡片进入全屏画布预览
              </Text>
            </Card>
          )
        })}
      </div>

      <footer className="dvg-footer">
        <Text type="secondary" style={{ fontSize: '0.8rem' }}>
          提示：大屏画布按 1920×1080 稿件比例绘制，进入后会自动按窗口比例缩放适配。
        </Text>
      </footer>
    </div>
  )
}
