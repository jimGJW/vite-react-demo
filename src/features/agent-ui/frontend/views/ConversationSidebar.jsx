/**
 * frontend/views/ConversationSidebar.jsx · 会话侧栏（历史会话列表）
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天应用左边那条竖栏：顶部标题与「新建对话」按钮，中间搜索框，
 * 下面是按时间分组的会话列表（今天 / 昨天 / 更早）。
 * 每条可以切换、重命名、删除、回看完整记录。
 *
 * 【为什么单独抽出来】
 * AG-UI 页与 A2UI 页的侧栏长得一模一样，只有数据来源不同（scope）。
 * 写两遍必然走样（改了一个忘了另一个），所以抽一份共用。
 *
 * 【时间从哪来】
 * 分组键 bucket 与时间标签 timeLabel 由**服务端**算好下发（见 backend/agent/session.js
 * 的 describeSessionTime）：「今天」的边界由服务端时区决定，前端不必也不该自己算。
 * 前端只按 bucket 归堆、把 timeLabel 显示出来。
 *
 * 【边界】
 * 本文件属于 frontend/views —— 只渲染，不发请求、不 import client/hooks。
 * 数据由页面用 useConversations 拿到后传进来；动作通过回调往上抛。
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Empty, Input, Popconfirm, Space, Tag, Tooltip, Typography } from 'antd'
import {
  DeleteOutlined, EditOutlined, HistoryOutlined, MessageOutlined, PlusOutlined, SearchOutlined,
} from '@ant-design/icons'
import './agent-ui.scss'

const { Text } = Typography

/** 分组展示顺序：服务端给的 bucket 按这个顺序排 */
const BUCKET_ORDER = ['today', 'yesterday', 'earlier']

/** 分组标题文案 */
const BUCKET_LABEL = {
  today: '今天',
  yesterday: '昨天',
  earlier: '更早',
}

/**
 * 会话侧栏。
 *
 * @param {object} props
 * @param {Array<object>} props.sessions 会话摘要数组
 * @param {string} [props.activeId] 当前会话 id
 * @param {boolean} [props.loading] 列表是否在加载
 * @param {Function} props.onSelect 选中某段会话 (threadId) => void
 * @param {Function} props.onCreate 新建对话 () => void
 * @param {Function} [props.onRename] 重命名 (threadId, title) => void
 * @param {Function} [props.onRemove] 删除 (threadId) => void
 * @param {Function} [props.onOpenHistory] 查看某段会话的完整记录 (threadId) => void
 * @returns {JSX.Element} 侧栏
 */
export function ConversationSidebar({
  sessions = [],
  activeId = null,
  loading = false,
  onSelect,
  onCreate,
  onRename,
  onRemove,
  onOpenHistory,
}) {
  /* 正在重命名的那一条（threadId）与它的输入值 */
  const [editingId, setEditingId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')
  /* 搜索关键词：本地过滤，不回服务端（真项目里会话量大时会改成服务端检索） */
  const [keyword, setKeyword] = useState('')
  /* 搜索框 DOM：Cmd/Ctrl+K 时聚焦它 */
  const searchRef = useRef(null)

  /* 快捷键：Cmd/Ctrl+K 聚焦搜索（真实产品的会话栏都有这个） */
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /** 进入重命名态：把当前标题填进输入框 */
  const startEdit = (item) => {
    setEditingId(item.threadId)
    setEditingTitle(item.title || '')
  }

  /** 提交重命名（空标题直接放弃，不发请求） */
  const submitEdit = () => {
    const title = editingTitle.trim()
    setEditingId(null)
    setEditingTitle('')
    if (!title || !onRename) return
    onRename(editingId, title)
  }

  /* 过滤 + 分组：一次算好，渲染时只做查表 */
  const groups = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    const hit = kw
      ? sessions.filter((item) => {
        const hay = `${item.title || ''} ${item.preview || ''}`.toLowerCase()
        return hay.includes(kw)
      })
      : sessions
    const buckets = new Map()
    for (const item of hit) {
      const key = BUCKET_ORDER.includes(item.bucket) ? item.bucket : 'earlier'
      if (!buckets.has(key)) buckets.set(key, [])
      buckets.get(key).push(item)
    }
    return BUCKET_ORDER
      .filter((key) => buckets.has(key))
      .map((key) => ({ key, label: BUCKET_LABEL[key], items: buckets.get(key) }))
  }, [sessions, keyword])

  const total = sessions.length

  return (
    <aside className="agent-conv">
      <div className="agent-conv__head">
        <div className="agent-conv__brand">
          <span className="agent-conv__brandname">{'历史对话'}</span>
          {/* 计数为 0 时不显示：空列表写个「0」是噪音 */}
          {total > 0 ? <span className="agent-conv__count">{`${total}`}</span> : null}
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={onCreate}
          block
          size="small"
        >
          新建对话
        </Button>
        <Input
          ref={searchRef}
          className="agent-conv__search"
          size="small"
          allowClear
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={'搜索会话（⌘K）'}
          prefix={<SearchOutlined className="agent-conv__searchicon" />}
          aria-label={'搜索会话'}
        />
      </div>

      <div className="agent-conv__list">
        {loading && sessions.length === 0 ? (
          <Text type="secondary" className="agent-conv__hint">{'加载中…'}</Text>
        ) : null}

        {!loading && sessions.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary" className="agent-conv__hint">{'还没有历史会话'}</Text>}
          />
        ) : null}

        {!loading && sessions.length > 0 && groups.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary" className="agent-conv__hint">{'没有匹配的会话'}</Text>}
          />
        ) : null}

        {groups.map((group) => (
          <div key={group.key} className="agent-conv__group">
            <div className="agent-conv__grouplabel">{group.label}</div>
            {group.items.map((item) => {
              const active = item.threadId === activeId
              const editing = editingId === item.threadId
              return (
                <div
                  key={item.threadId}
                  className={`agent-conv__item${active ? ' is-active' : ''}`}
                >
                  {editing ? (
                    <Input
                      size="small"
                      value={editingTitle}
                      autoFocus
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onPressEnter={submitEdit}
                      onBlur={submitEdit}
                      placeholder={'会话标题'}
                    />
                  ) : (
                    <>
                      <button
                        type="button"
                        className="agent-conv__pick"
                        onClick={() => onSelect?.(item.threadId)}
                        title={item.preview || item.title}
                      >
                        <span className="agent-conv__title">
                          <MessageOutlined className="agent-conv__icon" />
                          {item.title || '新对话'}
                        </span>
                        <span className="agent-conv__preview">
                          {item.preview || '（还没有提问）'}
                        </span>
                        <span className="agent-conv__stats">
                          {item.messageCount ? `${item.messageCount} 轮` : '空会话'}
                          {item.timeLabel ? ` · ${item.timeLabel}` : ''}
                        </span>
                      </button>

                      <Space size={0} className="agent-conv__ops">
                        {onOpenHistory ? (
                          <Tooltip title={'查看完整记录'}>
                            <Button
                              type="text"
                              size="small"
                              icon={<HistoryOutlined />}
                              onClick={() => onOpenHistory(item.threadId)}
                              aria-label={'查看完整记录'}
                            />
                          </Tooltip>
                        ) : null}
                        {onRename ? (
                          <Tooltip title={'重命名'}>
                            <Button
                              type="text"
                              size="small"
                              icon={<EditOutlined />}
                              onClick={() => startEdit(item)}
                              aria-label={'重命名会话'}
                            />
                          </Tooltip>
                        ) : null}
                        {onRemove ? (
                          <Popconfirm
                            title={'删除这段会话？'}
                            description={'删除后无法恢复'}
                            okText={'删除'}
                            cancelText={'取消'}
                            onConfirm={() => onRemove(item.threadId)}
                          >
                            <Button
                              type="text"
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                              aria-label={'删除会话'}
                            />
                          </Popconfirm>
                        ) : null}
                      </Space>
                    </>
                  )}

                  {active ? (
                    <Tag color="blue" className="agent-conv__badge">{'当前'}</Tag>
                  ) : null}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </aside>
  )
}

export default ConversationSidebar
