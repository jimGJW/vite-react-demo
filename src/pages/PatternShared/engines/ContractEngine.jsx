/**
 * 类型契约工作台 · 真功能：改 schema → 重新生成类型 → 编译校验载荷
 * 所有字段、样本、改名规则来自后端 demo.workbench；这里只有通用算法与交互。
 */
import { Alert, Button, Card, Input, Segmented, Space, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { useI18n, pickText } from '@i18n/index.js'
import { generateType, renameSchemaField, validatePayload } from '../lib.js'
import AskConsole from '../AskConsole.jsx'

const { Text, Paragraph } = Typography

export default function ContractEngine({ demo }) {
  const { t, lang } = useI18n()
  const wb = demo?.workbench || {}
  const ask = demo?.ask || {}
  const [renamed, setRenamed] = useState(false)
  const [sampleIndex, setSampleIndex] = useState(0)
  const [text, setText] = useState(() => wb.samples?.[0]?.json || '{}')
  const [result, setResult] = useState(null)
  const [note, setNote] = useState('')

  const schema = useMemo(
    () => (renamed
      ? renameSchemaField(wb.schema || [], wb.renameFrom, wb.renameTo)
      : wb.schema || []),
    [renamed, wb.schema, wb.renameFrom, wb.renameTo],
  )
  const generated = useMemo(() => generateType(schema), [schema])
  const samples = useMemo(() => wb.samples || [], [wb.samples])

  /* 输入 → 回答：后端下发案例载荷，前端立刻按当前 schema 编译 */
  const handleAnswer = (answer) => {
    if (!answer) { setNote('未命中案例，试试示例句'); return }
    setText(answer.payload)
    setResult(validatePayload(answer.payload, schema))
    setNote(answer.note || '')
  }

  const pickSample = (index) => {
    setSampleIndex(index)
    setText(samples[index]?.json || '{}')
    setResult(null)
    setNote('')
  }

  const compile = () => setResult(validatePayload(text, schema))

  const toggleRename = () => {
    setRenamed((v) => !v)
    setResult(null)
  }

  return (
    <div className="pw-workbench pw-workbench--contract">
      <AskConsole ask={ask} onAnswer={handleAnswer} />
      {note && <Paragraph type="secondary" className="pw-hint-line">{note}</Paragraph>}
      <Space wrap style={{ marginTop: 12, marginBottom: 12 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>{t('backendPatterns.wbSchema')}</Text>
        <Tag color={renamed ? 'orange' : 'blue'}>{renamed ? wb.renameTo : wb.renameFrom}</Tag>
        <Button size="small" onClick={toggleRename}>
          {renamed ? t('backendPatterns.wbRestore') : t('backendPatterns.wbRename')}
        </Button>
      </Space>

      <Card size="small" title={t('backendPatterns.wbGenerated')} className="pw-code-card">
        <pre className="pw-code">{generated}</pre>
        <div className="pw-code-hint">
          {(schema || []).map((f) => (
            <Tag key={f.key} color={f.required ? 'blue' : 'default'} style={{ marginBottom: 4 }}>
              {`${f.key}: ${f.type}${f.required ? '' : '?'}`}
            </Tag>
          ))}
        </div>
      </Card>

      <div className="pw-contract-grid">
        <Card size="small" title={t('backendPatterns.wbPayload')} className="pw-code-card">
          <Segmented
            size="small"
            block
            value={sampleIndex}
            onChange={pickSample}
            options={samples.map((s, i) => ({ label: pickText(s.label, lang), value: i }))}
          />
          <Input.TextArea
            value={text}
            onChange={(e) => { setText(e.target.value); setResult(null) }}
            autoSize={{ minRows: 5, maxRows: 9 }}
            spellCheck={false}
            className="pw-json-input"
          />
          <Button type="primary" size="small" block onClick={compile} style={{ marginTop: 8 }}>
            {t('backendPatterns.wbValidate')}
          </Button>
        </Card>

        <Card size="small" title={t('backendPatterns.wbErrors')} className="pw-code-card">
          {result === null ? (
            <Paragraph type="secondary" className="pw-empty">{t('backendPatterns.wbCompileHint')}</Paragraph>
          ) : result.length === 0 ? (
            <Alert type="success" showIcon message={t('backendPatterns.wbPass')} />
          ) : (
            <Alert
              type="error"
              showIcon
              message={t('backendPatterns.wbFail')}
              description={(
                <ul className="pw-error-list">
                  {result.map((e, i) => (
                    <li key={`${i}-${e.code}-${e.field}`}>
                      <Text code>{e.code}</Text>
                      <Text style={{ fontSize: 12, marginLeft: 6 }}>{e.message}</Text>
                    </li>
                  ))}
                </ul>
              )}
            />
          )}
        </Card>
      </div>

      <Paragraph type="secondary" className="pw-insight">{pickText(demo.insight, lang)}</Paragraph>
    </div>
  )
}
