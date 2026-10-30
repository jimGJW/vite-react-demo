import { useEffect, useRef } from 'react'
import { useInView } from '../hooks.js'
import { useI18n } from '@i18n'

/**
 * InfiniteScroll · 触底加载
 * =====================================================================
 * 移植自 旧移动端项目 `components/LoadMore.js` 的交互意图，实现方式换成
 * IntersectionObserver：
 *   - 原实现要业务侧自己监听滚动、算 scrollTop + clientHeight 是否接近
 *     scrollHeight，掺杂在页面逻辑里；这里收敛成一个哨兵元素
 *   - 无需手动解绑滚动监听，容器尺寸变化（折叠/展开）也能正确触发
 *
 * 注意：哨兵节点**始终挂载**，加载中只是在其下方多渲染一行文案。
 * 如果把哨兵也一起卸载，observer 会跟着失效，加载完成后不会再次触发。
 *
 * 用法：
 *   <InfiniteScroll hasMore={hasMore} loading={loading} onLoadMore={loadNext}>
 *     {list.map(...)}
 *   </InfiniteScroll>
 */

/**
 * 触底加载容器：哨兵元素进入视口时触发 onLoadMore，带同批次防重复触发。
 * @param {Function} onLoadMore - 触底回调（可为异步，完成前不会重复触发）
 * @param {boolean} [hasMore=true] - 是否还有更多数据，false 时显示结尾文案
 * @param {boolean} [loading=false] - 是否加载中（加载中不触发）
 * @param {string} [rootMargin='120px'] - IntersectionObserver 提前触发距离
 * @param {string} [loadingText] - 加载中文案（缺省走 i18n）
 * @param {string} [endText] - 结尾文案（缺省走 i18n）
 * @param {ReactNode} children - 列表内容
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 触底加载容器节点
 */
export default function InfiniteScroll({
  onLoadMore,
  hasMore = true,
  loading = false,
  rootMargin = '120px',
  loadingText,
  endText,
  children,
  className = '',
}) {
  const { t } = useI18n()
  const loadingMsg = loadingText ?? t('kit.infinite.loading')
  const endMsg = endText ?? t('kit.infinite.end')
  const sentinelRef = useRef(null)
  const inView = useInView(sentinelRef, { rootMargin })
  const firedRef = useRef(false)

  const onLoadMoreRef = useRef(onLoadMore)
  useEffect(() => {
    onLoadMoreRef.current = onLoadMore
  }, [onLoadMore])

  useEffect(() => {
    if (!inView || !hasMore || loading || firedRef.current) return
    // 防抖：同一次「进入视口」只发起一次请求，避免 observer 抖动导致重复请求
    firedRef.current = true
    Promise.resolve(onLoadMoreRef.current?.()).finally(() => {
      firedRef.current = false
    })
  }, [inView, hasMore, loading])

  return (
    <div className={className}>
      {children}
      <div ref={sentinelRef} className="kit-inf__sentinel" aria-hidden="true" />
      {hasMore ? (
        loading ? <div className="kit-inf__state">{loadingMsg}</div> : null
      ) : (
        <div className="kit-inf__state kit-inf__state--end">{endMsg}</div>
      )}
    </div>
  )
}
