/**
 * RSC / Streaming UI 工作台 · 真功能：逐字流出服务端片段，客户端边到边水合。
 * 流的内容（markup）由后端下发；这里只做定时推进与「已到字节 → 已水合片段」换算。
 */
import { Button, Card, Progress, Space, Tag, Typography } from 'antd'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

export default function StreamEngine({ demo }) {
  const { t, lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}
  /* 静态工作台用 wb.fragments；ask 命中案例后整段换成案例自己的片段流 */
  const [live, setLive] = useState(null)
  const [note, setNote] = useState('')
  const fragments = useMemo(() => live || wb.fragments || [], [live, wb.fragments])
  const step = Math.max(1, wb.charsPerTick || 1)
  const tick = Math.max(16, wb.tickMs || 32)

  const spans = useMemo(() => fragments.reduce(
    (acc, f) => {
      const start = acc.at
      const end = start + f.markup.length
      return { at: end + 1, list: [...acc.list, { ...f, start, end }] }
    },
    { at: 0, list: [] },
  ).list, [fragments])
  const total = spans.length ? spans[spans.length - 1].end : 0
  const full = useMemo(() => spans.map((s) => s.markup).join('\n'), [spans])

  const [chars, setChars] = useState(0)
  const [playing, setPlaying] = useState(false)
  const charsRef = useRef(0)

  useEffect(() => { charsRef.current = chars }, [chars])

  useEffect(() => {
    if (!playing || total <= 0) return undefined
    const timer = setInterval(() => {
      const next = Math.min(charsRef.current + step, total)
      charsRef.current = next
      setChars(next)
      if (next >= total) {
        clearInterval(timer)
        setPlaying(false)
      }
    }, tick)
    return () => clearInterval(timer)
  }, [playing, step, tick, total])

  const reset = () => { setPlaying(false); charsRef.current = 0; setChars(0) }
  const hydrated = spans.filter((s) => chars >= s.end).length

  /* 输入 → 回答：服务端按案例下发组件片段流，立刻开始逐字流出 */
  const handleAnswer = (answer) => {
    if (!answer) { setNote('未命中案例，试试示例句'); return }
    setNote(answer.note || '')
    setLive(answer.fragments || [])
    setPlaying(false)
    charsRef.current = 0
    setChars(0)
    setPlaying(true)
  }

  return (
    <div className="pw-workbench pw-workbench--stream">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      {note && <Paragraph type="secondary" className="pw-hint-line">{note}</Paragraph>}
      <Space wrap style={{ marginTop: 12, marginBottom: 12 }}>
        <Button type="primary" size="small" disabled={chars >= total} onClick={() => setPlaying((p) => !p)}>
          {playing ? t('backendPatterns.demoPause') : t('backendPatterns.demoPlay')}
        </Button>
        <Button size="small" disabled={chars >= total} onClick={() => { setPlaying(false); setChars((c) => Math.min(c + step, total)) }}>
          {t('backendPatterns.demoNext')}
        </Button>
        <Button size="small" onClick={reset}>{t('backendPatterns.demoReset')}</Button>
        <Tag color="geekblue">{`${chars} / ${total} chars`}</Tag>
        <Tag color="green">{`${hydrated} / ${spans.length} hydrated`}</Tag>
      </Space>

      <Progress percent={total ? Math.round((chars / total) * 100) : 0} showInfo={false} size="small" />

      <div className="pw-stream-grid">
        <Card size="small" title={t('backendPatterns.wbWire')} className="pw-code-card">
          <pre className="pw-code pw-code--stream">{full.slice(0, chars)}{chars < total ? <span className="pw-caret" /> : null}</pre>
        </Card>
        <Card size="small" title={t('backendPatterns.wbClientView')} className="pw-code-card">
          {spans.map((s, i) => {
            const state = chars >= s.end ? 'done' : chars > s.start ? 'streaming' : 'pending'
            return (
              <div key={`${i}-${s.label}`} className={`pw-fragment is-${state}`}>
                <Space size={4} wrap>
                  <Tag color={state === 'done' ? 'green' : state === 'streaming' ? 'blue' : 'default'}>
                    {i + 1}
                  </Tag>
                  <Text style={{ fontSize: 12 }}>{pickText(s.label, lang)}</Text>
                  <Text type="secondary" style={{ fontSize: 10 }}>
                    {state === 'done' ? t('backendPatterns.wbHydrated') : state === 'streaming' ? '…' : ''}
                  </Text>
                </Space>
                {state === 'done' ? <pre className="pw-code pw-code--mini">{s.markup}</pre> : null}
              </div>
            )
          })}
        </Card>
      </div>

      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
