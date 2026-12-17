/**
 * 小说阅读页（/reader）—— 侧边栏底部低调入口，与本地视频轮播同款位置/样式。
 *
 * 远端书源架构（用户口径：对接起点/笔趣类站点，支持远端搜索）：
 *   ① 书城：关键词 → 并发请求所有启用书源（/api/novel/search）→ 聚合结果
 *   ② 书籍：点结果抓目录（/api/novel/catalog）→ 章节列表
 *   ③ 阅读：点章节抓正文（/api/novel/chapter）→ 阅读器逐章翻页（上一章/下一章触发再抓）
 *   ④ 书源管理：启用/停用、新增/编辑/删除、连通测试（见 SourceManager）
 *   ⑤ 书架/书签/进度/偏好/本地 TXT 导入：localStorage 持久化
 *
 * 代理仅 dev server 存在（vite-novel-proxy.mjs）；站点反爬强时抓不到属正常，
 * 编辑书源选择器或换镜像源即可。服务端 fetch 绕 CORS 并处理 GBK。
 *
 * SSR 安全：localStorage / fetch 只在惰性初始化或事件回调里触碰。
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Input, Segmented, Empty, message, Upload, Spin, Alert, Tag } from 'antd'
import {
  ArrowLeftOutlined,
  BookOutlined,
  ImportOutlined,
  DeleteOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import ReaderCanvas from './components/ReaderCanvas.jsx'
import SourceManager from './components/SourceManager.jsx'
import {
  loadSources,
  saveSources,
} from './data/sources.js'
import {
  loadState,
  saveShelf,
  saveBookmarks,
  saveSettings,
  saveImported,
  parseTxt,
} from './data/storage.js'
import { searchRemote, fetchCatalog as fetchChapterCatalog, fetchChapter } from './data/api.js'
import './index.scss'

const VIEW_OPTIONS = [
  { label: '书城搜索', value: 'store' },
  { label: '我的书架', value: 'shelf' },
  { label: '书源管理', value: 'sources' },
]

/** 详情页封面（远端书无图时走渐变占位） */
function DetailCover({ book }) {
  const [c1, c2] = book.cover || ['#334155', '#0f172a']
  return (
    <div className="reader__detailCover" style={{ background: `linear-gradient(150deg, ${c1}, ${c2})` }}>
      <ColorIcon name="Book" size={48} />
      <b>{book.title}</b>
    </div>
  )
}

/** bookId：用 sourceId + 详情 URL 生成稳定 id，保证书架去重与进度对应 */
function makeBookId(sourceId, url) {
  return `remote::${sourceId}::${url}`
}

export default function Reader() {
  const [state, setState] = useState(() => loadState())
  const [sources, setSources] = useState(() => loadSources())
  const [view, setView] = useState('store')
  const [keyword, setKeyword] = useState('')
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [results, setResults] = useState([]) // 远端聚合结果
  const [searched, setSearched] = useState(false)
  const [detail, setDetail] = useState(null) // { id, title, author, cover, source, url, chapters }
  const [catalogLoading, setCatalogLoading] = useState(false)
  const [reading, setReading] = useState(null) // { bookId, source, chapters, chapter, content, title }

  const { shelf, bookmarks, settings, imported } = state
  const abortRef = useRef(null)

  const getSource = useCallback((id) => sources.find((s) => s.id === id), [sources])

  const patch = useCallback((next) => {
    setState(next)
    if (next.__shelfDirty) saveShelf(next.shelf)
    if (next.__marksDirty) saveBookmarks(next.bookmarks)
    if (next.__settingsDirty) saveSettings(next.settings)
    if (next.__importedDirty) saveImported(next.imported)
  }, [])

  const updateSources = useCallback((next) => {
    setSources(next)
    saveSources(next)
  }, [])

  /* ---------- 远端聚合搜索 ---------- */
  const doSearch = useCallback(async () => {
    const key = keyword.trim()
    if (!key) { message.warning('请输入书名或作者'); return }
    const enabled = sources.filter((s) => s.enabled)
    if (!enabled.length) { message.warning('没有启用的书源，请先到「书源管理」启用'); return }
    if (abortRef.current) abortRef.current = true
    const token = { cancelled: false }
    abortRef.current = token
    setSearching(true)
    setSearchError('')
    setSearched(true)
    setResults([])
    const settled = await Promise.all(
      enabled.map(async (source) => {
        try {
          const res = await searchRemote(source, key)
          return (res.books || []).map((b) => ({ ...b, source }))
        } catch (e) {
          return { __error: `${source.name}：${e && e.message ? e.message : e}` }
        }
      }),
    )
    if (token.cancelled) return
    const books = []
    const errors = []
    for (const item of settled) {
      if (item && item.__error) errors.push(item.__error)
      else if (Array.isArray(item)) books.push(...item)
    }
    setResults(books)
    setSearchError(errors.join('；'))
    setSearching(false)
  }, [keyword, sources])

  /* ---------- 打开书籍：抓目录 ---------- */
  const openBook = useCallback(async (book) => {
    setDetail(null)
    setCatalogLoading(true)
    try {
      const res = await fetchChapterCatalog(book.source, book.url)
      const id = makeBookId(book.source.id, book.url)
      setDetail({
        id,
        title: book.title,
        author: book.author,
        cover: book.cover,
        source: book.source,
        url: book.url,
        chapters: res.chapters || [],
        remoteTitle: res.title || '',
      })
    } catch (e) {
      message.error(`抓取目录失败：${e && e.message ? e.message : e}`)
    } finally {
      setCatalogLoading(false)
    }
  }, [])

  /* ---------- 开始阅读：抓正文 ---------- */
  const openChapter = useCallback(async (chapterIndex, targetDetail = detail) => {
    if (!targetDetail || !targetDetail.chapters[chapterIndex]) return
    const url = targetDetail.chapters[chapterIndex].url
    // 已在阅读且是同一本：保留 shelves 进度，替换正文
    const bookId = targetDetail.id
    setReading((r) => ({ ...(r || {}), bookId, source: targetDetail.source, chapters: targetDetail.chapters, chapter: chapterIndex, content: '', title: '' }))
    try {
      const res = await fetchChapter(targetDetail.source, url)
      setReading((r) => (r && r.bookId === bookId && r.chapter === chapterIndex
        ? { ...r, content: res.content || '（该章节未抓到正文，可换书源）', title: res.title || '' }
        : r))
    } catch (e) {
      message.error(`抓取正文失败：${e && e.message ? e.message : e}`)
      setReading((r) => (r && r.bookId === bookId ? { ...r, content: `抓取失败：${e && e.message ? e.message : e}` } : r))
    }
    // 写入书架
    setState((s) => {
      const exists = s.shelf.some((x) => x.id === bookId)
      const entry = {
        id: bookId, title: targetDetail.title, author: targetDetail.author,
        cover: targetDetail.cover, category: '', chapter: chapterIndex, scroll: 0,
        updatedAt: Date.now(), source: 'remote', sourceId: targetDetail.source.id,
        url: targetDetail.url, chapters: targetDetail.chapters,
      }
      const shelfNext = exists
        ? s.shelf.map((x) => (x.id === bookId ? { ...x, chapter: chapterIndex, updatedAt: entry.updatedAt } : x))
        : [entry, ...s.shelf]
      saveShelf(shelfNext)
      return { ...s, shelf: shelfNext }
    })
  }, [detail])

  const handleChapterChange = useCallback((next) => {
    if (!reading) return
    // 从书架恢复的详情可能没有 chapters，尝试从 shelf 条目恢复
    openChapter(next, detail || reading.detail)
  }, [reading, detail, openChapter])

  const handleProgress = useCallback((pct) => {
    setState((s) => {
      const idx = s.shelf.findIndex((x) => x.id === reading?.bookId)
      if (idx < 0 || s.shelf[idx].scroll === pct) return s
      const shelfNext = s.shelf.slice()
      shelfNext[idx] = { ...shelfNext[idx], scroll: pct }
      return { ...s, shelf: shelfNext }
    })
  }, [reading])

  const commitProgress = useCallback((chapter) => {
    if (!reading) return
    const now = Date.now()
    setState((s) => {
      const idx = s.shelf.findIndex((x) => x.id === reading.bookId)
      if (idx < 0) return s
      const shelfNext = s.shelf.slice()
      shelfNext[idx] = { ...shelfNext[idx], chapter, updatedAt: now }
      saveShelf(shelfNext)
      return { ...s, shelf: shelfNext }
    })
  }, [reading])

  const exitReading = useCallback(() => {
    commitProgress(reading?.chapter || 0)
    setReading(null)
  }, [commitProgress, reading])

  const toggleBookmark = useCallback((chapter) => {
    if (!reading) return
    const list = bookmarks[reading.bookId] || []
    const next = list.includes(chapter) ? list.filter((c) => c !== chapter) : [...list, chapter].sort((a, b) => a - b)
    patch({ ...state, bookmarks: { ...bookmarks, [reading.bookId]: next }, __marksDirty: true })
    message.success(list.includes(chapter) ? '已取消书签' : '已加入书签')
  }, [reading, bookmarks, patch, state])

  const updateSettings = useCallback((part) => {
    patch({ ...state, settings: { ...settings, ...part }, __settingsDirty: true })
  }, [patch, state, settings])

  /* ---------- 书架：继续阅读（远端书从 shelf 恢复 chapters） ---------- */
  const resumeRemote = useCallback(async (entry) => {
    if (!entry.chapters?.length) {
      message.error('这本书的目录未缓存，请从书城重新打开')
      return
    }
    const source = getSource(entry.sourceId)
    if (!source) { message.error('该书源已被删除，请重新添加书源'); return }
    const targetDetail = {
      id: entry.id, title: entry.title, author: entry.author, cover: entry.cover,
      source, url: entry.url, chapters: entry.chapters, remoteTitle: '',
    }
    setDetail(targetDetail)
    await openChapter(entry.chapter || 0, targetDetail)
  }, [getSource, openChapter])

  const removeFromShelf = useCallback((id) => {
    patch({ ...state, shelf: shelf.filter((s) => s.id !== id), __shelfDirty: true })
    message.success('已从书架移除')
  }, [patch, state, shelf])

  /* ---------- 导入本地 TXT（保留：任何书都能离线读） ---------- */
  const handleImport = useCallback((file) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = parseTxt(reader.result, file.name)
        const id = `local-${Date.now()}`
        const book = {
          ...parsed, id, dynasty: '', category: '世情', tags: ['本地导入'], rating: '—',
          cover: ['#475569', '#1e293b'], source: 'local',
        }
        const importedNext = [book, ...imported]
        const entry = { id, title: book.title, author: book.author, cover: book.cover, category: book.category, chapter: 0, scroll: 0, updatedAt: Date.now(), source: 'local', chapters: book.chapters }
        setState((s) => ({ ...s, imported: importedNext, shelf: [entry, ...s.shelf] }))
        saveImported(importedNext)
        saveShelf([entry, ...shelf])
        message.success(`已导入《${book.title}》，共 ${book.chapters.length} 章`)
        setView('shelf')
      } catch (e) {
        message.error(`导入失败：${e && e.message ? e.message : e}`)
      }
      return false
    }
    reader.onerror = () => { message.error('文件读取失败'); return false }
    reader.readAsText(file, 'UTF-8')
    return false
  }, [imported, shelf])

  const resumeLocal = useCallback((entry) => {
    const book = imported.find((b) => b.id === entry.id)
    if (!book) { message.error('本地书籍数据丢失'); return }
    setReading({
      bookId: book.id, source: null, chapters: book.chapters, chapter: entry.chapter || 0,
      content: (book.chapters[entry.chapter || 0]?.paragraphs || []).join('\n\n'),
      title: book.chapters[entry.chapter || 0]?.title || '', local: true,
    })
  }, [imported])

  // Esc 退出阅读
  useEffect(() => {
    if (!reading) return undefined
    const onKey = (e) => { if (e.key === 'Escape') exitReading() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [reading, exitReading])

  /* ---------- 目录视图 ---------- */
  if (detail && !reading) {
    return (
      <div className="reader">
        <div className="reader__inner">
          <button type="button" className="reader__back" onClick={() => setDetail(null)}>
            <ArrowLeftOutlined /> 返回搜索结果
          </button>
          <section className="reader__detail">
            <DetailCover book={detail} />
            <div className="reader__detailInfo">
              <h1>{detail.title}</h1>
              <div className="reader__detailByline">
                <span>{detail.author || '未知作者'}</span>
                <Tag color="blue">{detail.source.name}</Tag>
              </div>
              {detail.remoteTitle && detail.remoteTitle !== detail.title ? (
                <p className="reader__detailIntro">源站标题：{detail.remoteTitle}</p>
              ) : null}
              <div className="reader__detailStat">共 {detail.chapters.length} 章 · 来自远端书源「{detail.source.name}」</div>
              <div className="reader__detailActions">
                <Button type="primary" size="large" icon={<BookOutlined />} onClick={() => openChapter(0, detail)} disabled={!detail.chapters.length}>
                  开始阅读
                </Button>
              </div>
            </div>
          </section>
          <section className="reader__catalog">
            <h2>目录（共 {detail.chapters.length} 章）{catalogLoading ? <Spin size="small" style={{ marginLeft: 10 }} /> : null}</h2>
            {detail.chapters.length ? (
              <div className="reader__chapterGrid">
                {detail.chapters.map((ch, i) => (
                  <button type="button" key={`${ch.url}-${i}`} className="reader__chapterItem" onClick={() => openChapter(i, detail)}>
                    <span className="reader__chapterNo">{String(i + 1).padStart(2, '0')}</span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <Empty description="没抓到章节，试试在书源管理里修改目录选择器" />
            )}
          </section>
        </div>
      </div>
    )
  }

  /* ---------- 主视图 ---------- */
  const readingBook = reading ? {
    id: reading.bookId,
    title: (shelf.find((s) => s.id === reading.bookId) || {}).title || '远端小说',
    chapters: reading.chapters || [],
  } : null

  return (
    <div className="reader">
      <div className="reader__inner">
        <header className="reader__head">
          <div className="reader__title">
            <span className="reader__badge"><ColorIcon name="Read" size={14} /> 远端书源</span>
            <h2>小说阅读</h2>
            <p>搜索起点 / 笔趣类站点 · 多书源聚合 · 书架与阅读设置</p>
          </div>
          <div className="reader__headRight">
            <Upload accept=".txt,text/plain" showUploadList={false} beforeUpload={handleImport}>
              <Button icon={<ImportOutlined />}>导入 TXT</Button>
            </Upload>
          </div>
        </header>

        <div className="reader__viewSwitch">
          <Segmented options={VIEW_OPTIONS} value={view} onChange={(v) => { setView(v); setDetail(null) }} block />
        </div>

        {view === 'store' ? (
          <>
            <div className="reader__searchRow">
              <Input.Search
                size="large"
                allowClear
                prefix={<SearchOutlined />}
                placeholder="输入书名或作者，回车在所有启用书源中搜索"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onSearch={doSearch}
                loading={searching}
                enterButton="搜索远端"
              />
            </div>
            {searchError ? (
              <Alert type="warning" showIcon closable message="部分书源抓取失败" description={searchError} className="reader__searchErr" />
            ) : null}
            {searching ? (
              <div className="reader__loading"><Spin size="large" /><span>正在并发请求 {sources.filter((s) => s.enabled).length} 个书源…</span></div>
            ) : results.length ? (
              <>
                <div className="reader__sectionTitle"><span>找到 <b>{results.length}</b> 本，来自 {new Set(results.map((b) => b.source.id)).size} 个书源</span></div>
                <div className="reader__grid">
                  {results.map((b, i) => (
                    <button type="button" className="rd-result" key={`${b.source.id}-${b.url}-${i}`} onClick={() => openBook(b)}>
                      {b.cover ? <img className="rd-result__cover" src={b.cover} alt="" referrerPolicy="no-referrer" /> : <span className="rd-result__cover rd-result__cover--ph"><ColorIcon name="Book" size={24} /></span>}
                      <span className="rd-result__body">
                        <b className="rd-result__title">{b.title}</b>
                        <span className="rd-result__author">{b.author || '未知作者'}</span>
                        <Tag color="blue" className="rd-result__src">{b.source.name}</Tag>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : searched ? (
              <Empty description="没有搜到结果；若全部书源失败，请到「书源管理」测试连通或修改规则" />
            ) : (
              <Alert
                type="info"
                showIcon
                message="开始远端搜索"
                description="输入书名后点击搜索，会并发请求所有启用的书源并聚合结果。抓不到时到「书源管理」调整规则；起点等强反爬站点可能无法直抓，请支持正版。"
                className="reader__note"
              />
            )}
          </>
        ) : view === 'sources' ? (
          <SourceManager sources={sources} onChange={updateSources} />
        ) : (
          <>
            <div className="reader__sectionTitle"><span>我的书架 <b>{shelf.length}</b> 本</span></div>
            {shelf.length ? (
              <div className="reader__grid">
                {shelf.map((entry) => (
                  <div className="reader__shelfItem" key={entry.id}>
                    <button
                      type="button"
                      className="rd-result"
                      onClick={() => (entry.source === 'local' ? resumeLocal(entry) : resumeRemote(entry))}
                    >
                      {entry.cover ? <img className="rd-result__cover" src={entry.cover} alt="" referrerPolicy="no-referrer" /> : <span className="rd-result__cover rd-result__cover--ph"><ColorIcon name="Book" size={24} /></span>}
                      <span className="rd-result__body">
                        <b className="rd-result__title">{entry.title}</b>
                        <span className="rd-result__author">{entry.author || '未知作者'}</span>
                        <span className="rd-result__author">第 {(entry.chapter || 0) + 1} 章 · {entry.source === 'local' ? '本地' : '远端'}</span>
                      </span>
                    </button>
                    <Button type="text" size="small" danger icon={<DeleteOutlined />} className="reader__shelfRemove" onClick={() => removeFromShelf(entry.id)} aria-label={`移除《${entry.title}》`} />
                  </div>
                ))}
              </div>
            ) : (
              <Empty description="书架还是空的，去书城搜一本或导入 TXT">
                <Button type="primary" onClick={() => setView('store')}>去书城</Button>
              </Empty>
            )}
          </>
        )}
      </div>

      {reading && readingBook ? (
        <div className="reader__overlay">
          <ReaderCanvas
            book={readingBook}
            chapterIndex={reading.chapter}
            bookmarks={bookmarks[reading.bookId] || []}
            settings={settings}
            content={reading.content}
            loading={!reading.content}
            onChapterChange={handleChapterChange}
            onToggleBookmark={toggleBookmark}
            onSettingsChange={updateSettings}
            onExit={exitReading}
            onProgress={handleProgress}
          />
        </div>
      ) : null}
    </div>
  )
}
