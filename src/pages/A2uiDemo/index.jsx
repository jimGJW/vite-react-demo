/**
 * A2uiDemo/index.jsx · A2UI 声明式界面协议演示页（/a2ui）
 * ===============================================================
 * 演示一条完整的「Agent 生成界面」闭环：
 *   1. Agent 流式下发 JSON（createSurface → 组件 → 数据 → 增量更新）；
 *   2. 前端用白名单 catalog 渲染成真实组件（这里用 antd）；
 *   3. 用户操作（输入 / 点按钮）只回传「动作名 + 上下文」，Agent 再回增量消息。
 *
 * 页面结构：左「渲染结果 + 客户端→Agent 日志」、右「消息流（逐帧可跳转）+ 当前 JSON + 组件目录」，
 * 再往下是「对话式问答」「实战案例库（数量由目录接口下发）」与七页签文档
 * （协议模型 / 上手顺序 / 渲染器配置 / 图表与图文 / 实战案例 / 组件复用 / 安全边界）。
 * 数据来源：场景脚本与案例库由目录接口返回，逐帧喂给 applyA2uiMessage。
 */
import { useMemo, useRef, useState } from 'react'
import {
  Button, Card, Col, Empty, Row, Segmented, Space, Table, Tag, Typography, message,
} from 'antd'
import {
  CaretRightOutlined, PauseOutlined, RedoOutlined, StepForwardOutlined, StepBackwardOutlined,
} from '@ant-design/icons'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { WorkCaseGallery } from '@/features/agent-ui/frontend/views/WorkCaseGallery.jsx'
import { applyA2uiMessage, createSurfaceStore, describeA2uiMessage } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { catalogList } from '@/features/agent-ui/frontend/protocol/a2uiCatalog.js'
import { useFramePlayback } from '@/features/agent-ui/frontend/hooks/useFramePlayback.js'
import { copyText } from '@components/Utils/download.js'
import { useI18n } from '@i18n/index.js'
import { Reveal } from '@/motion/index.jsx'
import A2uiDocs from './DocsTabs.jsx'
import ChatPanel from './ChatPanel.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

const CATALOG_ROWS = catalogList()

/**
 * A2UI 演示页。
 * @returns {JSX.Element} 页面
 */
export default function A2uiDemo() {
  const { t } = useI18n()
  /* 场景脚本与案例库来自目录接口，页面不内置内容数据 */
  const { catalog } = useCatalog('a2ui')
  const scenarios = catalog.scenarios
  const workCases = catalog.workCases
  /* 原语图谱：每种原语一份聚焦案例 + 混合拼装，同样来自目录接口，页面零内置数据 */
  const primitiveCases = catalog.primitiveCases || []
  const [scenarioId, setScenarioId] = useState(() => scenarios[0]?.id || '')
  /* 从案例库载入的实战案例：同时只保留一个，作为额外一处脚本塞进同一个播放器 */
  const [workCase, setWorkCase] = useState(null)
  /* 案例库「在对话中提问」的投递口：id 递增保证同一条请求只被消费一次 */
  const [chatRequest, setChatRequest] = useState(null)
  /* 单调递增序号：日志 key 与请求 id 都从它取，避免同一毫秒连点时 Date.now() 撞值 */
  const seqRef = useRef(0)
  const nextSeq = () => {
    seqRef.current += 1
    return seqRef.current
  }
  const scenarioList = useMemo(
    () => (workCase ? [...scenarios, workCase] : scenarios),
    [scenarios, workCase],
  )
  const scenario = useMemo(
    () => scenarioList.find((s) => s.id === scenarioId) || scenarioList[0],
    [scenarioList, scenarioId],
  )
  const frames = scenario.messages
  const { index, total, playing, speed, setSpeed, play, pause, next, reset, toEnd, jump } = useFramePlayback(frames)

  /* 本地的字段变更（等价于浏览器直接改 dataModel，不发消息给后端） */
  const [local, setLocal] = useState([])
  /* Agent 对用户动作的回复消息（会追加到消息流列表里） */
  const [extra, setExtra] = useState([])
  /* 客户端 → Agent 的动作日志 */
  const [clientLog, setClientLog] = useState([])

  const store = useMemo(() => {
    const visible = [
      ...frames.slice(0, index).map((f) => f.msg),
      ...local,
      ...extra.map((e) => e.msg),
    ]
    return visible.reduce((acc, m) => applyA2uiMessage(acc, m), createSurfaceStore())
  }, [frames, index, local, extra])

  const surface = useMemo(() => {
    const all = Object.values(store.surfaces)
    return all[0] || null
  }, [store])

  const surfaceId = surface?.id || scenario.messages[0]?.msg?.beginRendering?.surfaceId || '—'
  const currentFrame = index > 0 ? frames[index - 1] : null

  /** 一轮演示的三份本地状态（编辑 / 增量消息 / 动作日志）一起归零，播放进度回到第 0 帧 */
  const clearSession = () => {
    reset()
    setLocal([])
    setExtra([])
    setClientLog([])
  }

  /** 切场景：播放进度、本地编辑、动作日志一起清空 */
  const handleScenario = (id) => {
    setScenarioId(id)
    clearSession()
  }

  const resetSession = () => clearSession()

  /** 从案例库载入：切到该脚本、清掉上一轮编辑与动作日志，并直接开播 */
  const handleWorkCase = (item) => {
    setWorkCase(item)
    setScenarioId(item.id)
    clearSession()
    play()
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /**
   * 案例库「在对话中提问」：不逐帧播脚本，而是把这句话交给对话面板 ——
   * 由对话链路（workCaseChat → ChatPanel）现场拼同一块界面，
   * 差别在于它会进入多轮历史，且按钮动作会真的收到 Agent 的增量回复。
   * @param {object} item 案例
   */
  const handleAskCase = (item) => {
    setChatRequest({ id: nextSeq(), text: item.userText })
  }

  /** 字段变更：本地 dataModel 更新 + 记一条 client 日志（真机上按 sendDataModel 决定是否上报） */
  const handleFieldChange = (path, value) => {
    if (!path) return
    const key = `${nextSeq()}-${path}`
    setLocal((prev) => [...prev, { updateDataModel: { surfaceId, path, value } }])
    setClientLog((prev) => [{ key, name: 'dataModelChange', path, value }, ...prev].slice(0, 12))
  }

  /** 按钮动作：回传 name + context，然后把 Agent 的回复（预录）接上 */
  const handleAction = ({ name, context }) => {
    const key = `${nextSeq()}-${name}`
    setClientLog((prev) => [{ key, name, context }, ...prev].slice(0, 12))

    /* 「复制文案」是纯客户端动作：不走后端，也不产生 Agent 回复 */
    if (name === 'copy_text') {
      copyText(context?.text || '').then((ok) => {
        if (ok) message.success(t('agentUi.a2ui.copiedText'))
        else message.warning(t('agentUi.common.copyFail'))
      })
      return
    }

    const replies = scenario.replies?.[name] || []
    if (replies.length === 0) {
      message.info(t('agentUi.a2ui.noReply'))
      return
    }
    setExtra((prev) => [...prev, ...replies])
    message.success(t('agentUi.a2ui.actionSent', { name }))
  }

  const catalogColumns = [
    { title: t('agentUi.a2ui.catType'), dataIndex: 'type', width: 130, render: (v, r) => (<Space size={4}><Text code>{v}</Text>{r.custom ? <Tag color="gold">{t('agentUi.a2ui.catCustom')}</Tag> : null}</Space>) },
    { title: t('agentUi.a2ui.catZh'), dataIndex: 'zh', width: 130 },
    { title: t('agentUi.a2ui.catAntd'), dataIndex: 'antd' },
  ]

  return (
    <div className="a2ui-demo">
      <div className="a2ui-demo__head page-hero">
        <Title level={3} style={{ marginBottom: 6 }}>
          {t('agentUi.a2ui.title')} <NewMark route="/a2ui" />
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>{t('agentUi.a2ui.desc')}</Paragraph>
        <Space wrap size={6}>
          <Tag color="purple">{t('agentUi.a2ui.tagDeclarative')}</Tag>
          <Tag color="blue">{t('agentUi.a2ui.tagCatalog')}</Tag>
          <Tag color="cyan">{t('agentUi.a2ui.tagStream')}</Tag>
          <Tag color="orange">{t('agentUi.a2ui.tagBinding')}</Tag>
          <Tag color="green">{t('agentUi.a2ui.tagSafe')}</Tag>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        {/* —— 左：渲染结果 —— */}
        <Col xs={24} xl={13}>
          <Reveal type="fade-up">
            <Card
              size="small"
              className="a2ui-demo__card"
              title={t('agentUi.a2ui.preview')}
              extra={<Tag color="blue">{`surface · ${surfaceId}`}</Tag>}
            >
              <div className="a2ui-demo__toolbar">
                <Space wrap size={6}>
                  <Button
                    type="primary"
                    size="small"
                    icon={playing ? <PauseOutlined /> : <CaretRightOutlined />}
                    onClick={() => (playing ? pause() : play())}
                  >
                    {playing ? t('agentUi.a2ui.pause') : t('agentUi.a2ui.play')}
                  </Button>
                  <Button size="small" icon={<StepBackwardOutlined />} onClick={() => jump(index - 1)} disabled={index === 0}>
                    {t('agentUi.a2ui.prev')}
                  </Button>
                  <Button size="small" icon={<StepForwardOutlined />} onClick={next} disabled={index >= total}>
                    {t('agentUi.a2ui.next')}
                  </Button>
                  <Button size="small" onClick={toEnd} disabled={index >= total}>{t('agentUi.a2ui.toEnd')}</Button>
                  <Button size="small" icon={<RedoOutlined />} onClick={resetSession}>{t('agentUi.a2ui.reset')}</Button>
                </Space>
                <Segmented
                  size="small"
                  value={speed}
                  onChange={setSpeed}
                  options={[{ value: 0.5, label: '0.5×' }, { value: 1, label: '1×' }, { value: 2, label: '2×' }]}
                />
              </div>

              {index === 0 ? (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={t('agentUi.a2ui.emptyHint')}
                >
                  <Button type="primary" size="small" onClick={play}>{t('agentUi.a2ui.play')}</Button>
                </Empty>
              ) : (
                <A2uiSurface
                  store={store}
                  onAction={handleAction}
                  onFieldChange={handleFieldChange}
                  emptyHint={t('agentUi.a2ui.emptyHint')}
                />
              )}

              <Paragraph type="secondary" className="a2ui-demo__hint" style={{ margin: '10px 0 0' }}>
                {t('agentUi.a2ui.actionHint')}
              </Paragraph>
            </Card>
          </Reveal>

          {/* 输入式演示：用户说一句话，Agent 现场拼出一块界面 */}
          <Reveal type="fade-up" delay={0.05}>
            <ChatPanel chatRequest={chatRequest} />
          </Reveal>

          <Reveal type="fade-up" delay={0.06}>
            <Card size="small" className="a2ui-demo__card" title={t('agentUi.a2ui.clientLog')}>
              {clientLog.length === 0 ? (
                <Text type="secondary" className="a2ui-demo__hint">{t('agentUi.a2ui.clientEmpty')}</Text>
              ) : (
                <div className="a2ui-clientlog">
                  {clientLog.map((item) => (
                    <div key={item.key} className="a2ui-clientlog__row">
                      <Tag color="geekblue">{item.name}</Tag>
                      <code>
                        {item.path
                          ? `${item.path} = ${JSON.stringify(item.value)}`
                          : JSON.stringify(item.context || {})}
                      </code>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </Reveal>
        </Col>

        {/* —— 右：消息流 / 当前 JSON / 组件目录 —— */}
        <Col xs={24} xl={11}>
          <Reveal type="fade-up" delay={0.04}>
            <Card
              size="small"
              className="a2ui-demo__card"
              title={t('agentUi.a2ui.messages')}
              extra={<Tag>{`${index} / ${total}`}</Tag>}
            >
              <div className="a2ui-demo__scenario">
                <Segmented
                  size="small"
                  block
                  value={scenarioId}
                  onChange={handleScenario}
                  options={scenarioList.map((s) => ({
                    value: s.id,
                    /* 内置脚本走 i18n；案例库的脚本自带中文名（属数据，同 userText） */
                    label: s.zh || t(`agentUi.a2ui.scenario_${s.id}`),
                  }))}
                />
              </div>
              <div className="a2ui-msglist">
                {frames.map((f, i) => {
                  const meta = describeA2uiMessage(f.msg, i + 1)
                  const done = i < index
                  return (
                    <button
                      key={`${meta.index}-${meta.op}`}
                      type="button"
                      className={`a2ui-msglist__row${done ? ' is-done' : ''}${i === index - 1 ? ' is-current' : ''}`}
                      onClick={() => jump(i + 1)}
                    >
                      <span className="a2ui-msglist__no">{meta.index}</span>
                      <span className="a2ui-msglist__op">{meta.op}</span>
                      <span className="a2ui-msglist__note">{f.note}</span>
                    </button>
                  )
                })}
                {extra.length > 0 ? (
                  <div className="a2ui-msglist__extra">{t('agentUi.a2ui.extraCount', { n: extra.length })}</div>
                ) : null}
              </div>
            </Card>
          </Reveal>

          <Reveal type="fade-up" delay={0.08}>
            <Card size="small" className="a2ui-demo__card" title={t('agentUi.a2ui.currentJson')}>
              <CodeBlock
                title="frame.json"
                maxHeight={230}
                code={currentFrame ? JSON.stringify(currentFrame.msg, null, 2) : t('agentUi.a2ui.noFrame')}
              />
            </Card>
          </Reveal>

          <Reveal type="fade-up" delay={0.12}>
            <Card size="small" className="a2ui-demo__card" title={t('agentUi.a2ui.catalog')}>
              <Table
                size="small"
                rowKey="type"
                pagination={false}
                scroll={{ y: 260 }}
                columns={catalogColumns}
                dataSource={CATALOG_ROWS}
              />
            </Card>
          </Reveal>
        </Col>
      </Row>

      {/* 实战案例库：协议能力看上面，实际工作怎么拼界面看这里 */}
      <Reveal type="fade-up" delay={0.13}>
        <Card size="small" className="a2ui-demo__card">
          <WorkCaseGallery
            cases={workCases}
            activeId={workCase?.id}
            onPick={handleWorkCase}
            onAsk={handleAskCase}
          />
        </Card>
      </Reveal>

      {/* 原语图谱：20 种原语逐个演示 + 3 份混合拼装。
          同样载入上方运行台逐帧看，但不给「在对话中提问」——
          这些是零件教学脚本，不是业务问句，进对话会被精准意图误接。 */}
      {primitiveCases.length > 0 ? (
        <Reveal type="fade-up" delay={0.14}>
          <Card size="small" className="a2ui-demo__card">
            <WorkCaseGallery
              cases={primitiveCases}
              activeId={workCase?.id}
              onPick={handleWorkCase}
              titleKey="agentUi.primitive.title"
              descKey="agentUi.primitive.desc"
            />
          </Card>
        </Reveal>
      ) : null}

      <Reveal type="fade-up" delay={0.14}>
        <Card size="small" className="a2ui-demo__card a2ui-demo__docs" styles={{ body: { paddingTop: 4 } }}>
          <A2uiDocs />
        </Card>
      </Reveal>
    </div>
  )
}
