/**
 * frontend/views/chat/QuickToolsPanel.jsx · 常用工具快捷面板（纯视图）
 * ===============================================================
 * 【和「AI 工具清单」的区别】
 *   · 工具清单（BackendToolsButton）：开发者视角，看注册表全字段、试跑、看成功率；
 *   · 本面板：普通用户视角，只展示「能问什么」——按分类列出工具的示例问法，点一下直接发问。
 * 名单与筛选状态由页面层的 useQuickTools hook 提供（守卫 agent-boundary：视图只吃 props），
 * 前端任何组件都不维护第二份工具名单。
 *
 * 【边界】
 * 面板只展示后端下发的 demo 与 zh，点选后把 demo 原文回传父组件发送；
 * 不在前端猜答案、不按调用量编排行榜文案（顺序来自后端 calls 字段）。
 */
import { useState } from 'react'
import { Button, Empty, Input, Popover, Segmented, Space, Spin, Tag, Tooltip, Typography } from 'antd'
import { ApiOutlined, ThunderboltFilled } from '@ant-design/icons'

const { Text } = Typography

/**
 * @param {object} props
 * @param {Array<object>} props.rows 当前展示的工具行（hook 已筛好）
 * @param {Array<string>} props.tabs 分类标签
 * @param {string} props.tab 当前分类
 * @param {(tab: string) => void} props.onTabChange 切换分类
 * @param {string} props.keyword 搜索词
 * @param {(kw: string) => void} props.onKeywordChange 搜索
 * @param {boolean} props.loading 是否加载中
 * @param {string} props.error 加载错误
 * @param {Function} props.onReload 重试
 * @param {(text: string) => void} props.onPick 选中一条工具问法后回调（父组件负责发送）
 * @param {boolean} [props.disabled=false] 对话忙碌时禁用
 * @returns {JSX.Element} 面板按钮
 */
export default function QuickToolsPanel({
  rows = [], tabs = [], tab, onTabChange, keyword, onKeywordChange,
  loading = false, error = '', onReload, onPick, disabled = false,
}) {
  const [open, setOpen] = useState(false)

  const choose = (tool) => {
    const text = tool.demo || tool.zh
    if (!text) return
    setOpen(false)
    onPick(text)
  }

  const content = (
    <div className="quicktools">
      <div className="quicktools__head">
        <Input.Search
          size="small"
          allowClear
          placeholder="搜全部工具，如天气 / 汇率"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>
      <Segmented size="small" options={tabs} value={tab} onChange={onTabChange} className="quicktools__tabs" />
      {error ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<Text type="secondary">{error}</Text>}>
          <Button size="small" onClick={onReload}>重试</Button>
        </Empty>
      ) : loading ? (
        <div className="quicktools__loading"><Spin size="small" /> <Text type="secondary">加载工具目录…</Text></div>
      ) : rows.length ? (
        <div className="quicktools__list">
          {rows.map((tool) => (
            <button
              type="button"
              className="quicktools__item"
              key={tool.id}
              disabled={disabled}
              onClick={() => choose(tool)}
            >
              <span className="quicktools__item-icon"><ThunderboltFilled /></span>
              <span className="quicktools__item-body">
                <span className="quicktools__item-name">{tool.zh || tool.name || tool.id}</span>
                <span className="quicktools__item-demo">{tool.demo || tool.zh}</span>
              </span>
              <span className="quicktools__item-tag">
                <Tag color={tool.online ? 'blue' : 'default'}>{tool.online ? '联网' : '本地'}</Tag>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<Text type="secondary">没有匹配的工具</Text>} />
      )}
      <div className="quicktools__foot">
        <Text type="secondary">{'点一条即带入输入框并发送 · 名单来自后端注册表'}</Text>
      </div>
    </div>
  )

  return (
    <Popover
      content={content}
      title={<Space size={6}><ApiOutlined /><span>实用工具</span></Space>}
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
    >
      <Tooltip title="实用工具">
        <Button size="small" type="text" icon={<ThunderboltFilled />} disabled={disabled} aria-label="实用工具" />
      </Tooltip>
    </Popover>
  )
}
