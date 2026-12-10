/**
 * frontend/views/chat/CommandPalette.jsx · 命令面板（Cmd/Ctrl+Shift+K）
 * ===============================================================
 * 【真实产品里这是什么】
 * VS Code / Linear / WorkBuddy 的 Command Palette：一个快捷键唤起，
 * 输入关键词过滤命令，回车执行。比在页头一排图标里找要快。
 *
 * 【为什么不内置命令】
 * 命令是**页面层**的事（新建会话、打开历史、切场景、导出纪要…），
 * 视图层只负责「展示 + 过滤 + 键盘导航 + 抛执行回调」。这样两个案例页
 * 可以各给自己的命令清单，不用组件认识页面结构。
 *
 * 【快捷键冲突】
 * 会话侧栏已用 Cmd/Ctrl+K 聚焦搜索，这里用 Cmd/Ctrl+Shift+K，互不抢占。
 *
 * 【边界】纯渲染：不发请求、不 import client/hooks、不内置业务命令。
 */
import { useMemo, useState } from 'react'
import { Empty, Input, Modal } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import './chat-shell.scss'

/**
 * @param {object} props
 * @param {boolean} props.open 是否打开
 * @param {Function} props.onClose 关闭回调
 * @param {Array<{key: string, label: string, hint?: string, icon?: React.ReactNode, run: Function}>} props.commands 命令清单
 * @returns {JSX.Element} 命令面板
 */
export function CommandPalette({ open, onClose, commands = [] }) {
  const [keyword, setKeyword] = useState('')
  const [cursor, setCursor] = useState(0)

  /* 打开时清空上一次的搜索与光标（effect 里同步 setState 会踩 hooks v7，
     所以由 Modal 的 afterOpenChange 回调触发，不放 effect） */
  const reset = () => {
    setKeyword('')
    setCursor(0)
  }

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    if (!kw) return commands
    return commands.filter((c) => `${c.label || ''} ${c.hint || ''} ${c.key || ''}`.toLowerCase().includes(kw))
  }, [commands, keyword])

  const execute = (command) => {
    if (!command) return
    onClose?.()
    command.run?.()
  }

  return (
    <Modal
      open={open}
      onCancel={onClose}
      afterOpenChange={(visible) => { if (visible) reset() }}
      footer={null}
      centered
      width={460}
      zIndex={1400}
      title={null}
      closable={false}
      className="cmd-palette"
    >
      <div className="cmd-palette__input">
        <SearchOutlined />
        <Input
          autoFocus
          variant="borderless"
          value={keyword}
          onChange={(e) => { setKeyword(e.target.value); setCursor(0) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setCursor((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setCursor((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
            } else if (e.key === 'Enter') {
              e.preventDefault()
              execute(filtered[cursor])
            }
          }}
          placeholder={'输入命令，如 新建对话 / 会话纪要 / 场景预设'}
          aria-label={'搜索命令'}
        />
      </div>
      <div className="cmd-palette__list">
        {filtered.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={'没有匹配的命令'} />
        ) : filtered.map((command, index) => (
          <button
            key={command.key}
            type="button"
            className={`cmd-palette__item${index === cursor ? ' is-active' : ''}`}
            onMouseEnter={() => setCursor(index)}
            onClick={() => execute(command)}
          >
            {command.icon ? <span className="cmd-palette__icon">{command.icon}</span> : null}
            <span className="cmd-palette__label">{command.label}</span>
            {command.hint ? <span className="cmd-palette__hint">{command.hint}</span> : null}
          </button>
        ))}
      </div>
    </Modal>
  )
}

export default CommandPalette
