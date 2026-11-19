/**
 * ComparisonView.jsx · 六范式集中比较（优缺点并排 + 决策速查 + 逐页跳转）
 * 范式名、优缺点、建议、路由全部来自 catalog.patterns；本组件只做通用排版。
 */
import { Button, Card, Space, Table, Tag, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'

const { Text, Paragraph } = Typography
const TONE = { blue: 'blue', purple: 'purple', orange: 'orange', green: 'green', cyan: 'cyan', gold: 'gold' }

export default function ComparisonView({ patterns = [] }) {
  const { t, lang } = useI18n()

  const cards = useMemo(
    () => patterns.map((p) => ({
      key: p.id,
      pattern: p,
      name: pickText(p.name, lang),
      pros: Array.isArray(p.pros) ? p.pros : [],
      cons: Array.isArray(p.cons) ? p.cons : [],
    })),
    [patterns, lang],
  )

  const rows = useMemo(
    () => patterns.map((p) => ({ key: p.id, pattern: p })),
    [patterns],
  )

  const columns = useMemo(() => [
    {
      title: t('backendPatterns.wbPattern'),
      dataIndex: 'pattern',
      key: 'name',
      width: 190,
      render: (p) => <Tag color={TONE[p.tone] || 'default'}>{pickText(p.name, lang)}</Tag>,
    },
    {
      title: t('backendPatterns.wbDecision'),
      dataIndex: 'pattern',
      key: 'decision',
      render: (p) => <Paragraph style={{ margin: 0, fontSize: 12 }}>{pickText(p.decision, lang)}</Paragraph>,
    },
    {
      title: t('backendPatterns.wbOpen'),
      dataIndex: 'pattern',
      key: 'open',
      width: 120,
      render: (p) => (
        <Link to={`/${p.route}`}>
          <Button type="link" size="small">{t('backendPatterns.wbOpen')}</Button>
        </Link>
      ),
    },
  ], [lang, t])

  return (
    <div className="bp-compare">
      <div className="bp-compare__grid">
        {cards.map((card) => (
          <Card
            key={card.key}
            size="small"
            className="bp-compare__card"
            title={<Tag color={TONE[card.pattern.tone] || 'default'}>{card.name}</Tag>}
            extra={<Link to={`/${card.pattern.route}`}>{t('backendPatterns.wbOpen')} →</Link>}
          >
            <div className="bp-compare__col">
              <Text type="success" style={{ fontSize: 11 }}>{t('backendPatterns.wbPros')}</Text>
              <ul className="bp-compare__list bp-compare__list--pros">
                {card.pros.map((item, i) => (
                  <li key={`${i}-${pickText(item, lang)}`}>{pickText(item, lang)}</li>
                ))}
              </ul>
            </div>
            <div className="bp-compare__col">
              <Text type="danger" style={{ fontSize: 11 }}>{t('backendPatterns.wbCons')}</Text>
              <ul className="bp-compare__list bp-compare__list--cons">
                {card.cons.map((item, i) => (
                  <li key={`${i}-${pickText(item, lang)}`}>{pickText(item, lang)}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <Table
        size="small"
        pagination={false}
        dataSource={rows}
        columns={columns}
        className="bp-compare__table"
        scroll={{ x: 760 }}
      />

      <Space wrap style={{ marginTop: 12 }}>
        {patterns.map((p) => (
          <Link key={p.id} to={`/${p.route}`}>
            <Button size="small">{pickText(p.name, lang)}</Button>
          </Link>
        ))}
      </Space>
    </div>
  )
}
