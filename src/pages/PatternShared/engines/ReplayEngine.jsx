/**
 * 事件溯源工作台 · 真功能：追加事件、任意位点回放、快照加速、断线重建。
 * 状态永远由 replayEvents() 从日志算出，不保存任何「当前状态」副本。
 */
import { Button, Slider, Space, Table, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { replayEvents } from '../lib.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

export default function ReplayEngine({ demo }) {
  const { t, lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}
  const baseOps = useMemo(() => demo.ops || [], [demo.ops])
  const projections = useMemo(() => wb.projections || [], [wb.projections])

  const [extraOps, setExtraOps] = useState([])
  const [cursor, setCursor] = useState(baseOps.length)
  const [snapshotSeq, setSnapshotSeq] = useState(null)
  const [lost, setLost] = useState(false)
  const [note, setNote] = useState('')

  const ops = useMemo(() => [...baseOps, ...extraOps], [baseOps, extraOps])
  const snapshot = useMemo(
    () => (snapshotSeq === null ? null : {
      seq: snapshotSeq,
      state: replayEvents(demo.initial, baseOps, snapshotSeq, null),
    }),
    [snapshotSeq, baseOps, demo.initial],
  )
  const state = useMemo(
    () => replayEvents(demo.initial, ops, cursor, snapshot),
    [demo.initial, ops, cursor, snapshot],
  )

  /* 投影字段：优先用后端下发的口径；回答引入新字段时自动并入 */
  const rows = useMemo(() => {
    const keys = [...projections.map((p) => p.key), ...Object.keys(state)]
    return [...new Set(keys)].map((k) => ({
      key: k,
      field: projections.find((p) => p.key === k) ? pickText(projections.find((p) => p.key === k).label, lang) : k,
      value: String(state[k] ?? '-'),
    }))
  }, [projections, state, lang])

  const append = () => {
    const template = ops[extraOps.length % Math.max(1, ops.length)]
    if (!template) return
    const value = typeof template.value === 'number' ? template.value + 1 : template.value
    setExtraOps((prev) => [...prev, { ...template, value, label: `${template.label} +1` }])
    setCursor((c) => c + 1)
    setLost(false)
  }

  const reconnect = () => {
    setLost(false)
    setSnapshotSeq(null)
    setCursor(ops.length)
  }

  /* 输入 → 回答：案例产生一串新事件落进日志，游标直接推到末尾（可拖回去重放） */
  const handleAnswer = (answer) => {
    if (!answer) { setNote('未命中案例，试试示例句'); return }
    setNote(answer.note || '')
    setExtraOps((prev) => [...prev, ...(answer.events || [])])
    setCursor(ops.length + (answer.events || []).length)
    setLost(false)
  }

  return (
    <div className="pw-workbench pw-workbench--replay">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      {note && <Paragraph type="secondary" className="pw-hint-line">{note}</Paragraph>}
      <Space wrap style={{ marginTop: 12, marginBottom: 12 }}>
        <Button size="small" type="primary" onClick={append}>{t('backendPatterns.wbAppend')}</Button>
        <Button size="small" disabled={cursor === 0} onClick={() => setSnapshotSeq(cursor)}>
          {t('backendPatterns.wbSnapshot')} @{cursor}
        </Button>
        <Button size="small" onClick={() => setLost(true)} disabled={lost}>{t('backendPatterns.wbDisconnect')}</Button>
        <Button size="small" onClick={reconnect} disabled={!lost}>{t('backendPatterns.wbReconnect')}</Button>
        <Tag color={snapshot ? 'gold' : 'default'}>
          {`${t('backendPatterns.wbReplayFrom')}: ${snapshot ? `snapshot@${snapshot.seq}` : 'event 0'}`}
        </Tag>
      </Space>

      {lost && <Tag color="red" style={{ marginBottom: 10 }}>{t('backendPatterns.wbLostHint')}</Tag>}

      <div className="pw-scrub">
        <Text type="secondary" style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{`0 → ${cursor} / ${ops.length}`}</Text>
        <Slider min={0} max={ops.length} value={Math.min(cursor, ops.length)} onChange={setCursor} />
      </div>

      <div className="pw-event-log">
        {ops.map((op, i) => (
          <button
            type="button"
            key={`${i}-${op.label}`}
            className={`pw-event${i < cursor ? ' is-on' : ''}${snapshotSeq === i + 1 ? ' is-snapshot' : ''}`}
            onClick={() => setCursor(i + 1)}
          >
            <Text code style={{ fontSize: 10 }}>{`#${i + 1}`}</Text>
            <Text style={{ fontSize: 11 }}>{op.label}</Text>
          </button>
        ))}
      </div>

      <Table
        size="small"
        pagination={false}
        dataSource={rows}
        columns={[
          { title: t('backendPatterns.wbProjection'), dataIndex: 'field', key: 'field', width: 140 },
          { title: t('backendPatterns.wbState'), dataIndex: 'value', key: 'value' },
        ]}
      />
      <pre className="pw-code pw-code--mini">{`state = replayEvents(initial, log.slice(0, ${cursor}), snapshot)`}</pre>
      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
