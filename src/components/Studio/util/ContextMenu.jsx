import { useEffect, useRef, useState } from 'react'

/**
 * 右键上下文菜单：在包裹区域内右键弹出菜单，点击任意处或滚动即关闭。
 * 思路来自 iws-web 的 ContextMenuWrapper，去业务重写。
 */
/**
 * 右键上下文菜单组件：包裹区域内右键弹出自定义菜单，全局点击/再右键/滚动即关闭。
 * @param {Array<{key:string, label:ReactNode, onClick?:Function}>} [menu] - 菜单项
 * @param {ReactNode} children - 被包裹的触发区域
 * @param {string} [className] - 追加到根节点的类名
 * @returns {JSX.Element} 右键菜单包裹节点
 */
export default function ContextMenu({ menu = [], children, className }) {
  const [pos, setPos] = useState(null)

  // 菜单弹出时挂全局关闭监听，任意点击/右键/滚动即收起
  useEffect(() => {
    if (!pos) return undefined
    // 关闭菜单
    const close = () => setPos(null)
    window.addEventListener('click', close)
    window.addEventListener('contextmenu', close)
    window.addEventListener('scroll', close, true)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('contextmenu', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [pos])

  // 右键：阻止默认菜单，记录坐标弹出自定义菜单
  const onContext = (e) => {
    e.preventDefault()
    setPos({ x: e.clientX, y: e.clientY })
  }

  return (
    <span ref={useRef(null)} className={className} onContextMenu={onContext} style={{ display: 'inline-block' }}>
      {children}
      {pos && (
        <ul className="st-ctxmenu" style={{ left: pos.x, top: pos.y }}>
          {menu.map((m) => (
            <li key={m.key} onClick={() => { m.onClick?.(); setPos(null) }}>{m.label}</li>
          ))}
        </ul>
      )}
    </span>
  )
}
