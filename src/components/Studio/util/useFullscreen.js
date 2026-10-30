import { useCallback, useEffect, useState } from 'react'

/**
 * 全屏 Hook：对指定元素调用 Fullscreen API，并同步当前全屏状态。
 * 来自某存量后台项目的全屏写法（多前缀兼容），收敛为 Hook。
 */
/**
 * 全屏 Hook：对指定元素进入/退出浏览器全屏，并随 fullscreenchange 同步状态。
 * @param {React.RefObject<HTMLElement>} targetRef - 目标元素 ref
 * @returns {{isFull:boolean, enter:Function, exit:Function, toggle:Function}} 全屏状态与操作
 */
export function useFullscreen(targetRef) {
  const [isFull, setIsFull] = useState(false)

  // 进入全屏：对目标元素调用 requestFullscreen
  const enter = useCallback(() => {
    const el = targetRef.current
    if (el?.requestFullscreen) el.requestFullscreen()
  }, [targetRef])

  // 退出全屏
  const exit = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
  }, [])

  // 监听 fullscreenchange，同步当前全屏状态
  useEffect(() => {
    // fullscreenchange 回调：把 document.fullscreenElement 同步进 isFull 状态
    const onChange = () => setIsFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  // 切换全屏状态：全屏中则退出，否则进入
  return { isFull, enter, exit, toggle: () => (isFull ? exit() : enter()) }
}
