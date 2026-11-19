/**
 * KnowledgeTab · 知识点页签
 * 分类筛选 + 关键词搜索 + 点击弹窗看要点与源码出处。
 * 数据由 GET /api/catalog 下发（全部提炼自 hc-apm-mobile-old 源码注释，双语）。
 */
import { Card, Empty, Input, Modal, Segmented, Space, Tag, Typography } from 'antd'
import { memo, useMemo, useState } from 'react'
import { FireOutlined, SearchOutlined } from '@ant-design/icons'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph, Text } = Typography

const CAT_COLOR = { protocol: 'cyan', frontend: 'blue', engineering: 'purple' }

const TopicCard = memo(function TopicCard({ topic, lang, t, onOpen }) {
  return (
    <Card size="small" hoverable className="kbqa-card" onClick={() => onOpen(topic)}>
      <div className="kbqa-card__head">
        <span className="kbqa-card__name">{pickText(topic.name, lang)}</span>
        {topic.hot ? <Tag color="volcano" icon={<FireOutlined />}>{t('kbqa.hot')}</Tag> : null}
      </div>
      <Space size={6} wrap style={{ marginBottom: 6 }}>
        <Tag color={CAT_COLOR[topic.cat]}>{t(`kbqa.cat.${topic.cat}`)}</Tag>
        {topic.alias ? <Text type="secondary" code style={{ fontSize: 12 }}>{topic.alias}</Text> : null}
      </Space>
      <Paragraph type="secondary" ellipsis={{ rows: 2 }} style={{ marginBottom: 0, fontSize: 12 }}>
        {pickText(topic.desc, lang)}
      </Paragraph>
    </Card>
  )
})

export default function KnowledgeTab({ knowledge = [] }) {
  const { lang, t } = useI18n()
  const [cat, setCat] = useState('all')
  const [kw, setKw] = useState('')
  const [active, setActive] = useState(null)

  const catOptions = useMemo(() => [
    { label: t('kbqa.filterAll'), value: 'all' },
    { label: t('kbqa.cat.protocol'), value: 'protocol' },
    { label: t('kbqa.cat.frontend'), value: 'frontend' },
    { label: t('kbqa.cat.engineering'), value: 'engineering' },
  ], [t])

  const filtered = useMemo(() => {
    const needle = kw.trim().toLowerCase()
    return knowledge.filter(k => {
      if (cat !== 'all' && k.cat !== cat) return false
      if (!needle) return true
      const hay = [
        pickText(k.name, lang), pickText(k.desc, lang), k.alias, k.source,
        ...k.points.map(p => pickText(p, lang)),
      ].join(' ').toLowerCase()
      return hay.includes(needle)
    })
  }, [cat, kw, knowledge, lang])

  return (
    <div className="kbqa-knowledge">
      <Space wrap style={{ marginBottom: 10 }}>
        <Segmented size="small" options={catOptions} value={cat} onChange={setCat} />
        <Input
          size="small"
          allowClear
          prefix={<SearchOutlined />}
          placeholder={t('kbqa.searchPlaceholder')}
          value={kw}
          onChange={e => setKw(e.target.value)}
          style={{ width: 180 }}
        />
      </Space>
      {filtered.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('kbqa.noMatch')} />
      ) : (
        <div className="kbqa-card-grid">
          {filtered.map(topic => (
            <TopicCard key={topic.id} topic={topic} lang={lang} t={t} onOpen={setActive} />
          ))}
        </div>
      )}

      <Modal
        open={!!active}
        title={active ? pickText(active.name, lang) : ''}
        footer={null}
        width={620}
        onCancel={() => setActive(null)}
      >
        {active && (
          <div>
            <Space size={6} wrap style={{ marginBottom: 8 }}>
              <Tag color={CAT_COLOR[active.cat]}>{t(`kbqa.cat.${active.cat}`)}</Tag>
              {active.alias ? <Text code>{active.alias}</Text> : null}
            </Space>
            <Paragraph type="secondary">{pickText(active.desc, lang)}</Paragraph>
            <ul className="kbqa-points">
              {active.points.map((p, i) => <li key={i}>{pickText(p, lang)}</li>)}
            </ul>
            <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 0 }}>
              {t('kbqa.sourceLabel')}<Text code style={{ fontSize: 12 }}>{active.source}</Text>
            </Paragraph>
          </div>
        )}
      </Modal>
    </div>
  )
}