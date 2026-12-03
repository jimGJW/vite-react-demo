/**
 * MsiqDemo · Microsoft IQ 接入演示页（前后端分离）
 * 路由：/msiq
 * 内容模块：引入 / 使用技术 / 文档 / 知识点 / 官网详解 / 注意点·常见问题 / 部署方式
 * 前端只通过 /api/msiq/* 接口与 Python mock 后端交互，不 import 任何后端代码。
 * 会话身份一律由后端下发；本地只做历史留存，不自造 threadId。
 */
import { useState, useRef, useEffect } from 'react'
import { Menu, Card, Divider, Avatar, Button, Typography, Tag, Tooltip, Popover, Space, Switch } from 'antd'
import { BookOutlined, CodeOutlined, FileTextOutlined, BulbOutlined, AlertOutlined, DeploymentUnitOutlined, RobotOutlined, DeleteOutlined, CopyOutlined, UpOutlined, DownOutlined, ReadOutlined, EyeOutlined, EyeInvisibleOutlined, ExportOutlined, PlusOutlined, SlidersOutlined } from '@ant-design/icons'
import { MODULE_ORDER, MODULE_LABELS, msiqCatalog, MSIQ_PROMPTS } from './content.js'
import { requestMsiqCatalog, requestMsiqSession, streamMsiqAnswer, reduceSseState } from './msiqClient.js'
import { loadSessions, saveSessions, upsertSession, removeSession, normalizeMessages } from './msiqHistory.js'
import { downloadBlob } from '@components/Utils/download.js'
import RichSections from '@components/FrameworkCompare/RichSections.jsx'
import { CopyButton } from '@/features/agent-ui/frontend/views/chat/CopyButton.jsx'
import { MessageText } from '@/features/agent-ui/frontend/views/chat/MessageText.jsx'
import './index.scss'

const { Title, Text } = Typography

const MODULE_ICONS = {
  intro: <BookOutlined />,
  tech: <CodeOutlined />,
  docs: <FileTextOutlined />,
  knowledge: <BulbOutlined />,
  official: <ReadOutlined />,
  faq: <AlertOutlined />,
  deploy: <DeploymentUnitOutlined />,
}

/** SSR 首屏也要有完整菜单：目录请求回来后再按后端顺序覆盖 */
const LOCAL_MODULES = MODULE_ORDER.map((key) => ({ key, label: MODULE_LABELS[key] }))

/* ---------- 页面标题区 ---------- */
function PageHeader({ catalog }) {
  const sourceLabel = catalog.source === 'remote'
    ? (catalog.supplemented ? `后端目录已同步 · 本地补 ${catalog.supplemented} 项` : '后端目录已同步')
    : '目录来自本地兜底'
  return (
    <header className="miq-header">
      <div className="miq-header-inner">
        <div className="miq-header-badge">
          <Tag color="blue">企业上下文层 · 前后端分离</Tag>
          <Tag color={catalog.source === 'remote' ? 'success' : 'default'}>{sourceLabel}</Tag>
        </div>
        <Title level={2} style={{ margin: 0 }}>
          Microsoft IQ 接入演示
        </Title>
        <Text type="secondary" className="miq-header-desc">
          Microsoft IQ 把 Work / Fabric / Foundry / Web 四层企业上下文收敛成权限感知的统一智能层。本演示前端运行在 Vite（:5173），统一后端为 back-AI（:8100），Vite 代理将 /api/msiq/* 同域转发，前端只走 HTTP/SSE。
        </Text>
      </div>
    </header>
  )
}

/* ---------- 内容渲染器 ---------- */
function ContentBody({ moduleKey, modules }) {
  const mod = msiqCatalog[moduleKey]
  if (!mod) return <div className="miq-empty">暂无内容</div>
  if (!modules.some((m) => m.key === moduleKey)) {
    return <div className="miq-empty">当前后端目录没有这个模块：{MODULE_LABELS[moduleKey] || moduleKey}</div>
  }
  return (
    <Card className="miq-content-card">
      <RichSections sections={mod.sections} className="miq-markdown" />
    </Card>
  )
}

/* ---------- 对话区 ---------- */
function DebugPanel({
  session,
  backendError,
  initialMessages,
  onPersist,
  onNewSession,
}) {
  const [input, setInput] = useState('')
  const [log, setLog] = useState(() => normalizeMessages(initialMessages).map((m, i) => ({ ...m, id: i + 1 })))
  const [loading, setLoading] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [showProcess, setShowProcess] = useState(false)
  const [showExplanations, setShowExplanations] = useState(false)
  const [showSurface, setShowSurface] = useState(false)
  const [lastInput, setLastInput] = useState('')
  const logRef = useRef(null)
  const nextIdRef = useRef(log.length + 1)

  /* 滚动只在这里做：渲染期不读 ref.current，也不在 effect 里改 state */
  useEffect(() => {
    const node = logRef.current
    if (node && !collapsed) node.scrollTop = node.scrollHeight
  }, [log, collapsed])

  const ask = async (text) => {
    const question = String(text || '').trim()
    if (!question || loading) return
    const userId = nextIdRef.current++
    const agentId = nextIdRef.current++
    const userMsg = { id: userId, role: 'user', text: question }
    const agentMsg = { id: agentId, role: 'agent', text: '', steps: [], pending: true, error: null }
    const baseLog = [...log, userMsg, agentMsg]
    setLog(baseLog)
    setInput('')
    setLastInput(question)
    setLoading(true)

    const withAnswer = (patch) => baseLog.map((m) => (m.id === agentId ? { ...m, ...patch } : m))
    try {
      const final = await streamMsiqAnswer({
        input: question,
        session,
        onFrame: (frame) => {
          setLog((prev) => prev.map((m) => (m.id === agentId ? reduceSseState(m, frame) : m)))
        },
      })
      const nextLog = withAnswer({ pending: false, done: final.done, text: final.text, steps: final.steps, error: final.error })
      setLog(nextLog)
      onPersist(nextLog)
    } catch (err) {
      const nextLog = withAnswer({ pending: false, error: err?.message || '请求失败' })
      setLog(nextLog)
      onPersist(nextLog)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setLog([])
    setLastInput('')
    onPersist([])
  }

  const handleCopy = (text) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text)
  }

  const asMarkdown = () => [
    '# Microsoft IQ 对话记录',
    '',
    `会话：${session?.threadId || '未连接'}`,
    '',
    ...log
      .filter((m) => !m.pending && m.text)
      .map((m) => `## ${m.role === 'user' ? '你' : 'Microsoft IQ'}\n\n${m.text}`),
    '',
  ].join('\n')

  const handleCopyAll = () => {
    const text = asMarkdown()
    if (text.length > 40) handleCopy(text)
  }

  const handleExport = () => {
    const text = asMarkdown()
    if (text.length <= 40) return
    downloadBlob(new Blob([text], { type: 'text/markdown;charset=utf-8' }), `msiq-${session?.threadId?.slice(-8) || 'chat'}.md`)
  }

  const handleEnter = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ask(input)
    }
  }

  const extraTag = (
    <Tag color={loading ? 'warning' : session ? 'success' : 'error'}>
      {loading
        ? '请求中…'
        : session
          ? (showSurface ? `已连接 · ${session.threadId}` : '已连接')
          : '后端未连接'}
    </Tag>
  )

  return (
    <Card
      className="miq-debug-card"
      title="Ask Microsoft IQ"
      extra={
        <div className="miq-debug-extra">
          {extraTag}
          <Tooltip title={showProcess ? '隐藏处理过程' : '显示处理过程'}>
            <Button
              size="small"
              icon={showProcess ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              onClick={() => setShowProcess((v) => !v)}
            />
          </Tooltip>
          <Popover
            content={(
              <div className="chat-display-options">
                <Space direction="vertical" size={10}>
                  <Space size={8}>
                    <Switch size="small" checked={showProcess} onChange={setShowProcess} aria-label="显示处理过程" />
                    <Text>{'处理过程'}</Text>
                  </Space>
                  <Space size={8}>
                    <Switch size="small" checked={showExplanations} onChange={setShowExplanations} aria-label="显示技术解释" />
                    <Text>{'技术解释'}</Text>
                  </Space>
                  <Space size={8}>
                    <Switch size="small" checked={showSurface} onChange={setShowSurface} aria-label="显示 surface 标识" />
                    <Text>{'surface 标识'}</Text>
                  </Space>
                </Space>
              </div>
            )}
            title={'显示选项'}
            trigger="click"
            placement="bottomRight"
          >
            <Tooltip title={'显示选项'}>
              <Button size="small" icon={<SlidersOutlined />} aria-label={'显示选项'} />
            </Tooltip>
          </Popover>
          <Tooltip title="新建会话">
            <Button size="small" icon={<PlusOutlined />} onClick={onNewSession} />
          </Tooltip>
        </div>
      }
      variant="outlined"
    >
      <Text type="secondary" className="miq-debug-tip">
        {session
          ? `已连接后端${showSurface ? ` · ${session.threadId}` : ''}${showExplanations ? '，会话标识由后端下发、提问时原样带回；右上角开关可查看过程与标识' : ''}。`
          : `后端未连接：${backendError || '正在申请会话'}${showExplanations ? '。请先启动 back-AI（uvicorn main:app --port 8100），再点右上角新建会话' : ''}。`}
      </Text>

      {/* 输入行：输入框 + 发送按钮并排，不重叠 */}
      <div className="miq-debug-input-row">
        <textarea
          className="miq-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleEnter}
          placeholder="输入一段话，按 Enter 发送给 Microsoft IQ 后端……"
          rows={2}
          style={{ fontSize: 13, resize: 'vertical' }}
        />
        <div className="miq-debug-actions">
          <Button type="primary" disabled={loading || !input.trim()} onClick={() => ask(input)}>
            {loading ? '请求中…' : '发送'}
          </Button>
        </div>
      </div>

      {/* 操作行：导出 / 复制 / 清空 / 展开收起 */}
      <div className="miq-debug-ops">
        <span className="miq-debug-ops-label">对话记录</span>
        <div className="miq-debug-ops-right">
          {log.some((item) => item.text) && (
            <Tooltip title="导出 Markdown">
              <Button size="small" icon={<ExportOutlined />} onClick={handleExport} />
            </Tooltip>
          )}
          {log.some((item) => item.text) && (
            <Tooltip title="复制全部回答">
              <Button size="small" icon={<CopyOutlined />} onClick={handleCopyAll} />
            </Tooltip>
          )}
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

      {/* 对话日志：正文是结果，过程由开关控制，失败可重试 */}
      <div className={`miq-log ${collapsed ? 'miq-log-collapsed' : ''}`} ref={logRef}>
        {log.length === 0 ? (
          <div className="miq-log-empty">
            <div className="miq-suggest-title">试试这样问</div>
            <div className="miq-suggest-grid">
              {MSIQ_PROMPTS.map((prompt) => (
                <button key={prompt} className="miq-suggest" onClick={() => ask(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
            <div className="miq-suggest-note">也可以直接输入，按 Enter 发送</div>
          </div>
        ) : (
          log.map((item) => (
            <div key={item.id} className={`miq-log-item miq-log-${item.role}`}>
              <span className="miq-log-avatar">
                {item.role === 'user' ? '你' : 'MSIQ'}
              </span>
              <div className="miq-log-bubble-wrap">
                {showProcess && item.steps?.length > 0 && (
                  <div className="miq-log-steps">
                    {item.steps.map((step, i) => (
                      <div key={i} className="miq-log-step">
                        <Tag color="default">{step.type}</Tag>
                        <span>{step.text}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="miq-log-bubble">
                  {item.text ? <MessageText text={item.text} /> : (item.pending ? '正在回答…' : null)}
                  {item.pending && <span className="miq-typing">···</span>}
                  {!item.pending && item.text && (
                    <CopyButton
                      text={item.text}
                      label={item.role === 'user' ? '复制提问' : '复制回答'}
                    />
                  )}
                </div>
                {item.error && (
                  <div className="miq-log-error">
                    <span>{item.error}</span>
                    <Button size="small" onClick={() => ask(lastInput)}>重试</Button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}

export default function MsiqDemo() {
  const [activeKey, setActiveKey] = useState(MODULE_ORDER[0])
  const [catalog, setCatalog] = useState({ modules: LOCAL_MODULES, source: 'local', supplemented: 0 })
  /* 历史恢复走 useState initializer：在 effect 里同步 setState 会触发级联渲染。
     SSR 无 localStorage，loadSessions 返回空，首屏稳定。 */
  const [sessions, setSessions] = useState(() => loadSessions())
  const [activeThreadId, setActiveThreadId] = useState(() => loadSessions()[0]?.threadId || '')
  const [session, setSession] = useState(() => {
    const latest = loadSessions()[0]
    return latest ? { threadId: latest.threadId, surfaceId: latest.surfaceId || '' } : null
  })
  const needSession = useRef(!session)
  const [backendError, setBackendError] = useState('')

  useEffect(() => {
    let alive = true
    requestMsiqCatalog().then((result) => {
      if (alive) setCatalog(result)
    })

    /* 没有可续的历史才新申请。id 一律来自后端；异步回调里 setState 是合规的 */
    if (needSession.current) {
      requestMsiqSession()
        .then((next) => {
          if (!alive) return
          setSession(next)
          setActiveThreadId(next.threadId)
          setSessions((prev) => {
            const updated = upsertSession(prev, next, [])
            saveSessions(updated)
            return updated
          })
        })
        .catch((err) => {
          if (alive) setBackendError(err?.message || '会话申请失败')
        })
    }
    return () => {
      alive = false
    }
  }, [])

  const persistMessages = (messages) => {
    if (!session?.threadId) return
    setSessions((prev) => {
      const updated = upsertSession(prev, session, messages)
      saveSessions(updated)
      return updated
    })
  }

  const handleNewSession = async () => {
    try {
      const next = await requestMsiqSession()
      setSession(next)
      setActiveThreadId(next.threadId)
      setBackendError('')
      setSessions((prev) => {
        const updated = upsertSession(prev, next, [])
        saveSessions(updated)
        return updated
      })
    } catch (err) {
      setBackendError(err?.message || '会话申请失败')
    }
  }

  const handleSwitch = (item) => {
    setActiveThreadId(item.threadId)
    setSession({ threadId: item.threadId, surfaceId: item.surfaceId || '' })
    setBackendError('')
  }

  const handleRemove = (threadId) => {
    const updated = removeSession(sessions, threadId)
    setSessions(updated)
    saveSessions(updated)
    if (threadId === activeThreadId) {
      setActiveThreadId('')
      setSession(null)
      if (updated.length) {
        handleSwitch(updated[0])
      } else {
        handleNewSession()
      }
    }
  }

  /** 历史会话标题就是当时的提问，允许一键复制 */
  const handleCopyTitle = (title) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(title)
  }

  const activeSession = sessions.find((s) => s.threadId === activeThreadId)

  return (
    <div className="miq-page">
      {/* 左侧导航 */}
      <aside className="miq-sider">
        <div className="miq-sider-brand">
          <Avatar shape="square" icon={<RobotOutlined />} className="miq-brand-avatar" />
          <span className="miq-brand-name">Microsoft IQ</span>
        </div>
        <Divider className="miq-divider" />
        <Menu
          mode="inline"
          selectedKeys={[activeKey]}
          onClick={({ key }) => setActiveKey(key)}
          items={catalog.modules.map((m) => ({
            key: m.key,
            label: m.label,
            icon: MODULE_ICONS[m.key] || <CodeOutlined />,
          }))}
        />
        <div className="miq-sessions">
          <div className="miq-sessions-head">
            <span>历史会话</span>
            <Button type="link" size="small" onClick={handleNewSession}>新建</Button>
          </div>
          {sessions.length === 0 ? (
            <div className="miq-sessions-empty">暂无历史会话</div>
          ) : (
            sessions.map((item) => (
              <div
                key={item.threadId}
                className={`miq-session-item ${item.threadId === activeThreadId ? 'miq-session-item--active' : ''}`}
              >
                <button className="miq-session-open" onClick={() => handleSwitch(item)} title={item.threadId}>
                  {item.title}
                </button>
                <button className="miq-session-copy" onClick={() => handleCopyTitle(item.title)} title="复制这段提问" aria-label="复制这段提问">
                  <CopyOutlined />
                </button>
                <button className="miq-session-remove" onClick={() => handleRemove(item.threadId)} title="删除这段会话">
                  <DeleteOutlined />
                </button>
              </div>
            ))
          )}
        </div>
        <div className="miq-sider-footer">
          <Text type="secondary" className="miq-sider-version">
            v0.1.0 · {session ? '后端已连接' : '等待后端'}
          </Text>
        </div>
      </aside>

      {/* 右侧内容 */}
      <main className="miq-content">
        <PageHeader catalog={catalog} />
        <ContentBody moduleKey={activeKey} modules={catalog.modules} />
        <DebugPanel
          key={activeThreadId || 'new'}
          session={session}
          backendError={backendError}
          initialMessages={activeSession?.messages || []}
          onPersist={persistMessages}
          onNewSession={handleNewSession}
        />
      </main>
    </div>
  )
}
