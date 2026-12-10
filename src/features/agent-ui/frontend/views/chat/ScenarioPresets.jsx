/**
 * frontend/views/chat/ScenarioPresets.jsx · 场景预设切换器
 * ===============================================================
 * 【真实产品里这是什么】
 * 页头一个「场景」入口，点开是按业务场景分组的问句清单：
 * 选一个场景、点一条问句，问句就填进输入框，用户改两句再发。
 *
 * 【为什么是「带入输入框」而不是「直接发送」】
 * 场景问句是**建议**，不是命令 —— 直接发送等于替用户做决定；
 * 真实产品（ChatGPT / WorkBuddy）的预设也是先填进输入框，给用户改的机会。
 *
 * 【边界】纯渲染：分组由调用方从 catalog 派生后传入，本组件不发请求、
 * 不 import client/hooks、不内置任何业务问句。
 */
import { useState } from 'react'
import { Popover, Tooltip } from 'antd'
import { AppstoreOutlined } from '@ant-design/icons'
import './chat-shell.scss'

/**
 * @param {object} props
 * @param {Array<{label: string, field: string, items: Array}>} props.groups 场景分组
 * @param {Function} props.onPick 选中问句 (text) => void
 * @param {boolean} [props.disabled=false] 生成中禁用
 * @returns {JSX.Element|null} 场景入口（没分组时不渲染）
 */
export function ScenarioPresets({ groups = [], onPick, disabled = false }) {
  const [active, setActive] = useState(0)
  if (!groups.length) return null
  const current = groups[active] || groups[0]

  const content = (
    <div className="scenario-presets">
      <div className="scenario-presets__tabs">
        {groups.map((group, index) => (
          <button
            key={group.field || group.label}
            type="button"
            className={`scenario-presets__tab${index === active ? ' is-active' : ''}`}
            onClick={() => setActive(index)}
          >{group.label}</button>
        ))}
      </div>
      <div className="scenario-presets__list">
        {current.items.map((item) => (
          <button
            key={item.key}
            type="button"
            className="scenario-presets__item"
            onClick={() => onPick?.(item.text)}
            title={item.text}
          >
            <span className="scenario-presets__label">{item.label}</span>
            {item.label !== item.text ? (
              <span className="scenario-presets__hint">{item.text}</span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <Tooltip title={'场景预设'}>
      <Popover content={content} trigger="click" placement="bottomRight">
        <button
          type="button"
          className="chat-iconbtn scenario-presets__trigger"
          disabled={disabled}
          aria-label={'场景预设'}
        ><AppstoreOutlined /></button>
      </Popover>
    </Tooltip>
  )
}

export default ScenarioPresets
