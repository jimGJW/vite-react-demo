/**
 * VoiceMicButton · 对话输入框的紧凑语音按钮（中英双语 / 在线+离线双引擎）
 * ===============================================================
 * 谁在用它：features/agent-ui 两个案例页共用的 ChatComposer 底部输入区。
 * 改坏影响：AG-UI / A2UI 的语音输入无法转写、或转写后送不进 Agent。
 * 关键约定：本组件只产出「文字」，不碰协议 / 不请求后端 / 不自己造 id；
 *   识别完成经 onTranscript(text) 回传，由调用方决定回填与发送。
 * 数据来源：麦克风音频；在线 = Web Speech API（语言随中/英切换），
 *   离线 = 本地 Whisper（useWhisperRecorder，语言同样随中/英切换，语音不出本机）。
 * 依赖/插件：react（Hooks）、antd（Dropdown / Tooltip）、@/hooks/useWhisperRecorder。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Dropdown, Tooltip } from 'antd'
import { CheckOutlined } from '@ant-design/icons'
import useWhisperRecorder from '@/hooks/useWhisperRecorder.jsx'
import './index.scss'

/**
 * 双语语言表：web = Web Speech API 的 BCP-47 标签；whisper = 本地模型语言名。
 * 两个引擎认同一份选择，用户切一次语言，两端同时生效。
 */
const VOICE_LANGS = [
  { key: 'zh', label: '中文', short: '中', web: 'zh-CN', whisper: 'chinese' },
  { key: 'en', label: 'English', short: 'EN', web: 'en-US', whisper: 'english' },
]

/** 取浏览器 SpeechRecognition 构造器（SSR / 不支持时返回 null） */
const getSpeechRecognition = () => {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

/** 麦克风图标（线性描边，跟随主题色） */
const MicIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
)

/** 停止图标（实心方块） */
const StopIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
)

/**
 * 紧凑语音按钮。
 *
 * @param {object} props
 * @param {Function} [props.onTranscript] 识别完成回调 (text) => void
 * @param {boolean} [props.disabled=false] 禁用（生成中）
 * @param {string} [props.className=''] 附加类名
 * @returns {JSX.Element} 按钮 + 语言/引擎菜单 + 错误气泡
 */
export default function VoiceMicButton({ onTranscript, disabled = false, className = '' }) {
  const [langKey, setLangKey] = useState('zh')
  const [engine, setEngine] = useState(() => (getSpeechRecognition() ? 'web' : 'local'))
  const [webBusy, setWebBusy] = useState(false)
  const [error, setError] = useState('')

  const recognitionRef = useRef(null)
  const onTranscriptRef = useRef(onTranscript)
  useEffect(() => {
    onTranscriptRef.current = onTranscript
  }, [onTranscript])

  const webSupported = !!getSpeechRecognition()
  const currentLang = VOICE_LANGS.find((item) => item.key === langKey) || VOICE_LANGS[0]

  /** 识别落定：只回传文字，交给调用方回填 / 发送 */
  const commit = useCallback((chunk) => {
    const text = String(chunk || '').trim()
    if (!text) return
    setError('')
    onTranscriptRef.current?.(text)
  }, [])

  /** 停在线识别：断掉回调，避免识别结束的竞态再改状态 */
  const stopWeb = useCallback(() => {
    const rec = recognitionRef.current
    recognitionRef.current = null
    if (!rec) return
    rec.onresult = null
    rec.onerror = null
    rec.onend = null
    try {
      rec.stop()
    } catch {
      /* ignore */
    }
    setWebBusy(false)
  }, [])

  /** 起在线识别：说完一句（final）即停并回传，不做连续监听 */
  const startWeb = useCallback(() => {
    const SpeechRecognition = getSpeechRecognition()
    if (!SpeechRecognition) {
      setError('当前浏览器不支持在线语音识别，可在菜单切换到离线识别')
      return
    }
    const rec = new SpeechRecognition()
    rec.lang = currentLang.web
    rec.continuous = false
    rec.interimResults = false
    rec.maxAlternatives = 1
    recognitionRef.current = rec
    setWebBusy(true)
    setError('')

    rec.onresult = (event) => {
      let finalText = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalText += event.results[i][0].transcript
      }
      if (finalText) commit(finalText)
      stopWeb()
    }
    rec.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('未获得麦克风权限，请在地址栏允许后重试')
      } else if (event.error === 'network') {
        setError('在线识别服务不可用，可在菜单切换到离线识别')
      } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
        setError(`识别出错（${event.error}），请重试`)
      }
      setWebBusy(false)
    }
    rec.onend = () => {
      recognitionRef.current = null
      setWebBusy(false)
    }
    try {
      rec.start()
    } catch {
      setError('无法启动在线语音识别，请重试或切换到离线识别')
      recognitionRef.current = null
      setWebBusy(false)
    }
  }, [currentLang.web, commit, stopWeb])

  /** 离线识别：语言名透给 Whisper，覆盖 onResult 的提交逻辑 */
  const local = useWhisperRecorder({ onResult: commit, language: currentLang.whisper })

  const busy = webBusy || local.recording || local.recognizing
  const shownError = error || local.error

  /** 点麦克风：按当前引擎开始 / 停止 */
  const toggle = () => {
    if (disabled) return
    if (engine === 'web') {
      if (webBusy) stopWeb()
      else startWeb()
      return
    }
    if (local.recording) local.stop()
    else if (!local.recognizing) {
      setError('')
      local.start()
    }
  }

  /** 菜单：切语言或引擎都先停掉当前识别，避免半句串到新语言里 */
  const handleMenuClick = ({ key }) => {
    if (key.startsWith('lang:')) {
      const next = key.slice(5)
      if (next === langKey) return
      stopWeb()
      if (local.recording) local.stop()
      setLangKey(next)
      setError('')
      return
    }
    if (key.startsWith('engine:')) {
      const next = key.slice(7)
      if (next === engine) return
      stopWeb()
      if (local.recording) local.stop()
      setEngine(next)
      setError('')
    }
  }

  /** 引擎切换前的通用清理：组件卸载时不能留着麦克风或识别句柄 */
  useEffect(() => () => {
    const rec = recognitionRef.current
    if (rec) {
      rec.onresult = null
      rec.onerror = null
      rec.onend = null
      try {
        rec.stop()
      } catch {
        /* ignore */
      }
    }
  }, [])

  const menuItems = [
    {
      type: 'group',
      label: '识别语言',
      children: VOICE_LANGS.map((item) => ({
        key: `lang:${item.key}`,
        label: item.label,
        icon: item.key === langKey ? <CheckOutlined /> : null,
      })),
    },
    {
      type: 'group',
      label: '识别引擎',
      children: [
        { key: 'engine:web', label: '在线识别（浏览器原生）', disabled: !webSupported },
        { key: 'engine:local', label: '离线识别（本地 Whisper）', disabled: !local.supported },
      ],
    },
  ]

  const tip = busy
    ? '点击停止识别'
    : `语音输入 · ${currentLang.label} · ${engine === 'web' ? '在线识别' : '离线识别'}（识别后自动发送）`

  return (
    <div className={`voice-mic ${className}`}>
      <Tooltip title={tip}>
        <button
          type="button"
          className={`voice-mic__btn${busy ? ' is-active' : ''}`}
          onClick={toggle}
          disabled={disabled}
          aria-label={busy ? '停止语音识别' : '开始语音输入'}
        >
          {busy ? <StopIcon /> : <MicIcon />}
        </button>
      </Tooltip>
      <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }} trigger={['click']} placement="topRight">
        <button type="button" className="voice-mic__lang" disabled={disabled} aria-label="切换语音语言或引擎">
          {currentLang.short}
        </button>
      </Dropdown>
      {shownError ? <div className="voice-mic__error">{shownError}</div> : null}
    </div>
  )
}
