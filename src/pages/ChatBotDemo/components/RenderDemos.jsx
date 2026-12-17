/**
 * RenderDemos.jsx · 渲染类更新演示
 *   ① d4c48486c 表格粘连修复：输入/切换坏 Markdown，实时看 repairGluedTables 结果 + GFM 渲染
 *   ② 61ba3ca42 文本块 Markdown 渲染：同一段含表格的回答，纯文本 vs Markdown 管线对照
 * 纯函数来自 @lib/mobileOld/text.js，与单测同源；渲染用 react-markdown + remark-gfm。
 */
import { useMemo, useState } from 'react'
import { Button, Segmented, Space, Tag } from 'antd'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { repairGluedTables } from '@lib/mobileOld/text.js'
import { BeforeAfter, MiniLabel } from './common.jsx'

const REMARK_PLUGINS = [remarkGfm]

/** 四种坏形态 + 三组「不该动」样本，逐条可切 */
const TABLE_CASES = [
  {
    key: 'header',
    label: '表头粘上一句',
    raw:
      '维修费用确实有一笔大额记录，但金额不是8 万多，而是19.41 万元。| 设备名称 | 设备编号 |所属科室 |\n' +
      '|--- | --- | --- |\n' +
      '| 250324| 999202500021 | 器械设hhh |\n\n口径：本院区。',
  },
  {
    key: 'delim',
    label: '分隔行粘表头',
    raw:
      '保养工单按类型分布：\n\n' +
      '| 保养类型 |总量 | 已完成| 未完成 | 已取消 ||--- | --- | --- |--- | --- |\n' +
      '|巡检 | 172| 103 | 69| 99|',
  },
  {
    key: 'firstrow',
    label: '分隔行粘首行',
    raw:
      '最近三个月：| 类型| 工单总数| 已完成 | 未完成 |已取消 |\n' +
      '|---|---|---|---|---|| 维修工单 | 215| 6 | 198| 11 |\n' +
      '|保养工单 | 6,174 | 255| 5,919 | — |',
  },
  {
    key: 'double',
    label: '两行数据 || 粘连',
    raw:
      '| 对象| 内修（院内） | 外修| 外修合计 |\n' +
      '|--- | --- | --- |--- |\n' +
      '| 维修工单 | 215 | MVS 7 单（其他外修单 0单） | 7 || 保养工单 |6,174 |MVS 18单 | 18|',
  },
  {
    key: 'normal',
    label: '正常表格（不动）',
    raw: '结论：\n\n| a | b |\n|---|---|\n| 1 | 2 |',
  },
  {
    key: 'prose',
    label: '正文竖线（不动）',
    raw: '用 a | b 表示二选一，这里没有表格。',
  },
  {
    key: 'fence',
    label: '代码块（不动）',
    raw: '示例：\n```\nnot | a | table |\n|---|---|\n```',
  },
]

/** 表格粘连修复演示 */
export function TableRepairDemo() {
  const [caseKey, setCaseKey] = useState('header')
  const activeCase = useMemo(() => TABLE_CASES.find((c) => c.key === caseKey) || TABLE_CASES[0], [caseKey])
  const fixed = useMemo(() => repairGluedTables(activeCase.raw), [activeCase.raw])
  const unchanged = fixed === activeCase.raw

  return (
    <div className="mo-render">
      <Segmented
        size="small"
        options={TABLE_CASES.map((c) => ({ label: c.label, value: c.key }))}
        value={caseKey}
        onChange={setCaseKey}
      />
      <div className="mo-render__hint">
        <MiniLabel tone={unchanged ? 'muted' : 'success'}>
          {unchanged ? '本例无需修复（保持原样，避免误伤）' : '检测粘连 → 按分隔行列数确定性拆分'}
        </MiniLabel>
      </div>
      <BeforeAfter
        beforeLabel="模型原始输出"
        afterLabel="repairGluedTables 后"
        before={<pre className="mo-code">{activeCase.raw}</pre>}
        after={<pre className="mo-code mo-code--after">{fixed}</pre>}
      />
      <div className="mo-render__result">
        <MiniLabel>GFM 渲染结果</MiniLabel>
        <div className="mo-md">
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS}>{fixed}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}

const ANSWER_TEXT =
  '本月保养工单按类型分布如下：\n\n' +
  '| 保养类型 | 总量 | 已完成 | 未完成 |\n' +
  '|---|---|---|---|\n' +
  '| 巡检 | 172 | 103 | 69 |\n' +
  '| 保养 | 6,174 | 255 | 5,919 |\n\n' +
  '结论：**巡检**完成率偏低，建议复核排班。'

/** 文本块 Markdown 渲染对照 */
export function MarkdownBlockDemo() {
  const [mode, setMode] = useState('markdown')
  const isMarkdown = mode === 'markdown'
  return (
    <div className="mo-render">
      <Space align="center" wrap>
        <Segmented
          size="small"
          options={[
            { label: '纯文本（旧）', value: 'plain' },
            { label: 'Markdown 管线（新）', value: 'markdown' },
          ]}
          value={mode}
          onChange={setMode}
        />
        <Tag color={isMarkdown ? 'green' : 'red'}>{isMarkdown ? '表格成表' : '竖线原样露出'}</Tag>
      </Space>
      <div className="mo-render__hint">
        <MiniLabel tone="muted">同一段助手回答，两种渲染方式</MiniLabel>
      </div>
      <div className="mo-md mo-md--bubble">
        {isMarkdown ? (
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS}>{ANSWER_TEXT}</ReactMarkdown>
        ) : (
          <pre className="mo-code mo-code--plain">{ANSWER_TEXT}</pre>
        )}
      </div>
    </div>
  )
}

/** 可触发一次重放（演示"历史回复也能显示表格"） */
export function HistoryReplayDemo() {
  const [round, setRound] = useState(0)
  return (
    <div className="mo-inline">
      <Button size="small" onClick={() => setRound((n) => n + 1)}>重新进入历史回复</Button>
      <MiniLabel tone="muted">第 {round} 次载入：修复在渲染前执行，历史与实时回复一致</MiniLabel>
    </div>
  )
}
