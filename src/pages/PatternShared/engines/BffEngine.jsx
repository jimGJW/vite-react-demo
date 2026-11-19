/**
 * BFF 聚合工作台 · 真功能：真并发扇出、真耗时统计、真 TTL 缓存。
 * 上游的延迟与字段数来自后端下发的 demo.workbench。
 */
import { Button, Card, Progress, Segmented, Space, Statistic, Tag, Typography } from 'antd'
import { useMemo, useRef, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

export default function BffEngine({ demo }) {
  const { t, lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}
  const cacheRef = useRef(null)

  const [mode, setMode] = useState('bff')
  const [running, setRunning] = useState(false)
  const [bars, setBars] = useState([])
  const [stats, setStats] = useState(null)
  const [reply, setReply] = useState(null)

  /* 直连 / 回答态的上游列表：ask 命中后用案例自己的三路上游 */
  const upstreams = useMemo(() => reply?.upstreams || wb.upstreams || [], [reply, wb.upstreams])
  const ttl = wb.cacheTtl || 0

  const maxLatency = useMemo(
    () => Math.max(1, ...upstreams.map((u) => u.latency || 0)),
    [upstreams],
  )

  const fanIn = async (list, isBff, useCache) => {
    const t0 = performance.now()
    const now = () => Math.round(performance.now() - t0)
    const tasks = list.map((up, idx) => new Promise((resolve) => {
      if (isBff && useCache) {
        setBars((prev) => prev.map((b, i) => (i === idx ? { ...b, done: true, at: 0, cached: true } : b)))
        resolve(up)
        return
      }
      setTimeout(() => {
        setBars((prev) => prev.map((b, i) => (i === idx ? { ...b, done: true, at: now() } : b)))
        resolve(up)
      }, up.latency || 0)
    }))
    const results = await Promise.all(tasks)
    const elapsed = now()
    if (isBff && !useCache) cacheRef.current = { at: performance.now(), value: results }
    setStats({
      client: isBff ? 1 : list.length,
      upstream: isBff && useCache ? 0 : list.length,
      elapsed,
      cache: isBff ? (useCache ? 'hit' : 'miss') : 'n/a',
    })
    setRunning(false)
  }

  const run = async () => {
    if (running || upstreams.length === 0) return
    setRunning(true)
    setBars(upstreams.map((u) => ({ name: u.name, latency: u.latency, done: false, at: 0 })))
    setStats(null)
    const cached = cacheRef.current && performance.now() - cacheRef.current.at < ttl
    await fanIn(upstreams, mode === 'bff', Boolean(cached))
  }

  /* 输入 → 回答：案例自带三路上游，扇入完成后把合并结果作为回答展示 */
  const handleAnswer = async (answer) => {
    if (!answer) { setReply({ note: '未命中案例，试试示例句' }); return }
    setReply({ merged: answer.merged, note: answer.note })
    setRunning(true)
    setStats(null)
    setBars((answer.upstreams || []).map((u) => ({ name: u.name, latency: u.latency, done: false, at: 0 })))
    cacheRef.current = null
    await fanIn(answer.upstreams || [], true, false)
  }

  const clearCache = () => { cacheRef.current = null; setStats(null); setBars([]); setReply(null) }

  return (
    <div className="pw-workbench pw-workbench--bff">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      <Space wrap style={{ margin: '12px 0' }}>
        <Segmented
          size="small"
          value={mode}
          onChange={setMode}
          options={[
            { label: t('backendPatterns.wbDirect'), value: 'direct' },
            { label: t('backendPatterns.wbBff'), value: 'bff' },
          ]}
        />
        <Button type="primary" size="small" loading={running} onClick={run}>
          {t('backendPatterns.wbRun')}
        </Button>
        <Button size="small" onClick={clearCache}>{t('backendPatterns.demoReset')}</Button>
        <Text type="secondary" style={{ fontSize: 11 }}>
          {`${t('backendPatterns.wbCache')} TTL ${ttl}ms`}
        </Text>
      </Space>

      <div className="pw-waterfall">
        {bars.length === 0 && (
          <Paragraph type="secondary" className="pw-empty">{t('backendPatterns.wbRunHint')}</Paragraph>
        )}
        {bars.map((bar) => (
          <div key={bar.name} className="pw-waterfall__row">
            <Text code style={{ width: 110, fontSize: 11 }}>{bar.name}</Text>
            <div className="pw-waterfall__track">
              <div
                className={`pw-waterfall__bar${bar.done ? ' is-done' : ''}${bar.cached ? ' is-cached' : ''}`}
                style={{ width: `${Math.max(8, Math.round((bar.latency / maxLatency) * 100))}%` }}
              >
                {bar.done ? `${bar.cached ? 'cache' : `${bar.at}ms`}` : `${bar.latency}ms`}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Card size="small" className={`pw-bff-result${stats ? ' is-done' : ''}`}>
        {stats ? (
          <Space wrap size="large">
            <Statistic title={t('backendPatterns.wbClientCalls')} value={stats.client} />
            <Statistic title={t('backendPatterns.wbUpstreamCalls')} value={stats.upstream} />
            <Statistic title={t('backendPatterns.wbElapsed')} value={stats.elapsed} suffix="ms" />
            <Tag color={stats.cache === 'hit' ? 'green' : 'default'}>
              {`${t('backendPatterns.wbCache')}: ${stats.cache}`}
            </Tag>
          </Space>
        ) : (
          <Text type="secondary" style={{ fontSize: 12 }}>{t('backendPatterns.wbResultHint')}</Text>
        )}
      </Card>

      {reply?.merged && (
        <Card size="small" className="pw-bff-result is-done">
          <Text strong style={{ fontSize: 13 }}>{reply.merged}</Text>
          {reply.note && <Paragraph type="secondary" className="pw-hint-line">{reply.note}</Paragraph>}
        </Card>
      )}

      <Progress
        percent={bars.length ? Math.round((bars.filter((b) => b.done).length / bars.length) * 100) : 0}
        showInfo={false}
        size="small"
      />
      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
