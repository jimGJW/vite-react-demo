/**
 * useAgentTrace.js · console 开关的「容器」：状态与装配都在这层，视图层只做展示
 * ===============================================================
 * 为什么要有这个 hook：
 *   以前 TraceControl 自己 import shared/trace.js 并读写模块级状态 —— 于是
 *   views/ 里出现了一个「知道全局状态」的组件，视图层就不再是纯渲染了，
 *   想把这套 UI 搬到别的页面/项目时，会被 shared/ 这条线拽住。
 *
 * 现在的分工：
 *   · 本文件（frontend/hooks，允许接 shared）持有开关状态，负责读写 trace.js；
 *   · views/TraceControl 只吃 props（frontend / backend）并回调 onChange，
 *     不 import shared、不读模块状态；
 *   · 页面负责把两者接起来（一行 <TraceControl {...trace} />）。
 *
 * 边界依据：tests/unit/agent-boundary.test.mjs「frontend/views 只渲染」。
 */
import { useCallback, useState } from 'react'
import {
  getAgentTraceState, setAgentTraceBackend, setAgentTraceFrontend,
} from '@/features/agent-ui/shared/trace.js'

/**
 * 前后端 console 开关状态（全局共享，写在 shared/trace.js 的模块级变量里）。
 *
 * @returns {{
 *   frontend: boolean,
 *   backend: boolean,
 *   set: (side: 'frontend'|'backend', on: boolean) => void,
 * }} 当前状态与切换函数
 */
export function useAgentTrace() {
  /* 初值直接从 trace.js 读：它已经处理了 localStorage 与 window 逃生口 */
  const [state, setState] = useState(() => getAgentTraceState())

  /**
   * 切换某一侧的开关。写进 trace.js 后回读一次，保证 UI 与真实状态一致
   * （trace.js 里 master 逃生口可能强制全开，回读才不会显示成「已关」）。
   *
   * @param {'frontend'|'backend'} side 哪一侧
   * @param {boolean} on 是否开启
   * @returns {void}
   */
  const set = useCallback((side, on) => {
    if (side === 'frontend') setAgentTraceFrontend(on)
    else setAgentTraceBackend(on)
    setState(getAgentTraceState())
  }, [])

  return { frontend: state.frontend, backend: state.backend, set }
}
