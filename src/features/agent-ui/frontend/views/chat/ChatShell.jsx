/**
 * frontend/views/chat/ChatShell.jsx · 聊天窗口外壳
 * ===============================================================
 * 【真实产品里这是什么】
 * 就是聊天应用右边那块「窗口」：一条固定的头部（当前会话是谁 / 什么状态 / 右侧操作），
 * 中间一块可独立滚动的消息区，底部一条固定的输入区。
 *
 * 【为什么抽出来】
 * AG-UI 页与 A2UI 页的「壳」长得一模一样（同样的头部结构、同样的滚动行为、
 * 同样的输入区位置），只有中间的消息内容不同 —— 那是各自协议决定的。
 * 壳写两遍必然走样，所以抽一份共用。
 *
 * 【边界】
 * 纯渲染组件：只吃 props、只画界面。消息内容由调用方通过 children 塞进来，
 * 头尾插槽同理。本文件不 import client/、不 import backend/、不发任何请求。
 *
 * 【排版上的关键决策】
 * 头部与输入区固定、只有消息区滚动 —— 这是聊天产品的基本体感。
 * 整页不跟着消息变长，所以工作台高度可控，滚轮只在消息区里走。
 */
import { Button } from 'antd'
import { ArrowDownOutlined } from '@ant-design/icons'
import './chat-shell.scss'

/**
 * 聊天窗口外壳。
 *
 * @param {object} props
 * @param {React.ReactNode} [props.icon] 头部左侧的图标 / 头像
 * @param {string} [props.title] 头部主标题（当前会话名）
 * @param {React.ReactNode} [props.subtitle] 头部副标题（状态说明）
 * @param {React.ReactNode} [props.actions] 头部右侧操作区
 * @param {React.ReactNode} [props.footer] 底部固定区（通常是输入区）
 * @param {React.ReactNode} [props.badge] 头部标题前的状态徽标
 * @param {object} [props.bodyRef] 消息区 DOM 引用（调用方要用它控制「跟随到底部」）
 * @param {Function} [props.onScroll] 消息区滚动回调
 * @param {boolean} [props.showJumpToEnd=false] 是否显示「回到底部」悬浮按钮
 * @param {Function} [props.onJumpToEnd] 点击「回到底部」时的回调
 * @param {string} [props.className] 追加到根节点的类名
 * @param {React.ReactNode} children 消息区内容
 * @returns {JSX.Element} 窗口
 */
export function ChatShell({
  icon = null,
  title = '',
  subtitle = null,
  actions = null,
  footer = null,
  badge = null,
  bodyRef = null,
  onScroll = null,
  showJumpToEnd = false,
  onJumpToEnd = null,
  className = '',
  children = null,
}) {
  return (
    <section className={`chat-shell ${className}`.trim()}>
      <header className="chat-shell__head">
        {icon ? <div className="chat-shell__icon">{icon}</div> : null}
        <div className="chat-shell__titles">
          <div className="chat-shell__titleline">
            {badge ? <span className="chat-shell__badge">{badge}</span> : null}
            <span className="chat-shell__title">{title}</span>
          </div>
          {subtitle ? <div className="chat-shell__subtitle">{subtitle}</div> : null}
        </div>
        {actions ? <div className="chat-shell__actions">{actions}</div> : null}
      </header>

      <div className="chat-shell__body" ref={bodyRef} onScroll={onScroll}>
        {children}
      </div>

      {/* 回到底部：用户往上翻看历史时给一个快捷入口（真实产品都有） */}
      {showJumpToEnd ? (
        <Button
          className="chat-shell__jump"
          size="small"
          shape="circle"
          icon={<ArrowDownOutlined />}
          onClick={onJumpToEnd}
          aria-label={'回到底部'}
        />
      ) : null}

      {footer ? <footer className="chat-shell__foot">{footer}</footer> : null}
    </section>
  )
}

export default ChatShell
