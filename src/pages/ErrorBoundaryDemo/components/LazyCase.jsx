/**
 * 错误边界 · 案例 5：懒加载模块失败
 *
 * 和「渲染期炸弹」的区别：错误发生在动态 import 的模块初始化阶段，
 * React 这边只看到 lazy 组件 reject，所以 ErroBoundary 必须包住 Suspense 外层。
 */
import { lazy, Suspense, useState } from 'react'
import { Button, Space, Tag, Typography } from 'antd'
import ErrorBoundary from '@components/ErrorBoundary/index.jsx'

const { Text, Paragraph } = Typography
const BrokenLazy = lazy(() => import('./brokenLazy.jsx'))

/** 懒加载失败案例 */
export default function LazyCase() {
  const [armed, setArmed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  return (
    <div className="ebd__stage">
      <Text type="secondary" className="ebd__hint">
        动态 import 的模块在初始化时抛错：错误不在 render 里，而是在 <code>lazy</code> 的 Promise 里。
      </Text>
      <ErrorBoundary
        resetKeys={[attempt]}
        fallback={({ error, reset }) => (
          <div className="ebd__fallback">
            <Text strong type="danger">懒加载失败已被边界接住</Text>
            <Paragraph style={{ margin: '6px 0 8px', fontSize: '0.78rem' }}>{error.message}</Paragraph>
            <Button size="small" onClick={() => { setArmed(false); reset() }}>复位并卸载</Button>
          </div>
        )}
      >
        {armed ? (
          <Suspense fallback={<Tag color="blue">正在加载模块…</Tag>}>
            <BrokenLazy />
          </Suspense>
        ) : (
          <Tag color="default">尚未加载模块</Tag>
        )}
      </ErrorBoundary>
      <Space wrap>
        <Button danger onClick={() => { setArmed(true); setAttempt((n) => n + 1) }}>触发懒加载</Button>
        <Button onClick={() => setArmed(false)}>卸载模块</Button>
      </Space>
      <pre className="ebd__code">{`const Broken = lazy(() => import('./brokenLazy.jsx'))
<ErrorBoundary fallback={...}>
  <Suspense fallback={<Spin />}><Broken /></Suspense>
</ErrorBoundary>`}</pre>
    </div>
  )
}
