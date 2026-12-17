/**
 * A2uiDemo/index.jsx · A2UI 声明式界面协议演示页（/a2ui）
 * ===============================================================
 * 演示一条完整的「Agent 生成界面」闭环：
 *   1. Agent 流式下发 JSON（createSurface → 组件 → 数据 → 增量更新）；
 *   2. 前端用白名单 catalog 渲染成真实组件（这里用 antd）；
 *   3. 用户操作（输入 / 点按钮）只回传「动作名 + 上下文」，Agent 再回增量消息。
 *
 * 页面职责（11/24 拆分后）：只讲知识体系与消息流回放 —— 标题下方置顶「官网详解」独立卡片，
 * 接着是左「渲染结果 + 客户端→Agent 日志」、右「消息流（逐帧可跳转）+ 当前 JSON + 组件目录」，
 * 最后是七页签文档（协议模型 / 上手顺序 / 渲染器配置 / 图表与图文 / 实战案例 / 组件复用 / 安全边界）。
 * 具体案例与「输入一句话」对话已独立到 /a2ui-cases；案例卡点「回放协议过程」会带
 * ?case=<id> 跳回本页载入对应脚本。
 * 数据来源：场景脚本由目录接口返回，逐帧喂给 applyA2uiMessage；页面不内置内容数据。
 */
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Button, Card, Col, Empty, Row, Segmented, Space, Table, Tag, Typography, message,
} from 'antd'
import {
  ArrowRightOutlined, CaretRightOutlined, PauseOutlined, RedoOutlined, StepForwardOutlined, StepBackwardOutlined,
} from '@ant-design/icons'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import OfficialGuide from '@components/OfficialGuide/index.jsx'
import { A2uiSurface } from '@/features/agent-ui/frontend/views/A2uiSurface.jsx'
import { ReleaseTimeline } from '@/features/agent-ui/frontend/views/ReleaseTimeline.jsx'
import { CodeBlock } from '@/features/agent-ui/frontend/views/CodeBlock.jsx'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import { applyA2uiMessage, createSurfaceStore, describeA2uiMessage } from '@/features/agent-ui/frontend/protocol/a2uiMessages.js'
import { catalogList } from '@/features/agent-ui/frontend/protocol/a2uiCatalog.js'
import { buildLockPatch, classifyAction } from '@/features/agent-ui/shared/a2uiLock.js'
import { useFramePlayback } from '@/features/agent-ui/frontend/hooks/useFramePlayback.js'
import { copyText } from '@components/Utils/download.js'
import { useI18n } from '@i18n/index.js'
import { Reveal } from '@/motion/index.jsx'
import A2uiDocs from './DocsTabs.jsx'
import './index.scss'

const { Title, Paragraph, Text } = Typography

const CATALOG_ROWS = catalogList()

/** 目录为空时的结构兜底：首屏注水缺失 / 接口暂时失败也不让页面取 messages 时崩 */
const EMPTY_SCENARIO = Object.freeze({
  id: '', zh: '', userText: '', messages: [], frames: [], resume: [], reject: [], replies: {},
})

/**
 * A2UI 演示页。
 * @returns {JSX.Element} 页面
 */
export default function A2uiDemo() {
  const navigate = useNavigate()
  const { t } = useI18n()
  /* 场景脚本来自目录接口，页面不内置内容数据 */
  const { catalog } = useCatalog('a2ui')
  const scenarios = catalog.scenarios
  /* 跳转白名单：只认目录接口下发的站内路由，不接受外部地址 */
  const routeAllowMap = useMemo(() => {
    const map = {}
    for (const module of catalog.projectFeatures || []) {
      for (const item of module.items || []) map[item.path] = item.label
    }
    return map
  }, [catalog])
  const [searchParams] = useSearchParams()
  /* 案例对话页「回放协议过程」带 ?case=<id> 过来：首帧前就决定播哪条脚本 */
  const linkedCaseId = searchParams.get('case')
  const workCase = useMemo(
    () => [
      ...(catalog.businessCases || []),
      ...(catalog.projectCases || []),
      ...(catalog.workCases || []),
      ...(catalog.primitiveCases || []),
    ].find((c) => c.id === linkedCaseId) || null,
    [catalog, linkedCaseId],
  )
  const [scenarioId, setScenarioId] = useState(() => workCase?.id || scenarios[0]?.id || '')
  /* 单调递增序号：本地字段变更与动作日志的 key 都从它取，避免同一毫秒连点撞值 */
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
    () => scenarioList.find((s) => s.id === scenarioId) || scenarioList[0] || EMPTY_SCENARIO,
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
    /* 跳转同样是纯客户端动作：只认目录里的功能页路径 */
    if (name === 'navigate') {
      const path = context?.path
      if (typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && routeAllowMap[path]) {
        navigate(path)
      } else {
        message.warning('这个链接不在项目功能清单里，已阻止跳转')
      }
      return
    }

    const replies = scenario.replies?.[name] || []
    if (replies.length === 0) {
      message.info(t('agentUi.a2ui.noReply'))
      return
    }
    /* 终态动作（提交 / 取消）之后把界面锁成只读：按钮置灰、表单不可编辑。
       回放页的脚本是静态的，所以在这里补一条锁定增量，和真机后端行为一致。 */
    const kind = classifyAction(name)
    setExtra((prev) => {
      const all = [...scenario.messages, ...prev]
      const lock = buildLockPatch({ messages: all }, kind, name)
      if (lock.length === 0) return [...prev, ...replies]
      const sid = all.map((f) => f.msg || f)
        .map((m) => m.beginRendering?.surfaceId || m.surfaceUpdate?.surfaceId || m.dataModelUpdate?.surfaceId)
        .find(Boolean)
      return [...prev, ...replies, {
        note: '终态锁定：按钮置灰并改成完成态文案，表单控件只读',
        msg: { surfaceUpdate: { surfaceId: sid, components: lock } },
      }]
    })
    message.success(t('agentUi.a2ui.actionSent', { name }))
  }

  /* 回放每推进一帧整页都会重渲染：列定义与场景选项都与帧无关，固定引用少一次重挂载 */
  const scenarioOptions = useMemo(
    () => scenarioList.map((s) => ({
      value: s.id,
      /* 内置脚本走 i18n；案例库的脚本自带中文名（属数据，同 userText） */
      label: s.zh || t(`agentUi.a2ui.scenario_${s.id}`),
    })),
    [scenarioList, t],
  )
  const catalogColumns = useMemo(() => [
    { title: t('agentUi.a2ui.catType'), dataIndex: 'type', width: 130, render: (v, r) => (<Space size={4}><Text code>{v}</Text>{r.custom ? <Tag color="gold">{t('agentUi.a2ui.catCustom')}</Tag> : null}</Space>) },
    { title: t('agentUi.a2ui.catZh'), dataIndex: 'zh', width: 130 },
    { title: t('agentUi.a2ui.catAntd'), dataIndex: 'antd' },
  ], [t])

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

      {/* 官网详解：置顶独立模块，页面第一屏就能看到（与 AGUI 保持一致） */}
      <Reveal type="fade-up">
        <Card
          size="small"
          className="a2ui-demo__card a2ui-demo__official"
          title={<span>官网详解：官方定义 / 消息与流水线 / 使用规则 / 避坑 <NewMark route="/a2ui" /></span>}
          styles={{ body: { paddingTop: 4 } }}
        >
          <OfficialGuide tech="a2ui" />
        </Card>
      </Reveal>

      {/* 案例与提问已独立成页：本页只留消息流回放，给一个明确入口 */}
      <Reveal type="fade-up" delay={0.02}>
        <Card size="small" className="a2ui-demo__card">
          <Space wrap size={10} align="center">
            <Text strong>案例与提问已独立成页</Text>
            <Text type="secondary" className="a2ui-demo__hint">
              知识库 / 问数业务场景、实战案例与原语图谱、对话式生成集中在案例对话页；本页只看协议消息流。
            </Text>
            <Link to="/a2ui-cases">进入 A2UI 案例对话 <ArrowRightOutlined /></Link>
          </Space>
        </Card>
      </Reveal>

      {/* 二期版本迭代：有选择性接入本页案例的协议能力（流程页只给案例页入口） */}
      <Reveal type="fade-up" delay={0.03}>
        <Card size="small" className="a2ui-demo__card">
          <ReleaseTimeline notes={catalog.releaseNotes || null} scope="a2ui" />
        </Card>
      </Reveal>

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
                  options={scenarioOptions}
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

      <Reveal type="fade-up" delay={0.14}>
        <Card size="small" className="a2ui-demo__card a2ui-demo__docs" styles={{ body: { paddingTop: 4 } }}>
          <A2uiDocs />
        </Card>
      </Reveal>
    </div>
  )
}
