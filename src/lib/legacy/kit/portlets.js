/**
 * legacy/kit/portlets.js · 移植组件元数据与源文件索引（纯数据，无 JSX 依赖）
 * ===============================================================
 * 用户诉求：「也包括一些好用的使用的方法」「最后再把好用可用的 function
 * 也解析独立出来」。
 *
 * 这里把「移植组件」拆成两层，与 methods.js 同构：
 *   - 本文件（kit/portlets.js）：**纯数据**——有哪些移植组件、来自哪个旧项目的哪个源文件、
 *     源文件脱敏后的真实代码。Node 单测可直接 import 做交叉核对。
 *   - src/components/LegacyPortlets/registry.js：**把 React 组件挂到元数据上**，
 *     只有浏览器侧页面才 import。
 *
 * 为什么要独立出来：组件与方法是「可复用资产」，不属于任何一个功能页；
 * 任何页面想展示移植组件，直接 import registry，不要复制一份。
 */

import { PROJECTS } from '@lib/legacy/index.js'

/**
 * 移植组件元数据。
 *
 * 每条登记：来源项目 / 源文件路径 / 源行数 / 语言 / 一句话说明。
 * 源路径与下方 collectPortletSources() 的采集列表一一对应。
 */
export const PORTLET_META = []

/**
 * 在扫描结果里找出每个移植组件对应的源文件。
 * @returns {Array<object>} [{ id, file, lang, lines, code }]
 */
function collectPortletSources() {
  const out = []
  for (const meta of PORTLET_META) {
    const project = PROJECTS.find((p) => p.name === meta.project)
    if (!project) continue
    const all = [...project.modules, ...project.backendModules]
    /* 源文件名可能不带目录，用 endsWith 匹配 */
    const base = meta.source.split('/').pop()
    const hit = all.find((m) => m.snippet?.file?.endsWith(base))
    if (!hit?.snippet?.code) continue
    out.push({
      id: meta.id,
      file: hit.snippet.file,
      lang: hit.snippet.lang,
      lines: hit.snippet.total || hit.snippet.lines || 0,
      code: hit.snippet.code,
    })
  }
  return out
}

/** 全部移植组件源文件（已脱敏） */
export const PORTLET_SOURCES = collectPortletSources()

/** portlet id → 源文件 */
export const PORTLET_SOURCE_BY_ID = new Map(PORTLET_SOURCES.map((s) => [s.id, s]))

/** portlet id → 元数据 */
export const PORTLET_META_BY_ID = new Map(PORTLET_META.map((m) => [m.id, m]))
