/**
 * ErrorBoundaryDemo errorBoundaryParts · 错误边界演示的「炸弹」与抛错组件
 * ===============================================================
 * 做什么：三类可控抛错源——渲染期 throw（Bomb）、事件/定时器/Promise 异步抛错
 * （AsyncThrower，经 useAsyncError 转回渲染期）、对照组直接 throw（NaiveThrower）。
 * 关键约定：Bomb 必须由 ErrorBoundary 包住才不白屏；NaiveThrower 用于演示
 * 「事件里的 throw 不会被 ErrorBoundary 捕获」这一 React 限制。
 * 依赖/插件：antd（Alert/Button/Space；React 19 需 v5-patch-for-react-19 补丁）。
 */

import { Alert, Button, Space } from 'antd'
import { useAsyncError } from '@components/ErrorBoundary/useAsyncError.js'
import { useI18n } from '@i18n/index.js'


/**
 * 渲染期炸弹：armed 为 true 时在渲染中直接 throw，触发上层 ErrorBoundary。
 * @param {object} props
 * @param {boolean} props.armed - 是否引爆
 * @param {string} props.label - 错误信息前缀（区分页面上的多个炸弹）
 * @returns {JSX.Element} 未引爆时显示绿色「正常」Alert
 */
export function Bomb({ armed, label }) {
  const { t } = useI18n()
  if (armed) throw new Error(`${label}${t('errorBoundary.parts.renderErrorSuffix')}`)
  return <Alert type="success" showIcon message={t('errorBoundary.parts.renderOk')} />
}

/* —— 事件 / 异步抛错：必须借助 useAsyncError 抛回渲染期 —— */
/**
 * 异步抛错按钮组：事件/定时器/Promise 三种来源，都经 useAsyncError 把
 * 异步错误转成渲染期错误，让 ErrorBoundary 能捕获。
 * @returns {JSX.Element} 三个红色演示按钮
 */
export function AsyncThrower() {
  const { t } = useI18n()
  const throwError = useAsyncError()
  return (
    <Space wrap>
      <Button danger onClick={() => throwError(new Error(t('errorBoundary.parts.eventErr')))}>
        {t('errorBoundary.parts.eventThrow')}
      </Button>
      <Button danger onClick={() => {
        setTimeout(() => throwError(new Error(t('errorBoundary.parts.timerErr'))), 200)
      }}>
        {t('errorBoundary.parts.timerThrow')}
      </Button>
      <Button danger onClick={() => {
        Promise.reject(new Error(t('errorBoundary.parts.promiseErr'))).catch(throwError)
      }}>
        {t('errorBoundary.parts.promiseThrow')}
      </Button>
    </Space>
  )
}

/* —— 对照组：不用 useAsyncError，直接在事件里 throw —— */
/**
 * 对照组按钮：事件回调里直接 throw，ErrorBoundary 捕不到（React 只捕获渲染期错误）。
 * @returns {JSX.Element} 单个演示按钮
 */
export function NaiveThrower() {
  const { t } = useI18n()
  return (
    <Button onClick={() => {
      throw new Error(t('errorBoundary.parts.naiveErr'))
    }}>
      {t('errorBoundary.parts.naiveBtn')}
    </Button>
  )
}
