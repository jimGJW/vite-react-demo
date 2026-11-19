/**
 * 工业 SDUI 工作台 · 真功能：编辑服务端下发的组件树 JSON，
 * 经「类型白名单 + 深度上限 + props 白名单」三道检查后再渲染，拦截项全部可见。
 */
import { Button, Card, Input, Space, Table, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { inspectNode, inspectTree } from '../lib.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

function RenderNode({ node, lang, allowed, whitelist, maxDepth, depth = 0 }) {
  if (!node || typeof node !== 'object') return null
  const reasons = inspectNode(node, allowed, whitelist, depth, maxDepth)
  if (reasons.length) {
    return (
      <div className="pw-sdui-blocked" style={{ marginLeft: depth * 10 }}>
        <Tag color="red">{String(node.type || '?')}</Tag>
        <Text type="secondary" delete style={{ fontSize: 11 }}>{pickText(node.value, lang)}</Text>
        <Text type="secondary" style={{ fontSize: 11 }}>{'→ blocked'}</Text>
      </div>
    )
  }
  if (node.type === 'card') {
    return (
      <Card size="small" title={pickText(node.title, lang)} className="pw-sdui-card">
        {(node.children || []).map((child, i) => (
          <RenderNode
            key={`${child.type}-${i}`}
            node={child}
            lang={lang}
            allowed={allowed}
            whitelist={whitelist}
            maxDepth={maxDepth}
            depth={depth + 1}
          />
        ))}
      </Card>
    )
  }
  if (node.type === 'stat') {
    return (
      <div className="pw-sdui-stat">
        <Text type="secondary" style={{ fontSize: 11 }}>{pickText(node.label, lang)}</Text>
        <Text strong>{String(node.value ?? '')}</Text>
      </div>
    )
  }
  if (node.type === 'tags') {
    return (
      <div className="pw-sdui-tags">
        <Text type="secondary" style={{ fontSize: 11 }}>{pickText(node.label, lang)}</Text>
        <Space wrap size={4}>{(node.items || []).map((item) => <Tag key={item} color="blue">{item}</Tag>)}</Space>
      </div>
    )
  }
  return <Paragraph style={{ margin: '4px 0', fontSize: 12 }}>{pickText(node.value, lang)}</Paragraph>
}

export default function SduiEngine({ demo }) {
  const { t, lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}
  const allowed = useMemo(() => wb.allowed || [], [wb.allowed])
  const whitelist = useMemo(() => wb.propWhitelist || {}, [wb.propWhitelist])
  const maxDepth = wb.maxDepth ?? 2
  const injections = useMemo(() => wb.injections || [], [wb.injections])

  const initialText = useMemo(() => JSON.stringify(demo.root || {}, null, 2), [demo.root])
  /* 初始就跑一遍三道检查：视觉拦截与审计表必须一致，不允许「看得到拦、表里没有」 */
  const [audit, setAudit] = useState(() => inspectTree(demo.root || {}, allowed, whitelist, maxDepth))
  const [text, setText] = useState(initialText)
  const [tree, setTree] = useState(demo.root || {})
  const [error, setError] = useState('')
  const [note, setNote] = useState('')

  /* 输入 → 回答：服务端按案例现场下发组件树，前端过三道检查后渲染 */
  const handleAnswer = (answer) => {
    if (!answer) { setNote('未命中案例，试试示例句'); return }
    setNote(answer.note || '')
    const nextTree = answer.tree || {}
    setTree(nextTree)
    setText(JSON.stringify(nextTree, null, 2))
    setError('')
    setAudit(inspectTree(nextTree, allowed, whitelist, maxDepth))
  }

  const render = () => {
    try {
      const parsed = JSON.parse(text)
      setTree(parsed)
      setError('')
      setAudit(inspectTree(parsed, allowed, whitelist, maxDepth))
    } catch (e) {
      setError(e.message)
    }
  }

  const inject = (node) => {
    const next = {
      ...tree,
      children: [...(tree.children || []), node],
    }
    setTree(next)
    setText(JSON.stringify(next, null, 2))
    setAudit(inspectTree(next, allowed, whitelist, maxDepth))
    setError('')
  }

  const auditRows = useMemo(
    () => audit.map((row, i) => ({
      key: `${i}-${row.type}`,
      type: String(row.type),
      depth: row.depth,
      reason: row.reasons.join(' · '),
    })),
    [audit],
  )

  return (
    <div className="pw-workbench pw-workbench--sdui">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      {note && <Paragraph type="secondary" className="pw-hint-line">{note}</Paragraph>}
      <Space wrap style={{ marginTop: 12, marginBottom: 10 }}>
        <Button type="primary" size="small" onClick={render}>{t('backendPatterns.wbRender')}</Button>
        <Button size="small" onClick={() => { setText(initialText); setTree(demo.root || {}); setAudit([]); setError('') }}>
          {t('backendPatterns.demoReset')}
        </Button>
        {injections.map((inj, i) => (
          <Button key={`${i}-${inj.label?.['zh-CN'] || i}`} size="small" danger onClick={() => inject(inj.node)}>
            {pickText(inj.label, lang)}
          </Button>
        ))}
        <Tag color="geekblue">{`${t('backendPatterns.wbAllowed')}: ${allowed.join(' / ')}`}</Tag>
        <Tag>{`maxDepth: ${maxDepth}`}</Tag>
      </Space>

      <div className="pw-sdui-grid">
        <Card size="small" title={t('backendPatterns.wbJson')} className="pw-code-card">
          <Input.TextArea
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoSize={{ minRows: 10, maxRows: 16 }}
            spellCheck={false}
            className="pw-json-input"
          />
          {error ? <Paragraph type="danger" style={{ fontSize: 11, margin: '6px 0 0' }}>{error}</Paragraph> : null}
        </Card>
        <Card size="small" title={t('backendPatterns.wbClientView')} className="pw-code-card">
          <RenderNode
            node={tree}
            lang={lang}
            allowed={allowed}
            whitelist={whitelist}
            maxDepth={maxDepth}
          />
        </Card>
      </div>

      <Card size="small" title={t('backendPatterns.wbAudit')} className="pw-code-card">
        <Table
          size="small"
          pagination={false}
          dataSource={auditRows}
          locale={{ emptyText: t('backendPatterns.wbAuditEmpty') }}
          columns={[
            { title: 'type', dataIndex: 'type', key: 'type', width: 100 },
            { title: 'depth', dataIndex: 'depth', key: 'depth', width: 70 },
            { title: t('backendPatterns.wbReason'), dataIndex: 'reason', key: 'reason' },
          ]}
        />
      </Card>

      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
