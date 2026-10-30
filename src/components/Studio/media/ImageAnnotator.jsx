import { clamp } from '@components/Utils/index.js'
import { useRef, useState } from 'react'
import { Button, Space, Input, Tag, Empty } from 'antd'
import { ZoomInOutlined, ZoomOutOutlined, ReloadOutlined, EnvironmentOutlined, ClearOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'

/**
 * ImageAnnotator · 图像标注与缩放平移
 * =====================================================================
 * 移植自存量影像/图纸审阅项目里的「图面标注」能力。原实现最值得保留的是
 * **「标注锚点用归一化坐标(0~1)存储」**这一约定：无论图片被放大多少倍、被
 * 拖到哪个位置，标注点都通过相对坐标重新换算到屏幕位置，因此缩放/平移后锚点
 * 不会漂移。原项目还把整张图塞进一个固定像素画布再 scale 适配——这里改成
 * 纯 CSS `transform`，由浏览器负责合成，性能更好。
 *
 * 组件本身不依赖任何具体业务：图片源、标注标签语义全部通过 props 注入。
 *
 * 用法：
 *   <ImageAnnotator src={dataUrl} annotations={list} onAdd={...} onRemove={...} />
 */


/**
 * 图像标注组件：滚轮缩放（0.4x~6x）+ 拖拽平移 + 点击打点，标注锚点以 0~1 归一化坐标存储。
 * @param {string} src - 图片地址（dataURL 或 URL）
 * @param {Array<{id:string, x:number, y:number, label:string}>} annotations - 标注列表（x/y 为 0~1 相对坐标）
 * @param {Function} [onAdd] - 新增标注回调 (annotation) => void
 * @param {Function} [onRemove] - 删除标注回调 (id) => void
 * @param {boolean} [editable=true] - 是否允许打点与删除
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 标注器节点
 */
export default function ImageAnnotator({
  src,
  annotations = [],
  onAdd,
  onRemove,
  editable = true,
  className = '',
}) {
  const { t } = useI18n()
  const stageRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [annotateMode, setAnnotateMode] = useState(false)
  const [draftLabel, setDraftLabel] = useState('')
  const dragRef = useRef(null)

  // 滚轮缩放：以 1.12/0.89 步长夹取在 0.4x~6x
  const onWheel = (e) => {
    e.preventDefault()
    const next = clamp(scale * (e.deltaY < 0 ? 1.12 : 0.89), 0.4, 6)
    setScale(next)
  }

  // 进入平移：记录起点并挂全局监听，移动中更新画布偏移
  const startPan = (e) => {
    if (annotateMode) return
    e.preventDefault()
    dragRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
    // 平移中：按指针位移实时更新画布偏移
    const move = (ev) => {
      const d = dragRef.current
      if (!d) return
      setOffset({ x: d.ox + (ev.clientX - d.x), y: d.oy + (ev.clientY - d.y) })
    }
    // 松手：移除监听并清空拖拽状态
    const up = () => {
      dragRef.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  // 打点：把点击位置换算成 0~1 归一化坐标并回调 onAdd
  const onClickStage = (e) => {
    if (!annotateMode || !editable) return
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const px = (e.clientX - rect.left - offset.x) / scale
    const py = (e.clientY - rect.top - offset.y) / scale
    // 归一化到 0~1，使锚点在缩放/平移后保持相对位置
    const nx = clamp(px / rect.width, 0, 1)
    const ny = clamp(py / rect.height, 0, 1)
    onAdd?.({
      id: `mk_${Date.now().toString(36)}`,
      x: nx,
      y: ny,
      label: draftLabel.trim() || t('studio.comp.annoLabel', { no: annotations.length + 1 }),
    })
    setDraftLabel('')
  }

  // 以给定倍率缩放并夹取到 0.4x~6x
  const zoomBy = (f) => setScale((s) => clamp(s * f, 0.4, 6))
  // 复位缩放与平移偏移
  const reset = () => { setScale(1); setOffset({ x: 0, y: 0 }) }

  return (
    <div className={`st-annotator ${className}`}>
      <div className="st-annotator__toolbar">
        <Space size={4}>
          <Button size="small" icon={<ZoomOutOutlined />} onClick={() => zoomBy(0.85)} />
          <span className="st-annotator__scale">{Math.round(scale * 100)}%</span>
          <Button size="small" icon={<ZoomInOutlined />} onClick={() => zoomBy(1.18)} />
          <Button size="small" icon={<ReloadOutlined />} onClick={reset} title={t('studio.comp.annoReset')} />
        </Space>
        <Space size={4}>
          <Button
            size="small"
            type={annotateMode ? 'primary' : 'default'}
            icon={<EnvironmentOutlined />}
            disabled={!editable}
            onClick={() => setAnnotateMode((v) => !v)}
          >
            {annotateMode ? t('studio.comp.annoActive') : t('studio.comp.annoStart')}
          </Button>
          <Input
            size="small"
            className="st-annotator__label"
            placeholder={t('studio.comp.annoPlaceholder')}
            value={draftLabel}
            onChange={(e) => setDraftLabel(e.target.value)}
          />
        </Space>
      </div>

      <div className="st-annotator__body">
        <div
          ref={stageRef}
          className={`st-annotator__stage ${annotateMode ? 'is-annotate' : ''}`}
          onWheel={onWheel}
          onPointerDown={startPan}
          onClick={onClickStage}
          style={{ cursor: annotateMode ? 'crosshair' : 'grab' }}
        >
          <div
            className="st-annotator__canvas"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
          >
            {src ? (
              <img src={src} alt="" draggable={false} className="st-annotator__img" />
            ) : (
              <div className="st-annotator__placeholder">{t('studio.comp.annoNeedSrc')}</div>
            )}
            {annotations.map((a) => (
              <button
                key={a.id}
                type="button"
                className="st-annotator__pin"
                style={{ left: `${a.x * 100}%`, top: `${a.y * 100}%` }}
                title={a.label}
                onClick={(e) => {
                  e.stopPropagation()
                  if (editable && window.confirm(t('studio.comp.annoRemove', { label: a.label }))) onRemove?.(a.id)
                }}
              >
                <EnvironmentOutlined />
                <span className="st-annotator__pin-label">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="st-annotator__side">
          <div className="st-annotator__side-head">
            <span>{t('studio.comp.annoList', { count: annotations.length })}</span>
            {editable && annotations.length > 0 && (
              <Button
                size="small"
                type="text"
                danger
                icon={<ClearOutlined />}
                onClick={() => annotations.forEach((a) => onRemove?.(a.id))}
              >
                {t('studio.comp.annoClear')}
              </Button>
            )}
          </div>
          {annotations.length === 0 ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('studio.comp.annoEmpty')} />
          ) : (
            <ul className="st-annotator__list">
              {annotations.map((a) => (
                <li key={a.id}>
                  <Tag color="blue">{`(${Math.round(a.x * 100)}, ${Math.round(a.y * 100)})`}</Tag>
                  <span className="st-annotator__list-label">{a.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
