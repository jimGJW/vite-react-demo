/**
 * useAuth.js · 登录态读取 Hook
 * ===============================================================
 * AuthContext.js（定义）+ AuthProvider.jsx（供值）+ 本文件（消费）三件套之一。
 * 使用方式：任意组件 useAuth() 获取 { user, login, logout, ready }。
 */
import { useContext } from 'react'
import { AuthContext } from './AuthContext.js'

/** 读取登录态。必须在 `<AuthProvider>` 内部调用。 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth 必须在 AuthProvider 内使用')
  return ctx
}
