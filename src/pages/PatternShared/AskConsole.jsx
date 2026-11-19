/**
 * AskConsole.jsx · 六个范式页共用的「输入 → 回答」控制台
 * ===============================================================
 * 与 agui / a2ui 页的对话输入框同一套交互：说一句话，命中后端下发的
 * 案例（咖啡点单 / 报销 / 报销单 / 库存 / 退款），回答按当前范式的形状给出。
 * 触发词（正则）与示例句全部来自后端 catalog；本组件只做输入、匹配分发与示例提示。
 */
import { Button, Input, Space, Tag, Typography } from 'antd'
import { useState } from 'react'
import { matchRule } from './lib.js'

const { Text } = Typography

export default function AskConsole({ ask, onAnswer }) {
  const [value, setValue] = useState('')
  const [hit, setHit] = useState(null)

  const send = (text) => {
    const raw = typeof text === 'string' ? text : value
    if (!raw.trim()) return
    const rule = matchRule(ask?.rules, raw)
    setHit(rule ? rule.pattern : null)
    setValue('')
    onAnswer(rule ? rule.answer : null)
  }

  return (
    <div className="pw-ask">
      <Space.Compact style={{ width: '100%' }}>
        <Input
          value={value}
          placeholder={ask?.placeholder || '说一句话试试'}
          onChange={(e) => setValue(e.target.value)}
          onPressEnter={() => send()}
          allowClear
        />
        <Button type="primary" onClick={() => send()}>发送</Button>
      </Space.Compact>
      <Space wrap size={4} style={{ marginTop: 8 }}>
        {(ask?.examples || []).map((ex) => (
          <Button key={ex} size="small" type="dashed" onClick={() => send(ex)}>{ex}</Button>
        ))}
      </Space>
      {hit !== null && (
        <div style={{ marginTop: 6 }}>
          {hit ? (
            <Tag color="blue">命中规则：{hit}</Tag>
          ) : (
            <Text type="secondary" style={{ fontSize: 11 }}>未命中案例 —— 试试下方示例句</Text>
          )}
        </div>
      )}
    </div>
  )
}
