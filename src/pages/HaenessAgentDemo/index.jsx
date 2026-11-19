/**
 * HaenessAgentDemo · HaenessAgent 接入演示页（前后端分离）
 * 路由：/haeness-agent
 * 内容模块：引入 / 使用技术 / 文档 / 知识点 / 注意点·常见问题 / 部署方式
 * 前端只通过 /api/haeness-agent/* 接口与 Python 后端交互，不 import 任何后端代码
 */
import { useState, useMemo, useRef } from 'react'
import { Menu, Card, Divider, Avatar, Button, Space, Typography, Tag, Skeleton, Tooltip } from 'antd'
import { BookOutlined, CodeOutlined, FileTextOutlined, BulbOutlined, AlertOutlined, DeploymentUnitOutlined, RobotOutlined, DeleteOutlined, CopyOutlined, UpOutlined, DownOutlined } from '@ant-design/icons'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { MODULE_ORDER, MODULE_LABELS, haenessAgentCatalog } from './content.js'
import './index.scss'

const { Title, Text, Paragraph } = Typography

const MODULE_ICONS = {
  intro: <BookOutlined />,
  tech: <CodeOutlined />,
  docs: <FileTextOutlined />,
  knowledge: <BulbOutlined />,
  faq: <AlertOutlined />,
  deploy: <DeploymentUnitOutlined />,
}

/* ---------- 极简内容客户端 ---------- */
const API_BASE = '/api/haeness-agent'

async function fetchCatalog() {
  try {
    const res = await fetch(`${API_BASE}/catalog`, { credentials: 'include' })
    if (res.ok) return await res.json()
  } catch (e) {
    /* mock 兜底：后端未启动时直接用本地 content.js */
  }
  return { modules: MODULE_ORDER.map((k) => ({ key: k, label: MODULE_LABELS[k] })) }
}

async function askHaenessAgent(input) {
  try {
    const res = await fetch(`${API_BASE}/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ input, scope: 'haeness-agent' }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let text = ''
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      text += decoder.decode(value, { stream: true })
    }
    text += decoder.decode()
    return text
  } catch (e) {
    return `(后端未启动，模拟返回) HaenessAgent 收到你的输入：「${input}」。\n\n接入方式：启动 haeness-agent-backend（uvicorn main:app），前端走 /api/haeness-agent/run SSE 接口即可。`
  }
}

/* ---------- 页面标题区 ---------- */
function PageHeader() {
  return (
    <header className="haad-header">
      <div className="haad-header-inner">
        <div className="haad-header-badge">
          <Tag color="purple">轻量多智能体</Tag>
        </div>
        <Title level={2} style={{ margin: 0 }}>
          HaenessAgent 接入演示
        </Title>
        <Text type="secondary" className="haad-header-desc">
          前端运行在 Vite（:5173），后端 HaenessAgent 服务另起 Python 进程（如 :8001），两边仅通过 HTTP/SSE 接口通信。
        </Text>
      </div>
    </header>
  )
}

/* ---------- 内容渲染器 ---------- */
function ContentBody({ moduleKey, loading }) {
  const mod = haenessAgentCatalog[moduleKey]
  if (!mod) return <div className="haad-empty">暂无内容</div>

  if (loading) {
    return (
      <Card className="haad-content-card" style={{ minHeight: '500px' }}>
        <Skeleton active paragraph={{ rows: 12 }} title={false} avatar={false} />
      </Card>
    )
  }

  const md = mod.sections
    .map((s) => {
      const head = `## ${s.title}\n\n`
      if (s.type === 'code') {
        return `${head}\`\`\`\n${s.content}\n\`\`\`\n\n`
      }
      if (s.type === 'table') {
        // 显式指定列顺序，避免不同行字段顺序不一致导致列错位
        const keys = s.columnOrder || Object.keys(s.content[0] || {})
        const header = `| ${keys.join(' | ')} |\n| ${'--- | '.repeat(keys.length)} |\n`
        const rows = s.content.map((r) => `| ${keys.map((k) => r[k] || '').join(' | ')} |`).join('\n')
        return `${head}${header}${rows}\n\n`
      }
      if (s.type === 'list') {
        return `${head}${s.content.map((i) => `- ${i}`).join('\n')}\n\n`
      }
      return `${head}${s.content}\n\n`
    })
    .join('')

  return (
    <Card className="haad-content-card">
      <div className="haad-markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>
      </div>
    </Card>
  )
}

/* ---------- 底部后端对接调试区 ---------- */
function DebugPanel() {
  const [input, setInput] = useState('')
  const [log, setLog] = useState([])
  const [loading, setLoading] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const logRef = useRef(null)

  const handleAsk = async () => {
    if (!input.trim()) return
    setLoading(true)
    const userMsg = { role: 'user', text: input }
    setLog([...log, userMsg])
    const reply = await askHaenessAgent(input)
    setLog([...log, userMsg, { role: 'agent', text: reply }])
    setInput('')
    setLoading(false)
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }

  const handleClear = () => {
    setLog([])
  }

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
  }

  const handleEnter = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAsk()
    }
  }

  const extraTag = <Tag color={loading ? 'warning' : 'purple'}>
    {loading ? '请求中…' : '前后端分离'}
  </Tag>

  return (
    <Card className="haad-debug-card" title="后端对接调试区" extra={extraTag} bordered>
      <Text type="secondary" className="haad-debug-tip">
        前端只发 POST /api/haeness-agent/run，后端由 Python HaenessAgent 服务实现；未启动后端时走模拟返回。
      </Text>

      {/* 输入行：输入框 flex:1 + 发送按钮固定宽度，并排不重叠 */}
      <div className="haad-debug-input-row">
        <textarea
          className="haad-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleEnter}
          placeholder="输入一段话，按 Enter 发送给 HaenessAgent 后端……"
          rows={2}
          style={{ fontSize: 13, resize: 'vertical' }}
        />
        <div className="haad-debug-actions">
          <Button type="primary" disabled={loading} onClick={handleAsk}>
            {loading ? '请求中…' : '发送'}
          </Button>
        </div>
      </div>

      {/* 操作行：清空 / 展开收起 */}
      <div className="haad-debug-ops">
        <span className="haad-debug-ops-label">对话记录</span>
        <div className="haad-debug-ops-right">
          {log.length > 0 && (
            <Tooltip title="清空对话">
              <Button size="small" icon={<DeleteOutlined />} onClick={handleClear} />
            </Tooltip>
          )}
          <Tooltip title={collapsed ? '展开' : '收起'}>
            <Button size="small" icon={collapsed ? <DownOutlined /> : <UpOutlined />} onClick={() => setCollapsed(!collapsed)} />
          </Tooltip>
        </div>
      </div>

      {/* 对话日志 */}
      <div className={`haad-log ${collapsed ? 'haad-log-collapsed' : ''}`} ref={logRef}>
        {log.length === 0 ? (
          <div className="haad-log-empty">暂无对话记录，发送一条消息开始对话</div>
        ) : (
          log.map((item, i) => (
            <div key={i} className={`haad-log-item haad-log-${item.role}`}>
              <span className="haad-log-avatar">
                {item.role === 'user' ? '你' : 'HaenessAgent'}
              </span>
              <div className="haad-log-bubble-wrap">
                <span className="haad-log-bubble">{item.text}</span>
                {item.role === 'agent' && (
                  <Tooltip title="复制回答">
                    <button className="haad-log-copy-btn" onClick={() => handleCopy(item.text)}>
                      <CopyOutlined />
                    </button>
                  </Tooltip>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}

export default function HaenessAgentDemo() {
  const [activeKey, setActiveKey] = useState(MODULE_ORDER[0])
  const [catalog, setCatalog] = useState(null)
  const [contentLoading, setContentLoading] = useState(false)

  const catalogModules = useMemo(() => {
    if (!catalog?.modules) return MODULE_ORDER.map((k) => ({ key: k, label: MODULE_LABELS[k] }))
    return catalog.modules
  }, [catalog])

  const handleMenuClick = ({ key }) => {
    setContentLoading(true)
    setActiveKey(key)
    setTimeout(() => setContentLoading(false), 300)
  }

  return (
    <div className="haad-page">
      {/* 左侧导航 */}
      <aside className="haad-sider">
        <div className="haad-sider-brand">
          <Avatar shape="square" icon={<RobotOutlined />} className="haad-brand-avatar" />
          <span className="haad-brand-name">HaenessAgent</span>
        </div>
        <Divider className="haad-divider" />
        <Menu
          mode="inline"
          selectedKeys={[activeKey]}
          onClick={handleMenuClick}
          items={catalogModules.map((m) => ({
            key: m.key,
            label: m.label,
            icon: MODULE_ICONS[m.key] || <CodeOutlined />,
          }))}
        />
        <div className="haad-sider-footer">
          <Text type="secondary" className="haad-sider-version">
            v0.1.0 · Mock 模式
          </Text>
        </div>
      </aside>

      {/* 右侧内容 */}
      <main className="haad-content">
        <PageHeader />
        <ContentBody moduleKey={activeKey} loading={contentLoading} />
        <DebugPanel />
      </main>
    </div>
  )
}
