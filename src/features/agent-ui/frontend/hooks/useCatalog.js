/**
 * frontend/hooks/useCatalog.js · 页面目录数据（唯一取数入口）
 * ===============================================================
 * 【页面怎么写】
 *   const { catalog, endpoints, domains, loading, error, source } = useCatalog('agui')
 *   catalog.intentExamples / catalog.generalExamples / catalog.scenarios
 *   catalog.workCases / catalog.sseExample / catalog.jsonlExample / catalog.datasetExample
 *   domains 是顶层的「业务域 → 数据集 → 案例 → 接口」映射，文档页渲染用
 *
 * 页面里不再出现任何 `import AGUI_WORK_CASES` —— 内容是接口返回的，
 * 后端改一条示例文案不用重新发前端版本。
 *
 * 【FE-05 · 前端学习注意点：Hook 只搬运，不加工】
 * 现象：有人图省事在 Hook 里写 `catalog.workCases.filter(...)`、`sort(...)`，
 *       甚至补一句「没有案例时显示这几条默认示例」。
 * 为什么危险：筛选规则、排序权重、默认文案一旦进了浏览器，就变成第二份业务口径；
 *       后端调整案例优先级时必须发前端版本，而且 SSR 首屏与 HTTP revalidate
 *       两路数据会走出不同结果（最难查的一类「刷新前后不一样」）。
 * 判断标准：本文件里除了「取字段 / 塞进 state」，不应出现任何数组加工或字符串拼接；
 *       页面要筛选就筛选**接口给的字段**，规则本身仍来自后端。
 * 真项目等价物：React Query / SWR 的 query 层，只负责缓存与失效，不做业务计算。
 * 关联守卫：agent-boundary.test.mjs「六个页面文件都从 useCatalog 取内容」 +
 *       「前端与页面里没有案例脚本 / 业务数值」。
 *
 * 【FE-02 · 前端学习注意点：首屏注水与 revalidate 是两件事】
 * 现象：初始 state 取 `readHydration()`（服务端渲染时注入的目录快照），
 *       挂载后再发一次真请求刷新，并把来源标成 'http'。
 * 为什么：首屏 HTML 要有内容、不能先空一帧；但注水数据可能已经过期，
 *       所以必须由 HTTP 再校验一次。只做前者会显示旧配置，只做后者会白屏闪一下。
 * 判断标准：`source` 字段能明确区分 'hydration' / 'http'，两者数据结构必须完全一致，
 *       页面不许针对其中一种写分支。
 * 真项目等价物：Next.js 的 getServerSideProps + SWR revalidateOnMount。
 * 关联守卫：agent-boundary.test.mjs「浏览器与 SSR 冒烟都在挂载前完成运行时装配」。
 */
import { useEffect, useState } from 'react'
import {
  createDefaultCatalogClient, readHydration,
} from '@/features/agent-ui/frontend/client/catalogClient.js'

/** 空目录：结构齐全，页面渲染时不必到处写可选链 */
const EMPTY_CATALOG = Object.freeze({
  scope: 'agui',
  intentExamples: [], generalExamples: [], scenarios: [], workCases: [], sseExample: '',
  jsonlExample: '', datasetExample: '{}',
  /* AgentLab */
  cats: [], knowledge: [], frameworks: [], prompts: [], streamText: {},
  streamMatrix: [], streamChannels: [], answerRules: [], answerSteps: [],
  /* KbQaLab */
  frames: [], portMap: [], props: [], usageSnippet: '', playgroundPresets: [], docs: [], scripts: [],
  /* ChatBot / AI 指南 */
  usage: '', protocol: '', groups: [],
  /* BackendPatterns 实现模式对照 */
  patterns: [], columns: [], sections: [], stats: {},
})

/**
 * 从注水快照里取某一页的目录。
 * @param {string} scope 'agui' | 'a2ui'
 * @returns {{catalog: object, endpoints: Array, intents: Array, skills: Array, domains: Array}} 初始数据
 */
function fromHydration(scope) {
  const data = readHydration()
  return {
    catalog: data?.catalogs?.[scope] || EMPTY_CATALOG,
    endpoints: data?.endpoints || [],
    intents: data?.intents || [],
    skills: data?.skills || [],
    domains: data?.domains || [],
  }
}

/**
 * 取目录数据 Hook。
 * @param {string} [scope='agui'] 页面范围
 * @returns {{catalog: object, endpoints: Array, intents: Array, skills: Array,
 *   domains: Array, loading: boolean, error: string|null, source: string}} 目录状态
 */
export function useCatalog(scope = 'agui') {
  const [state, setState] = useState(() => ({
    ...fromHydration(scope), loading: true, error: null, source: 'hydration',
  }))

  useEffect(() => {
    let alive = true
    createDefaultCatalogClient().load().then((res) => {
      if (!alive) return
      if (!res.ok) {
        setState((prev) => ({ ...prev, loading: false, error: res.error }))
        return
      }
      const data = res.payload
      setState({
        catalog: data.catalogs?.[scope] || EMPTY_CATALOG,
        endpoints: data.endpoints || [],
        intents: data.intents || [],
        skills: data.skills || [],
        domains: data.domains || [],
        loading: false,
        error: null,
        source: 'http',
      })
    })
    return () => { alive = false }
  }, [scope])

  return state
}
