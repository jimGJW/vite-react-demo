/**
 * usePageMeta · 路由驱动的页面 head 元数据同步
 * ===============================================================
 * 挂载在 App 顶层（BrowserRouter 内），监听 location.pathname 变化，
 * 从 @lib/pageMeta 的集中注册表取当前页面 meta 写入 document.head。
 *
 * 为什么放在 App 而不是各页面：/login 在 Layout 外、'*' 会重定向到 /404，
 * 顶层监听能覆盖全部路由，页面无需各自写 useEffect。
 *
 * ⚠ 与 I18nProvider 的分工：i18n 只同步 <html lang>，不再写 title/description，
 *   否则切语言时会用全局文案冲掉页面专属 meta（改 I18nProvider 前先读此处）。
 * 改坏影响：浏览器标签页标题 / 搜索摘要 / 分享卡片显示错误或不随路由更新。
 */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getPageMeta, writeHeadMeta } from '@lib/pageMeta.js'

/**
 * 监听路由变化并把页面 meta 写入 document.head（title / description / keywords / OG）。
 * 返回值固定为 void——它是副作用 hook，不承载状态。
 */
export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    writeHeadMeta(getPageMeta(pathname))
  }, [pathname])
}
