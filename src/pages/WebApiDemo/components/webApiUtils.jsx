/**
 * WebApiDemo webApiUtils · 浏览器 API 演示的表格列与环境探测工具
 * ===============================================================
 * 做什么：能力探测表格列工厂（makeCapabilityColumns）与一次性环境快照
 * （readEnv：全屏/唤醒锁/定位/通知/分享/网络/剪贴板/震动/在线/媒体查询/语音/广播/存储）。
 * 关键约定：所有探测都做 SSR/沙箱防御（typeof 判断），浏览器不支持的
 * 能力明确返回 false 而不是抛错。
 * 依赖/插件：antd（Tag 支持/不支持徽标）。
 */

import { Tag } from 'antd'

/**
 * 能力探测表格列工厂。
 * @param {Function} t - i18n 翻译函数（表头与徽标文案随语言切换）
 * @returns {Array<object>} antd Table 的 columns 配置
 */
export function makeCapabilityColumns(t) {
  return [
    { title: t('webApi.colCapability'), dataIndex: 'name', key: 'name', width: 150 },
    { title: t('webApi.colDesc'), dataIndex: 'desc', key: 'desc' },
    {
      title: t('webApi.colSupported'),
      dataIndex: 'supported',
      key: 'supported',
      width: 78,
      render: (v) => (v ? <Tag color="green">{t('webApi.supportedYes')}</Tag> : <Tag color="default">{t('webApi.supportedNo')}</Tag>),
    },
  ]
}

/* 环境快照：一次性读取，不随渲染变化 */
/**
 * 读取当前环境的十三项浏览器能力支持情况。
 * @returns {Record<string, boolean>} 能力名 → 是否支持
 */
export function readEnv() {
  const hasNav = typeof navigator !== 'undefined'
  const hasDoc = typeof document !== 'undefined'
  return {
    fullscreenEnabled: hasDoc && typeof document.documentElement.requestFullscreen === 'function',
    wakeLock: hasNav && 'wakeLock' in navigator,
    geolocation: hasNav && 'geolocation' in navigator,
    Notification: typeof Notification !== 'undefined',
    share: hasNav && typeof navigator.share === 'function',
    connection: hasNav && Boolean(navigator.connection),
    clipboard: hasNav && Boolean(navigator.clipboard),
    vibrate: hasNav && typeof navigator.vibrate === 'function',
    online: hasNav && 'onLine' in navigator,
    matchMedia: typeof window !== 'undefined' && typeof window.matchMedia === 'function',
    speechSynthesis: typeof window !== 'undefined' && 'speechSynthesis' in window,
    broadcastChannel: typeof BroadcastChannel !== 'undefined',
    storage: (() => {
      try {
        return typeof localStorage !== 'undefined' && Boolean(localStorage)
      } catch {
        return false
      }
    })(),
  }
}

/**
 * 浏览器原生能力实验室。
 * 每个能力都给出 supported 状态 —— 不支持时明确告知，而不是点了没反应。
 */
