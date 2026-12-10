/**
 * WebApi/hooks · 浏览器原生能力 Hooks 集合
 * ===============================================================
 * 谁在用它：WebApi 演示页及需要原生能力的页面（全屏/防休眠/定位/通知/分享/网络/震动）。
 * 改坏影响：对应原生能力入口失效或 SSR 报错。
 * 数据来源：各浏览器原生 API（document/navigator），无网络请求。
 * 关键约定：每个 Hook 返回 supported 字段（不支持时页面给说明而非静默失败）；
 *   全部访问带 typeof 保护保证 SSR 安全。
 * 依赖/插件：react（Hooks），零第三方依赖。
 */
import { useCallback, useEffect, useRef, useState } from 'react'

/* =====================================================================
   浏览器原生能力 Hooks

   通用约定：
     · 每个 Hook 都返回 supported 字段，不支持时页面直接给出说明，而不是静默失败；
     · SSR 安全 —— 所有 navigator / document 访问都带 typeof 保护；
     · 内部状态放 state，不放 ref（WakeLock 的 sentinel 只在回调里用，不返回）。
   ===================================================================== */

/**
 * 全屏切换。
 * @param {object} [targetRef] 要全屏的元素；不传则全屏整个文档
 */
export function useFullscreen(targetRef) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    // 监听 fullscreenchange 事件同步全屏状态（Esc 退出也要反映出来）
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const supported = typeof document !== 'undefined'
    && typeof document.documentElement.requestFullscreen === 'function'

  /** 切换全屏：已全屏则退出，否则对目标元素（缺省整个文档）进入全屏 */
  const toggle = useCallback(() => {
    if (typeof document === 'undefined') return
    if (document.fullscreenElement) {
      document.exitFullscreen()
      return
    }
    const el = targetRef && targetRef.current
    if (el && typeof el.requestFullscreen === 'function') el.requestFullscreen()
    else document.documentElement.requestFullscreen?.()
  }, [targetRef])

  return { isFullscreen, toggle, supported }
}

/**
 * Screen Wake Lock：阻止屏幕休眠。
 * 页面隐藏时浏览器会自动释放，回到前台需要重新申请 —— 这点在 returned 的
 * autoReleaseHint 里说明，避免调用方以为锁一直有效。
 */
export function useWakeLock() {
  const [active, setActive] = useState(false)
  const [error, setError] = useState('')
  const sentinelRef = useRef(null)

  const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator

  /** 申请屏幕常亮锁；不支持或失败时写入 error 并返回 false */
  const request = useCallback(async () => {
    if (!supported) {
      setError('当前浏览器不支持 Screen Wake Lock（Safari 低版本 / 非安全上下文）')
      return false
    }
    try {
      const sentinel = await navigator.wakeLock.request('screen')
      sentinelRef.current = sentinel
      sentinel.addEventListener('release', () => setActive(false))
      setActive(true)
      setError('')
      return true
    } catch (err) {
      setError(String((err && err.message) || err))
      return false
    }
  }, [supported])

  /** 主动释放常亮锁并复位 active 状态 */
  const release = useCallback(() => {
    const sentinel = sentinelRef.current
    if (sentinel && typeof sentinel.release === 'function') sentinel.release()
    sentinelRef.current = null
    setActive(false)
  }, [])

  /* 卸载时务必释放，否则锁会一直挂着 */
  useEffect(() => () => {
    const sentinel = sentinelRef.current
    if (sentinel && typeof sentinel.release === 'function') sentinel.release()
    sentinelRef.current = null
  }, [])

  return { active, error, supported, request, release }
}

/**
 * 地理定位：一次性获取当前坐标。
 * @param {Function} [onResult] 可选结果回调 (level, message)，供实验室写日志
 */
export function useGeolocation(onResult) {
  const [state, setState] = useState({ loading: false, coords: null, error: '' })

  const supported = typeof navigator !== 'undefined' && 'geolocation' in navigator

  /** 发起一次定位请求，结果写入 state（loading/coords/error），同时回流日志 */
  const locate = useCallback(() => {
    if (!supported) {
      setState({ loading: false, coords: null, error: '当前环境不支持地理定位' })
      if (typeof onResult === 'function') onResult('error', '当前环境不支持地理定位')
      return
    }
    setState((prev) => ({ ...prev, loading: true, error: '' }))
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({ loading: false, coords: pos.coords, error: '' })
        if (typeof onResult === 'function') onResult('success', '定位成功，已取到坐标')
      },
      (err) => {
        const message = err.message || '定位失败或被拒绝'
        setState({ loading: false, coords: null, error: message })
        if (typeof onResult === 'function') onResult('error', message)
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 },
    )
  }, [supported, onResult])

  return { ...state, supported, locate }
}

/** 系统通知：授权 + 发送 */
export function useNotification() {
  const supported = typeof Notification !== 'undefined'
  const [permission, setPermission] = useState(
    supported ? Notification.permission : 'unsupported',
  )

  /** 请求通知权限，返回 'granted' / 'denied' / 'default' / 'unsupported' */
  const request = useCallback(async () => {
    if (!supported) return 'unsupported'
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }, [supported])

  /** 发送系统通知；未授权或不支持时返回 false */
  const notify = useCallback((title, options) => {
    if (!supported || permission !== 'granted') return false
    new Notification(title, options)
    return true
  }, [supported, permission])

  return { supported, permission, request, notify }
}

/** Web Share：调起系统分享面板 */
export function useShare() {
  const supported = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  /** 调起系统分享面板；用户取消也会返回 false（不算错误） */
  const share = useCallback(async (data) => {
    if (!supported) return false
    try {
      await navigator.share(data)
      return true
    } catch {
      return false                 // 用户取消也会走这里，不算错误
    }
  }, [supported])

  return { supported, share }
}

/**
 * 网络信息（Network Information API）。
 * 初值在 useState 惰性初始化里读，effect 只挂监听 ——
 * 避免在 effect 里同步 setState 触发 React Compiler 告警。
 */
function readConnection() {
  if (typeof navigator === 'undefined') return null
  const conn = navigator.connection
  if (!conn) return null
  return {
    effectiveType: conn.effectiveType || '',
    downlink: typeof conn.downlink === 'number' ? conn.downlink : 0,
    rtt: typeof conn.rtt === 'number' ? conn.rtt : 0,
    saveData: Boolean(conn.saveData),
  }
}

/**
 * 网络信息（Network Information API）：连接类型/下行速率/往返时延/省流模式。
 * 初值在 useState 惰性初始化里读取，effect 只挂监听——
 * 避免在 effect 里同步 setState 触发 React Compiler 告警。
 * @param {boolean} [enabled=true] 关闭时解绑监听，供实验室「开启/关闭」使用
 * @returns {{effectiveType:string,downlink:number,rtt:number,saveData:boolean}|null}
 *   浏览器不支持时返回 null
 */
export function useNetworkInfo(enabled = true) {
  const [info, setInfo] = useState(readConnection)

  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined') return undefined
    const conn = navigator.connection
    if (!conn || typeof conn.addEventListener !== 'function') return undefined

    // 网络类型变化时重新读取一次连接信息
    const sync = () => setInfo(readConnection())
    conn.addEventListener('change', sync)
    return () => conn.removeEventListener('change', sync)
  }, [enabled])

  return info
}

/** 设备震动 */
export function useVibrate() {
  const supported = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
  /** 触发设备震动；不支持时返回 false */
  const vibrate = useCallback((pattern) => {
    if (!supported) return false
    return navigator.vibrate(pattern)
  }, [supported])
  return { supported, vibrate }
}
