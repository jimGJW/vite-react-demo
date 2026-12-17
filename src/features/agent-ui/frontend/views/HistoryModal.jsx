/**
 * HistoryModal.jsx · 历史会话弹框
 * ================================
 * 会话列表不再常驻左侧占一条窄栏，改成顶部操作区的图标入口 + Modal —— 与
 * 「AI 工具清单」（BackendToolsButton）同一套地方逻辑：一个图标、点开一张清单。
 * 主对话区因此全宽，长消息和路由清单不用挤在 520px 的窄栏里。
 *
 * 组件本身不碰数据：会话列表、新建、切换、重命名、删除、收藏全部透传给
 * ConversationSidebar（原来的侧栏组件原样复用，只是换了个容器）。
 *
 * 【边界】纯渲染视图：不 import client / hooks / backend，数据由页面传入。
 */
import { Modal } from 'antd'
import { HistoryOutlined } from '@ant-design/icons'
import { ConversationSidebar } from './ConversationSidebar.jsx'
import './agent-ui.scss'

/**
 * @param {object} props
 * @param {boolean} props.open 是否打开
 * @param {Function} props.onClose 关闭回调
 * @param {Array<object>} props.sessions 会话摘要（已过滤空会话）
 * @param {string|null} props.activeId 当前会话 id
 * @param {boolean} [props.loading] 加载态
 * @param {Array<string>} [props.favorites] 收藏的 threadId
 * @param {Function} props.onSelect 切换会话 (threadId) => void
 * @param {Function} props.onCreate 新建会话
 * @param {Function} props.onRename 重命名 (threadId, title) => void
 * @param {Function} props.onRemove 删除 (threadId) => void
 * @param {Function} props.onOpenHistory 查看完整记录 (threadId) => void
 * @param {Function} props.onToggleFavorite 收藏切换 (threadId) => void
 * @returns {JSX.Element} 历史会话弹框
 */
export function HistoryModal({ open, onClose, ...sidebarProps }) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      /* 与工具清单弹框对齐：从右上角操作区打开，层级压过气泡/Popover */
      zIndex={1200}
      width={560}
      footer={null}
      centered
      title={(
        <span className="history-modal__title">
          <HistoryOutlined />
          <span>{'历史会话'}</span>
        </span>
      )}
      destroyOnHidden
    >
      <div className="history-modal__body">
        <ConversationSidebar {...sidebarProps} />
      </div>
    </Modal>
  )
}

export default HistoryModal
