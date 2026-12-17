/**
 * GlobalAgent · 全局 AI Agent 浮层（悬浮气泡 + 可拖动面板）
 * ===============================================================
 * 谁在用它：独立挂载（自带气泡 + Ctrl/Cmd+Shift+A 快捷键），
 *   或配合 <Assistants /> 受控模式（hideBubble 隐藏自带气泡）。
 * 改坏影响：AI Agent 对话入口失效、快捷键冲突或位置丢失。
 * 数据来源：Agent 能力来自 @/pages/Agent/UniversalPageAgent；位置持久化在 localStorage。
 * 关键约定：受控/非受控双模式；面板内还接管了 PageUp/PageDown 等滚动快捷键
 *   （焦点在输入控件时让路，见 isTyping）。
 * 依赖/插件：react（Hooks）、react-router-dom（useNavigate）、@i18n、UniversalPageAgent。
 */
import { useState, useEffect, useRef, useCallback } from 'react'
import ColorIcon from '@components/ColorIcon/index.jsx'
import UniversalPageAgent from '@/pages/Agent/UniversalPageAgent'
import { useNavigate as useReactRouterNavigate } from 'react-router-dom'
import { useI18n } from '@i18n/index.js'

import './index.scss'

const STORAGE_KEY = 'global-agent-position'
const TOGGLE_SHORTCUT = { ctrlKey: true, shiftKey: true, key: 'a' }

/**
 * 中文说明：从 localStorage 读取上一次保存的面板位置。
 * 解析失败或无记录时返回 null，交给调用方回退到默认位置。
 * @returns {{x:number,y:number}|null} 已保存的位置，无有效记录时为 null
 */
function loadPosition() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) return JSON.parse(saved)
    } catch { /* ignore */ }
    return null
}

/**
 * 中文说明：把面板位置持久化到 localStorage。
 * 写入失败（如隐私模式、无痕窗口）时静默忽略，不影响交互。
 * @param {{x:number,y:number}} pos 要保存的面板坐标
 * @returns {void}
 */
function savePosition(pos) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pos))
    } catch { /* ignore */ }
}

/** 平滑滚动（相对量） */
function smoothScroll(delta) {
    window.scrollBy({ top: delta, behavior: 'smooth' })
}

/** 平滑滚动（绝对位置） */
function smoothScrollTo(top) {
    window.scrollTo({ top, behavior: 'smooth' })
}

/** 判断焦点是否在输入控件中（此时不拦截键盘） */
function isTyping(e) {
    const t = e.target
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
}

/**
 * 全局 AI Agent 浮层。
 *
 * 独立使用（默认）：自带可拖动的悬浮气泡 + Ctrl/Cmd+Shift+A 快捷键。
 * 受控使用（配合 <Assistants />）：传入 open / onOpenChange 由助手中心统一开合，
 * 同时传 hideBubble 隐藏自身的悬浮气泡，避免与快捷助手键重复。
 *
 * props:
 * - open            受控开关（传了即进入受控模式）
 * - onOpenChange(next) 受控模式下的开合变化回调
 * - hideBubble      隐藏自带的悬浮气泡与提示条
 * - pendingTask     需要回填到 Agent 输入框的文本（消费后由 onPendingTaskConsumed 清空）
 * - onPendingTaskConsumed()
 */
function GlobalAgent({
    open: controlledOpen,
    onOpenChange,
    hideBubble = false,
    pendingTask,
    onPendingTaskConsumed,
}) {
    const routerNavigate = useReactRouterNavigate()
    const [innerOpen, setInnerOpen] = useState(false)
    const isControlled = controlledOpen !== undefined
    const open = isControlled ? controlledOpen : innerOpen
    const [collapsed, setCollapsed] = useState(false)
    const [pos, setPos] = useState(() => loadPosition())
    const [dragging, setDragging] = useState(false)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const panelRef = useRef(null)
    const posRef = useRef(pos)
    /** 拖动结束后紧随的 click 是浏览器合成事件，必须吞掉，否则误开面板 */
    const didDragRef = useRef(false)
    /** 更新位置的同时同步 ref，保证拖动松手时能拿到最新坐标做吸边 */
    const updatePos = useCallback((next) => {
        posRef.current = next
        setPos(next)
    }, [])
    const { t } = useI18n()

    /**
     * 中文说明：统一设置面板开合状态 —— 受控模式下通知父组件（onOpenChange），
     * 非受控模式下更新内部 state。
     * @param {boolean} next - 目标开合状态
     * @returns {void}
     */
    const setOpenState = useCallback((next) => {
        if (isControlled) onOpenChange?.(next)
        else setInnerOpen(next)
    }, [isControlled, onOpenChange])

    // 未持久化过位置时的默认位置：靠右下偏上
    const defaultPos = () => ({
        x: Math.max(12, window.innerWidth - 424),
        y: Math.max(60, Math.floor(window.innerHeight * 0.12)),
    })

    const currentPos = pos || defaultPos()

    // 切换面板开合，并取消折叠状态
    const toggle = useCallback(() => {
        setOpenState(!open)
        setCollapsed(false)
    }, [open, setOpenState])

    // 关闭面板并取消折叠状态
    const close = useCallback(() => {
        setOpenState(false)
        setCollapsed(false)
    }, [setOpenState])

    useEffect(() => {
        /**
         * 中文说明：全局键盘处理 —— Escape 关闭面板、Ctrl/Cmd+Shift+A 开关面板；
         * 焦点在输入框时不拦截滚动与跳转快捷键。
         * @param {KeyboardEvent} e - 键盘事件
         * @returns {void}
         */
        const onKey = (e) => {
            // Escape：关闭面板
            if (e.key === 'Escape' && open) {
                close()
                return
            }
            // Ctrl/Cmd+Shift+A：呼出/关闭面板
            if (
                TOGGLE_SHORTCUT.ctrlKey === (e.ctrlKey || e.metaKey) &&
                TOGGLE_SHORTCUT.shiftKey === e.shiftKey &&
                TOGGLE_SHORTCUT.key.toLowerCase() === e.key.toLowerCase()
            ) {
                e.preventDefault()
                toggle()
                return
            }
            // 焦点在输入控件时，不拦截滚动/跳转快捷键（避免影响打字）
            if (isTyping(e)) return

            const mod = e.metaKey || e.ctrlKey

            // —— 页面滚动快捷键 ——
            if (e.key === 'PageDown') { e.preventDefault(); smoothScroll(window.innerHeight * 0.9); return }
            if (e.key === 'PageUp') { e.preventDefault(); smoothScroll(-window.innerHeight * 0.9); return }
            if (e.key === 'Home') { e.preventDefault(); smoothScrollTo(0); return }
            if (e.key === 'End') { e.preventDefault(); smoothScrollTo(document.body.scrollHeight); return }
            if (mod && e.key === 'ArrowDown') { e.preventDefault(); smoothScroll(window.innerHeight * 0.5); return }
            if (mod && e.key === 'ArrowUp') { e.preventDefault(); smoothScroll(-window.innerHeight * 0.5); return }

            // —— 前进 / 后退（页面跳转）——
            if (mod && e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); history.back(); return }
            if (mod && e.altKey && e.key === 'ArrowRight') { e.preventDefault(); history.forward(); return }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, toggle, close])

    /**
     * 拖拽结束吸附：气泡横向吸附到最近的左右边缘（留 16px），纵向夹在视口内。
     * 让悬浮球始终贴边、不挡正文；面板展开位置随之靠边。
     */
    const snapToEdge = useCallback((p) => {
        if (!p) return p
        const size = 56
        const gap = 16
        const maxX = Math.max(gap, window.innerWidth - size - gap)
        const maxY = Math.max(gap, window.innerHeight - size - gap)
        // 左半屏吸左、右半屏吸右
        const x = p.x < window.innerWidth / 2 ? gap : maxX
        const y = Math.min(maxY, Math.max(gap, p.y))
        return { x, y }
    }, [])

    useEffect(() => {
        if (!dragging) return
        /**
         * 中文说明：拖动过程中更新气泡位置 —— 按拖拽偏移换算坐标并夹在视口范围内。
         * @param {MouseEvent} e - 鼠标移动事件
         * @returns {void}
         */
        const onMove = (e) => {
            didDragRef.current = true
            const x = Math.min(window.innerWidth - 60, Math.max(0, e.clientX - dragOffset.x))
            const y = Math.min(window.innerHeight - 60, Math.max(0, e.clientY - dragOffset.y))
            updatePos({ x, y })
        }
        // 拖动结束：吸附到最近边缘并持久化
        const onUp = () => {
            const snapped = snapToEdge(posRef.current)
            updatePos(snapped)
            savePosition(snapped)
            setDragging(false)
        }
        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseup', onUp)
        return () => {
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('mouseup', onUp)
        }
    }, [dragging, dragOffset, updatePos, snapToEdge])

    // 鼠标按下气泡：面板未打开时开始拖拽，记录按下点与气泡左上角的偏移
    const onBubbleMouseDown = (e) => {
        if (!open) {
            didDragRef.current = false
            const rect = e.currentTarget.getBoundingClientRect()
            setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top })
            setDragging(true)
        }
    }

    // 触摸开始：与鼠标按下同义，用触点坐标记录拖拽偏移
    const onBubbleTouchStart = (e) => {
        if (!open) {
            didDragRef.current = false
            const t = e.touches[0]
            const rect = e.currentTarget.getBoundingClientRect()
            setDragOffset({ x: t.clientX - rect.left, y: t.clientY - rect.top })
            setDragging(true)
        }
    }

    // 触摸移动：按触点坐标更新气泡位置
    const onBubbleTouchMove = (e) => {
        if (!dragging) return
        didDragRef.current = true
        const t = e.touches[0]
        const x = Math.min(window.innerWidth - 60, Math.max(0, t.clientX - dragOffset.x))
        const y = Math.min(window.innerHeight - 60, Math.max(0, t.clientY - dragOffset.y))
        updatePos({ x, y })
    }

    // 触摸结束：吸附到最近边缘并持久化
    const onBubbleTouchEnd = () => {
        const snapped = snapToEdge(posRef.current)
        updatePos(snapped)
        savePosition(snapped)
        setDragging(false)
    }

    // 点击遮罩：点在面板外部时关闭面板
    const onBackdropClick = (e) => {
        if (panelRef.current && !panelRef.current.contains(e.target)) {
            close()
        }
    }

    return (
        <>
            {open && (
                <div className="ga-backdrop" onClick={onBackdropClick}>
                    <div
                        ref={panelRef}
                        className={`ga-panel ${collapsed ? 'collapsed' : ''}`}
                        style={{
                            left: Math.min(currentPos.x, Math.max(12, window.innerWidth - Math.min(440, window.innerWidth - 24) - 12)),
                            top: Math.min(currentPos.y, Math.max(12, window.innerHeight - Math.min(640, window.innerHeight - 80) - 12)),
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="ga-panel-header">
                            <div className="ga-panel-title">
                                <span className="ga-panel-icon"><ColorIcon name="Robot" size={18} /></span>
                                <span>{t('assistants.globalAgent.title')}</span>
                                <span className="ga-panel-shortcut">Ctrl+Shift+A</span>
                            </div>
                            <div className="ga-panel-actions">
                                <button className="ga-btn-icon" onClick={() => setCollapsed((c) => !c)} title={collapsed ? t('assistants.common.expand') : t('assistants.common.collapse')}>
                                    {collapsed ? '▢' : '—'}
                                </button>
                                <button className="ga-btn-icon" onClick={close} title={t('assistants.common.close')}>✕</button>
                            </div>
                        </div>
                        {!collapsed && (
                            <div className="ga-panel-body">
                                <UniversalPageAgent
                                    mode="direct"
                                    compact
                                    className="ga-agent"
                                    router={{ navigate: routerNavigate }}
                                    pendingTask={pendingTask}
                                    onPendingTaskConsumed={onPendingTaskConsumed}
                                />
                            </div>
                        )}
                    </div>
                </div>
            )}

            {!hideBubble && (
            <div
                className={`ga-bubble ${open ? 'hidden' : ''}`}
                style={{ left: currentPos.x, top: currentPos.y }}
                onMouseDown={onBubbleMouseDown}
                onTouchStart={onBubbleTouchStart}
                onTouchMove={onBubbleTouchMove}
                onTouchEnd={onBubbleTouchEnd}
                onClick={() => {
                    // 拖动后的合成 click 不触发开合；只有纯点击才唤起面板
                    if (didDragRef.current) {
                        didDragRef.current = false
                        return
                    }
                    if (!dragging) toggle()
                }}
            >
                <div className="ga-bubble-inner">
                    <span className="ga-bubble-icon"><ColorIcon name="Robot" size={30} /></span>
                    <span className="ga-bubble-ring" />
                </div>
                <div className="ga-bubble-tooltip">{t('assistants.globalAgent.title')}</div>
            </div>
        )}

        {!hideBubble && !open && (
            <div className="ga-hint" onClick={toggle}>
                <span>{t('assistants.globalAgent.hint')}</span>
            </div>
        )}
        </>
    )
}

export default GlobalAgent