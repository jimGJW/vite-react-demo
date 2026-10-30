/**
 * 函数图谱 · 索引加载 hook —— 一次性拉取 public/data/function-index.json，进程内缓存。
 *
 * 与 useCityGazetteer 同一套做法（静态产物、不轮询、不重试）：
 *   - 模块级单飞 promise，避免多处挂载发多次请求；
 *   - 惰性初始化读缓存结果，命中时首帧就有数据，绕开「effect 里同步 setState」；
 *   - 产物约 1.6MB（含函数体源码片段），只在进入 /functions 页时才拉，不拖慢首屏。
 */

import { useEffect, useState } from 'react'

const INDEX_URL = '/data/function-index.json'

/** 模块级缓存：null=未开始，Promise=请求中，对象=已加载成功 */
let cache = null
/** 缓存已解析的索引对象（供惰性初始化直接取） */
let resolved = null

/** 供测试与手动重载使用 */
export function resetFunctionIndexCache() {
  cache = null
  resolved = null
}

/**
 * 拉取并做结构校验：字段名换了要立刻报错，而不是让页面静默显示空白
 * @returns {Promise<object>} 索引对象
 */
function load() {
  return fetch(INDEX_URL)
    .then((r) => {
      if (!r.ok) throw new Error(`函数索引加载失败 HTTP ${r.status}`)
      return r.json()
    })
    .then((json) => {
      if (!json || !Array.isArray(json.functions)) throw new Error('函数索引格式不对（缺 functions 数组）')
      if (!json.functions.length) throw new Error('函数索引为空（产物可能被截断）')
      return json
    })
}

/** 启动一次单飞加载：失败清空缓存，下次调用会重试 */
function start() {
  if (!cache) {
    cache = load()
      .then((d) => {
        resolved = d
        return d
      })
      .catch((e) => {
        cache = null
        throw e
      })
  }
  return cache
}

/**
 * 加载并缓存函数索引：返回索引数据与加载状态
 *
 * 首帧若已命中模块级缓存则直接有数据，否则在 effect 里发起单飞加载。
 * 组件卸载后（alive 置 false）不再 setState，避免卸载后写状态的告警。
 *
 * @returns {{index: object|null, error: string|null, loading: boolean}} 索引 / 错误信息 / 是否加载中
 */
export function useFunctionIndex() {
  const [index, setIndex] = useState(resolved)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (resolved) return undefined // 已在首帧拿到，无需订阅
    let alive = true
    start().then(
      (d) => {
        if (alive) setIndex(d)
      },
      (e) => {
        if (alive) setError(String((e && e.message) || e))
      },
    )
    return () => {
      alive = false
    }
  }, [])

  return { index, error, loading: !index && !error }
}
