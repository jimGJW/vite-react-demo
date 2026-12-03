/**
 * frontend/views/chat/ChatDevPanel.jsx · 开发者选项面板
 * ===============================================================
 * 【真实产品里这是什么】
 * 聊天产品右上角那个齿轮点开的浮层：换后端、开调试日志、
 * 快速调一条预置问题。真实产品里它通常叫「开发者工具」或「调试面板」，
 * 默认收起 —— 不干扰普通用户，但随时能拿到。
 *
 * 【为什么要把「试试这样问」整套搬进来】
 * 空状态那张「试试这样问」引导卡里装着**三组**预置问题：
 *   ① 示例问题（精准意图）② 实战案例（岗位脚本）③ 随便问（基础应答）
 * 它们原来只在**空状态**出现，一旦开了对话就再也点不到，
 * 想再看某个岗位脚本只能滚回页面下方的案例库。
 *
 * 现在整套都放进开发者选项 —— 任何时候都能一句话调起任意一条，
 * 而且分组结构与引导卡完全一致，用户两边看到的分类是对得上的。
 *
 * 【两种条目形态】
 *   · 字符串 —— 示例问题 / 随便问这类「一句话」
 *   · 对象   —— 实战案例 { id, zh, group, userText }，显示短标题、提问用完整问句
 *
 * 【边界】
 * 纯展示：内容由调用方从目录接口拿进来传，本文件不内置任何业务文案。
 */
import { Button, Collapse, Empty, Input, Space, Tooltip, Typography } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useMemo, useState } from 'react'
import { filterPresetGroups, normalizePresetGroups } from './chatPresets.js'
import './chat-shell.scss'

const { Text } = Typography

/**
 * 开发者选项面板。
 *
 * @param {object} props
 * @param {Array<{label: string, items: Array<string|object>}>} [props.groups]
 *   预置问题分组（与空状态引导卡同构）
 * @param {Function} [props.onPick] 点一条即提问 (text, item) => void
 * @param {boolean} [props.disabled=false] 是否禁用（生成中）
 * @param {string} [props.title] 面板标题
 * @param {string} [props.searchPlaceholder] 搜索框占位文案
 * @param {boolean} [props.defaultOpen=false] 分组默认展开
 * @returns {JSX.Element} 面板
 */
export function ChatDevPanel({
  groups = [],
  onPick,
  disabled = false,
  title = '试试这样问',
  searchPlaceholder = '搜索问题或岗位',
  defaultOpen = false,
}) {
  /* 问题很多时给个搜索框：按标题或问句片段筛 */
  const [keyword, setKeyword] = useState('')

  /* 与引导卡共用同一份归一化：两边的分类天然一致 */
  const normalized = useMemo(() => normalizePresetGroups(groups), [groups])
  const filtered = useMemo(() => filterPresetGroups(normalized, keyword), [normalized, keyword])
  const total = filtered.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <div className="chat-dev">
      <div className="chat-dev__group">
        <div className="chat-dev__label">{title}</div>
        <Input
          size="small"
          allowClear
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={searchPlaceholder}
          prefix={<SearchOutlined className="chat-dev__searchicon" />}
          aria-label={'搜索预置问题'}
        />
        {!total ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<Text type="secondary">{'没有匹配的问题'}</Text>} />
        ) : null}

        {/* 分组可折叠：23 条全展开会把浮层撑得很长。
            默认展开第一组（示例问题）—— 用户一眼能看到「这里有点东西」，
            又不至于把浮层撑爆；其余两组点标题展开。 */}
        <Collapse
          size="small"
          ghost
          defaultActiveKey={defaultOpen ? filtered.map((g) => g.key) : filtered.slice(0, 1).map((g) => g.key)}
          items={filtered.map((group) => ({
            key: group.key,
            label: (
              <span className="chat-dev__grouprow">
                <span>{group.label}</span>
                <Text type="secondary" className="chat-dev__groupcount">{`${group.items.length} 条`}</Text>
              </span>
            ),
            children: (
              <Space size={4} wrap className="chat-dev__items">
                {group.items.map((item) => (
                  <Tooltip key={item.key} title={item.hint}>
                    <Button
                      size="small"
                      disabled={disabled}
                      onClick={() => onPick?.(item.text, item)}
                    >
                      {item.label}
                    </Button>
                  </Tooltip>
                ))}
              </Space>
            ),
          }))}
        />
      </div>
    </div>
  )
}

export default ChatDevPanel
