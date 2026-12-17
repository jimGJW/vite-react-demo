/**
 * 阅读器画布：正文 + 顶部工具条 + 底部翻页 + 目录/设置抽屉。
 *
 * 主题（theme）取值 paper / white / green / night，配合 night 开关统一走 data-theme。
 * 字号、行距由父级 settings 下发，改动即时生效并持久化。
 * SSR 安全：滚动进度用 onScroll 事件读取（不在渲染期碰 document），目录/设置抽屉默认关闭。
 */
import { useEffect, useRef, useState } from 'react'
import { Button, Drawer, Slider, Segmented, Switch, Tooltip } from 'antd'
import {
  ArrowLeftOutlined,
  UnorderedListOutlined,
  SettingOutlined,
  PushpinFilled,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons'

const THEME_OPTIONS = [
  { label: '米黄', value: 'paper' },
  { label: '纯白', value: 'white' },
  { label: '护眼', value: 'green' },
  { label: '暗夜', value: 'night' },
]

export default function ReaderCanvas({
  book,
  chapterIndex,
  bookmarks,
  settings,
  onChapterChange,
  onToggleBookmark,
  onSettingsChange,
  onExit,
  onProgress,
  content,
  loading,
}) {
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [settingOpen, setSettingOpen] = useState(false)
  const scrollRef = useRef(null)
  const chapter = book.chapters[chapterIndex] || { title: '', paragraphs: [] }
  const isBookmarked = (bookmarks || []).includes(chapterIndex)

  // 远端内容按空行/换行拆段；本地 TXT 书用内置 paragraphs
  const paragraphs = content
    ? String(content).split(/\n+/).map((p) => p.trim()).filter(Boolean)
    : (chapter.paragraphs || [])
  const chapterTitle = chapter.title

  // 换章回到顶部（effect 里操作 DOM 读 ref 是被允许的：读的是 DOM 节点不是 ref 派生的 state）
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = 0
  }, [chapterIndex, book.id])

  const handleScroll = (e) => {
    const el = e.currentTarget
    const max = el.scrollHeight - el.clientHeight
    const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100
    if (onProgress) onProgress(pct)
  }

  const settingsStyle = {
    '--rd-font-size': `${settings.fontSize}px`,
    '--rd-line-height': settings.lineHeight,
  }

  return (
    <div className="rd-canvas" data-theme={settings.night ? 'night' : settings.theme} style={settingsStyle}>
      <header className="rd-canvas__bar">
        <Tooltip title="返回书架">
          <Button type="text" shape="circle" icon={<ArrowLeftOutlined />} onClick={onExit} aria-label="返回书架" />
        </Tooltip>
        <div className="rd-canvas__barTitle">
          <b>{book.title}</b>
          <span>{chapter.title}</span>
        </div>
        <div className="rd-canvas__barActions">
          <Tooltip title={isBookmarked ? '取消书签' : '加书签'}>
            <Button
              type="text"
              shape="circle"
              className={isBookmarked ? 'is-active' : ''}
              icon={<PushpinFilled />}
              onClick={() => onToggleBookmark(chapterIndex)}
              aria-label="书签"
            />
          </Tooltip>
          <Tooltip title="目录">
            <Button type="text" shape="circle" icon={<UnorderedListOutlined />} onClick={() => setCatalogOpen(true)} aria-label="目录" />
          </Tooltip>
          <Tooltip title="阅读设置">
            <Button type="text" shape="circle" icon={<SettingOutlined />} onClick={() => setSettingOpen(true)} aria-label="阅读设置" />
          </Tooltip>
        </div>
      </header>

      <div className="rd-canvas__scroll" ref={scrollRef} onScroll={handleScroll}>
        <article className="rd-canvas__article">
          <h1 className="rd-canvas__chapterTitle">{chapterTitle}</h1>
          {loading ? (
            <div className="rd-canvas__loading">正在从远端书源抓取正文…</div>
          ) : paragraphs.length ? (
            paragraphs.map((p, i) => (
              <p className="rd-canvas__paragraph" key={i}>{p}</p>
            ))
          ) : (
            <div className="rd-canvas__loading">这一章没有抓到正文，可换书源或到书源管理调整选择器。</div>
          )}
          {!loading && paragraphs.length ? <div className="rd-canvas__chapterEnd">—— 本章完 ——</div> : null}
        </article>
      </div>

      <footer className="rd-canvas__pager">
        <Button
          disabled={chapterIndex <= 0}
          icon={<LeftOutlined />}
          onClick={() => onChapterChange(chapterIndex - 1)}
        >
          上一章
        </Button>
        <span className="rd-canvas__pagerInfo">
          {chapterIndex + 1} / {book.chapters.length}
        </span>
        <Button
          disabled={chapterIndex >= book.chapters.length - 1}
          onClick={() => onChapterChange(chapterIndex + 1)}
        >
          下一章 <RightOutlined />
        </Button>
      </footer>

      <Drawer title="目录" placement="left" open={catalogOpen} onClose={() => setCatalogOpen(false)} width={320}>
        <div className="rd-catalog">
          <div className="rd-catalog__book">{book.title} · 共 {book.chapters.length} 章</div>
          {book.chapters.map((ch, i) => (
            <button
              type="button"
              className={`rd-catalog__item${i === chapterIndex ? ' is-current' : ''}`}
              key={i}
              onClick={() => { onChapterChange(i); setCatalogOpen(false) }}
            >
              <span className="rd-catalog__no">{String(i + 1).padStart(2, '0')}</span>
              <span className="rd-catalog__name">{ch.title}</span>
              {(bookmarks || []).includes(i) ? <PushpinFilled className="rd-catalog__mark" /> : null}
            </button>
          ))}
        </div>
      </Drawer>

      <Drawer title="阅读设置" placement="right" open={settingOpen} onClose={() => setSettingOpen(false)} width={320}>
        <div className="rd-settings">
          <div className="rd-settings__row">
            <label>字号</label>
            <Slider
              min={14}
              max={30}
              value={settings.fontSize}
              onChange={(v) => onSettingsChange({ fontSize: v })}
              marks={{ 14: '小', 22: '中', 30: '大' }}
            />
          </div>
          <div className="rd-settings__row">
            <label>行距</label>
            <Slider
              min={1.5}
              max={2.6}
              step={0.1}
              value={settings.lineHeight}
              onChange={(v) => onSettingsChange({ lineHeight: v })}
            />
          </div>
          <div className="rd-settings__row rd-settings__row--col">
            <label>背景主题</label>
            <Segmented options={THEME_OPTIONS} value={settings.theme} onChange={(v) => onSettingsChange({ theme: v })} block />
          </div>
          <div className="rd-settings__row rd-settings__row--switch">
            <label>夜间模式</label>
            <Switch checked={settings.night} onChange={(v) => onSettingsChange({ night: v })} />
          </div>
          <p className="rd-settings__tip">设置会自动保存，下次打开沿用你的偏好。</p>
        </div>
      </Drawer>
    </div>
  )
}
