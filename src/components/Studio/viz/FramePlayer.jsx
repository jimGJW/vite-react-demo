import { useEffect, useState } from 'react'
import { Button, Slider } from 'antd'
import { useI18n } from '@i18n/index.js'

/**
 * 帧序列播放器：按 fps 在若干「帧」之间循环播放，支持播放/暂停、逐帧、进度拖动。
 * 帧可以是任意 ReactNode（图片、图表快照、SVG 等）。思路来自 iws-web 的 FramePlayer。
 */
/**
 * 帧序列播放器组件：按 fps 循环播放任意 ReactNode 帧，支持播放/暂停、逐帧与进度拖动。
 * @param {ReactNode[]} frames - 帧序列（图片、图表快照、SVG 等）
 * @param {number} [fps=4] - 播放帧率
 * @param {number} [height=220] - 播放区高度（像素）
 * @returns {JSX.Element} 播放器节点
 */
export default function FramePlayer({ frames = [], fps = 4, height = 220 }) {
  const { t } = useI18n()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const total = frames.length

  // 播放中定时推进帧索引，到达末尾循环回开头
  useEffect(() => {
    if (!playing || total === 0) return undefined
    const t = setInterval(() => setI((p) => (p + 1) % total), 1000 / fps)
    return () => clearInterval(t)
  }, [playing, fps, total])

  return (
    <div className="st-frameplayer" style={{ height }}>
      <div className="st-frameplayer__screen">{frames[i]}</div>
      <div className="st-frameplayer__controls">
        <Button size="small" onClick={() => setPlaying((p) => !p)}>{playing ? t('studio.comp.framePause') : t('studio.comp.framePlay')}</Button>
        <Button size="small" onClick={() => setI((p) => (p - 1 + total) % total)}>{t('studio.comp.framePrev')}</Button>
        <Button size="small" onClick={() => setI((p) => (p + 1) % total)}>{t('studio.comp.frameNext')}</Button>
        <Slider
          min={0}
          max={Math.max(0, total - 1)}
          value={i}
          onChange={setI}
          style={{ flex: 1, margin: '0 12px' }}
          tooltip={{ formatter: (v) => t('studio.comp.frameTip', { no: (v ?? 0) + 1 }) }}
        />
        <span className="st-frameplayer__count">{i + 1}/{total}</span>
      </div>
    </div>
  )
}
