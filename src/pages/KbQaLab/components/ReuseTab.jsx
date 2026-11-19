/**
 * ReuseTab · 复用指南页签
 * 组件 API 表 + 旧项目 → 新组件移植对照 + 快速接入代码（可复制）。
 */
import { Button, Table, Typography, message } from 'antd'
import { CopyOutlined } from '@ant-design/icons'
import { useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph, Text } = Typography

export default function ReuseTab({ portMap = [], props = [], usageSnippet = '' }) {
  const { lang, t } = useI18n()

  const propCols = useMemo(() => [
    { title: 'Prop', dataIndex: 'name', width: 130, render: v => <Text code>{v}</Text> },
    { title: t('kbqa.reuse.colType'), dataIndex: 'type', width: 130, render: v => <Text type="secondary" style={{ fontSize: 12 }}>{v}</Text> },
    {
      title: t('kbqa.reuse.colDesc'),
      dataIndex: 'desc',
      render: (v, row) => (
        <span>
          {row.required ? <Text type="danger" style={{ fontSize: 12 }}>* </Text> : null}
          {pickText(v, lang)}
        </span>
      ),
    },
  ], [t, lang])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(usageSnippet)
      message.success(t('kbqa.reuse.copied'))
    } catch {
      message.error(t('kbqa.reuse.copyFailed'))
    }
  }

  return (
    <div className="kbqa-reuse">
      <Paragraph strong style={{ marginBottom: 6 }}>{t('kbqa.reuse.apiTitle')}</Paragraph>
      <Table size="small" rowKey="name" pagination={false} columns={propCols} dataSource={props} style={{ marginBottom: 14 }} />

      <Paragraph strong style={{ marginBottom: 6 }}>{t('kbqa.reuse.mapTitle')}</Paragraph>
      <div className="kbqa-portmap">
        {portMap.map(row => (
          <div className="kbqa-portmap__row" key={row.to}>
            <div className="kbqa-portmap__paths">
              <Text type="secondary" style={{ fontSize: 12 }}>{row.from}</Text>
              <span className="kbqa-portmap__arrow">→</span>
              <Text code style={{ fontSize: 12 }}>{row.to}</Text>
            </div>
            <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 0 }}>
              {pickText(row.note, lang)}
            </Paragraph>
          </div>
        ))}
      </div>

      <div className="kbqa-reuse__usage-head">
        <Paragraph strong style={{ marginBottom: 0 }}>{t('kbqa.reuse.usageTitle')}</Paragraph>
        <Button size="small" icon={<CopyOutlined />} onClick={copy}>{t('kbqa.reuse.copy')}</Button>
      </div>
      <pre className="kbqa-raw">{usageSnippet}</pre>
    </div>
  )
}