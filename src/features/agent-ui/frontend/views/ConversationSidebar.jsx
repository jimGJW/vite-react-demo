/**
 * frontend/views/ConversationSidebar.jsx · 会话侧栏（历史会话列表）
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天应用左边那条竖栏：顶部标题与「新建对话」按钮，中间搜索框，
 * 下面是按时间分组的会话列表（今天 / 昨天 / 更早）。
 * 每条可以切换、重命名、删除、回看完整记录，还可以加星收藏、只看收藏。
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
 * 【收藏从哪来】
 * 收藏是本地偏好（localStorage，按 scope 隔离），由页面用 useConversations 读出来后
 * 以 props 传进来；本组件只画星标、抛切换回调，不自己读存储、不发请求。
 *
 * 【边界】
 * 本文件属于 frontend/views —— 只渲染，不发请求、不 import client/hooks。
 * 数据由页面用 useConversations 拿到后传进来；动作通过回调往上抛。
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Empty, Input, Popconfirm, Space, Tag, Tooltip, Typography } from 'antd'
import {
  DeleteOutlined, DownloadOutlined, EditOutlined, HistoryOutlined, MessageOutlined, PlusOutlined,
  PushpinFilled, PushpinOutlined, SearchOutlined, StarFilled, StarOutlined,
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
 * @param {string|null} [props.error] 加载失败原因（有值时显示错误态而不是「还没有历史会话」）
 * @param {Function} [props.onRetry] 重试加载（错误态里的「重新加载」按钮）
 * @param {Function} props.onSelect 选中某段会话 (threadId) => void
 * @param {Function} props.onCreate 新建对话 () => void
 * @param {Function} [props.onRename] 重命名 (threadId, title) => void
 * @param {Function} [props.onRemove] 删除 (threadId) => void
 * @param {Function} [props.onOpenHistory] 查看某段会话的完整记录 (threadId) => void
 * @param {Array<string>} [props.favorites=[]] 已收藏的 threadId 列表
 * @param {Function} [props.onToggleFavorite] 收藏 / 取消收藏 (threadId) => void
 * @param {Record<string, {pinned: boolean, tags: string[]}>} [props.meta={}] 会话元数据（置顶 / 标签）
 * @param {Function} [props.onTogglePin] 置顶切换 (threadId) => void
 * @param {Function} [props.onExport] 导出会话 Markdown (threadId) => void
 * @returns {JSX.Element} 侧栏
 */
export function ConversationSidebar({
  sessions = [],
  activeId = null,
  loading = false,
  error = null,
  onRetry,
  onSelect,
  onCreate,
  onRename,
  onRemove,
  onOpenHistory,
  favorites = [],
  onToggleFavorite,
  meta = {},
  onTogglePin,
  onExport,
}) {
  /* 正在重命名的那一条（threadId）与它的输入值 */
  const [editingId, setEditingId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')
  /* 搜索关键词：本地过滤，不回服务端（真项目里会话量大时会改成服务端检索） */
  const [keyword, setKeyword] = useState('')
  /* 只看收藏：和搜索是「且」关系，两个筛选可叠加 */
  const [favoriteOnly, setFavoriteOnly] = useState(false)
  /* 只看置顶：与收藏、搜索三者叠加 */
  const [pinnedOnly, setPinnedOnly] = useState(false)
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
    let hit = kw
      ? sessions.filter((item) => {
        const hay = `${item.title || ''} ${item.preview || ''}`.toLowerCase()
        return hay.includes(kw)
      })
      : sessions
    /* 收藏筛选：只留本地标了星的会话（星标 id 由页面从 useConversations 传进来） */
    if (favoriteOnly) hit = hit.filter((item) => favorites.includes(item.threadId))
    /* 置顶筛选：元数据里 pinned=true 的才留 */
    if (pinnedOnly) hit = hit.filter((item) => meta[item.threadId]?.pinned)
    /* 置顶优先：置顶项排到各自时间分组的最前；同一组内顺序不变。
       不跨组挪动，保留「今天 / 昨天 / 更早」的时间语义。 */
    const ordered = [...hit].sort((a, b) => {
      const ap = meta[a.threadId]?.pinned ? 1 : 0
      const bp = meta[b.threadId]?.pinned ? 1 : 0
      return bp - ap
    })
    const buckets = new Map()
    for (const item of ordered) {
      const key = BUCKET_ORDER.includes(item.bucket) ? item.bucket : 'earlier'
      if (!buckets.has(key)) buckets.set(key, [])
      buckets.get(key).push(item)
    }
    return BUCKET_ORDER
      .filter((key) => buckets.has(key))
      .map((key) => ({ key, label: BUCKET_LABEL[key], items: buckets.get(key) }))
  }, [sessions, keyword, favoriteOnly, favorites, pinnedOnly, meta])

  const total = sessions.length
  const favoriteCount = favoriteOnly
    ? sessions.filter((item) => favorites.includes(item.threadId)).length
    : favorites.filter((id) => sessions.some((item) => item.threadId === id)).length

  return (
    <aside className="agent-conv">
      <div className="agent-conv__head">
        <div className="agent-conv__brand">
          <span className="agent-conv__brandname">{'历史对话'}</span>
          {/* 计数为 0 时不显示：空列表写个「0」是噪音 */}
          {total > 0 ? <span className="agent-conv__count">{`${total}`}</span> : null}
          <Tooltip title={favoriteOnly ? '显示全部会话' : `只看收藏（${favoriteCount}）`}>
            <Button
              type="text"
              size="small"
              className={`agent-conv__filter${favoriteOnly ? ' is-active' : ''}`}
              icon={favoriteOnly ? <StarFilled /> : <StarOutlined />}
              onClick={() => setFavoriteOnly((prev) => !prev)}
              aria-label={favoriteOnly ? '显示全部会话' : '只看收藏'}
            />
          </Tooltip>
          {onTogglePin ? (
            <Tooltip title={pinnedOnly ? '显示全部会话' : '只看置顶'}>
              <Button
                type="text"
                size="small"
                className={`agent-conv__filter${pinnedOnly ? ' is-active' : ''}`}
                icon={pinnedOnly ? <PushpinFilled /> : <PushpinOutlined />}
                onClick={() => setPinnedOnly((prev) => !prev)}
                aria-label={pinnedOnly ? '显示全部会话' : '只看置顶'}
              />
            </Tooltip>
          ) : null}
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
        {/* 错误态优先于空态：后端没连上时若显示「还没有历史会话」，
            用户会把「加载失败」误读成「我真的没有会话」，也找不到重试入口。 */}
        {!loading && error ? (
          <div className="agent-conv__error" role="alert">
            <Text type="secondary" className="agent-conv__hint">{`加载失败：${error}`}</Text>
            {onRetry ? (
              <Button size="small" onClick={onRetry}>{'重新加载'}</Button>
            ) : null}
          </div>
        ) : null}

        {loading && sessions.length === 0 ? (
          <Text type="secondary" className="agent-conv__hint">{'加载中…'}</Text>
        ) : null}

        {!loading && !error && sessions.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text type="secondary" className="agent-conv__hint">{'还没有历史会话'}</Text>}
          />
        ) : null}

        {!loading && sessions.length > 0 && groups.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={(
              <Text type="secondary" className="agent-conv__hint">
                {favoriteOnly ? '还没有收藏的会话' : '没有匹配的会话'}
              </Text>
            )}
          />
        ) : null}

        {groups.map((group) => (
          <div key={group.key} className="agent-conv__group">
            <div className="agent-conv__grouplabel">{group.label}</div>
            {group.items.map((item) => {
              const active = item.threadId === activeId
              const editing = editingId === item.threadId
              const starred = favorites.includes(item.threadId)
              return (
                <div
                  key={item.threadId}
                  className={`agent-conv__item${active ? ' is-active' : ''}${starred ? ' is-favorite' : ''}`}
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
                      {onToggleFavorite ? (
                        <Tooltip title={starred ? '取消收藏' : '收藏这段会话'}>
                          <Button
                            type="text"
                            size="small"
                            className={`agent-conv__star${starred ? ' is-favorite' : ''}`}
                            icon={starred ? <StarFilled /> : <StarOutlined />}
                            onClick={() => onToggleFavorite(item.threadId)}
                            aria-label={starred ? '取消收藏' : '收藏这段会话'}
                          />
                        </Tooltip>
                      ) : null}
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
                        {onTogglePin ? (
                          <Tooltip title={meta[item.threadId]?.pinned ? '取消置顶' : '置顶'}>
                            <Button
                              type="text"
                              size="small"
                              className={meta[item.threadId]?.pinned ? 'agent-conv__pin is-active' : 'agent-conv__pin'}
                              icon={meta[item.threadId]?.pinned ? <PushpinFilled /> : <PushpinOutlined />}
                              onClick={() => onTogglePin(item.threadId)}
                              aria-label={meta[item.threadId]?.pinned ? '取消置顶' : '置顶会话'}
                            />
                          </Tooltip>
                        ) : null}
                        {onExport ? (
                          <Tooltip title={'导出会话 Markdown'}>
                            <Button
                              type="text"
                              size="small"
                              icon={<DownloadOutlined />}
                              onClick={() => onExport(item.threadId)}
                              aria-label={'导出会话 Markdown'}
                            />
                          </Tooltip>
                        ) : null}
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
