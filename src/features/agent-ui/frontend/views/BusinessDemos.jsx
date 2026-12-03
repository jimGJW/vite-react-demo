/**
 * BusinessDemos.jsx · 公司业务场景入口（知识库 / 问数）
 * ===============================================================
 * 两个协议页共用这一个纯展示组件：目录接口下发哪两个场景，这里就画两张卡。
 * 每张卡给两条路：
 *   · 回放协议过程 —— 载入上方运行台，看事件流 / 消息流怎么一步步长出来；
 *   · 在对话中提问 —— 把这句话发给后端 Agent，走完整的多轮交互。
 *
 * 边界：本文件不 import backend/，不内置关键词、话术与业务数字；
 * 场景名、痛点、能力标签、示例问句全部来自 props（即 GET /api/catalog 的响应）。
 */
import { Button, Space, Tag, Typography } from 'antd'
import { MessageOutlined, PlayCircleOutlined } from '@ant-design/icons'
import './agent-ui.scss'

const { Text } = Typography

/**
 * 业务场景演示卡组。
 * @param {object} props
 * @param {Array<object>} props.cases 目录接口下发的业务场景（knowledge / query）
 * @param {string} [props.activeId] 当前已载入的场景 id
 * @param {Function} [props.onPick] 回放协议过程 (item)
 * @param {Function} [props.onAsk] 在对话中提问 (item)
 * @returns {JSX.Element} 卡组
 */
export function BusinessDemos({ cases = [], activeId, onPick, onAsk }) {
  return (
    <div className="biz-demos">
      <div className="biz-demos__head">
        <div>
          <Text strong className="biz-demos__title">业务场景演示 · 知识库 / 问数</Text>
          <Text type="secondary" className="agui-demo__hint biz-demos__desc">
            同一协议页内完成两类真实工作：先回放过程看清协议，再把示例问句送进对话栏看真实闭环。
          </Text>
        </div>
        <Tag color="blue">{`${cases.length} 个场景`}</Tag>
      </div>

      <div className="biz-demos__grid">
        {cases.map((item) => {
          const active = item.id === activeId
          return (
            <div key={item.id} className={`biz-demo${active ? ' is-active' : ''}`}>
              <div className="biz-demo__head">
                <Tag color={item.scene === 'knowledge' ? 'blue' : 'geekblue'}>{item.sceneLabel}</Tag>
                <Text strong className="biz-demo__name">{item.zh}</Text>
              </div>

              <div className="biz-demo__pain">{item.pain}</div>

              <Space size={4} wrap className="biz-demo__caps">
                {(item.capability || []).map((cap) => <Tag key={cap}>{cap}</Tag>)}
              </Space>

              <code className="biz-demo__input">{item.userText}</code>

              <div className="biz-demo__foot">
                <Text type="secondary" className="agui-demo__hint">{item.endpoint}</Text>
                <Space size={6} wrap>
                  <Button size="small" icon={<PlayCircleOutlined />} onClick={() => onPick?.(item)}>
                    {active ? '已载入 · 重播' : '回放协议过程'}
                  </Button>
                  {onAsk ? (
                    <Button type="primary" size="small" icon={<MessageOutlined />} onClick={() => onAsk?.(item)}>
                      在对话中提问
                    </Button>
                  ) : null}
                </Space>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
