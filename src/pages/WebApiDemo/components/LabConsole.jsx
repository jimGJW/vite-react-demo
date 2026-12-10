/**
 * WebApiDemo · 实验控制台（紧凑版）
 * ===============================================================
 * 做什么：把「自检 → 开启 → 操作 → 日志 → 关闭」这条线压进一条控制带：
 *   顶部总开关与流程，中部自检摘要（明细按需展开，默认只露警告/失败），
 *   底部一行可点击的能力芯片（选中 + 开关二合一）。
 * 为什么这样排：14 项实验平铺成表格会把操作区挤到两屏之外，
 *   紧凑控制带让首屏就能看到卡片，同时保留逐项状态与结果。
 */
import { useState } from 'react'
import { Button, Switch, Tag, Typography } from 'antd'
import {
  LAB_ITEMS, STATUS_LABEL, canToggle, checkLevel, itemStatus,
} from './labModel.js'

const { Paragraph, Text } = Typography

const CHECK_COLOR = { pass: 'green', warn: 'orange', fail: 'red' }
const CHECK_LABEL = { pass: '通过', warn: '警告', fail: '失败' }
const STATUS_COLOR = {
  unsupported: 'default', blocked: 'red', idle: 'default', running: 'green', ready: 'blue',
}

/** 实验控制台 */
export default function LabConsole({
  state, capabilityMap, summary, onMaster, onToggle, onCheck, onSelect,
}) {
  const [showAllChecks, setShowAllChecks] = useState(false)
  const check = state.check
  const selectedName = LAB_ITEMS.find((item) => item.id === state.selected)?.name || '—'
  const alerts = check.report.filter((row) => row.level !== 'pass')
  const visibleChecks = showAllChecks ? check.report : alerts

  return (
    <section className="wad__console" data-lab="console">
      <div className="wad__console-top">
        <div className="wad__console-intro">
          <h3>实验控制台</h3>
          <Paragraph type="secondary">
            自检环境 → 选中能力 → 开启开关 → 下方操作 → 日志追踪 → 关闭复位。
          </Paragraph>
        </div>
        <div className="wad__master" data-lab="master-wrap">
          <Text type="secondary">总开关</Text>
          <Switch
            data-lab="master"
            checked={state.master}
            onChange={onMaster}
            checkedChildren="已开启"
            unCheckedChildren="已关闭"
          />
        </div>
      </div>

      <div className="wad__steps" aria-label="实验流程">
        <span className="wad__step"><b>1</b>自检</span>
        <span className="wad__arrow">→</span>
        <span className="wad__step"><b>2</b>选中</span>
        <span className="wad__arrow">→</span>
        <span className="wad__step"><b>3</b>开启</span>
        <span className="wad__arrow">→</span>
        <span className="wad__step"><b>4</b>操作</span>
        <span className="wad__arrow">→</span>
        <span className="wad__step"><b>5</b>日志</span>
        <span className="wad__arrow">→</span>
        <span className="wad__step"><b>6</b>复位</span>
      </div>

      <div className="wad__console-bar">
        <div className="wad__check-summary">
          <Text strong>实验前检查</Text>
          <Text type="secondary">{check.at}</Text>
          <Tag color={check.counts.fail ? 'red' : check.counts.warn ? 'orange' : 'green'}>
            {check.counts.fail ? `${check.counts.fail} 项阻止开启` : check.counts.warn ? '有警告，可继续' : '全部通过'}
          </Tag>
          <Tag>通过 {check.counts.pass}</Tag>
          <Tag>警告 {check.counts.warn}</Tag>
          <Tag>失败 {check.counts.fail}</Tag>
          <Button
            type="link"
            size="small"
            className="wad__check-toggle"
            onClick={() => setShowAllChecks((current) => !current)}
          >
            {showAllChecks ? '收起明细' : `查看 ${check.report.length} 项明细`}
          </Button>
        </div>
        <Button size="small" data-lab="check" onClick={onCheck}>重新检查</Button>
      </div>

      {visibleChecks.length > 0 && (
        <div className={`wad__check-list ${showAllChecks ? 'is-expanded' : 'is-alerts'}`} data-lab="check-list">
          {visibleChecks.map((row) => (
            <div className={`wad__check-row is-${row.level}`} key={row.id}>
              <Tag color={CHECK_COLOR[row.level]}>{CHECK_LABEL[row.level]}</Tag>
              <span>{row.message}</span>
            </div>
          ))}
        </div>
      )}

      <div className="wad__console-foot">
        <div className="wad__stats">
          <span>当前选中 <b>{selectedName}</b></span>
          <span>已开启 <b>{summary.enabled}</b> / {summary.total}</span>
          <span>环境可用 <b>{summary.supported}</b> / {summary.total}</span>
          <span>成功 <b>{summary.success}</b></span>
          <span>失败 <b>{summary.error}</b></span>
        </div>

        <div className="wad__lab-chips">
          {LAB_ITEMS.map((item) => {
            const status = itemStatus(state, item.id, capabilityMap)
            const on = Boolean(state.master && state.items[item.id].enabled)
            const disabled = !canToggle(state, item.id, capabilityMap)
            const level = checkLevel(state, item.id)
            return (
              <div
                className={`wad__chip ${state.selected === item.id ? 'is-selected' : ''}`}
                key={item.id}
                data-lab-item={item.id}
                title={state.items[item.id].detail || '等待开启'}
                role="button"
                tabIndex={0}
                aria-pressed={state.selected === item.id}
                onClick={() => onSelect(item.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onSelect(item.id)
                  }
                }}
              >
                <span className="wad__chip-name">{item.name}</span>
                <Tag color={STATUS_COLOR[status] || 'default'}>{STATUS_LABEL[status] || status}</Tag>
                <Tag color={level === 'pass' ? 'green' : CHECK_COLOR[level] || 'default'}>{CHECK_LABEL[level] || '未检查'}</Tag>
                <span data-lab-switch={item.id} onClick={(event) => event.stopPropagation()}>
                  <Switch
                    size="small"
                    checked={on}
                    disabled={disabled}
                    onChange={(value) => onToggle(item.id, value)}
                  />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
