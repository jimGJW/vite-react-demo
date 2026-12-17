/**
 * AguiDemos.jsx · AGUI 通道与交互类更新演示
 * 每个 demo 还原旧项目对应提交的前端行为，纯逻辑统一来自 @lib/mobileOld/text.js。
 * 全部交互在事件/effect 里跑，不在渲染期碰 window/document/Date.now()，保证 SSR 可渲染。
 */
import { useEffect, useRef, useState } from 'react'
import { Alert, Button, Input, Modal, Segmented, Space, Switch, Tag, Timeline, Typography } from 'antd'
import {
  feedbackEligible,
  decideFollowByText,
  formatClosedPrice,
} from '@lib/mobileOld/text.js'
import { MiniLabel } from './common.jsx'

const { Text, Paragraph } = Typography

/* ============ ① 空正文轮 loading（7f25db418） ============ */
export function EmptyTurnDemo() {
  const [hasBody, setHasBody] = useState(true)
  return (
    <div className="mo-stack">
      <Segmented
        size="small"
        options={[
          { label: '有正文轮', value: true },
          { label: '空正文轮（卡片承载）', value: false },
        ]}
        value={hasBody}
        onChange={setHasBody}
      />
      <div className="mo-chatbubble">
        <div className="mo-chatbubble__avatar">AI</div>
        <div className="mo-chatbubble__body">
          {hasBody ? (
            <div className="mo-chatbubble__text mo-skeleton-text">
              正在整理最近三个月的工单分布<span className="mo-dots"><i /><i /><i /></span>
            </div>
          ) : (
            <>
              <div className="mo-cardmini">📋 设备清单卡（界面已产出）</div>
              <MiniLabel tone="success">空正文轮：气泡不渲染三点 loading，避免误以为仍在生成</MiniLabel>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ============ ② 停止 / 抢占真中止（23131ca69） ============ */
const STREAM_TOKENS = ['正在', '理解', '你的', '问题', '…', '已', '查询', '到', '3 条', '记录', '。']

export function AbortDemo() {
  const [tokens, setTokens] = useState([])
  const [running, setRunning] = useState(false)
  const [notice, setNotice] = useState('')
  const timerRef = useRef(null)
  const controllerRef = useRef(null)

  const stop = (why) => {
    if (controllerRef.current) {
      controllerRef.current.abort()
      controllerRef.current = null
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setRunning(false)
    setNotice(why === 'user' ? '已停止问答。' : '被新提问抢占，静默收尾（不弹提示）')
  }

  const start = () => {
    if (controllerRef.current) controllerRef.current.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setTokens([])
    setNotice('')
    setRunning(true)
    let i = 0
    const tick = () => {
      if (controller.signal.aborted) return
      if (i >= STREAM_TOKENS.length) {
        setRunning(false)
        controllerRef.current = null
        setNotice('本轮完成，服务端权威 detailId 已挂载')
        return
      }
      setTokens((prev) => [...prev, STREAM_TOKENS[i]])
      i += 1
      timerRef.current = setTimeout(tick, 320)
    }
    timerRef.current = setTimeout(tick, 320)
  }

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (controllerRef.current) controllerRef.current.abort()
  }, [])

  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" type="primary" onClick={start} disabled={running}>发起一轮</Button>
        <Button size="small" danger onClick={() => stop('user')} disabled={!running}>停止回答</Button>
        <Button size="small" onClick={() => stop('preempt')} disabled={!running}>新提问抢占</Button>
      </Space>
      <div className="mo-streambox">
        <Text>{tokens.join('') || <Text type="secondary">（未发起）</Text>}</Text>
        {running && <span className="mo-dots"><i /><i /><i /></span>}
      </div>
      {notice && <Alert size="small" type={notice.startsWith('已停止') ? 'warning' : 'info'} showIcon message={notice} />}
      <div className="mo-idtable">
        <MiniLabel>轮 id 归属决策</MiniLabel>
        <Space wrap size={4}>
          <Tag color="green">权威 detailId → 直接用</Tag>
          <Tag color="blue">普通轮无 id → 反查兜底</Tag>
          <Tag color="volcano">早收尾轮 → 不落库、不反查</Tag>
        </Space>
      </div>
    </div>
  )
}

/* ============ ③ token 用量上时间线（dfd0e5508） ============ */
export function TokenTimelineDemo() {
  const modes = [
    { label: '权威 usage', value: 'authoritative' },
    { label: '部分数据 partial', value: 'partial' },
  ]
  const [mode, setMode] = useState('authoritative')
  const isAuth = mode === 'authoritative'
  return (
    <div className="mo-stack">
      <Segmented size="small" options={modes} value={mode} onChange={setMode} />
      <Timeline
        items={[
          { color: 'blue', children: <span>用户：统计本月异常次数</span> },
          { color: 'green', children: <span>助手：本月共 12 次异常，主要集中在…</span> },
          {
            color: 'gray',
            children: (
              <span className="mo-usage">
                <Tag>{isAuth ? '生成腿 token（权威）' : '生成腿 token（partial）'}</Tag>
                <Text code>prompt {isAuth ? '862' : '240'}</Text>
                <Text code>completion {isAuth ? '318' : '96'}</Text>
                {!isAuth && <Tag color="orange">partial：来自 step 的部分数据</Tag>}
              </span>
            ),
          },
        ]}
      />
      <MiniLabel tone="muted">turn.finished 下发的 usage 挂到轮对象，随 ua_turns 上行为后台统计提供权威口径</MiniLabel>
    </div>
  )
}

/* ============ ④ 知识引用角标与来源（80313e0bc） ============ */
export function CitationDemo() {
  const [done, setDone] = useState(true)
  return (
    <div className="mo-stack">
      <Space align="center" wrap>
        <Switch size="small" checked={done} onChange={setDone} />
        <Text>模拟 done 帧到齐</Text>
        <Tag color={done ? 'green' : 'default'}>{done ? '角标 + 来源面板可见' : '流式正文（引用未到）'}</Tag>
      </Space>
      <div className="mo-md mo-md--bubble">
        输液泵阻塞报警先检查管路是否折弯<sup className="mo-cite">#1</sup>，再确认传感器连接<sup className="mo-cite">#2</sup>。
      </div>
      {done ? (
        <div className="mo-sources">
          <MiniLabel>参考来源（2 个片段）</MiniLabel>
          <div className="mo-source-row"><Text code>#1</Text> 输液泵操作手册 · 故障排查 2-1</div>
          <div className="mo-source-row"><Text code>#2</Text> 设备维护手册 · 传感器校准 3-4</div>
        </div>
      ) : (
        <MiniLabel tone="muted">done 帧未到：正文无角标，来源面板不渲染（与 /chat/stream done 帧同语义）</MiniLabel>
      )}
    </div>
  )
}

/* ============ ⑤ 额度用尽弹框（60a9b8498） ============ */
export function QuotaModalDemo() {
  const [open, setOpen] = useState(false)
  const [balance, setBalance] = useState(0)
  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" danger onClick={() => setOpen(true)}>模拟 RUN_ERROR 2003</Button>
        <Button size="small" onClick={() => setBalance((n) => n + 100)}>补拉余额</Button>
        <Tag color={balance > 0 ? 'green' : 'red'}>当前额度：{balance}</Tag>
      </Space>
      <MiniLabel tone="muted">收尾补拉余额，弹框关闭后额度同步刷新；被中止的轮不补拉，避免 0 余额立刻弹框</MiniLabel>
      <Modal
        open={open}
        title="额度已用尽"
        okText="领取额度"
        cancelText="稍后"
        onCancel={() => setOpen(false)}
        onOk={() => { setBalance((n) => n + 100); setOpen(false) }}
      >
        <Paragraph>本轮问答因额度用尽已中止，领取后可继续使用智能助手。</Paragraph>
      </Modal>
    </div>
  )
}

/* ============ ⑥ 附件视频 + 空文字可发送（4afb62398） ============ */
export function VideoAttachmentDemo() {
  const [files, setFiles] = useState([])
  const [text, setText] = useState('')
  const canSend = !!text.trim() || files.length > 0
  const onPick = (e) => {
    const names = Array.from(e.target.files || []).map((f) => f.name)
    setFiles((prev) => [...prev, ...names])
  }
  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" onClick={() => document.getElementById('mo-attach-picker').click()}>选择照片/视频</Button>
        <input id="mo-attach-picker" type="file" accept="image/*,video/*" multiple hidden onChange={onPick} />
        <Text type="secondary">accept = image/*,video/*</Text>
      </Space>
      <Input.TextArea
        size="small"
        rows={2}
        placeholder="输入问题（可留空，有附件也能发送）"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {files.length > 0 && (
        <Space wrap size={4}>{files.map((f, i) => <Tag key={`${f}-${i}`} color="blue">{f}</Tag>)}</Space>
      )}
      <Space align="center" wrap>
        <Button size="small" type="primary" disabled={!canSend}>发送</Button>
        <Tag color={canSend ? 'green' : 'default'}>{canSend ? '可发送（文字空但有附件）' : '不可发送'}</Tag>
      </Space>
    </div>
  )
}

/* ============ ⑦ 表单填充 + 反馈入口 + 关注口径（a39ed27ec） ============ */
export function FormFeedbackDemo() {
  const [intent, setIntent] = useState('DATA')
  const [followText, setFollowText] = useState('关注这台设备吧')
  const eligible = feedbackEligible({ turnIntent: intent })
  const followed = decideFollowByText(followText)
  return (
    <div className="mo-stack">
      <div>
        <MiniLabel>反馈入口判定（turn.route.turnIntent）</MiniLabel>
        <Space wrap size={4} style={{ marginTop: 6 }}>
          {['DATA', 'KNOWLEDGE', 'ACTION', 'CHITCHAT'].map((v) => (
            <Tag key={v} color={intent === v ? 'blue' : 'default'} onClick={() => setIntent(v)} style={{ cursor: 'pointer' }}>
              {v}
            </Tag>
          ))}
        </Space>
        <div style={{ marginTop: 6 }}>
          <Tag color={eligible === true ? 'green' : eligible === false ? 'red' : 'default'}>
            {eligible === undefined ? 'undefined → 保持既有行为' : eligible ? '显示赞踩/分享' : '不显示反馈入口'}
          </Tag>
        </div>
      </div>
      <div>
        <MiniLabel>关注卡文字口径（去标点后全等才认）</MiniLabel>
        <Input.TextArea size="small" rows={1} value={followText} onChange={(e) => setFollowText(e.target.value)} style={{ marginTop: 6 }} />
        <div style={{ marginTop: 6 }}>
          <Tag color={followed === 'follow' ? 'green' : followed === 'declined' ? 'red' : 'default'}>
            {followed === 'follow' ? '→ 写关注表 + 卡片落终态' : followed === 'declined' ? '→ 取消关注 + 卡片落终态' : '→ 不猜，交主脑正常回答'}
          </Tag>
        </div>
      </div>
      <MiniLabel tone="muted">表单填充：选择类 DOM 先行写入并回显，选项对不上就不写模型，避免「显示已填、页面仍请选择」</MiniLabel>
    </div>
  )
}

/* ============ ⑧ 交互收口：入口卡 / 回复时间 / 卡片视觉（9438d6ae7） ============ */
export function InteractionDemo() {
  const [visited, setVisited] = useState('')
  return (
    <div className="mo-stack">
      <div className="mo-entrycards">
        {[
          { k: '设备清单', icon: '📋' },
          { k: '工单统计', icon: '📊' },
          { k: '知识手册', icon: '📖' },
        ].map((c) => (
          <button key={c.k} className={`mo-entrycard${visited === c.k ? ' is-active' : ''}`} onClick={() => setVisited(c.k)}>
            <span className="mo-entrycard__icon">{c.icon}</span>
            <span>{c.k}</span>
          </button>
        ))}
      </div>
      {visited && <MiniLabel tone="success">入口卡「{visited}」已导航 · 点击即跳转对应页面动作</MiniLabel>}
      <div className="mo-replymeta">
        <Tag color="blue">🕐 回复时间 14:32:08</Tag>
        <Tag>附件续话：保留本轮上下文</Tag>
        <Tag>卡片视觉：统一圆角与描边</Tag>
      </div>
    </div>
  )
}

/* ============ ⑨ 合规水印 visible/fade（186a82fe1） ============ */
export function WatermarkDemo() {
  const [visible, setVisible] = useState(true)
  const [fade, setFade] = useState(true)
  return (
    <div className="mo-stack">
      <Space wrap>
        <Space align="center"><Switch size="small" checked={visible} onChange={setVisible} /><Text>水印可见</Text></Space>
        <Space align="center"><Switch size="small" checked={fade} onChange={setFade} /><Text>淡入动效</Text></Space>
      </Space>
      <div className="mo-watermark-stage">
        <div className="mo-watermark-layer" style={{ display: visible ? 'block' : 'none' }}>
          <span style={{ animation: fade && visible ? 'mo-fade-in .45s ease-out' : 'none' }}>内部合规水印 · 古佳玮</span>
          <span style={{ animation: fade && visible ? 'mo-fade-in .45s ease-out' : 'none' }}>内部合规水印 · 古佳玮</span>
        </div>
        <div className="mo-watermark-content">
          <MiniLabel tone="muted">会话子树（滚动位置 / 输入状态）</MiniLabel>
          <Input.TextArea size="small" rows={2} placeholder="在这里输入，切换水印后内容不应重挂载" />
        </div>
      </div>
      <MiniLabel>只摘覆盖层，不动子树结构 —— 条件渲染会重挂整棵会话、丢失滚动与输入状态</MiniLabel>
    </div>
  )
}

/* ============ ⑩ 全新对话时间线重置（bba74af59） ============ */
export function NewChatResetDemo() {
  const seed = [{ q: '设备清单', a: '共 12 台设备' }, { q: '异常统计', a: '本月 3 次异常' }]
  const [turns, setTurns] = useState(seed)
  const [mirror, setMirror] = useState(seed)
  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" onClick={() => { setTurns([...seed]); setMirror([...seed]) }}>制造旧对话</Button>
        <Button size="small" type="primary" danger onClick={() => { setTurns([]); setMirror([]) }}>全新对话</Button>
      </Space>
      <BeforeMirror turns={turns} mirror={mirror} />
      <MiniLabel tone="muted">修复前：React state 清空了，但 window.messageData 镜像还留着 → 旧时间线复活</MiniLabel>
      <MiniLabel tone="success">修复后：种子只认 React state，并清空 messageData 镜像 → 干净起点</MiniLabel>
    </div>
  )
}

function BeforeMirror({ turns, mirror }) {
  return (
    <div className="mo-ba">
      <div className="mo-ba__col">
        <div className="mo-ba__label">React state</div>
        <div className="mo-ba__body">{turns.length ? turns.map((t, i) => <div key={i}>Q: {t.q}</div>) : <Text type="secondary">（空）</Text>}</div>
      </div>
      <div className="mo-ba__col">
        <div className="mo-ba__label">messageData 镜像</div>
        <div className="mo-ba__body">{mirror.length ? mirror.map((t, i) => <div key={i}>Q: {t.q}</div>) : <Text type="secondary">（已清空）</Text>}</div>
      </div>
    </div>
  )
}

/* ============ ⑪ 轮次控制流程（c5508ccab） ============ */
const FLOW_STEPS = [
  { t: '用户输入', d: 'messages 只带本轮新消息，threadId 复用' },
  { t: 'POST /agui/run', d: '带 tools / context / forwardedProps' },
  { t: 'TOOL_CALL', d: '收到 page_* 工具调用' },
  { t: '本地执行器', d: 'executePageTool 执行页面动作' },
  { t: '回灌 tool 消息', d: '结果作为 tool role 组成下一轮 messages' },
  { t: 'RUN_FINISHED', d: '无新工具调用 → 本轮结束（最多 8 轮）' },
]

export function RoundFlowDemo() {
  const [step, setStep] = useState(0)
  return (
    <div className="mo-stack">
      <Space wrap>
        <Button size="small" onClick={() => setStep((n) => (n + 1) % FLOW_STEPS.length)}>播放下一帧</Button>
        <Button size="small" onClick={() => setStep(0)}>重置</Button>
        <Text type="secondary">帧 {step + 1} / {FLOW_STEPS.length}</Text>
      </Space>
      <div className="mo-flow">
        {FLOW_STEPS.map((s, i) => (
          <div key={s.t} className={`mo-flow__step${i <= step ? ' is-on' : ''}${i === step ? ' is-current' : ''}`}>
            <span className="mo-flow__dot">{i + 1}</span>
            <div><b>{s.t}</b><div className="mo-flow__desc">{s.d}</div></div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============ ⑫ 工具面收敛（c57e0fa66） ============ */
export function ToolScopeDemo() {
  const [host, setHost] = useState('mobile')
  const mobile = ['page_*（全量）', 'capabilities 概况卡', '页面操作类工具', '问答']
  const embed = ['page_get_context', 'page_list_menu', 'page_open_menu']
  const tools = host === 'mobile' ? mobile : embed
  return (
    <div className="mo-stack">
      <Segmented
        size="small"
        options={[
          { label: 'mobile 抽屉', value: 'mobile' },
          { label: 'embed 独立页', value: 'embed' },
        ]}
        value={host}
        onChange={setHost}
      />
      <Space wrap size={4}>{tools.map((t) => <Tag key={t} color="blue">{t}</Tag>)}</Space>
      <MiniLabel tone="muted">embed 按产品定位只做问答与父应用菜单导航，不携带 mobile 业务能力与卡片</MiniLabel>
    </div>
  )
}

/* ============ ⑬ 原生助手 vs iframe（1439a68f5） ============ */
export function NativeAssistantDemo() {
  const [mode, setMode] = useState('native')
  return (
    <div className="mo-stack">
      <Segmented
        size="small"
        options={[
          { label: '原生助手（现行）', value: 'native' },
          { label: 'harness iframe（已退役）', value: 'iframe' },
        ]}
        value={mode}
        onChange={setMode}
      />
      <div className={`mo-shell${mode === 'iframe' ? ' mo-shell--iframe' : ''}`}>
        {mode === 'native' ? (
          <>
            <div className="mo-shell__head">AI 助手抽屉 · 原生组件</div>
            <div className="mo-shell__body">滚动 / 输入 / 流式状态在单例里统一维护</div>
          </>
        ) : (
          <>
            <div className="mo-shell__tag">iframe 边界</div>
            <div className="mo-shell__body">滚动、输入、会话状态两处维护，与主抽屉割裂 → 退役</div>
          </>
        )}
      </div>
    </div>
  )
}

/* ============ ⑭ 价格两位小数（1c9a0fbbd）在业务演示区复用 ============ */
export function PricePreviewDemo() {
  const [val, setVal] = useState('19.410000000000001')
  return (
    <div className="mo-stack">
      <Space wrap>
        <Text>原始值</Text>
        <Input size="small" style={{ width: 200 }} value={val} onChange={(e) => setVal(e.target.value)} />
        <Tag color="green">显示：{formatClosedPrice(val)}</Tag>
      </Space>
      <MiniLabel tone="muted">后端浮点尾数 x.xx000000000001 → 前端统一 toFixed(2)，空值原样返回</MiniLabel>
    </div>
  )
}
