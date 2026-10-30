/**
 * AuthProvider.jsx · 登录态 Provider
 * ===============================================================
 * 提供全局登录态：user / login / logout / ready，会话持久化到 localStorage。
 * 数据来源：localStorage（键名见 AuthContext.js 的 STORAGE_KEY），首次渲染前同步恢复。
 * 使用方式：main.jsx 最外层挂载，组件内经 useAuth() 消费。
 * 改坏影响：挂载于 main.jsx，一旦崩溃整站不可用；路由守卫 RequireAuth 等消费方连带失效。
 */
import { useCallback, useState } from 'react'
import { AuthContext, STORAGE_KEY } from './AuthContext.js'

/**
 * 轻量登录态 Provider（演示用）：
 * - 会话持久化到 localStorage，刷新不掉线
 * - login(name) 写入会话；logout() 清除会话
 * - 会话在首次渲染前同步恢复（惰性初始化），ready 恒为 true
 */

/** 启动时恢复会话（惰性初始化，仅执行一次） */
function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    /* 忽略损坏的会话 */
    return null
  }
}

/**
 * 登录态 Provider：写入/清除会话并持久化，向子树提供 useAuth 所需的全部值。
 * @param {{children: React.ReactNode}} props 子节点
 * @returns {JSX.Element} AuthContext.Provider 包裹的子树
 */
export function AuthProvider({ children }) {
  // 惰性初始化：会话在首次渲染前同步恢复，无需额外的 ready 状态
  const [user, setUser] = useState(loadSession)

  // 写入会话并持久化到 localStorage（空名回退「舰长」）
  const login = useCallback((name) => {
    const u = { name: name?.trim() || '舰长', loginAt: Date.now() }
    setUser(u)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    } catch {
      /* 忽略隐私模式等写入失败 */
    }
  }, [])

  // 清除会话并从 localStorage 移除（隐私模式写入失败已忽略）
  const logout = useCallback(() => {
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* 忽略 */
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, ready: true }}>
      {children}
    </AuthContext.Provider>
  )
}
