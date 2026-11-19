/**
 * CRDT 协同工作台 · 输入 → 回答 + 确定性合并
 * ===============================================================
 * 案例回答下发「多字段 + 两副本并发编辑」：无冲突字段双双保留，
 * 冲突字段由 LWW 按服务端时钟收敛。AB / BA 两种合并顺序并排展示，
 * 结果一致即确定性成立。合并规则是纯函数 lwwWinner。
 */
import { Button, Space, Table, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { mergeEdits } from '../lib.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

export default function CrdtEngine({ demo }) {
  const { lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}

  const [liveFields, setLiveFields] = useState(null)
  const [order, setOrder] = useState('ab')
  const [note, setNote] = useState('')
  const [clock, setClock] = useState(() => Math.max(wb.clockStart || 0, 14) + 1)

  const fields = useMemo(() => liveFields || demo.fields || [], [liveFields, demo.fields])

  const rows = useMemo(() => fields.map((field) => {
    const list = order === 'ab' ? field.edits : [...field.edits].reverse()
    const primary = mergeEdits(field.base, list)
    const other = mergeEdits(field.base, order === 'ab' ? [...field.edits].reverse() : field.edits)
    const bySite = (site) => field.edits.find((e) => e.site === site)
    return {
      key: field.key,
      field: field.key,
      base: String(field.base.value),
      a: bySite('client-A') ? `${bySite('client-A').value} @${bySite('client-A').ts}` : '—',
      b: bySite('client-B') ? `${bySite('client-B').value} @${bySite('client-B').ts}` : '—',
      merged: String(primary.value),
      converged: JSON.stringify(primary) === JSON.stringify(other),
      winner: String(primary.site),
    }
  }), [fields, order])

  /* 输入 → 回答：案例下发两个副本的并发编辑，立刻合并展示 */
  const handleAnswer = (answer) => {
    if (!answer) { setNote('未命中案例，试试示例句'); return }
    setNote(answer.note || '')
    setLiveFields(answer.fields || [])
    setClock((c) => c + 1)
  }

  return (
    <div className="pw-workbench pw-workbench--crdt">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      {note && <Paragraph type="secondary" className="pw-hint-line">{note}</Paragraph>}
      <Space wrap style={{ marginTop: 12, marginBottom: 12 }}>
        <Tag color="geekblue">{`服务端时钟: ${clock}`}</Tag>
        <Button size="small" onClick={() => setOrder((o) => (o === 'ab' ? 'ba' : 'ab'))}>
          {`切换合并顺序：${order.toUpperCase()}`}
        </Button>
        <Button size="small" onClick={() => { setLiveFields(null); setNote('') }}>重置</Button>
      </Space>

      <Table
        size="small"
        pagination={false}
        dataSource={rows}
        scroll={{ x: 720 }}
        columns={[
          { title: '共享字段', dataIndex: 'field', key: 'field', width: 90 },
          { title: '初始值', dataIndex: 'base', key: 'base', width: 90 },
          { title: '副本 A 编辑', dataIndex: 'a', key: 'a', width: 130 },
          { title: '副本 B 编辑', dataIndex: 'b', key: 'b', width: 130 },
          {
            title: `合并结果（${order.toUpperCase()} 顺序）`,
            dataIndex: 'merged',
            key: 'merged',
            render: (v, row) => (
              <Space size={6}>
                <Text strong>{v}</Text>
                <Tag color={row.converged ? 'green' : 'red'}>{row.converged ? '收敛' : '分歧'}</Tag>
                <Text type="secondary" style={{ fontSize: 10 }}>by {row.winner}</Text>
              </Space>
            ),
          },
        ]}
      />
      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
