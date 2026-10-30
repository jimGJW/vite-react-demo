import { useRef } from 'react'
import { useFullscreen } from './useFullscreen.js'
import { useI18n } from '@i18n/index.js'

/**
 * 全屏容器：把 children 包进可全屏的区域，并提供触发按钮（或用 renderTrigger 自定义）。
 */
/**
 * 全屏容器组件：children 区域可一键进入/退出浏览器全屏，触发按钮可自定义。
 * @param {ReactNode} children - 被全屏化的内容
 * @param {string} [className] - 追加到根节点的类名
 * @param {Function} [renderTrigger] - 自定义触发器 ({isFull, toggle}) => ReactNode
 * @returns {JSX.Element} 全屏容器节点
 */
export default function Fullscreen({ children, className, renderTrigger }) {
  const { t } = useI18n()
  const ref = useRef(null)
  const { isFull, toggle } = useFullscreen(ref)
  return (
    <div ref={ref} className={className}>
      <div className="st-fullscreen__bar">
        {renderTrigger ? (
          renderTrigger({ isFull, toggle })
        ) : (
          <button type="button" className="st-fullscreen__btn" onClick={toggle}>
            {isFull ? t('studio.comp.fsExit') : t('studio.comp.fsEnter')}
          </button>
        )}
      </div>
      {children}
    </div>
  )
}
