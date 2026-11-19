/**
 * ProtocolTab · 帧协议页签
 * 六类帧的形状与处置 + 一段真实线上报文样例（多行 data / 事件边界）。
 */
import { Table, Typography } from 'antd'
import { useMemo } from 'react'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph, Text } = Typography

const RAW_SSE = `event:step
data:{"name":"理解问题","phase":"plan"}

event:tool_call
data:knowledge_search

event:thinking
data:输液泵出现阻塞报警时，

event:content
data:### 阻塞报警处理
data:
data:先检查输液管路是否打折。
data:

event:done
data:{"inputTokens":1240,"outputTokens":186,"references":[…]}

`

export default function ProtocolTab({ frames = [] }) {
  const { lang, t } = useI18n()

  const columns = useMemo(() => [
    { title: t('kbqa.protocol.colFrame'), dataIndex: 'frame', width: 110, render: v => <Text code>{v}</Text> },
    { title: t('kbqa.protocol.colShape'), dataIndex: 'shape', render: v => pickText(v, lang) },
    { title: t('kbqa.protocol.colHandle'), dataIndex: 'handle', render: v => pickText(v, lang) },
  ], [t, lang])

  return (
    <div className="kbqa-protocol">
      <Table
        size="small"
        rowKey="frame"
        pagination={false}
        columns={columns}
        dataSource={frames}
        style={{ marginBottom: 12 }}
      />
      <Paragraph type="secondary" style={{ fontSize: 12 }}>
        {t('kbqa.protocol.wireNote')}
      </Paragraph>
      <pre className="kbqa-raw">{RAW_SSE}</pre>
      <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 0 }}>
        {t('kbqa.protocol.chunkNote')}
      </Paragraph>
    </div>
  )
}