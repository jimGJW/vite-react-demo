/**
 * WebApiDemo · 新增五项浏览器原生能力案例
 * ===============================================================
 * 在线状态 / 媒体查询 / 语音合成 / 跨标签页广播 / 本地存储。
 * 每项都被实验室开关接管：关闭时解绑监听或释放通道，操作结果统一走 record。
 */
import { Fragment, useEffect, useRef, useState } from 'react'
import { Button, Input, Space, Tag, Typography } from 'antd'
import LabCard from './LabCard.jsx'

const { Text, Paragraph } = Typography

const MEDIA_QUERY = '(max-width: 720px)'
const CHANNEL_NAME = 'web-api-lab-demo'
const STORAGE_KEY = 'web-api-lab-demo'

/** 在线 / 离线事件 */
function OnlineCase({ enabled, record }) {
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine))

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined
    const onOnline = () => { setOnline(true); record('online', 'success', '网络恢复在线') }
    const onOffline = () => { setOnline(false); record('online', 'error', '网络已离线') }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [enabled, record])

  if (!enabled) return <Text type="secondary" className="wad__hint">实验已关闭：online / offline 监听已解绑。</Text>

  return (
    <>
      <Space wrap>
        <Tag color={online ? 'green' : 'red'}>{online ? '在线' : '离线'}</Tag>
        <Text type="secondary">在开发者工具里切换 Network → Offline 可触发状态变化。</Text>
      </Space>
      <pre className="wad__code">{`window.addEventListener('online', () => setOnline(true))
window.addEventListener('offline', () => setOnline(false))`}</pre>
    </>
  )
}

/** 媒体查询：随窗口宽度或系统主题变化 */
function MediaQueryCase({ enabled, record }) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
    return window.matchMedia(MEDIA_QUERY).matches
  })

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mql = window.matchMedia(MEDIA_QUERY)
    const onChange = (event) => {
      setMatches(event.matches)
      record('mediaQuery', 'info', `${MEDIA_QUERY} ${event.matches ? '命中' : '未命中'}`)
    }
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [enabled, record])

  if (!enabled) return <Text type="secondary" className="wad__hint">实验已关闭：媒体查询监听已解绑。</Text>

  return (
    <>
      <Space wrap>
        <Tag color={matches ? 'blue' : 'default'}>{MEDIA_QUERY}：{matches ? '命中' : '未命中'}</Tag>
        <Text type="secondary">试着把浏览器窗口拖窄到 720px 以下。</Text>
      </Space>
      <pre className="wad__code">{`const mql = window.matchMedia('${MEDIA_QUERY}')
mql.addEventListener('change', (e) => setMatches(e.matches))`}</pre>
    </>
  )
}

/** 语音合成：浏览器内置 TTS */
function SpeechCase({ enabled, record }) {
  const [text, setText] = useState('浏览器原生语音合成，无需后端')
  const supported = typeof window !== 'undefined'
    && 'speechSynthesis' in window
    && typeof SpeechSynthesisUtterance === 'function'

  const speak = () => {
    if (!supported) {
      record('speech', 'error', '当前浏览器不支持语音合成')
      return
    }
    try {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'zh-CN'
      window.speechSynthesis.speak(utterance)
      record('speech', 'success', '已提交朗读任务')
    } catch (error) {
      record('speech', 'error', `朗读失败：${error.message || error}`)
    }
  }

  const stop = () => {
    if (supported) window.speechSynthesis.cancel()
    record('speech', 'info', '已停止朗读')
  }

  if (!enabled) return <Text type="secondary" className="wad__hint">实验已关闭：开启后可提交朗读任务。</Text>

  return (
    <>
      <Input.TextArea
        rows={2}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="输入要朗读的文字"
      />
      <Space>
        <Button type="primary" disabled={!supported} onClick={speak}>朗读</Button>
        <Button disabled={!supported} onClick={stop}>停止</Button>
        <Tag color={supported ? 'green' : 'default'}>{supported ? '可朗读' : '不支持'}</Tag>
      </Space>
      <pre className="wad__code">{`const utterance = new SpeechSynthesisUtterance(text)
utterance.lang = 'zh-CN'
window.speechSynthesis.speak(utterance)`}</pre>
    </>
  )
}

/** 跨标签页广播 */
function BroadcastCase({ enabled, record }) {
  const channelRef = useRef(null)
  const [message, setMessage] = useState('来自浏览器原生实验室')
  const [last, setLast] = useState('—')

  useEffect(() => {
    if (!enabled || typeof BroadcastChannel === 'undefined') return undefined
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = channel
    channel.onmessage = (event) => {
      const value = String(event.data)
      setLast(value)
      record('broadcast', 'info', `收到广播：${value}`)
    }
    return () => {
      channel.onmessage = null
      channel.close()
      channelRef.current = null
    }
  }, [enabled, record])

  const send = () => {
    const channel = channelRef.current
    if (!channel) {
      record('broadcast', 'error', '广播通道未开启')
      return
    }
    channel.postMessage(message)
    record('broadcast', 'success', `已广播：${message}`)
  }

  if (!enabled) return <Text type="secondary" className="wad__hint">实验已关闭：BroadcastChannel 已释放，不再接收其他标签页消息。</Text>

  return (
    <>
      <Space.Compact style={{ width: '100%' }}>
        <Input value={message} onChange={(event) => setMessage(event.target.value)} />
        <Button type="primary" onClick={send}>广播</Button>
      </Space.Compact>
      <Space wrap>
        <Tag color="blue">最近收到：{last}</Tag>
        <Text type="secondary">再开一个同源标签页并开启同一实验，即可互收消息。</Text>
      </Space>
      <pre className="wad__code">{`const channel = new BroadcastChannel('${CHANNEL_NAME}')
channel.postMessage(message)
channel.onmessage = (e) => setLast(e.data)`}</pre>
    </>
  )
}

/** 本地存储 */
function StorageCase({ enabled, record }) {
  const [text, setText] = useState('')
  const [saved, setSaved] = useState('—')

  const write = () => {
    try {
      if (typeof localStorage === 'undefined') throw new Error('当前环境无 localStorage')
      localStorage.setItem(STORAGE_KEY, text)
      setSaved(text)
      record('storage', 'success', `已写入：${text}`)
    } catch (error) {
      record('storage', 'error', `写入失败：${error.message || error}`)
    }
  }

  const read = () => {
    try {
      if (typeof localStorage === 'undefined') throw new Error('当前环境无 localStorage')
      const value = localStorage.getItem(STORAGE_KEY) ?? '—'
      setSaved(value)
      record('storage', 'info', value === '—' ? '没有已存内容' : `读到：${value}`)
    } catch (error) {
      record('storage', 'error', `读取失败：${error.message || error}`)
    }
  }

  const remove = () => {
    try {
      if (typeof localStorage === 'undefined') throw new Error('当前环境无 localStorage')
      localStorage.removeItem(STORAGE_KEY)
      setSaved('—')
      record('storage', 'info', '已删除存储项')
    } catch (error) {
      record('storage', 'error', `删除失败：${error.message || error}`)
    }
  }

  if (!enabled) return <Text type="secondary" className="wad__hint">实验已关闭：开启后可读写本地存储。</Text>

  return (
    <>
      <Space.Compact style={{ width: '100%' }}>
        <Input value={text} onChange={(event) => setText(event.target.value)} placeholder="要保存的内容" />
        <Button type="primary" onClick={write}>写入</Button>
      </Space.Compact>
      <Space wrap>
        <Button onClick={read}>读取</Button>
        <Button danger onClick={remove}>删除</Button>
        <Tag>当前值：{saved}</Tag>
      </Space>
      <Paragraph type="secondary" className="wad__hint">同源页面共享；隐私模式下写入可能抛错，错误会原样进日志。</Paragraph>
      <pre className="wad__code">{`localStorage.setItem('${STORAGE_KEY}', text)
const value = localStorage.getItem('${STORAGE_KEY}')`}</pre>
    </>
  )
}

/** 五项新增能力的卡片集合；ids 让页面可以按分组挑选，避免一个分组里塞满所有新卡 */
export default function NativeExtrasCase({ ids, state, capabilityMap, onSelect, record }) {
  const cardProps = (id) => ({
    id,
    state,
    capabilityMap,
    selected: state.selected === id,
    onSelect,
  })
  const enabled = (id) => Boolean(state.master && state.items[id].enabled)
  const cards = {
    online: (
      <LabCard {...cardProps('online')} title="⑩ 在线状态：online / offline">
        <OnlineCase enabled={enabled('online')} record={record} />
      </LabCard>
    ),
    mediaQuery: (
      <LabCard {...cardProps('mediaQuery')} title="⑪ 媒体查询：matchMedia">
        <MediaQueryCase enabled={enabled('mediaQuery')} record={record} />
      </LabCard>
    ),
    speech: (
      <LabCard {...cardProps('speech')} title="⑫ 语音合成：Speech Synthesis">
        <SpeechCase enabled={enabled('speech')} record={record} />
      </LabCard>
    ),
    broadcast: (
      <LabCard {...cardProps('broadcast')} title="⑬ 跨标签页广播：BroadcastChannel">
        <BroadcastCase enabled={enabled('broadcast')} record={record} />
      </LabCard>
    ),
    storage: (
      <LabCard {...cardProps('storage')} title="⑭ 本地存储：localStorage">
        <StorageCase enabled={enabled('storage')} record={record} />
      </LabCard>
    ),
  }

  return <>{ids.map((id) => (cards[id] ? <Fragment key={id}>{cards[id]}</Fragment> : null))}</>
}
