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
import { DownOutlined, ReloadOutlined, UpOutlined } from '@ant-design/icons'
import { normalizePresetGroups } from './chatPresets.js'
import { pickFromPools } from '@/components/ChatBot/recommendPool.js'
import './chat-shell.scss'

/** 每组默认露出几条 */
const DEFAULT_VISIBLE = 4

/* 每个分组作为独立池子的 id 基址：分组即池子，按池分段编 id 避免跨池撞车
   （与 ChatBot recommendPool.js 的 normalizePools 同一套分段习惯） */
const POOL_BASES = [201, 101, 1]

/**
 * 三池抽一批（移植自 hc-apm-mobile-old 的推荐问三池轮换）：
 * 每个分组各取一条组成一批 —— 一批就能看到三类能力，避免某一类整批不露脸。
 * 三池各自独立轮换、按 id 去重；全部走完一轮后用本批 ids 重开累积。
 *
 * @param {Array<{key: string, items: Array<{key: string}>}>} normalized 归一化分组
 * @param {number[]} shown 已展示 id 累积
 * @param {number[]} last 上一批 id
 * @returns {{pickedItems: Array<{item: object, gi: number}>, shown: number[], last: number[]}}
 */
function pickAcrossGroups(normalized, shown, last) {
  const poolOf = (gi) => (normalized[gi]?.items || []).map((item, i) => ({ id: POOL_BASES[gi] + i, item, gi }))
  const { picked, fullRound } = pickFromPools(poolOf(0), poolOf(1), poolOf(2), shown, last)
  const ids = picked.map((p) => p.id)
  return {
    pickedItems: picked,
    shown: fullRound ? ids : [...shown, ...ids],
    last: ids,
  }
}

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
 * @param {boolean} [props.rotate=false] 三池轮换模式：每个分组只露一批里的一条（三类各一条），
 *   底部给「换一批」—— 分组即池子（示例输入 / 实战案例 / 随便问 天然对应查数 / 操作 / 知识）。
 *   开发者选项面板不开轮换，仍展示全量。
 * @returns {JSX.Element} 引导卡
 */
export function ChatSuggestions({
  groups = [],
  onPick,
  disabled = false,
  title = '试试这样问',
  visiblePerGroup = DEFAULT_VISIBLE,
  useShortLabel = true,
  rotate = false,
}) {
  /* 与开发者选项共用同一份归一化：两边的分类天然一致 */
  const normalized = useMemo(() => normalizePresetGroups(groups), [groups])
  /* 哪些组处于展开状态（key 集合） */
  const [expanded, setExpanded] = useState(() => new Set())

  /* 三池轮换：以「全部条目 key 拼接串」为池子指纹，目录加载完成 / 内容变化时重开轮换
     （React 认可的「渲染期调整派生 state」模式，不在 effect 里 setState） */
  const poolKey = rotate
    ? normalized.map((group) => group.items.map((item) => item.key).join('|')).join('#')
    : ''
  const [poolData, setPoolData] = useState(() => (poolKey ? pickAcrossGroups(normalized, [], []) : null))
  const [prevPoolKey, setPrevPoolKey] = useState(poolKey)
  if (prevPoolKey !== poolKey) {
    setPrevPoolKey(poolKey)
    setPoolData(poolKey ? pickAcrossGroups(normalized, [], []) : null)
  }

  /** 换一批：带着已展示累积继续抽（三池都走完一轮后自动重开） */
  const refreshPool = () => {
    setPoolData((prev) => (poolKey ? pickAcrossGroups(normalized, prev?.shown || [], prev?.last || []) : null))
  }

  if (!normalized.length) return null

  /* rotate 模式下每组只渲染本批抽中的那一条；普通模式渲染全量（展开/收起逻辑照旧） */
  const displayGroups = rotate && poolData
    ? normalized
      .map((group, gi) => {
        const picked = poolData.pickedItems.find((p) => p.gi === gi)
        return picked ? { ...group, items: [picked.item] } : null
      })
      .filter(Boolean)
    : normalized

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
      {displayGroups.map((group) => {
        const isOpen = expanded.has(group.key)
        /* rotate 模式每组只有本批一条，没有展开/收起 */
        const shown = rotate ? group.items : (isOpen ? group.items : group.items.slice(0, visiblePerGroup))
        const rest = rotate ? 0 : group.items.length - shown.length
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
            {!rotate && (rest > 0 || isOpen) ? (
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
      {rotate && poolData ? (
        <Button
          type="link"
          size="small"
          className="chat-suggest__more"
          icon={<ReloadOutlined />}
          disabled={disabled}
          onClick={refreshPool}
        >
          换一批
        </Button>
      ) : null}
    </div>
  )
}

export default ChatSuggestions
