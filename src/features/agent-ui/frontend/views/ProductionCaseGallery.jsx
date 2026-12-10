/**
 * ProductionCaseGallery.jsx · 生产案例库（真后端工具目录派生）
 * ===============================================================
 * 和「实战案例库」的区别：
 *   · 实战案例 = 预录帧表，点「回放」看协议怎么走（脚本）；
 *   · 生产案例 = 真后端注册表里的真实工具，点「直接问」真的调工具、返回真实数据。
 *
 * 每张卡展示后端下发的：工具中文名、示例问句、调用量、成功率、联网/本地。
 * 前端不写死任何一条案例，也不编数字；后端没在跑就如实显示错误与重试。
 *
 * 边界：纯视图，只吃 props、回传动作；拉取与派生归 hook（守卫 agent-boundary）。
 */
import { Alert, Button, Empty, Segmented, Space, Spin, Tag, Tooltip, Typography } from 'antd'
import { ApiOutlined, MessageOutlined, ReloadOutlined, ThunderboltFilled } from '@ant-design/icons'
import { useMemo, useState } from 'react'
import { formatCalls, formatSuccessRate } from './chat/productionCases.js'
import './agent-ui.scss'

const { Text, Paragraph } = Typography

/** 标签页：全部 + 后端下发的分组（group 从数据派生） */
const ALL = '全部'

/**
 * @param {object} props
 * @param {Array<object>} props.cases 案例数组（from useProductionCases）
 * @param {Array<{group:string,items:Array}>} props.groups 已分组数据
 * @param {boolean} props.loading 加载中
 * @param {string} props.error 加载错误
 * @param {Function} props.onReload 重试
 * @param {(text:string)=>void} props.onAsk 点案例后发送问句
 * @returns {JSX.Element} 生产案例库
 */
/** 默认露出的卡数：59 个工具全铺开会把页面拉得极长，其余收进「展开更多」 */
const DEFAULT_VISIBLE = 6

export default function ProductionCaseGallery({ cases = [], groups = [], loading = false, error = '', onReload, onAsk }) {
  const [tab, setTab] = useState(ALL)
  const [expanded, setExpanded] = useState(false)

  const tabs = useMemo(() => [ALL, ...groups.map((g) => g.group)], [groups])
  const list = useMemo(() => {
    if (tab === ALL) return cases
    return groups.find((g) => g.group === tab)?.items || []
  }, [tab, cases, groups])
  const shown = expanded ? list : list.slice(0, DEFAULT_VISIBLE)
  const rest = list.length - shown.length

  /* 和实战案例库同一份投递契约：回传 { userText }，页面 handleAsk 不用特判 */
  const ask = (item) => {
    if (typeof onAsk === 'function' && item.demo) onAsk({ userText: item.demo })
  }

  return (
    <div className="production-cases">
      <div className="work-cases__head">
        <div>
          <Text strong className="work-cases__title">
            <ThunderboltFilled /> 生产案例 · 真后端实时工具
          </Text>
          <Paragraph type="secondary" className="agui-demo__hint" style={{ margin: '2px 0 0' }}>
            下面每一条都来自后端注册表，点「直接问」会真实调用工具并返回数据；
            后端没启动时会如实提示，不会拿假数据充数。
          </Paragraph>
        </div>
        <Space size={6}>
          <Tooltip title="重新拉取后端工具目录">
            <Button size="small" type="text" icon={<ReloadOutlined />} onClick={onReload} disabled={loading} aria-label="重新拉取工具目录" />
          </Tooltip>
          <Segmented size="small" options={tabs} value={tab} onChange={setTab} />
        </Space>
      </div>

      {error ? (
        <Alert
          type="warning"
          showIcon
          icon={<ApiOutlined />}
          message="真后端未连接，生产案例暂不可用"
          description={
            <Space direction="vertical" size={4}>
              <Text type="secondary">{error}</Text>
              <Text type="secondary">启动 back-AI（默认 :8100）后点「重试」即可恢复；下方「实战案例库」仍可离线回放。</Text>
              <Button size="small" onClick={onReload}>重试</Button>
            </Space>
          }
        />
      ) : loading && !cases.length ? (
        <div className="quicktools__loading"><Spin size="small" /> <Text type="secondary">加载生产案例…</Text></div>
      ) : shown.length ? (
        <div className="work-cases__grid">
          {shown.map((item) => (
            <div key={item.id} className="work-case">
              <div className="work-case__head">
                <Text strong className="work-case__title">{item.zh}</Text>
                <Tag color={item.online ? 'blue' : 'default'}>{item.online ? '联网' : '本地'}</Tag>
              </div>
              <div className="work-case__pain">
                <span className="work-case__label">示例问法</span>
                <code className="work-case__input">{item.demo}</code>
              </div>
              <div className="work-case__caps">
                <Space size={4} wrap>
                  <Tag color="geekblue">{formatCalls(item.calls)}</Tag>
                  {formatSuccessRate(item.successRate) ? <Tag>{formatSuccessRate(item.successRate)}</Tag> : null}
                  {item.source ? <Tag color="default">{item.source}</Tag> : null}
                </Space>
              </div>
              <div className="work-case__foot">
                <Text type="secondary" className="agui-demo__hint">{item.id}</Text>
                <Tooltip title="把这句问法送进对话，真实调用工具">
                  <Button size="small" type="primary" icon={<MessageOutlined />} onClick={() => ask(item)}>
                    直接问
                  </Button>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<Text type="secondary">后端工具目录里还没有带示例问法的工具</Text>} />
      )}

      {rest > 0 ? (
        <div className="work-cases__more">
          <Button size="small" onClick={() => setExpanded((v) => !v)}>
            {expanded ? '收起' : `展开更多（还有 ${rest} 个）`}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
