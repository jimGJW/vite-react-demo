/**
 * 性能实验室 · 案例 5：时间切片 —— 长任务拆分前后的主线程响应
 *
 * 同一份 12 万条逆序数组跑两次排序：一次同步跑完，一次拆成 12 批、每批之间让出一帧。
 * 总耗时两者接近，但「最长单次占用」差一个数量级 —— 这个数字才是会不会掉帧的关键。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Space, Statistic, Typography } from 'antd'

const { Text, Paragraph } = Typography
const SIZE = 120000
const CHUNK = 10000

/** 固定的逆序数据，排除随机数带来的波动 */
const makeData = () => Array.from({ length: SIZE }, (_, i) => SIZE - i)

/**
 * 时间切片案例。
 * @returns {JSX.Element} 对比面板
 */
export default function SliceCase() {
  const [mode, setMode] = useState('idle')
  const [syncMs, setSyncMs] = useState(null)
  const [sliceMs, setSliceMs] = useState(null)
  const [worstMs, setWorstMs] = useState(null)
  const timerRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(timerRef.current), [])

  const runSync = useCallback(() => {
    cancelAnimationFrame(timerRef.current)
    const data = makeData()
    const t0 = performance.now()
    data.sort((a, b) => a - b)
    setSyncMs(performance.now() - t0)
    setMode('sync')
  }, [])

  const runSlice = useCallback(() => {
    cancelAnimationFrame(timerRef.current)
    const data = makeData()
    const parts = []
    let worst = 0
    const t0 = performance.now()
    let cursor = 0
    const step = () => {
      const started = performance.now()
      const part = data.slice(cursor * CHUNK, (cursor + 1) * CHUNK).sort((a, b) => a - b)
      worst = Math.max(worst, performance.now() - started)
      parts.push(...part)
      cursor += 1
      if (cursor * CHUNK < SIZE) {
        timerRef.current = requestAnimationFrame(step)
      } else {
        setWorstMs(worst)
        setSliceMs(performance.now() - t0)
        setMode('slice')
      }
    }
    step()
  }, [])

  return (
    <div className="perf-slice">
      <Paragraph type="secondary">
        同一份 12 万条逆序数组跑两遍：同步排序一口气占住主线程；分片排序拆成 12 批、每批之间让出一帧。
        总耗时接近，但「最长单次占用」才是掉帧与否的关键。
      </Paragraph>
      <Space wrap>
        <Button danger onClick={runSync}>同步排序（动画会卡住）</Button>
        <Button type="primary" onClick={runSlice}>分片排序（每批让一帧）</Button>
      </Space>
      <div className="perf-slice__stats">
        <Statistic title="同步总耗时" value={syncMs === null ? '—' : `${syncMs.toFixed(0)} ms`} />
        <Statistic title="分片总耗时" value={sliceMs === null ? '—' : `${sliceMs.toFixed(0)} ms`} />
        <Statistic title="最长单次占用" value={worstMs === null ? '—' : `${worstMs.toFixed(0)} ms`} />
      </div>
      <div className={`perf-slice__track${mode === 'sync' ? ' is-jank' : ''}`} aria-hidden="true">
        <span className="perf-slice__ball" />
      </div>
      <Text type="secondary" style={{ fontSize: '0.78rem' }}>
        小球由 CSS 动画驱动：同步排序期间会明显停顿，分片排序期间基本连续。
      </Text>
    </div>
  )
}
