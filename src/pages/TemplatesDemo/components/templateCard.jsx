/**
 * TemplatesDemo templateCard · 模板卡片组件
 * ===============================================================
 * 做什么：单个模板的展示卡——框架徽标、名称、分类/描述/特性/标签、
 * 上游仓库链接（无上游时显示「派生自本仓库/本地模板」占位）。
 * 关键约定：category/desc/features/tags 是 { '<lang>': text } 多语结构，
 * 用 pickText 按当前语种取值；框架色查 FRAMEWORK_COLOR 词典。
 * 依赖/插件：antd（React 19 需 v5-patch-for-react-19 补丁）。
 */

import { Card, Tag, Typography, Tooltip } from 'antd'
import { GithubOutlined, BranchesOutlined } from '@ant-design/icons'
import { FRAMEWORK_COLOR } from '@components/Templates/index.js'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph, Text } = Typography


/**
 * 模板卡片。
 * @param {object} props
 * @param {{id: string, name: string, framework: string, category: object, desc: object, features: Array, tags: Array, upstream?: string, derived?: boolean}} props.item - 模板数据（来自 TEMPLATES）
 * @returns {JSX.Element}
 */
export function TemplateCard({ item }) {
  const { t, lang } = useI18n()
  const color = FRAMEWORK_COLOR[item.framework] || '#1677ff'
  return (
    <Card
      className="tpl-card"
      size="small"
      styles={{ body: { padding: 16 } }}
      hoverable
    >
      <div className="tpl-card__head">
        <span className="tpl-card__fw" style={{ background: color }}>{item.framework}</span>
        <Text strong className="tpl-card__name">{item.name}</Text>
      </div>
      <div className="tpl-card__cat">{pickText(item.category, lang)}</div>
      <Paragraph type="secondary" className="tpl-card__desc">{pickText(item.desc, lang)}</Paragraph>

      <ul className="tpl-card__feats">
        {item.features.map((f, i) => (
          <li key={i}>{pickText(f, lang)}</li>
        ))}
      </ul>

      <div className="tpl-card__tags">
        {item.tags.map((tg, i) => (
          <Tag key={i} bordered={false} className="tpl-card__tag">{pickText(tg, lang)}</Tag>
        ))}
      </div>

      <div className="tpl-card__foot">
        {item.upstream ? (
          <a className="tpl-card__link" href={item.upstream} target="_blank" rel="noreferrer">
            <GithubOutlined /> {t('templates.card.upstream')}
          </a>
        ) : (
          <Tooltip title={item.derived ? t('templates.card.derivedTip') : t('templates.card.templateTip')}>
            <span className="tpl-card__link tpl-card__link--disabled">
              <BranchesOutlined /> {item.derived ? t('templates.card.derivedLocal') : t('templates.card.templateLocal')}
            </span>
          </Tooltip>
        )}
      </div>
    </Card>
  )
}

