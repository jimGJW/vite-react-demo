/**
 * frontend/views/chat/ChatSuggestions.jsx · 示例问题引导卡
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天产品的「试试这样问」：空对话时给几条引导，让用户知道这个助手能干什么。
 *
 * 【为什么不再是满屏 Tag】
 * 原来把几十个示例问题平铺成 Tag 堆在输入框上方 —— 一屏几十个彩色标签，
 * 视觉噪音盖过了主交互位，看起来像测试面板而不是产品。
 * 现在收成一张浅底引导卡：左侧小标题说明分组，右侧是可点的建议条目。
 * 关键是**只在没有对话时出现**：一旦开了对话就让位给消息流。
 *
 * 【为什么每组只露几条】
 * 真实产品（ChatGPT / Claude / 豆包）的空状态只给 4~6 个建议 —— 多了就不是引导，
 * 是列表，用户反而找不到输入框在哪。本仓库两组共 23 条，全铺开会把输入区顶到屏幕外。
 * 所以每组默认露前几条，底下给一个「展开全部」按钮。
 *
 * 【边界的取舍】
 * 案例条目显示**短标题**（如「客服 · 签收未收到」）而不是完整问句 ——
 * 完整问句又长又啰嗦，卡片上放短标题更清爽，鼠标悬停能看全文。
 *
 * 【边界】
 * 纯渲染：示例文本由调用方从目录接口拿进来传，本文件不内置任何业务文案。
 */
import { useMemo, useState } from 'react'
import { Button, Tooltip } from 'antd'
import { DownOutlined, UpOutlined } from '@ant-design/icons'
import { normalizePresetGroups } from './chatPresets.js'
import './chat-shell.scss'

/** 每组默认露出几条 */
const DEFAULT_VISIBLE = 4

/**
 * 示例问题引导卡。
 *
 * @param {object} props
 * @param {Array<{label: string, items: Array<string|object>}>} props.groups 分组建议
 *   （条目可以是字符串，也可以是实战案例对象）
 * @param {Function} props.onPick 选中一条建议 (text) => void
 * @param {boolean} [props.disabled=false] 是否禁用（生成中）
 * @param {React.ReactNode} [props.title] 卡片标题
 * @param {number} [props.visiblePerGroup=4] 每组默认露出几条
 * @param {boolean} [props.useShortLabel=true] 案例是否用短标题（默认用，完整问句留给悬停提示）
 * @returns {JSX.Element} 引导卡
 */
export function ChatSuggestions({
  groups = [],
  onPick,
  disabled = false,
  title = '试试这样问',
  visiblePerGroup = DEFAULT_VISIBLE,
  useShortLabel = true,
}) {
  /* 与开发者选项共用同一份归一化：两边的分类天然一致 */
  const normalized = useMemo(() => normalizePresetGroups(groups), [groups])
  /* 哪些组处于展开状态（key 集合） */
  const [expanded, setExpanded] = useState(() => new Set())

  if (!normalized.length) return null

  /** 切换某组的展开状态 */
  const toggle = (key) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div className="chat-suggest">
      <div className="chat-suggest__head">{title}</div>
      {normalized.map((group) => {
        const isOpen = expanded.has(group.key)
        const shown = isOpen ? group.items : group.items.slice(0, visiblePerGroup)
        const rest = group.items.length - shown.length
        return (
          <div key={group.key} className="chat-suggest__group">
            <div className="chat-suggest__label">{group.label}</div>
            <div className="chat-suggest__items">
              {shown.map((item) => (
                <Tooltip key={item.key} title={item.hint}>
                  <button
                    type="button"
                    className="chat-suggest__item"
                    disabled={disabled}
                    onClick={() => onPick?.(item.text)}
                  >
                    {useShortLabel ? item.label : item.text}
                  </button>
                </Tooltip>
              ))}
            </div>
            {rest > 0 || isOpen ? (
              <Button
                type="link"
                size="small"
                className="chat-suggest__more"
                icon={isOpen ? <UpOutlined /> : <DownOutlined />}
                onClick={() => toggle(group.key)}
              >
                {isOpen ? '收起' : `展开全部 ${group.items.length} 条`}
              </Button>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export default ChatSuggestions
