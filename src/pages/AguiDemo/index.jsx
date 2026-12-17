/**
 * AguiDemo/index.jsx · AG-UI 事件协议演示页（/ag-ui）
 * ===============================================================
 * 一页讲清 AG-UI 的三件事：
 *   1. 它是一串**事件**，不是一次 HTTP 响应 —— 页面把事件逐条摊开给你看；
 *   2. 前端只需要一个归约器（applyAgUiEvent）把事件折成界面状态；
 *   3. 接真实后端只需换一个 url（createFetchTransport），本地回放与真机共用同一套归约逻辑。
 *
 * 页面职责（11/24 拆分后）：只讲知识体系与协议流程 —— 标题下方置顶「官网详解」独立卡片，
 * 接着是左「协议流程回放（工具 / 人工确认 / 产物）」、右「运行指标 + 事件流 + 共享状态」，
 * 最后是八页签文档（协议 / 上手顺序 / 配置 / 后端 / 富内容 / 实战案例 / 复用 / 与 A2UI 组合）。
 * 具体案例与「输入一句话」对话已独立到 /ag-ui-cases；案例卡点「回放协议过程」会带
 * ?case=<id> 跳回本页并载入对应脚本，所以流程能力完整保留。
 * 数据来源：场景脚本仍由 `GET /api/catalog` 返回（本仓库是 mock://catalog），页面不内置内容数据。
 *
 * 时间轴块的还原统一走 frontend/protocol/aguiTimeline.js，与对话面板共用一份
 * buildTimelineBlocks —— 两页只负责「怎么画」，不再各自维护一份事件 → 块的形状。
 */
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Alert, Button, Card, Col, Empty, Input, Row, Segmented, Space, Table, Tag, Typography, message,
} from 'antd'
import {
  ArrowRightOutlined, PauseCircleOutlined, PlayCircleOutlined, RedoOutlined, StepForwardOutlined,
} from '@ant-design/icons'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import OfficialGuide from '@components/OfficialGuide/index.jsx'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { ArtifactView } from '@/features/agent-ui/frontend/views/ArtifactView.jsx'
import { ReleaseTimeline } from '@/features/agent-ui/frontend/views/ReleaseTimeline.jsx'
import { AGUI_EVENT_GROUPS, summarizeEvent } from '@/features/agent-ui/frontend/protocol/aguiEvents.js'
import { buildTimelineBlocks } from '@/features/agent-ui/frontend/protocol/aguiTimeline.js'
import { framesToJsonl } from '@/features/agent-ui/shared/encoder.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { useAgUiRun } from '@/features/agent-ui/frontend/hooks/useAgUiRun.js'
import { copyText } from '@components/Utils/download.js'
import { useI18n } from '@i18n/index.js'
import { Reveal } from '@/motion/index.jsx'
import AguiDocs from './DocsTabs.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/* 事件分组配色：给事件流的类型标签上色，扫一眼就知道这段在干什么 */
const GROUP_COLOR = {
  lifecycle: 'blue', text: 'green', tool: 'purple', state: 'orange',
  activity: 'cyan', reasoning: 'magenta', special: 'default',
}

/** 事件类型 → 所属分组（表格着色用） */
const TYPE_GROUP = AGUI_EVENT_GROUPS.reduce((acc, g) => {
  for (const type of g.types) acc[type] = g.key
  return acc
}, {})

/** 目录为空时的结构兜底：首屏注水缺失 / 接口失败也不让页面取 frames 时崩 */
const EMPTY_SCENARIO = Object.freeze({
  id: '', zh: '', userText: '', frames: [], messages: [], resume: [], reject: [],
})

/**
 * AG-UI 演示页。
 * @returns {JSX.Element} 页面
 */
export default function AguiDemo() {
  const { t } = useI18n()
  /* 场景脚本与案例脚本都来自目录接口（首屏用服务端注水快照），页面零内置数据 */
  const { catalog } = useCatalog('agui')
  const scenarios = catalog.scenarios
  const [searchParams] = useSearchParams()
  /* 案例对话页「回放协议过程」带 ?case=<id> 过来：在首帧前就决定好播哪条脚本 */
  const linkedCaseId = searchParams.get('case')
  const workCase = useMemo(
    () => [
      ...(catalog.businessCases || []),
      ...(catalog.projectCases || []),
      ...(catalog.workCases || []),
    ].find((c) => c.id === linkedCaseId) || null,
    [catalog, linkedCaseId],
  )
  const [scenarioId, setScenarioId] = useState(() => workCase?.id || scenarios[0]?.id || '')
  const {
    live, playing, speed, mode, endpoint, connecting,
    setSpeed, setEndpoint, start, resume, play, pause, step, reset, connect, disconnect,
  } = useAgUiRun()

  const scenarioList = useMemo(
    () => (workCase ? [...scenarios, workCase] : scenarios),
    [scenarios, workCase],
  )
  const scenario = useMemo(
    () => scenarioList.find((s) => s.id === scenarioId) || scenarioList[0] || EMPTY_SCENARIO,
    [scenarioList, scenarioId],
  )
  const blocks = useMemo(() => buildTimelineBlocks(live.log), [live.log])
  const counts = useMemo(() => {
    const acc = {}
    for (const g of AGUI_EVENT_GROUPS) acc[g.key] = 0
    for (const e of live.log) {
      const key = TYPE_GROUP[e.type]
      if (key) acc[key] += 1
    }
    return acc
  }, [live.log])

  /* HITL 挂起：官方口径是 RUN_FINISHED.outcome = 'interrupt'，清单在 run.interrupts。
     升级前本项目用 CUSTOM hitl.interrupt 当挂起信号，且刻意不发 RUN_FINISHED ——
     那是 0.x 时代的做法，1.0 明确「挂起的 run 也是已关闭的 run」。
     现在以官方 interrupts 为准，CUSTOM 只当 UI 载荷的兜底通道。 */
  const officialInterrupt = live.run.interrupts?.[0] || null
  const hitl = live.run.custom.find((c) => c.name === 'hitl.interrupt')
  const hitlValue = officialInterrupt?.metadata || hitl?.value || null
  const pending = live.run.status === 'interrupted'
    || Boolean(hitl && live.run.status !== 'done')

  /* 富内容产物：事件里只带描述，渲染交给宿主（与 A2UI 的组件共用同一套渲染器） */
  const artifacts = useMemo(
    () => live.run.custom.filter((c) => c.name === 'artifact.render' && c.value).map((c) => c.value),
    [live.run.custom],
  )

  /** 切换场景：立刻清空并从第 0 帧开始播 */
  const handleScenario = (id) => {
    setScenarioId(id)
    const next = scenarioList.find((s) => s.id === id)
    if (next) start(next)
  }

  /* 事件逐帧到达时整页会重渲染，表格列与场景选项只依赖 t / 目录，固定引用避免无谓重挂载 */
  const columns = useMemo(() => [
    { title: '#', dataIndex: 'idx', width: 46 },
    {
      title: t('agentUi.agui.colType'),
      dataIndex: 'type',
      width: 190,
      render: (type) => <Tag color={GROUP_COLOR[TYPE_GROUP[type]] || 'default'}>{type}</Tag>,
    },
    { title: t('agentUi.agui.colDetail'), dataIndex: 'detail', ellipsis: true },
    {
      title: t('agentUi.agui.colAt'),
      dataIndex: 'at',
      width: 78,
      align: 'right',
      render: (v) => <Text type="secondary">{`+${v}ms`}</Text>,
    },
  ], [t])

  const rows = useMemo(() => live.log.map((e, i) => ({
    key: `${i}-${e.type}`,
    idx: i + 1,
    at: e.__at || 0,
    ...summarizeEvent(e),
  })), [live.log])

  const scenarioOptions = useMemo(
    () => scenarioList.map((s) => ({
      value: s.id,
      /* 内置场景走 i18n；案例库的场景自带中文名（属数据，同 userText） */
      label: s.zh || t(`agentUi.agui.scenario_${s.id}`),
    })),
    [scenarioList, t],
  )

  const copyEvents = () => {
    /* 统一走 Utils 的 copyText：非安全上下文（http）下 navigator.clipboard 不存在，
       工具内部会降级到 execCommand；两页的复制行为因此保持一致 */
    copyText(framesToJsonl(scenario.frames)).then((ok) => {
      if (ok) message.success(t('agentUi.common.copied'))
      else message.warning(t('agentUi.common.copyFail'))
    })
  }

  return (
    <div className="agui-demo">
      <div className="agui-demo__head page-hero">
        <Title level={3} style={{ marginBottom: 6 }}>
          {t('agentUi.agui.title')} <NewMark route="/ag-ui" />
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>{t('agentUi.agui.desc')}</Paragraph>
        <Space wrap size={6}>
          <Tag color="blue">{t('agentUi.agui.tagEvents')}</Tag>
          <Tag color="cyan">{t('agentUi.agui.tagSse')}</Tag>
          <Tag color="orange">{t('agentUi.agui.tagState')}</Tag>
          <Tag color="purple">{t('agentUi.agui.tagTool')}</Tag>
          <Tag color="green">{t('agentUi.agui.tagHitl')}</Tag>
        </Space>
      </div>

      {/* 官网详解：置顶独立模块，页面第一屏就能看到（与 A2UI 保持一致） */}
      <Reveal type="fade-up">
        <Card
          size="small"
          className="agui-demo__card agui-demo__official"
          title={<span>官网详解：官方定义 / 事件全集 / 使用规则 / 避坑 <NewMark route="/ag-ui" /></span>}
          styles={{ body: { paddingTop: 4 } }}
        >
          <OfficialGuide tech="agui" />
        </Card>
      </Reveal>

      {/* 案例与提问已独立成页：本页只留流程回放，给一个明确入口，不让用户找不到 */}
      <Reveal type="fade-up" delay={0.02}>
        <Card size="small" className="agui-demo__card">
          <Space wrap size={10} align="center">
            <Text strong>案例与提问已独立成页</Text>
            <Text type="secondary" className="agui-demo__hint">
              知识库 / 问数业务场景、全部实战案例与对话式问答集中在案例对话页；本页只看协议流程。
            </Text>
            <Link to="/ag-ui-cases">进入 AG-UI 案例对话 <ArrowRightOutlined /></Link>
          </Space>
        </Card>
      </Reveal>

      {/* 二期版本迭代：有选择性接入本页案例的协议能力（流程页只给案例页入口） */}
      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="agui-demo__card">
          <ReleaseTimeline notes={catalog.releaseNotes || null} scope="agui" />
        </Card>
      </Reveal>

      <Row gutter={[16, 16]}>
        {/* —— 左：运行控制台 —— */}
        <Col xs={24} xl={13}>
          <Reveal type="fade-up">
            <Card
              size="small"
              className="agui-demo__card"
              title={t('agentUi.agui.console')}
              extra={(
                <Segmented
                  size="small"
                  value={scenarioId}
                  onChange={handleScenario}
                  options={scenarioOptions}
                />
              )}
            >
              <div className="agui-demo__toolbar">
                <Space wrap size={6}>
                  <Button
                    type="primary"
                    size="small"
                    icon={playing ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                    onClick={() => {
                      if (playing) { pause(); return }
                      /* 有进度且未结束 → 继续；否则从头开演 */
                      if (live.log.length > 0 && !live.run.error) { play(); return }
                      start(scenario)
                    }}
                  >
                    {playing ? t('agentUi.agui.pause') : t('agentUi.agui.play')}
                  </Button>
                  <Button size="small" icon={<StepForwardOutlined />} onClick={step} disabled={mode === 'remote'}>
                    {t('agentUi.agui.step')}
                  </Button>
                  <Button size="small" icon={<RedoOutlined />} onClick={() => { reset(); handleScenario(scenarioId) }}>
                    {t('agentUi.agui.reset')}
                  </Button>
                  <Button size="small" onClick={copyEvents}>{t('agentUi.agui.copyEvents')}</Button>
                </Space>
                <Space size={4}>
                  <Text type="secondary" className="agui-demo__hint">{t('agentUi.agui.speed')}</Text>
                  <Segmented
                    size="small"
                    value={speed}
                    onChange={setSpeed}
                    options={[{ value: 0.5, label: '0.5×' }, { value: 1, label: '1×' }, { value: 2, label: '2×' }]}
                  />
                </Space>
              </div>

              <div className="agui-demo__transcript">
                {live.log.length === 0 && !playing ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={(
                      <Space direction="vertical" size={2}>
                        <Text strong>{t('agentUi.agui.emptyTitle')}</Text>
                        <Text type="secondary" className="agui-demo__hint">{t('agentUi.agui.emptyDesc')}</Text>
                      </Space>
                    )}
                  >
                    <Button type="primary" size="small" onClick={() => start(scenario)}>{t('agentUi.agui.play')}</Button>
                  </Empty>
                ) : (
                  <>
                    <div className="agui-msg agui-msg--user">
                      <span className="agui-msg__role">{t('agentUi.agui.userLabel')}</span>
                      <span>{scenario.userText}</span>
                    </div>
                    {blocks.map((b) => {
                      if (b.kind === 'step') {
                        const done = live.run.steps.find((s) => s.name === b.name)?.status === 'done'
                        return (
                          <div key={b.id} className="agui-step">
                            <Tag color={done ? 'green' : 'processing'}>{`STEP · ${b.name}`}</Tag>
                          </div>
                        )
                      }
                      if (b.kind === 'tool') {
                        const tool = live.run.toolCalls.find((tc) => tc.id === b.id)
                        if (!tool) return null
                        return (
                          <div key={b.id} className="agui-tool">
                            <div className="agui-tool__head">
                              <Tag color="purple">TOOL</Tag>
                              <Text code>{tool.name}</Text>
                              <Tag color={tool.result ? 'green' : 'processing'}>
                                {tool.result ? t('agentUi.agui.toolDone') : t('agentUi.agui.toolRunning')}
                              </Tag>
                            </div>
                            <code className="agui-tool__args">{tool.args || '…'}</code>
                            {tool.result ? <code className="agui-tool__result">{String(tool.result)}</code> : null}
                          </div>
                        )
                      }
                      if (b.kind === 'artifact') {
                        return (
                          <div key={b.id} className="agui-artchip">
                            <Tag color="geekblue">ARTIFACT</Tag>
                            <Text code>{b.artifactKind || 'unknown'}</Text>
                            <Text type="secondary">{b.title || ''}</Text>
                          </div>
                        )
                      }
                      if (b.kind === 'hitl') {
                        return (
                          <div key={b.id} className="agui-hitl">
                            <div className="agui-hitl__title">{t('agentUi.agui.hitlTitle')}</div>
                            <div className="agui-hitl__prompt">{hitlValue?.prompt}</div>
                            {pending ? (
                              <Space size={8}>
                                <Button
                                  type="primary"
                                  size="small"
                                  onClick={() => resume(scenario.resume || [])}
                                >
                                  {hitlValue?.approveLabel || t('agentUi.agui.approve')}
                                </Button>
                                <Button size="small" onClick={() => resume(scenario.reject || [])}>
                                  {hitlValue?.rejectLabel || t('agentUi.agui.reject')}
                                </Button>
                              </Space>
                            ) : (
                              <Tag color="default">{t('agentUi.agui.hitlDone')}</Tag>
                            )}
                          </div>
                        )
                      }
                      const msg = live.run.messages.find((m) => m.id === b.id)
                      if (!msg) return null
                      return (
                        <div key={b.id} className="agui-msg agui-msg--assistant">
                          <span className="agui-msg__role">{msg.role}</span>
                          <span>{msg.content || '…'}</span>
                          {!msg.done ? <span className="agui-caret" /> : null}
                        </div>
                      )
                    })}
                    {live.run.error ? (
                      <Alert
                        type="error"
                        showIcon
                        message={live.run.error}
                        action={<Button size="small" onClick={() => start(scenario)}>{t('agentUi.agui.retry')}</Button>}
                      />
                    ) : null}
                  </>
                )}
              </div>
            </Card>
          </Reveal>

          <Reveal type="fade-up" delay={0.06}>
            <Card size="small" className="agui-demo__card" title={t('agentUi.agui.endpointTitle')}>
              <Space.Compact style={{ width: '100%' }}>
                <Input
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder={t('agentUi.agui.endpointPlaceholder')}
                  allowClear
                />
                {connecting ? (
                  <Button onClick={disconnect}>{t('agentUi.agui.stop')}</Button>
                ) : (
                  <Button type="primary" onClick={() => connect()}>{t('agentUi.agui.connect')}</Button>
                )}
              </Space.Compact>
              <Paragraph type="secondary" className="agui-demo__hint" style={{ margin: '8px 0 0' }}>
                {t('agentUi.agui.endpointHint')}
              </Paragraph>
            </Card>
          </Reveal>

          {artifacts.length > 0 ? (
            <Reveal type="fade-up" delay={0.1}>
              <Card
                size="small"
                className="agui-demo__card"
                title={t('agentUi.agui.artifacts')}
                extra={<Tag color="geekblue">{artifacts.length}</Tag>}
              >
                <div className="agui-artifacts">
                  {artifacts.map((a, i) => (
                    <div key={a.id || `art-${i}`} className="agui-artifacts__item">
                      <div className="agui-artifacts__head">
                        <Tag color="geekblue">{a.kind}</Tag>
                        <Text strong>{a.title || ''}</Text>
                      </div>
                      <ArtifactView artifact={a} height={190} />
                    </div>
                  ))}
                </div>
                <Paragraph type="secondary" className="agui-demo__hint" style={{ margin: '8px 0 0' }}>
                  {t('agentUi.agui.artifactHint')}
                </Paragraph>
              </Card>
            </Reveal>
          ) : null}
        </Col>

        {/* —— 右：运行指标 / 事件流 / 共享状态 —— */}
        <Col xs={24} xl={11}>
          <Reveal type="fade-up" delay={0.04}>
            <Card size="small" className="agui-demo__card" title={t('agentUi.agui.meta')}>
              <div className="agui-meta">
                <div className="agui-meta__item">
                  <span className="agui-meta__label">{t('agentUi.agui.statusLabel')}</span>
                  <Tag color={live.run.status === 'error' ? 'red' : live.run.status === 'done' ? 'green' : 'blue'}>
                    {t(`agentUi.agui.status_${live.run.status}`)}
                  </Tag>
                </div>
                <div className="agui-meta__item">
                  <span className="agui-meta__label">{t('agentUi.agui.eventCount')}</span>
                  <strong>{live.run.count}</strong>
                </div>
                <div className="agui-meta__item">
                  <span className="agui-meta__label">{t('agentUi.agui.toolCount')}</span>
                  <strong>{live.run.toolCalls.length}</strong>
                </div>
                <div className="agui-meta__item">
                  <span className="agui-meta__label">{t('agentUi.agui.stepCount')}</span>
                  <strong>{live.run.steps.length}</strong>
                </div>
              </div>
              <div className="agui-bars">
                {AGUI_EVENT_GROUPS.map((g) => (
                  <TooltipedBar key={g.key} label={g.zh} count={counts[g.key]} total={live.log.length || 1} color={GROUP_COLOR[g.key]} />
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal type="fade-up" delay={0.08}>
            <Card size="small" className="agui-demo__card" title={t('agentUi.agui.events')}>
              <Table
                size="small"
                rowKey="key"
                columns={columns}
                dataSource={rows}
                pagination={false}
                scroll={{ y: 240 }}
                locale={{ emptyText: t('agentUi.agui.eventsEmpty') }}
              />
            </Card>
          </Reveal>

          <Reveal type="fade-up" delay={0.12}>
            <Card size="small" className="agui-demo__card" title={t('agentUi.agui.sharedState')}>
              {live.run.patches.length > 0 ? (
                <Space wrap size={4} style={{ marginBottom: 8 }}>
                  {live.run.patches.map((op, i) => (
                    <Tag key={`${op.path}-${i}`} color="orange">{`${op.op} ${op.path}`}</Tag>
                  ))}
                </Space>
              ) : null}
              <CodeBlock
                title="state.json"
                maxHeight={200}
                code={Object.keys(live.run.shared).length
                  ? JSON.stringify(live.run.shared, null, 2)
                  : t('agentUi.agui.sharedEmpty')}
              />
            </Card>
          </Reveal>
        </Col>
      </Row>

      <Reveal type="fade-up" delay={0.15}>
        <Card size="small" className="agui-demo__card agui-demo__docs" styles={{ body: { paddingTop: 4 } }}>
          <AguiDocs />
        </Card>
      </Reveal>
    </div>
  )
}

/**
 * 事件分组占比条（右侧指标卡用）。
 * @param {object} props
 * @param {string} props.label 分组中文名
 * @param {number} props.count 当前数量
 * @param {number} props.total 总数（至少 1）
 * @param {string} props.color antd 色名
 * @returns {JSX.Element} 条形
 */
function TooltipedBar({ label, count, total, color }) {
  const pct = Math.round((count / total) * 100)
  return (
    <div className="agui-bars__row">
      <span className="agui-bars__label">{label}</span>
      <span className={`agui-bars__track agui-bars__track--${color}`}>
        <span className="agui-bars__fill" style={{ width: `${pct}%` }} />
      </span>
      <span className="agui-bars__num">{count}</span>
    </div>
  )
}
