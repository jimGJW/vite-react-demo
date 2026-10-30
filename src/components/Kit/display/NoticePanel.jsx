import { useState } from 'react'
import { Badge, Button, Empty, Popover, Tabs } from 'antd'
import { BellOutlined, CheckOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n'

/**
 * NoticePanel · 通知面板
 * =====================================================================
 * 合并移植自 旧平板端项目 的 `components/NoticeIcon` 与 `components/Cart`。
 * 原项目里这两个组件 90% 重复（都是「铃铛 + Popover + 多 Tab 列表 + 清空」），
 * 差异只有 Cart 多了二次确认、接了一层 i18n。这里合并成一个：
 *   - 需要二次确认时，把 `onClear` 做成返回 Promise 并自行弹确认框即可
 *   - 文案全部走 props，不绑定 i18n 方案
 *
 * 顺手修掉的几个问题：
 *   - 原实现从 `props.children[0].props.title` 反推初始 Tab，子节点一变就错；
 *     这里改为显式 `tabs[].key`
 *   - 原实现的默认空状态图是阿里 CDN 外链（离线环境裂图），
 *     这里改用 antd 内置的 Empty（纯 SVG，零外链）
 *
 * 用法：
 *   <NoticePanel
 *     tabs={[{ key: 'msg', title: '消息', count: 3, items: [...] }]}
 *     onItemClick={(item) => console.log(item)}
 *     onClear={() => clearAll()}
 *   />
 */

/**
 * 单个 Tab 里的通知列表：空态展示 Empty，否则渲染带已读标记的通知项，
 * 支持点击与键盘 Enter 两种触发方式。
 */
function NoticeList({ items, emptyText, onItemClick }) {
  if (!items?.length) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyText} />
  }
  return (
    <div>
      {items.map((item) => (
        <div
          key={item.id}
          className="kit-notice__item"
          role="button"
          tabIndex={0}
          onClick={() => onItemClick?.(item)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onItemClick?.(item)
          }}
        >
          <span className={`kit-notice__dot ${item.read ? 'is-read' : ''}`} />
          <div className="kit-notice__main">
            <div className="kit-notice__title">{item.title}</div>
            {item.desc != null && <div className="kit-notice__desc">{item.desc}</div>}
          </div>
          {item.time != null && <span className="kit-notice__time">{item.time}</span>}
        </div>
      ))}
    </div>
  )
}

/**
 * 通知面板：铃铛触发器 + Popover 弹层，单 Tab 直列、多 Tab 用 Tabs 分组，底部提供「清空」。
 * @param {Array<{key:string,title:string,count?:number,items?:Array,emptyText?:string}>} tabs - 通知分组配置
 * @param {number} [count] - 触发器上的总角标数，缺省时按各 Tab count 求和
 * @param {string} [placement='bottomRight'] - Popover 弹出方位
 * @param {number} [width=320] - 弹层宽度
 * @param {number} [listHeight=300] - 列表区最大高度（像素）
 * @param {string} [emptyText] - 空态文案（缺省走 i18n）
 * @param {string} [clearText] - 清空按钮文案（缺省走 i18n）
 * @param {Function} [onItemClick] - 点击单条通知的回调，参数为该条 item
 * @param {Function} [onClear] - 清空回调，参数为当前 Tab key；二次确认请在此自行弹框并返回 Promise
 * @param {ReactNode} [children] - 自定义触发器节点，缺省渲染铃铛按钮
 * @param {string} [className=''] - 追加到 Popover 的类名
 * @returns {JSX.Element} 通知面板节点
 */
export default function NoticePanel({
  tabs = [],
  count,
  placement = 'bottomRight',
  width = 320,
  listHeight = 300,
  emptyText,
  clearText,
  onItemClick,
  onClear,
  children,
  className = '',
}) {
  const { t } = useI18n()
  const emptyMsg = emptyText ?? t('kit.notice.empty')
  const clearMsg = clearText ?? t('kit.notice.clear')
  const [open, setOpen] = useState(false)
  const [activeKey, setActiveKey] = useState(tabs[0]?.key)

  const total = count ?? tabs.reduce((sum, tab) => sum + (tab.count ?? 0), 0)
  const multiple = tabs.length > 1

  const body = multiple ? (
    <Tabs
      size="small"
      activeKey={activeKey}
      onChange={setActiveKey}
      items={tabs.map((tab) => ({
        key: tab.key,
        label: tab.count ? `${tab.title} (${tab.count})` : tab.title,
        children: (
          <div style={{ maxHeight: listHeight, overflowY: 'auto' }}>
            <NoticeList
              items={tab.items}
              emptyText={tab.emptyText || emptyMsg}
              onItemClick={onItemClick}
            />
          </div>
        ),
      }))}
    />
  ) : (
    <div style={{ maxHeight: listHeight, overflowY: 'auto' }}>
      <NoticeList
        items={tabs[0]?.items}
        emptyText={tabs[0]?.emptyText || emptyMsg}
        onItemClick={onItemClick}
      />
    </div>
  )

  const content = (
    <div className="kit-notice__panel" style={{ width }}>
      {body}
      <div className="kit-notice__foot">
        <Button
          type="link"
          size="small"
          icon={<CheckOutlined />}
          onClick={() => onClear?.(multiple ? activeKey : tabs[0]?.key)}
        >
          {clearMsg}
        </Button>
      </div>
    </div>
  )

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement={placement}
      content={content}
      className={className}
    >
      {children || (
        <button type="button" className="kit-notice__trigger" aria-label={t('kit.notice.aria')}>
          <Badge count={total} size="small" offset={[2, -2]}>
            <BellOutlined />
          </Badge>
        </button>
      )}
    </Popover>
  )
}
