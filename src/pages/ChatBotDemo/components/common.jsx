/**
 * common.jsx · 旧版更新演示页的通用展示组件（只放组件，不放工具函数）
 * DemoCard：一张更新演示卡（编号 / 分类色点 / 提交号 / 说明 / 交互区）
 * MiniLabel：演示区内的小标签
 */
import { Card, Tag, Typography } from 'antd'

const { Text, Paragraph } = Typography

/** 分类 → 主题色（与 updates.js 的 UPDATE_CATEGORIES.color 对齐） */
const CATEGORY_COLOR = { render: 'purple', agui: 'blue', business: 'gold' }

/**
 * 单张更新演示卡。
 * @param {object} props
 * @param {number} props.index 序号
 * @param {string} props.title 标题
 * @param {string} props.commit 来源提交号
 * @param {string} props.category 分类 key
 * @param {string} props.detail 更新说明
 * @param {React.ReactNode} props.children 交互演示区
 */
export function DemoCard({ index, title, commit, category, detail, children }) {
  return (
    <Card
      className="mo-card"
      size="small"
      title={
        <span className="mo-card__title">
          <span className="mo-card__idx">{String(index).padStart(2, '0')}</span>
          {title}
        </span>
      }
      extra={
        <span className="mo-card__meta">
          <Tag color={CATEGORY_COLOR[category] || 'default'} style={{ marginInlineEnd: 6 }}>
            {category}
          </Tag>
          <Text code style={{ fontSize: 11 }}>{commit}</Text>
        </span>
      }
    >
      <Paragraph type="secondary" className="mo-card__desc">{detail}</Paragraph>
      <div className="mo-card__stage">{children}</div>
    </Card>
  )
}

/** 演示区里的一行小标签说明 */
export function MiniLabel({ children, tone = 'default' }) {
  return <Text className={`mo-mini mo-mini--${tone}`}>{children}</Text>
}

/** 前后对照的两栏容器：左 before、右 after */
export function BeforeAfter({ before, after, beforeLabel = '修复前', afterLabel = '修复后' }) {
  return (
    <div className="mo-ba">
      <div className="mo-ba__col">
        <div className="mo-ba__label mo-ba__label--before">{beforeLabel}</div>
        <div className="mo-ba__body">{before}</div>
      </div>
      <div className="mo-ba__col">
        <div className="mo-ba__label mo-ba__label--after">{afterLabel}</div>
        <div className="mo-ba__body">{after}</div>
      </div>
    </div>
  )
}
