/**
 * BackendToolsButton.jsx · 后端 AI 工具清单（页面内「开发者选项」）
 * ===============================================================
 * 为什么要有这个入口：
 *   后端的工具是插件式注册的（kit 声明式 + solo 单体，共几十个），
 *   但页面上只演示了其中一小部分。用户/开发者想知道「这个后端到底会什么」，
 *   不该去翻代码或看日志 —— 点一下按钮就能看到完整清单、每个工具的示例问法，并且能直接试跑。
 *
 * 数据从后端实时拉（GET /api/tools），前端不维护第二份工具名单：
 *   名单一旦写死，后端加了工具页面就过期，等于骗人；示例问法同理，由后端随工具一起给。
 *
 * 交互（只有一个弹框）：
 *   按钮 → 弹框：汇总 → 分组筛选 + 搜索 → 表格（每行带示例 + 「试一下」）→ 试跑结果显示在弹框顶部。
 */
import { useCallback, useMemo, useState } from 'react'
import {
  Alert, Button, Input, Modal, Segmented, Space, Table, Tag, Typography, message,
} from 'antd'
import { ApiOutlined, ReloadOutlined } from '@ant-design/icons'
import { fetchTools } from '@/features/agent-ui/frontend/client/toolsClient.js'

const { Text, Paragraph } = Typography

const RUN_ENDPOINT = '/api/back-ai/agent/run'

/**
 * 用工具的示例问法跑一轮真实对话，拿回后端的文字结果。
 * 这就是「demo」：不是静态截图，而是真调一次 POST /agent/run。
 *
 * @param {string} input 示例问法
 * @returns {Promise<{ok: boolean, text: string[], matched?: string, error?: string}>} 结果
 */
async function runDemo(input) {
  try {
    const res = await fetch(RUN_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input, scope: 'general', output: 'turn', threadId: '', runId: '', surfaceId: '',
      }),
    })
    if (!res.ok) return { ok: false, text: [], error: `HTTP ${res.status}` }
    const data = await res.json()
    const answer = data?.answer || {}
    const text = Array.isArray(answer.text)
      ? answer.text
      : (answer.text ? [String(answer.text)] : (answer.title ? [answer.title] : []))
    if (text.length === 0) return { ok: false, text: [], error: '这次没有拿到文本结果' }
    return { ok: true, text, matched: answer.intent?.zh || answer.intent?.id || '' }
  } catch (err) {
    return { ok: false, text: [], error: err?.message || '网络异常' }
  }
}

/** 成功率 → 颜色（DevOps 视角一眼看出哪个工具不可靠） */
function rateColor(rate) {
  if (rate == null) return 'default'
  if (rate >= 90) return 'success'
  if (rate >= 60) return 'warning'
  return 'error'
}

export default function BackendToolsButton({ variant = 'default' }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [group, setGroup] = useState('全部')
  /* 试跑状态：{ id, zh, input, loading, text: string[], matched, error } */
  const [demo, setDemo] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    const res = await fetchTools()
    if (res.ok) setData(res.data)
    else setError(res.error)
    setLoading(false)
  }, [])

  /* 第一次打开才拉，避免每个页面加载都多一次请求 */
  const openModal = () => {
    setOpen(true)
    if (!data && !loading) load()
  }

  /** 点「试一下」：真跑一轮，结果留在弹框顶部（不再套第二个弹框） */
  const tryTool = async (row) => {
    const input = row.demo || row.zh
    setDemo({ id: row.id, zh: row.zh, input, loading: true, text: [], matched: '', error: '' })
    const res = await runDemo(input)
    setDemo({ id: row.id, zh: row.zh, input, loading: false, text: res.text, matched: res.matched, error: res.error || '' })
  }

  const groups = useMemo(() => {
    const list = [{ label: `全部 ${data?.total ?? 0}`, value: '全部' }]
    for (const g of data?.groups || []) list.push({ label: `${g.name} ${g.count}`, value: g.name })
    return list
  }, [data])

  const rows = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return (data?.tools || []).filter((tool) => {
      if (group !== '全部' && tool.group !== group) return false
      if (!kw) return true
      return [tool.id, tool.name, tool.zh, tool.desc, tool.demo, ...(tool.patterns || [])]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(kw))
    })
  }, [data, group, keyword])

  const columns = [
    {
      title: '工具',
      dataIndex: 'zh',
      width: 170,
      render: (_, row) => (
        <Space direction="vertical" size={0}>
          <Text strong>{row.zh || row.name || row.id}</Text>
          <Text type="secondary" code style={{ fontSize: 11 }}>{row.id}</Text>
        </Space>
      ),
    },
    {
      title: '类型',
      dataIndex: 'online',
      width: 92,
      filters: [
        { text: '联网', value: true },
        { text: '本地', value: false },
      ],
      onFilter: (value, row) => row.online === value,
      render: (online, row) => (
        <Space size={4} wrap>
          <Tag color={online ? 'blue' : 'default'}>{online ? '联网' : '本地'}</Tag>
          {row.source === 'kit' ? <Tag color="purple">kit</Tag> : null}
        </Space>
      ),
    },
    {
      title: '示例（可直接跑）',
      dataIndex: 'demo',
      render: (_, row) => (
        <Space size={6} align="start" wrap>
          <Text style={{ fontSize: 12 }}>{row.demo || row.zh}</Text>
          <Button
            size="small"
            type="link"
            loading={demo?.id === row.id && demo.loading}
            onClick={() => tryTool(row)}
          >
            试一下
          </Button>
        </Space>
      ),
    },
    {
      title: '近 30 天',
      dataIndex: 'calls',
      width: 96,
      sorter: (a, b) => (a.calls || 0) - (b.calls || 0),
      render: (calls) => (calls ? <Text>{calls} 次</Text> : <Text type="secondary">—</Text>),
    },
    {
      title: '成功率',
      dataIndex: 'successRate',
      width: 84,
      render: (rate) => (rate == null
        ? <Text type="secondary">—</Text>
        : <Tag color={rateColor(rate)}>{rate}%</Tag>),
    },
  ]

  return (
    <>
      {variant === 'icon' ? (
        <Button
          size="small"
          type="text"
          icon={<ApiOutlined />}
          aria-label="AI 工具清单"
          onClick={openModal}
        />
      ) : (
        <Button size="small" icon={<ApiOutlined />} onClick={openModal}>
          AI 工具清单
        </Button>
      )}
      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        width={880}
        /* 弹框可能从页面右上角的操作区打开，层级抬高压过气泡/Popover */
        zIndex={1200}
        title={(
          <Space size={8}>
            <ApiOutlined />
            <span>后端 AI 工具清单</span>
            <Tag color="geekblue">开发者选项</Tag>
          </Space>
        )}
        footer={(
          <Space>
            <Button onClick={() => { load(); message.info('已重新拉取后端工具清单') }} loading={loading} icon={<ReloadOutlined />}>
              刷新
            </Button>
            <Button type="primary" onClick={() => setOpen(false)}>关闭</Button>
          </Space>
        )}
      >
        <Paragraph type="secondary" style={{ marginBottom: 12 }}>
          清单来自后端工具注册表（GET /api/tools），示例问法随工具一起下发；点「试一下」会真跑一轮
          POST /api/agent/run，结果显示在下方。
        </Paragraph>

        {error ? (
          <Alert
            type="warning"
            showIcon
            style={{ marginBottom: 12 }}
            message="没能连上后端工具注册表"
            description={`${error}。请确认 back-AI 已启动（127.0.0.1:8100）。`}
          />
        ) : null}

        {demo ? (
          <Alert
            type={demo.error ? 'warning' : 'success'}
            showIcon
            closable
            onClose={() => setDemo(null)}
            style={{ marginBottom: 12 }}
            message={`试跑「${demo.zh}」：${demo.input}${demo.matched ? `（命中：${demo.matched}）` : ''}`}
            description={demo.loading ? '正在调用后端…' : (
              demo.error || (
                <Space direction="vertical" size={2}>
                  {demo.text.map((line, i) => <Text key={`${demo.id}_${i}`}>{line}</Text>)}
                </Space>
              )
            )}
          />
        ) : null}

        <Space wrap size={8} style={{ marginBottom: 12 }}>
          <Tag color="blue">共 {data?.total ?? 0} 个工具</Tag>
          <Tag color="cyan">联网 {data?.online ?? 0} 个</Tag>
          <Segmented size="small" options={groups} value={group} onChange={setGroup} />
          <Input.Search
            allowClear
            size="small"
            placeholder="搜工具 / 关键词，如 天气、汇率"
            style={{ width: 240 }}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Space>

        <Table
          size="small"
          rowKey="id"
          loading={loading}
          dataSource={rows}
          columns={columns}
          pagination={{ pageSize: 10, size: 'small', showSizeChanger: false }}
          scroll={{ y: 360 }}
          locale={{ emptyText: loading ? '加载中…' : '没有匹配的工具' }}
        />
      </Modal>
    </>
  )
}
