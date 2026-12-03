/**
 * I18nProvider.jsx · 多语言 Provider
 * ===============================================================
 * 全 App 最外层的语言状态管理者（挂载于 main.jsx）：持有当前语种、持久化选择，
 * 并同步 <html lang>（不在 React 树内，只能手动刷）。
 * ⚠ document.title / meta description / keywords / OG 已移交 @lib/pageMeta 按路由写入，
 *   本 Provider 不再碰 head 文案，避免切语言冲掉页面专属 meta。
 * 语言包装载策略：zh-CN eager 内置即用；其余 9 个语种经 ensureLang 动态 import 按需装载，
 * 未就绪期间 t() 自动回退简体中文（translate 的兜底链），装载完成后无闪烁切换。
 * ⚠ 新增/修改翻译键一律走 scripts/i18n-set.mjs，不要手改语言包文件。
 * 改坏影响：全站文案回退异常、切语言闪烁或 title/lang 不同步。
 */
import { useEffect, useRef, useState } from 'react'
import {
  I18nContext, DEFAULT_LANG, isSupportedLang,
  ensureLang, isLangLoaded,
} from './index.js'

const LS_KEY = 'app.lang.v1'

/** 读取持久化语种：localStorage → 浏览器语言 → 默认简体中文 */
function readInitialLang() {
  try {
    const saved = localStorage.getItem(LS_KEY)
    if (saved && isSupportedLang(saved)) return saved
  } catch { /* 隐私模式等场景下忽略 */ }
  try {
    const nav = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
    /* 浏览器语言就近映射：zh-hant-* → 繁体，en-* → 英语，其余落简体 */
    if (nav.startsWith('zh')) {
      return /hant|tw|hk|mo/.test(nav) ? 'zh-TW' : 'zh-CN'
    }
    const base = nav.split('-')[0]
    if (isSupportedLang(base)) return base
  } catch { /* ignore */ }
  return DEFAULT_LANG
}

/**
 * 语言 Provider：全App 最外层挂载（main.jsx）。
 * 职责：① 持有当前语种并持久化 ② 同步 <html lang>（无障碍 / 浏览器翻译提示）
 * ③ 非默认语种的语言包按需装载：先 ensureLang 再提交状态，未就绪期间 t() 自动
 *   回退简体中文（translate 的兜底链），装载完成无闪烁切换。
 */
export default function I18nProvider({ children }) {
  /* 初始语种：仅当语言包已同步就绪（目前只有 zh-CN eager 内置）才直接采用，
     其余先落默认语种渲染，包装载完成后再切——避免整屏渲染一堆键名 */
  const [lang, setLangState] = useState(() => {
    const initial = readInitialLang()
    return isLangLoaded(initial) ? initial : DEFAULT_LANG
  })
  /* 异步装载竞态守卫：连续切换语种时只有最后一次装载允许提交状态 */
  const seqRef = useRef(0)

  /* 首帧后补装载持久化/浏览器语种（若不是当前已就绪语种） */
  useEffect(() => {
    const target = readInitialLang()
    if (target === lang) return undefined
    const seq = ++seqRef.current
    ensureLang(target).then(() => {
      if (seqRef.current === seq) setLangState(target)
    })
    return undefined
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    /* title / description / keywords / OG 由 @lib/pageMeta 集中注册表经 usePageMeta 按路由写入。
       此处不再写全局文案——否则切语言时会用 shell.docTitle/metaDesc 冲掉页面专属 meta。
       shell.docTitle / shell.metaDesc 两个 i18n 键保留兼容（index.html 首屏与历史引用），不再逐路由生效。 */
  }, [lang])

  /**
   * 切换语种：持久化到 localStorage；内置语种直接提交，
   * 非内置语种先 ensureLang 异步装载再提交。seqRef 竞态守卫保证连续切换时
   * 只有最后一次装载允许提交状态，避免旧语种回灌覆盖新选择。
   */
  const setLang = (next) => {
    if (!isSupportedLang(next) || next === lang) return
    try { localStorage.setItem(LS_KEY, next) } catch { /* ignore */ }
    if (isLangLoaded(next)) {
      setLangState(next)
      return
    }
    const seq = ++seqRef.current
    ensureLang(next).then(() => {
      if (seqRef.current === seq) setLangState(next)
    })
  }

  return <I18nContext.Provider value={{ lang, setLang }}>{children}</I18nContext.Provider>
}
